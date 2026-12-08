import { expect, test, type Page } from '@playwright/test';
import { expectNoHorizontalOverflow } from './helpers';

const errors = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const messages: string[] = [];
  errors.set(page, messages);
  page.on('pageerror', error => messages.push(error.message));
});
test.afterEach(({ page }) => { expect(errors.get(page)).toEqual([]); });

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
  await expect(page.locator('.ld-root')).toBeVisible();
  expect(await page.locator('.ld-root').evaluate(el => getComputedStyle(el).getPropertyValue('--sq-light').trim())).toBe('#E2EDD7');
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
