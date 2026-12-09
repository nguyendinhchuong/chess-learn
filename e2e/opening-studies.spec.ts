import { expect, test } from '@playwright/test';
import { expectNoHorizontalOverflow, trackErrors } from './helpers';
import { OPENING_STUDY_CATALOG } from '../src/data/openingStudyCatalog';
import { OPENING_STUDIES } from '../src/data/openingStudies';

test('opening studies can be discovered and practiced from their parent opening', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/#/khai-cuoc');
  await expect(page.getByRole('link', { name: /Alien Gambit/ })).toBeVisible();
  await page.getByRole('link', { name: /Alien Gambit/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Alien Gambit' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cách chơi và phòng thủ cho Trắng' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cách chơi và phòng thủ cho Đen' })).toBeVisible();
  const practice = page.getByRole('region', { name: 'Bài tập quyết định thực chiến' });
  await practice.getByRole('button', { name: 'Xem lời giải' }).click();
  await expect(practice.getByRole('status')).toContainText('Đang xem lời giải');
  await practice.getByTitle('Tiến (→)').click();
  await expect(practice.locator('.step-counter')).toContainText('Nước 1/');
  await expect(practice.getByRole('link', { name: 'Tự chơi tiếp với máy' })).toHaveAttribute('href', /fen=/);
  await practice.getByRole('button', { name: 'Bài 2' }).click();
  await expect(practice.getByRole('status')).toHaveCount(0);
  await expect(page.getByText('Nguồn và cách kiểm chứng')).toHaveCount(0);
  await expect(page.getByText('Tài liệu tham khảo')).toHaveCount(0);
  await expectNoHorizontalOverflow(page);
  await page.goto('/#/khai-cuoc/caro-kann');
  await expect(page.getByRole('link', { name: /Alien Gambit/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Martian Gambit/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('opening study cards respect the side filter', async ({ page }) => {
  await page.goto('/#/khai-cuoc');
  const cards = page.getByRole('region', { name: 'Chuyên đề khai cuộc thực chiến' }).getByRole('link');
  await expect(cards).toHaveCount(8);
  await page.getByRole('button', { name: '⬛ Cho bên Đen', exact: true }).click();
  await expect(cards).toHaveCount(2);
  await expect(cards.filter({ hasText: 'Stafford' })).toHaveCount(1);
  await page.getByRole('button', { name: '⬜ Cho bên Trắng', exact: true }).click();
  await expect(cards).toHaveCount(6);
});

test('short desktop windows keep all lesson actions inside the panel', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 480 });
  await page.goto('/#/khai-cuoc/alien-gambit');
  const panel = page.locator('.opening-study-stage .stage-panel');
  const actions = panel.locator(':scope > .btn-row');
  await expect(actions).toBeVisible();
  const panelBox = (await panel.boundingBox())!;
  const actionBox = (await actions.boundingBox())!;
  const knowledgeBox = (await page.locator('.opening-study .knowledge').boundingBox())!;
  expect(actionBox.y + actionBox.height).toBeLessThanOrEqual(panelBox.y + panelBox.height);
  expect(knowledgeBox.y).toBeGreaterThanOrEqual(actionBox.y + actionBox.height);
});

for (const meta of OPENING_STUDY_CATALOG) test(`${meta.title}: branches, both colors and all exercise scenarios`, async ({ page }) => {
  const errors = trackErrors(page);
  const study = OPENING_STUDIES.find(s => s.id === meta.id)!;
  await page.goto('/#/khai-cuoc/' + meta.id);
  await expect(page.getByRole('heading', { level: 1, name: meta.title })).toBeVisible();
  const stage = page.locator('.opening-study-stage');
  for (let i = 0; i < study.lines.length; i++) {
    await page.getByRole('combobox', { name: 'Chọn nhánh khai cuộc' }).selectOption(String(i));
    await expect(stage.getByRole('heading', { name: study.lines[i].title })).toBeVisible();
    const initial = await stage.locator('.step-counter').textContent();
    await stage.getByTitle('Đến cuối').click();
    await expect(stage.getByTitle('Tiến (→)')).toBeDisabled();
    await stage.getByRole('button', { name: 'Về vị trí trọng tâm' }).click();
    await expect(stage.locator('.step-counter')).toHaveText(initial!);
  }
  const firstSquare = await stage.locator('.squares > div').first().getAttribute('data-sq');
  await page.getByRole('button', { name: /^Xem từ phía/ }).click();
  await expect(stage.locator('.squares > div').first()).not.toHaveAttribute('data-sq', firstSquare!);
  const practice = page.getByRole('region', { name: 'Bài tập quyết định thực chiến' });
  for (let i = 0; i < study.exercises.length; i++) {
    const exercise = study.exercises[i];
    await practice.getByRole('button', { name: `Bài ${i + 1}`, exact: true }).click();
    await expect(practice.getByRole('heading', { name: exercise.title })).toBeVisible();
    await expect(practice.getByRole('status')).toHaveCount(0);
    const correct = exercise.choices.findIndex(choice => choice.accepted);
    const rejected = exercise.choices.findIndex(choice => !choice.accepted);
    if (rejected >= 0) {
      await practice.locator('.decision-choices button').nth(rejected).click();
      await expect(practice.getByRole('status')).toContainText('Chưa đáp ứng mục tiêu');
      await practice.getByRole('button', { name: 'Làm lại' }).click();
    }
    await practice.locator('.decision-choices button').nth(correct).click();
    await expect(practice.getByRole('status')).toContainText('Đạt mục tiêu');
    const lessonCounter = await stage.locator('.step-counter').textContent();
    await practice.locator('.decision-board').focus();
    await page.keyboard.press('ArrowRight');
    await expect(practice.locator('.step-counter')).toContainText('Nước 1/');
    await expect(stage.locator('.step-counter')).toHaveText(lessonCounter!);
    const endButton = practice.getByTitle('Đến cuối');
    if (await endButton.isEnabled()) await endButton.click();
    await expect(endButton).toBeDisabled();
    await expect(practice.locator('.decision-note')).not.toBeEmpty();
  }
  await expect(practice.getByText('Đã tự chọn đúng: 3/3')).toBeVisible();
  await page.reload();
  await expect(practice.getByText('Đã tự chọn đúng: 3/3')).toBeVisible();
  await expect(practice.getByRole('status')).toHaveCount(0);
  await expect(page.getByText(/Nguồn và cách kiểm chứng|Tài liệu tham khảo|Ngày kiểm chứng/)).toHaveCount(0);
  await expectNoHorizontalOverflow(page);
  expect(errors).toEqual([]);
});
