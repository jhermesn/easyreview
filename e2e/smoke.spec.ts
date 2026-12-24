import { expect, test, type Page } from '@playwright/test';

// The critical paths a reader takes; unit tests cover the logic behind them.
let errors: string[] = [];
// Reminder, progress transfer, language and theme sit in this menu; on phones the navigation links do too.
const openMenu = (page: Page) => page.getByRole('button', { name: 'Menu', exact: true }).click();
test.beforeEach(({ page }) => {
  errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
});
test.afterEach(() => {
  expect(errors, 'uncaught errors on the page').toEqual([]);
});

test('home links to the first available certification', async ({ page }) => {
  // The 3D hero badge renders on a software GPU in headless Chrome and can stall the click's page swap
  // past the assertion timeout. This test is about the link, so it takes the static badge.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('once');
  await expect(page.getByRole('link', { name: /AWS Skill Builder/ })).toHaveAttribute('href', 'https://skillbuilder.aws/');
  await page.getByRole('link', { name: /^Start / }).click();
  await expect(page).toHaveURL(/\/[a-z]{3}-c\d\d\/?$/);
});

test('a returning reader continues where they left off instead of starting', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('saa-c03/s3/');
  await page.goto('./');
  await expect(page.getByRole('link', { name: /^Start / })).toBeHidden();
  await page.getByRole('link', { name: 'Continue: SAA-C03 · S3' }).click();
  await expect(page).toHaveURL(/\/saa-c03\/s3\/?$/);
});

test('a unit page renders sections, diagrams and doc sources', async ({ page }) => {
  await page.goto('dop-c02/codedeploy/');
  await expect(page.getByRole('heading', { level: 1, name: 'CodeDeploy' })).toBeVisible();
  await expect(page.locator('[data-diagram] svg').first()).toBeAttached();
  await expect(page.locator('a[href^="https://docs.aws.amazon.com/"]').first()).toBeAttached();
});

