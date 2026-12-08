import { expect, test, type Locator, type Page } from '@playwright/test';
import { expectNoHorizontalOverflow } from './helpers';

const errors = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const messages: string[] = [];
  errors.set(page, messages);
  page.on('pageerror', error => messages.push(error.message));
});
test.afterEach(({ page }) => { expect(errors.get(page)).toEqual([]); });

async function startDragGame(page: Page, skin = 'moc-may', motion = 'soft') {
  await page.addInitScript(({ skin, motion }) => {
    localStorage.setItem('kydao:settings', JSON.stringify({ sound: false, theme: 'dark', themeVersion: 2, pieceSkin: skin, piecePalette: 'matcha', boardTheme: 'matcha', chessMotion: motion }));
    localStorage.setItem('kydao:local-flip', 'false');
  }, { skin, motion });
  await page.goto('/#/luyen-tap');
  await page.getByRole('button', { name: 'Đấu hai người' }).click();
  await page.getByRole('button', { name: /Bắt đầu ván hai người/ }).click();
  const board = page.locator('.play .board');
  await board.scrollIntoViewIfNeeded();
  return board;
}

async function squareCenter(board: Locator, square: string) {
  const box = (await board.locator(`.sq[data-sq="${square}"]`).boundingBox())!;
  return { x: box.x + box.width / 2, y: box.y + box.height / 2, size: box.width };
}

const dragAngle = (face: Locator) => face.evaluate(el => {
  const matrix = new DOMMatrix(getComputedStyle(el).transform);
  return Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
});

const dragPitch = (face: Locator) => face.evaluate(el => {
  const matrix = new DOMMatrix(getComputedStyle(el).transform);
  return Math.atan2(matrix.m23, matrix.m33) * 180 / Math.PI;
});

test('drag pitch follows vertical direction, combines with sideways lean and clears on drop', async ({ page }) => {
  const board = await startDragGame(page), start = await squareCenter(board, 'e2');
  const face = board.locator('.piece[data-sq="e2"] .piece-face');
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  const top = await squareCenter(board, 'e4');
  await page.mouse.move(top.x, top.y, { steps: 6 });
  await expect.poll(() => dragPitch(face), { intervals: [16, 32, 50] }).toBeGreaterThan(1);
  expect(Math.abs(await dragAngle(face))).toBeLessThan(.1);
  await expect(face).toHaveCSS('transform', 'none');
  const middle = await squareCenter(board, 'e3');
  await page.mouse.move(middle.x, middle.y, { steps: 6 });
  await expect.poll(() => dragPitch(face), { intervals: [16, 32, 50] }).toBeLessThan(-1);
  await expect(face).toHaveCSS('transform', 'none');
  const diagonal = await squareCenter(board, 'd4');
  await page.mouse.move(diagonal.x, diagonal.y, { steps: 6 });
  await expect.poll(() => dragAngle(face), { intervals: [16, 32, 50] }).toBeLessThan(-.3);
  await expect.poll(() => dragPitch(face), { intervals: [16, 32, 50] }).toBeGreaterThan(1);
  await page.mouse.move(top.x, top.y, { steps: 4 });
  await page.mouse.up();
  await expect(board.locator('.piece[data-sq="e4"]')).toHaveAttribute('data-piece', 'wp');
  await expect(board.locator('.piece.dragging')).toHaveCount(0);
  await expect(board).not.toHaveAttribute('data-animating');
  await expect(board.locator('.piece[data-sq="e4"] .piece-face')).toHaveCSS('transform', 'none');
});

