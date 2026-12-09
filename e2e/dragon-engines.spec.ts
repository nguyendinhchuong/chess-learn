import { test, expect } from '@playwright/test';
import { trackErrors, expectNoHorizontalOverflow } from './helpers';

const variants = [
  { name: 'stockfish', client: '/src/engine/client.ts', board: '/src/engine/board.ts', route: '/#/luyen-tap', move: 'e2e4', mate: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', winning: 'h5f7', asset: '**/stockfish/stockfish-18-lite-single.js' },
  { name: 'pikafish', client: '/src/xiangqi/engine/client.ts', board: '/src/xiangqi/engine/board.ts', route: '/#/co-tuong/luyen-tap', move: 'h2e2', mate: '4k4/R8/1R7/9/9/9/9/9/9/3K5 w - - 0 1', winning: 'b7b9', asset: '**/pikafish/*.part*' },
];

// Heavy NNUE tests run sequentially to measure real engine behaviour without CPU contention.
test.describe.configure({ mode: 'serial' });
for (const variant of variants) {
  test(`${variant.name}: real level-6 engine, history and mate`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    const result = await page.evaluate(async v => {
      const client = await import(v.client);
      const board = await import(v.board);
      const start = performance.now();
      try {
        const reply = await client.requestBotMove(board.START_FEN, [v.move], 6);
        const pos = new board.Position(); pos.make(pos.moveFromUci(v.move));
        const legal = !!pos.moveFromUci(reply?.uci ?? '');
        const mate = await client.requestBotMove(v.mate, [], 6);
        return { reply, legal, mate, ms: performance.now() - start };
      } finally { client.cancelBot(); }
    }, variant);
    expect(result.reply?.engine).toBe(variant.name);
    expect(result.reply?.depth).toBeGreaterThan(0);
    expect(result.legal).toBe(true);
    expect(result.mate?.engine).toBe(variant.name);
    expect(result.mate?.uci).toBe(variant.winning);
    expect(result.ms).toBeLessThan(30_000);
    expect(errors).toEqual([]);
  });

  test(`${variant.name}: cancel a search then start a new one`, async ({ page }) => {
    await page.goto('/');
    const result = await page.evaluate(async v => {
      const client = await import(v.client);
      const board = await import(v.board);
      const old = client.requestBotMove(board.START_FEN, [], 6);
      await new Promise(resolve => setTimeout(resolve, 1000));
      client.cancelBot();
      try {
        return { old: await old, fresh: await client.requestBotMove(v.mate, [], 6) };
      } finally { client.cancelBot(); }
    }, variant);
    expect(result.old).toBeNull();
    expect(result.fresh?.engine).toBe(variant.name);
    expect(result.fresh?.uci).toBe(variant.winning);
  });

  test(`${variant.name}: UI loads engine on demand and plays its opening move`, async ({ page }) => {
    const errors = trackErrors(page);
    const loads: string[] = [];
    page.on('request', request => { if (request.url().includes(`/${variant.name}/`)) loads.push(request.url()); });
    await page.goto(variant.route);
    const strengthLabel = variant.name === 'stockfish' ? 'Toàn lực' : 'Mục tiêu ~2700';
    await expect(page.locator('.bot-card').last()).toContainText(strengthLabel);
    if (variant.name === 'pikafish') expect(loads).toEqual([]);
    await page.locator('.bot-card').last().click();
    await page.locator('.choice', { hasText: 'Đen' }).click();
    await page.getByRole('button', { name: /Bắt đầu ván đấu/ }).click();
    await expect(page.locator('.movelist .mv:not(.empty)')).toHaveCount(1, { timeout: 30_000 });
    await expect(page.locator('.player-strip').filter({ hasText: 'Rồng Thần' })).toContainText(strengthLabel);
    await expect(page.locator('.player-strip').filter({ hasText: 'Rồng Thần' })).not.toContainText('Dự phòng');
    expect(loads.length).toBeGreaterThan(0);
    expect(errors).toEqual([]);
    await expectNoHorizontalOverflow(page);
  });

  test(`${variant.name}: missing assets play through fallback and remove the target rating`, async ({ page }) => {
    await page.route(variant.asset, route => route.abort());
    await page.goto(variant.route);
    await page.locator('.bot-card').last().click();
    await page.locator('.choice', { hasText: 'Đen' }).click();
    await page.getByRole('button', { name: /Bắt đầu ván đấu/ }).click();
    await expect(page.locator('.movelist .mv:not(.empty)')).toHaveCount(1, { timeout: 30_000 });
    const strip = page.locator('.player-strip').filter({ hasText: 'Rồng Thần' });
    await expect(strip).toContainText('sức mạnh giảm');
    await expect(strip).not.toContainText('2700');
    await expect(strip).not.toContainText('Toàn lực');
  });
}

test('Pikafish falls back without cross-origin isolation', async ({ page }) => {
  await page.route('**/*', async route => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    const headers = response.headers();
    delete headers['cross-origin-opener-policy']; delete headers['cross-origin-embedder-policy'];
    await route.fulfill({ response, headers });
  });
  await page.goto('/');
  expect(await page.evaluate(() => crossOriginIsolated)).toBe(false);
  const result = await page.evaluate(async v => {
    const client = await import(v.client); const board = await import(v.board);
    try { return await client.requestBotMove(board.START_FEN, [], 6); }
    finally { client.cancelBot(); }
  }, variants[1]);
  expect(result).toMatchObject({ engine: 'js', fallback: true });
});
