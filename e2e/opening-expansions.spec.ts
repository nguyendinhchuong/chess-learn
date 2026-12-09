import { expect, test } from '@playwright/test';
import { expectNoHorizontalOverflow, trackErrors } from './helpers';
import { OPENING_EXPANSION_CATALOG, openingExpansionPath } from '../src/data/openingExpansionCatalog';
import { OPENING_EXPANSIONS } from '../src/data/openingExpansions';

test('Hungarian lesson is attached to Italian with exercises for both colors', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/#/khai-cuoc/italian');
  await expect(page.getByRole('link', { name: /Phòng thủ Hungary/ })).toBeVisible();
  await page.getByRole('link', { name: /Phòng thủ Hungary/ }).click();
  await expect(page).toHaveURL(/khai-cuoc\/italian\?bien=italian-hungarian/);
  await expect(page.getByRole('heading', { level: 1, name: /Phòng thủ Hungary/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cách chơi và phòng thủ cho Trắng' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cách chơi và phòng thủ cho Đen' })).toBeVisible();
  const practice = page.getByRole('region', { name: 'Bài tập quyết định thực chiến' });
  await expect(practice.getByRole('button', { name: 'Bài 2', exact: true })).toBeVisible();
  await expect(page.getByText(/Nguồn và cách kiểm chứng|Tài liệu tham khảo|Ngày kiểm chứng/)).toHaveCount(0);
  await expectNoHorizontalOverflow(page);
  expect(errors).toEqual([]);
});

for (const meta of OPENING_EXPANSION_CATALOG) test(`${meta.id}: parent navigation, branches and both-color decisions`, async ({ page }) => {
  const errors = trackErrors(page);
  const study = OPENING_EXPANSIONS.find(s => s.id === meta.id)!;
  await page.goto('/#/khai-cuoc/' + meta.parentId);
  const lessonLink = page.getByRole('region', { name: 'Biến khai cuộc và bài tập' }).getByRole('link');
  await expect(lessonLink).toHaveCount(1);
  await expect(lessonLink).toHaveAttribute('href', '#' + openingExpansionPath(meta));
  await page.getByRole('combobox', { name: 'Chọn diễn biến' }).selectOption('study:' + meta.id);
  await expect(page.getByRole('heading', { level: 1, name: meta.title, exact: true })).toBeVisible();
  await expect(page).toHaveURL(new RegExp('bien=' + meta.id));
  await expect(page.getByRole('heading', { name: 'Cách chơi và phòng thủ cho Trắng' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cách chơi và phòng thủ cho Đen' })).toBeVisible();
  const stage = page.locator('.opening-study-stage');
  for (let i = 0; i < study.lines.length; i++) {
    await page.getByRole('combobox', { name: 'Chọn nhánh khai cuộc' }).selectOption(String(i));
    await expect(stage.getByRole('heading', { name: study.lines[i].title, exact: true })).toBeVisible();
    const counter = await stage.locator('.step-counter').textContent();
    await stage.getByTitle('Đến cuối').click();
    await expect(stage.getByTitle('Tiến (→)')).toBeDisabled();
    await stage.getByRole('button', { name: 'Về vị trí trọng tâm' }).click();
    await expect(stage.locator('.step-counter')).toHaveText(counter!);
  }
  const square = await stage.locator('.squares > div').first().getAttribute('data-sq');
  await page.getByRole('button', { name: /^Xem từ phía/ }).click();
  await expect(stage.locator('.squares > div').first()).not.toHaveAttribute('data-sq', square!);
  const practice = page.getByRole('region', { name: 'Bài tập quyết định thực chiến' });
  for (let i = 0; i < study.exercises.length; i++) {
    const exercise = study.exercises[i];
    await practice.getByRole('button', { name: `Bài ${i + 1}`, exact: true }).click();
    await expect(practice.getByRole('heading', { name: exercise.title, exact: true })).toBeVisible();
    const firstBoardSquare = exercise.fen.split(' ')[1] === 'w' ? 'a8' : 'h1';
    await expect(practice.locator('.squares > div').first()).toHaveAttribute('data-sq', firstBoardSquare);
    await practice.locator('.decision-choices button').nth(exercise.choices.findIndex(c => !c.accepted)).click();
    await expect(practice.getByRole('status')).toContainText('Chưa đáp ứng mục tiêu');
    await practice.getByRole('button', { name: 'Làm lại' }).click();
    await practice.locator('.decision-choices button').nth(exercise.choices.findIndex(c => c.accepted)).click();
    await expect(practice.getByRole('status')).toContainText('Đạt mục tiêu');
    const counter = await stage.locator('.step-counter').textContent();
    await practice.locator('.decision-board').focus();
    await page.keyboard.press('ArrowRight');
    await expect(practice.locator('.step-counter')).toContainText('Nước 1/');
    await expect(stage.locator('.step-counter')).toHaveText(counter!);
    if (await practice.getByTitle('Đến cuối').isEnabled()) await practice.getByTitle('Đến cuối').click();
    await expect(practice.locator('.decision-note')).not.toBeEmpty();
    await expect(practice.getByRole('link', { name: 'Tự chơi tiếp với máy' })).toHaveAttribute('href', /fen=/);
  }
  await expect(practice.getByText('Đã tự chọn đúng: 2/2')).toBeVisible();
  await page.reload();
  await expect(practice.getByText('Đã tự chọn đúng: 2/2')).toBeVisible();
  await expect(practice.getByRole('status')).toHaveCount(0);
  await expect(page.getByText(/Nguồn và cách kiểm chứng|Tài liệu tham khảo|Ngày kiểm chứng/)).toHaveCount(0);
  await expectNoHorizontalOverflow(page);
  await page.getByRole('navigation', { name: 'Khai cuộc liên quan' }).getByRole('link').click();
  await expect(page.getByRole('combobox', { name: 'Chọn diễn biến' })).toHaveValue('main');
  await page.goBack();
  await expect(practice.getByText('Đã tự chọn đúng: 2/2')).toBeVisible();
  expect(errors).toEqual([]);
});

test('unknown or mismatched variation links do not show another opening lesson', async ({ page }) => {
  for (const path of ['/khai-cuoc/italian?bien=missing', '/khai-cuoc/french?bien=italian-hungarian']) {
    await page.goto('/#' + path);
    await expect(page.getByText('Không tìm thấy biến khai cuộc này.')).toBeVisible();
    await expect(page.locator('.decision-practice')).toHaveCount(0);
    await page.getByRole('link', { name: 'Về khai cuộc', exact: true }).click();
    await expect(page.getByRole('combobox', { name: 'Chọn diễn biến' })).toBeVisible();
  }
});

test('browser Back recovers the parent opening after a variation fails to load', async ({ page }) => {
  await page.goto('/#/khai-cuoc/italian');
  await page.route('**/src/data/openingExpansions/italian-hungarian.ts*', route => route.abort('failed'));
  await page.getByRole('link', { name: /Phòng thủ Hungary/ }).click();
  await expect(page.getByRole('heading', { name: 'Ối, trang này gặp sự cố' })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('combobox', { name: 'Chọn diễn biến' })).toBeVisible();
  await expect(page.getByRole('alert')).toHaveCount(0);
});