test('drag wobble follows movement, settles when held still and preserves a legal drop', async ({ page }) => {
  const board = await startDragGame(page), start = await squareCenter(board, 'e2');
  const face = board.locator('.piece[data-sq="e2"] .piece-face');
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await expect(face).toHaveCSS('transform', 'none');
  // Tiny individual movements must accumulate into a drag, not reset its threshold.
  for (let dx = 2; dx <= 12; dx += 2) await page.mouse.move(start.x + dx, start.y);
  await expect(board.locator('.piece.dragging')).toHaveCount(1);
  await page.mouse.move(start.x + start.size, start.y, { steps: 4 });
  await expect.poll(() => dragAngle(face), { intervals: [16, 32, 50] }).toBeGreaterThan(.3);
  expect(Math.abs(await dragAngle(face))).toBeLessThanOrEqual(18.1);
  await page.mouse.move(start.x - start.size, start.y, { steps: 4 });
  await expect.poll(() => dragAngle(face), { intervals: [16, 32, 50] }).toBeLessThan(-.3);
  await expect(face).toHaveCSS('transform', 'none');
  const end = await squareCenter(board, 'e4');
  await page.mouse.move(end.x, end.y, { steps: 6 });
  await page.mouse.up();
  await expect(board.locator('.piece[data-sq="e4"]')).toHaveAttribute('data-piece', 'wp');
  await expect(board.locator('.piece.dragging')).toHaveCount(0);
  await expect(board).not.toHaveAttribute('data-animating');
  await expect(board.locator('.piece[data-sq="e4"] .piece-face')).toHaveCSS('transform', 'none');
});

test('drag wobble clears after an illegal drop, pointer cancellation and loss of focus', async ({ page }) => {
  const board = await startDragGame(page), start = await squareCenter(board, 'e2');
  const face = board.locator('.piece[data-sq="e2"] .piece-face');
  for (const ending of ['illegal', 'cancel', 'blur']) {
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(start.x + start.size, start.y, { steps: 4 });
    await expect.poll(() => dragAngle(face), { intervals: [16, 32, 50] }).toBeGreaterThan(.3);
    if (ending === 'cancel') await board.dispatchEvent('pointercancel');
    if (ending === 'blur') await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    await page.mouse.up();
    await expect(board.locator('.piece.dragging')).toHaveCount(0);
    await expect(face).toHaveCSS('transform', 'none');
    await expect(board.locator('.piece[data-sq="e2"]')).toHaveAttribute('data-piece', 'wp');
    await expect(board.locator('.piece')).toHaveCount(32);
  }
});

for (const preference of ['reduced', 'simple', 'none', 'classic']) {
  test(`drag wobble respects ${preference} preference`, async ({ page }) => {
    if (preference === 'reduced') await page.emulateMedia({ reducedMotion: 'reduce' });
    const board = await startDragGame(page, preference === 'classic' ? 'classic' : 'moc-may', ['simple', 'none'].includes(preference) ? preference : 'soft');
    const start = await squareCenter(board, 'e2'), end = await squareCenter(board, 'e4');
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(end.x, end.y, { steps: 6 });
    await expect(board.locator('.piece.dragging .piece-face')).toHaveCSS('transform', 'none');
    await page.mouse.up();
    await expect(board.locator('.piece[data-sq="e4"]')).toHaveAttribute('data-piece', 'wp');
    await expect(board).not.toHaveAttribute('data-animating');
  });
}