test('marking a section as known survives a reload', async ({ page }) => {
  await page.goto('dop-c02/codedeploy/');
  await page.getByRole('button', { name: /Mark all as known/ }).click();
  await page.reload();
  await expect(page.locator('[data-known-count]').first()).not.toHaveText(/^0\//);
});

test('a cert ring on home shows the share known inside the ring and turns gold only when complete', async ({ page }) => {
  await page.goto('clf-c02/');
  const ids = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.tiles a[data-known]')].flatMap((a) => a.dataset.known!.split(',')));
  const markKnown = (known: string[]) => page.evaluate((k) => localStorage.setItem('easyreview:known:v1', JSON.stringify(Object.fromEntries(k.map((id) => [id, Date.now()])))), known);
  const ring = page.locator('.ring[data-cert="clf-c02"]');
  await markKnown(ids.slice(0, 40));
  await page.goto('./');
  await expect(ring.locator('[data-known-pct]')).toHaveText(/^\d{1,2}%$/);
  await expect(ring.locator('[data-known-count]')).toHaveText(/^\d+\/\d+$/);
  expect(await ring.evaluate((r) => r.scrollWidth <= r.clientWidth)).toBe(true);
  await expect(ring).not.toHaveClass(/is-gold/);
  await markKnown(ids);
  await page.reload();
  await expect(ring.locator('[data-known-pct]')).toHaveText('100%');
  await expect(ring).toHaveClass(/is-gold/);
});

test('finishing a certification celebrates once, with the exam page, Who passed and sharing', async ({ page }) => {
  await page.goto('pt-br/clf-c02/');
  const card = page.locator('section.celebrate');
  await expect(card).toBeHidden();
  await page.evaluate(() => {
    const ids = [...document.querySelectorAll<HTMLElement>('.tiles a[data-known]')].flatMap((a) => a.dataset.known!.split(','));
    localStorage.setItem('easyreview:known:v1', JSON.stringify(Object.fromEntries(ids.map((id) => [id, Date.now()]))));
  });
  await page.reload();
  const dialog = page.locator('dialog[data-celebrate]');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('link', { name: /Página da prova na AWS/ })).toHaveAttribute('href', /aws\.amazon\.com\/certification\/certified-cloud-practitioner/);
  await expect(dialog.getByRole('link', { name: /Passou\? Adicione-se/ })).toHaveAttribute('href', /CONTRIBUTING\.md#add-yourself/);
  await dialog.locator('[data-share] summary').click();
  const x = new URL((await dialog.getByRole('link', { name: /^X/ }).getAttribute('href'))!);
  expect(x.searchParams.get('text')).toMatch(/^Concluí todos os tópicos da AWS Certified Cloud Practitioner \(CLF-C02\)/);
  await dialog.locator('[data-celebrate-close]').click();
  await expect(dialog).toBeHidden();
  await expect(card).toBeVisible();
  await page.reload();
  await expect(card).toBeVisible();
  await expect(dialog).toBeHidden();
});

test('the study path points to the next topic and keeps the exam-domain view', async ({ page }) => {
  await page.goto('pt-br/clf-c02/');
  const next = page.locator('[data-roadmap-next]');
  await expect(next).toHaveText(/Comece por /);
  const first = page.locator('[data-roadmap-unit]').first();
  await expect(first).toHaveClass(/is-next/);
  await first.click();
  await page.getByRole('button', { name: /Marcar tudo como sabido/ }).click();
  await page.goto('pt-br/clf-c02/');
  await expect(next).toHaveText(/Continue com /);
  await expect(page.locator('[data-roadmap-unit]').first()).toHaveClass(/is-known/);
  await page.getByRole('tab', { name: /Por domínio da prova/ }).click();
  await expect(page.locator('#view-domains')).toBeVisible();
  await expect(page.locator('#view-roadmap')).toBeHidden();
});

test('a finished topic can be shared with its name and link', async ({ page }) => {
  await page.goto('pt-br/clf-c02/iam/');
  const share = page.locator('.unit-done [data-share]');
  await expect(share).toBeHidden();
  await page.getByRole('button', { name: /Marcar tudo como sabido/ }).click();
  await share.locator('summary').click();
  const x = new URL((await share.getByRole('link', { name: /^X/ }).getAttribute('href'))!);
  expect(x.searchParams.get('text')).toMatch(/^Concluí o tópico IAM da AWS Certified Cloud Practitioner \(CLF-C02\)/);
  expect(x.searchParams.get('url')).toMatch(/\/easyreview\/pt-br\/clf-c02\/iam\/$/);
});

test('the share button stays beside "mark all as known" and its menu stays on screen', async ({ page }) => {
  await page.goto('clf-c02/iam/');
  const mark = page.locator('.unit-done [data-known-toggle]');
  await mark.click();
  const share = page.locator('.unit-done [data-share] summary');
  const [a, b] = [(await mark.boundingBox())!, (await share.boundingBox())!];
  expect(Math.abs(a.y + a.height / 2 - (b.y + b.height / 2))).toBeLessThan(4);
  await share.click();
  // The panel shifts on the details toggle event, which fires after the click resolves.
  const panel = page.locator('.unit-done [data-share] .panel');
  await expect.poll(async () => { const b = (await panel.boundingBox())!; return b.x + b.width; }).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test('a section changed after it was marked known asks to be re-read until marked again', async ({ page }) => {
  const id = 'lambda/memory-timeout-and-snapstart';
  await page.goto('dop-c02/');
  await page.evaluate((id) => localStorage.setItem('easyreview:known:v1', JSON.stringify({ [id]: Date.UTC(2026, 10, 1) })), id);
  await page.reload();
  await expect(page.locator('#updated')).toBeVisible();
  await page.locator('#updated a', { hasText: 'Lambda' }).click();
  const note = page.locator(`[data-updated-only="${id}"]`);
  await expect(note).toBeVisible();
  await expect(page.locator(`.toc a[data-known="${id}"]`)).toHaveClass(/is-updated/);
  await page.locator(`[data-known-toggle="${id}"]`).click();
  await expect(note).toBeHidden();
  await expect(page.locator(`.toc a[data-known="${id}"]`)).toHaveClass(/is-known/);
});

test('a flashcard flips and can be graded', async ({ page }) => {
  await page.goto('dop-c02/flashcards/');
  await page.getByRole('button', { name: 'Answer' }).click();
  await page.locator('[data-grade="good"]').click();
  const saved = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('easyreview:progress:v1') ?? '{}')).length);
  expect(saved).toBe(1);
});

test('a flashcard whose answer changed after its last review starts over as new', async ({ page }) => {
  const reviewed = (at: number) => ({ due: at + 30 * 86_400_000, ivl: 30, ease: 2.5, reps: 5, lapses: 0, last: 'ok', at });
  await page.goto('dop-c02/');
  // lambda-061 was revised on 2026-11-19; lambda-001 never was.
  await page.evaluate((p) => localStorage.setItem('easyreview:progress:v1', JSON.stringify(p)), { 'lambda-061': reviewed(Date.UTC(2026, 10, 1)), 'lambda-001': reviewed(Date.UTC(2026, 10, 1)) });
  await page.goto('dop-c02/flashcards/');
  await expect.poll(() => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('easyreview:progress:v1') ?? '{}')))).toEqual(['lambda-001']);
});

test('the Golden Jacket trail shows every section of a unit and shares known marks with the exams', async ({ page }) => {
  const id = 'lambda/versions-and-aliases';
  await page.goto('dop-c02/lambda/');
  const examSections = await page.locator('.toc a[data-known]').count();
  await page.locator(`[data-known-toggle="${id}"]`).click();
  await page.goto('golden-jacket/lambda/');
  expect(await page.locator('.toc a[data-known]').count()).toBeGreaterThanOrEqual(examSections);
  await expect(page.locator(`.toc a[data-known="${id}"]`)).toHaveClass(/is-known/);
});

test('search finds sections', async ({ page }) => {
  await page.goto('search/');
  await page.locator('[data-search]').fill('blue green');
  await expect(page.locator('[data-results] li a').first()).toBeVisible();
});