test('selects a skin, colorway and independent board; persists after reload', async ({ page }, testInfo) => {
  await page.goto('/#/van-co');
  const trigger = page.getByRole('button', { name: 'Giao diện bàn và quân cờ' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Bàn và quân cờ' });
  await dialog.getByRole('button', { name: 'Mộc Mây', exact: true }).click();
  await dialog.getByRole('group', { name: 'Phối màu Mộc Mây' }).getByRole('button', { name: 'Matcha', exact: true }).click();
  await dialog.getByRole('group', { name: 'Màu bàn cờ' }).getByRole('button', { name: 'Đại Dương', exact: true }).click();
  await expect(dialog.getByRole('button', { name: 'Mộc Mây', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-chess-skin', 'moc-may');
  const miniature = page.locator('.mini-board .mp').first();
  await expect(miniature).toHaveCSS('background-image', /moc-may/);
  await page.screenshot({ path: testInfo.outputPath('appearance-picker.png') });
  await dialog.getByRole('button', { name: 'Đóng tùy chỉnh' }).click();
  await expect(trigger).toBeFocused();
  await page.reload();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('kydao:settings')!));
  expect(saved).toMatchObject({ pieceSkin: 'moc-may', piecePalette: 'matcha', boardTheme: 'ocean' });
  await expect(miniature).toHaveCSS('background-image', /moc-may/);
  await expectNoHorizontalOverflow(page);
});

test('previews movement and capture without leaving transient pieces', async ({ page }) => {
  await page.goto('/#/hoc');
  await page.getByRole('button', { name: 'Giao diện bàn và quân cờ' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Mộc Mây', exact: true }).click();
  const board = dialog.locator('.board');
  const play = dialog.getByRole('button', { name: 'Thử chuyển động' });
  await play.click();
  await expect(board.locator('.piece[data-sq="e4"]')).toHaveCount(1);
  await expect(board).not.toHaveAttribute('data-animating');
  await play.click();
  await expect(board.locator('.piece[data-sq="d5"]')).toHaveCount(1);
  await expect(board).not.toHaveAttribute('data-animating');
  await play.click();
  await expect(board.locator('.piece')).toHaveCount(31);
  await expect(board).not.toHaveAttribute('data-animating');
  await expect(board.locator('.chess-capture-ghost')).toHaveCount(0);
  await expect(board.locator('.chess-capture-cloud')).toHaveCount(0);
  await expectNoHorizontalOverflow(page);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('respects reduced motion and keeps xiangqi colors separate', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#/hoc');
  await page.getByRole('button', { name: 'Giao diện bàn và quân cờ' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Mộc Mây', exact: true }).click();
  await dialog.getByRole('group', { name: 'Phối màu Mộc Mây' }).getByRole('button', { name: 'Oải Hương', exact: true }).click();
  await dialog.getByRole('button', { name: 'Thử chuyển động' }).click();
  await expect(dialog.locator('.board')).not.toHaveAttribute('data-animating', 'soft');
  await expect(dialog.locator('.chess-capture-cloud')).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Đóng tùy chỉnh' }).click();
  await page.goto('/#/co-tuong/hoc');
  await page.getByRole('button', { name: 'Đổi màu bàn cờ' }).click();
  await page.goto('/#/hoc');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('kydao:settings')!).boardTheme)).toBe('lavender');
});

test('preserves the legacy xiangqi color before the first chess skin change', async ({ page }) => {
  await page.goto('/#/hoc');
  await page.evaluate(() => localStorage.setItem('kydao:settings', JSON.stringify({ sound: false, theme: 'dark', boardTheme: 'blue', showCoords: true, themeVersion: 2 })));
  await page.reload();
  await page.getByRole('button', { name: 'Giao diện bàn và quân cờ' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Mộc Mây', exact: true }).click();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('kydao:settings')!));
  expect(saved.xqBoardTheme).toBe('blue');
  await page.getByRole('button', { name: 'Đóng tùy chỉnh' }).click();
  await page.goto('/#/co-tuong/hoc');
  await expect(page.locator('html')).toHaveAttribute('data-board', 'blue');
});

test('themes puzzle indicators and landing boards along with the pieces', async ({ page }) => {
  await page.goto('/#/hoc');
  await page.getByRole('button', { name: 'Giao diện bàn và quân cờ' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Mộc Mây', exact: true }).click();
  await dialog.getByRole('group', { name: 'Phối màu Mộc Mây' }).getByRole('button', { name: 'Matcha', exact: true }).click();
  await dialog.getByRole('button', { name: 'Đóng tùy chỉnh' }).click();
  await page.goto('/#/co-the');
  await expect(page.locator('.pc-task img').first()).toHaveAttribute('src', /moc-may/);
  await page.goto('/#/co-vua');
  const landing = page.locator('.ld-root:not(.ld-skeleton)');
  await expect(landing).toBeVisible();
  await expect.poll(() => landing.evaluate(el => getComputedStyle(el).getPropertyValue('--sq-light').trim())).toBe('#E2EDD7');
});

test('cancels in-flight motion when changing only the board color', async ({ page }) => {
  await page.goto('/#/hoc');
  await page.getByRole('button', { name: 'Giao diện bàn và quân cờ' }).click();
  const dialog = page.getByRole('dialog'), board = dialog.locator('.board');
  await dialog.getByRole('button', { name: 'Mộc Mây', exact: true }).click();
  await dialog.getByRole('button', { name: 'Thử chuyển động' }).click();
  await board.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => animation.pause()));
  await expect(board).toHaveAttribute('data-animating', 'soft');
  await dialog.getByRole('group', { name: 'Màu bàn cờ' }).getByRole('button', { name: 'Đại Dương', exact: true }).click();
  await expect(board).not.toHaveAttribute('data-animating');
  expect(await board.evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
});

for (const scenario of [
  { name: 'dragged castling', moves: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'g8f6'], from: 'e1', to: 'g1', code: 'wk', secondary: 'f1', secondaryCode: 'wr', restored: 'h1', drag: true },
  { name: 'en passant', moves: ['e2e4', 'a7a6', 'e4e5', 'd7d5'], from: 'e5', to: 'd6', code: 'wp', secondary: 'd5', secondaryCode: null, restored: 'd5', drag: false },
]) {
  test(`plays and undoes ${scenario.name} with the Mộc Mây renderer`, async ({ page }) => {
    await page.addInitScript(moves => {
      localStorage.setItem('kydao:settings', JSON.stringify({ sound: false, theme: 'dark', themeVersion: 2, pieceSkin: 'moc-may', piecePalette: 'matcha', boardTheme: 'matcha' }));
      localStorage.setItem('kydao:local-game', JSON.stringify({
        setup: { id: 1, startedAt: 1, names: ['An', 'Bình'], time: null, autoFlip: false },
        moves, clocks: null, clockLog: [], ended: null, savedAt: Date.now(),
      }));
    }, scenario.moves);
    await page.goto('/#/luyen-tap');
    await page.getByRole('button', { name: 'Đấu hai người' }).click();
    await page.getByRole('button', { name: 'Tiếp tục', exact: true }).click();
    const board = page.locator('.play .board');
    await board.scrollIntoViewIfNeeded();
    const source = board.locator(`.sq[data-sq="${scenario.from}"]`);
    const target = board.locator(`.sq[data-sq="${scenario.to}"]`);
    if (scenario.drag) {
      const start = (await source.boundingBox())!, end = (await target.boundingBox())!;
      await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
      await page.mouse.down();
      await page.mouse.move(end.x + end.width / 2, end.y + end.height / 2, { steps: 6 });
      await page.mouse.up();
    } else {
      await source.click();
      await target.click();
    }
    await expect(board.locator(`.piece[data-sq="${scenario.to}"]`)).toHaveAttribute('data-piece', scenario.code);
    if (scenario.secondaryCode) await expect(board.locator(`.piece[data-sq="${scenario.secondary}"]`)).toHaveAttribute('data-piece', scenario.secondaryCode);
    else await expect(board.locator(`.piece[data-sq="${scenario.secondary}"]`)).toHaveCount(0);
    await expect(board).not.toHaveAttribute('data-animating');
    await expect(board.locator('.chess-motion-layer > *')).toHaveCount(0);
    await page.getByRole('button', { name: /Đi lại/ }).click();
    await expect(board.locator(`.piece[data-sq="${scenario.from}"]`)).toHaveAttribute('data-piece', scenario.code);
    await expect(board.locator(`.piece[data-sq="${scenario.restored}"]`)).toHaveCount(1);
    await expect(board).not.toHaveAttribute('data-animating');
  });
}