test('a search result opens in the cert being studied, else in the most advanced cert that has it', async ({ page }) => {
  await page.goto('search/');
  await page.locator('[data-search]').fill('root user');
  const first = page.locator('[data-results] li a').first();
  await expect(first).toHaveAttribute('href', /\/easyreview\/(dop-c02|saa-c03)\//);
  await page.goto('clf-c02/iam/');
  await page.goto('search/');
  await page.locator('[data-search]').fill('root user');
  await expect(first).toHaveAttribute('href', /\/easyreview\/clf-c02\//);
});

test('a topic opened from the study path pages through the path, not the exam guide', async ({ page }) => {
  await page.goto('clf-c02/');
  const roadmap = page.locator('[data-roadmap-unit]');
  const second = (await roadmap.nth(1).getAttribute('href'))!;
  const third = (await roadmap.nth(2).getAttribute('href'))!;
  await roadmap.nth(1).click();
  await expect(page).toHaveURL(new RegExp(second.replace('?', '\\?') + '$'));
  await expect(page.locator('[data-pager="guide"]')).toBeHidden();
  await expect(page.locator('[data-pager="trail"] a').last()).toHaveAttribute('href', third);
});

test('who passed lists people from Credly', async ({ page }) => {
  await page.goto('passed/');
  await expect(page.locator('.person').first()).toBeVisible();
});

test('the star count refreshes from GitHub once per visit and keeps the built count when GitHub fails', async ({ page }) => {
  let calls = 0;
  await page.route('https://api.github.com/repos/**', (route) => {
    calls++;
    return route.fulfill({ json: { stargazers_count: 4321 } });
  });
  await page.goto('./');
  const footerStar = page.locator('footer [data-stars]');
  await expect(footerStar).toContainText('4.3k stars');
  await page.goto('search/');
  await expect(page.locator('footer [data-stars]')).toContainText('4.3k');
  expect(calls).toBe(1);

  // A new tab starts a new session, so it asks GitHub again.
  const offline = await page.context().newPage();
  await offline.route('https://api.github.com/repos/**', (route) => route.abort());
  await offline.goto('./');
  await expect(offline.locator('footer [data-stars-n]')).not.toHaveText('4.3k');
});

test('every header tool is reachable on any screen', async ({ page, isMobile }) => {
  await page.goto('dop-c02/codedeploy/');
  if (isMobile) await openMenu(page);
  await page.getByRole('link', { name: 'Flashcards' }).first().click();
  await expect(page).toHaveURL(/\/dop-c02\/flashcards\/?$/);
});

test('header menus open one at a time and close on Escape', async ({ page, isMobile }) => {
  await page.goto('dop-c02/codedeploy/');
  const remind = page.locator('[data-remind]');
  const transfer = page.locator('[data-transfer]');
  await openMenu(page);
  await remind.locator('summary').click();
  await expect(remind).toHaveAttribute('open', '');
  await transfer.locator('summary').click();
  await expect(transfer).toHaveAttribute('open', '');
  await expect(remind).not.toHaveAttribute('open');
  if (isMobile) {
    // The topics sidebar replaces the menu and its panel.
    await page.locator('[data-menu]').click();
    await expect(page.locator('[data-sidebar]')).toHaveClass(/\bopen\b/);
    await expect(transfer).not.toHaveAttribute('open');
    await expect(page.locator('[data-tools]')).not.toHaveClass(/\bopen\b/);
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-tools]')).toBeHidden();
  await expect(page.locator(isMobile ? '[data-menu]' : '[data-more]')).toBeFocused();
  await expect(transfer).not.toHaveAttribute('open');
  await expect(page.locator('[data-sidebar]')).not.toHaveClass(/\bopen\b/);
});

// Translations run longer than English, so every locale is checked on a narrow phone.
const narrowPages = ['', 'dop-c02/', 'dop-c02/codedeploy/', 'dop-c02/flashcards/', 'dop-c02/coverage/', 'aif-c01/', 'aif-c01/bedrock/', 'aif-c01/coverage/', 'saa-c03/', 'saa-c03/vpc/', 'saa-c03/coverage/', 'search/', 'passed/'];
for (const locale of ['', 'pt-br/']) {
  test(`${locale || 'en/'} pages fit a 320px screen without sideways scroll`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    for (const path of narrowPages) {
      await page.goto(locale + path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${locale}${path} scrolls sideways`).toBe(0);
    }
  });
}

// Sections are shared across certs, so a link to another unit must stay in the cert the reader is studying.
for (const path of ['dop-c02/lambda/', 'clf-c02/ec2/', 'pt-br/dop-c02/lambda/']) {
  test(`unit links on ${path} stay in the page's cert`, async ({ page }) => {
    await page.goto(path);
    const strays = await page.evaluate(() => {
      const certPath = location.pathname.replace(/[^/]+\/$/, '');
      const covered = new Set([...document.querySelectorAll<HTMLAnchorElement>('a:not(.unit-link)')].map((a) => a.pathname).filter((p) => p.startsWith(certPath)));
      return [...document.querySelectorAll<HTMLAnchorElement>('a.unit-link')]
        .filter((a) => covered.has(`${certPath}${a.dataset.unit}`) || covered.has(`${certPath}${a.dataset.unit}/`))
        .filter((a) => !a.pathname.startsWith(certPath))
        .map((a) => a.pathname);
    });
    expect(strays).toEqual([]);
  });
}

test('the Portuguese site renders in Portuguese and switches back to English', async ({ page }) => {
  await page.goto('pt-br/dop-c02/codedeploy/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('button', { name: /Marcar tudo como sabido/ })).toBeVisible();
  await openMenu(page);
  await page.locator('[data-lang] summary').click();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/easyreview\/dop-c02\/codedeploy\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('the theme toggle switches between dark and light themes and persists across navigation', async ({ page, isMobile }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('pt-br/aif-c01/ai-ml-fundamentals/');
  const meta = page.locator('meta[name="color-scheme"]');
  await expect(meta).toHaveAttribute('content', 'light dark');
  const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  await openMenu(page);
  await page.getByRole('button', { name: 'Mudar para o tema claro' }).click();
  await expect(meta).toHaveAttribute('content', 'light');
  const lightBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(lightBg).not.toBe(darkBg);

  // Persists across reload and client-side (ClientRouter) navigation.
  await page.reload();
  await expect(meta).toHaveAttribute('content', 'light');
  if (isMobile) await openMenu(page);
  await page.getByRole('link', { name: 'Flashcards' }).first().click();
  await expect(page).toHaveURL(/\/pt-br\/aif-c01\/flashcards\/?$/);
  await expect(meta).toHaveAttribute('content', 'light');

  // Toggling back to match the OS scheme clears the stored override.
  await openMenu(page);
  await page.getByRole('button', { name: 'Mudar para o tema escuro' }).click();
  await expect(meta).toHaveAttribute('content', 'light dark');
  expect(await page.evaluate(() => localStorage.getItem('easyreview:theme:v1'))).toBeNull();
});

test('transfer panel shows a scannable QR code and imports progress from a #import= link', async ({ page }) => {
  await page.goto('pt-br/aif-c01/ai-ml-fundamentals/');
  await page.getByRole('button', { name: /Marcar tudo como sabido/ }).click();

  await openMenu(page);
  await page.locator('[data-transfer] summary').click();
  await page.locator('[data-transfer-qr]').click();
  await expect(page.locator('[data-transfer-qr-art] svg')).toBeVisible();

  const code = await page.evaluate(async () => {
    const raw = JSON.stringify({ known: { 'ai-ml-fundamentals/ai-ml-and-deep-learning': 1000 } });
    const stream = new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    let bin = '';
    for (const b of bytes) bin += String.fromCharCode(b);
    return 'ER1.' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  });

  // Keep a separate local topic so we verify non-destructive merge.
  await page.evaluate(() => localStorage.setItem('easyreview:known:v1', JSON.stringify({ 'bedrock/guardrails': 500 })));
  await page.goto(`pt-br/aif-c01/#import=${code}`);

  const dialog = page.locator('[data-import-dialog]');
  await expect(dialog).toBeVisible();
  await expect(page).not.toHaveURL(/#import=/);
  await dialog.locator('[data-import-merge]').click();
  await page.waitForLoadState('networkidle');

  const known = await page.evaluate(() => JSON.parse(localStorage.getItem('easyreview:known:v1') ?? '{}'));
  expect(known['ai-ml-fundamentals/ai-ml-and-deep-learning']).toBe(1000);
  expect(known['bedrock/guardrails']).toBe(500);
});

test('pages already opened work offline and the others say so in the reader language', async ({ page, context }) => {
  const saved = (path: string) =>
    expect.poll(() => page.evaluate(async (p) => !!(await caches.match(new URL(p, location.origin).href)), `/easyreview/${path}`)).toBe(true);

  await page.goto('pt-br/clf-c02/');
  await saved('pt-br/clf-c02/'); // the first visit, before the worker controlled the page
  await saved('pt-br/offline/');
  await page.locator('main a[href$="/pt-br/clf-c02/s3"]').first().dispatchEvent('click');
  await expect(page.locator('h1')).toContainText('S3');
  await saved('pt-br/clf-c02/s3/');

  await context.setOffline(true);
  await page.goto('pt-br/clf-c02/s3/');
  await expect(page.locator('h1')).toContainText('S3');
  await page.goto('pt-br/saa-c03/kms/');
  await expect(page.getByRole('heading', { name: 'Você está sem conexão' })).toBeVisible();
});

test('turning the reminder on saves the notification text where the worker reads it, in the reader language', async ({ page }) => {
  // Browsers only allow this for an installed app, so the permission and the schedule are simulated.
  await page.addInitScript(() => {
    navigator.permissions.query = async () => ({ state: 'granted' }) as PermissionStatus;
    Object.defineProperty(Notification, 'permission', { get: () => 'granted' });
    Notification.requestPermission = async () => 'granted';
    const tags = new Set<string>();
    Object.defineProperty(ServiceWorkerRegistration.prototype, 'periodicSync', {
      value: { register: async (t: string) => void tags.add(t), unregister: async (t: string) => void tags.delete(t), getTags: async () => [...tags] },
    });
  });
  await page.goto('pt-br/clf-c02/');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.locator('[data-remind] summary').click();
  await page.locator('[data-remind-notify]').click();
  await expect(page.locator('[data-remind-notify-label]')).toHaveText('Notificações ativas (desativar)');

  const text = await page.evaluate(async () => (await caches.match(new URL('/easyreview/reminder-text', location.origin).href))?.json());
  expect(text).toMatchObject({ title: 'Hora de uma revisão rápida', url: expect.stringMatching(/\/easyreview\/pt-br\/?$/) });
});
