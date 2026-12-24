import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// WCAG 2.2 AA (docs/product.md#accessibility) on one page of each kind, in both themes.
const pages = ['', 'pt-br/saa-c03/', 'dop-c02/codedeploy/', 'pt-br/saa-c03/kms/', 'aif-c01/flashcards/', 'clf-c02/coverage/', 'search/?q=vpc', 'passed/'];
const wcag = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const schemes = ['dark', 'light'] as const;

for (const path of pages) {
  test(`${path || 'home'} meets WCAG AA`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await page.goto(`./${path}`);
    // axe skips contrast over a background image, so the page grid is off while it looks.
    await page.addStyleTag({ content: '.grid-lines { background-image: none !important; }' });
    const found = async (axe: AxeBuilder) => (await axe.analyze()).violations.flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.target.join(' ')}`));
    expect(await found(new AxeBuilder({ page }).withTags(wcag)), 'dark theme').toEqual([]);
    // Only color changes with the theme. Links with a transition take a frame to repaint.
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    expect(await found(new AxeBuilder({ page }).withRules(['color-contrast'])), 'light theme').toEqual([]);
  });
}

test('the open header menu meets WCAG AA', async ({ page }) => {
  await page.goto('dop-c02/');
  await page.getByRole('button', { name: 'Menu' }).click();
  for (const menu of ['[data-remind]', '[data-transfer]', '[data-lang]']) {
    await page.locator(`${menu} summary`).first().click();
    const { violations } = await new AxeBuilder({ page }).include(menu).withTags(wcag).analyze();
    expect(violations.flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.target.join(' ')}`)), menu).toEqual([]);
  }
});

// axe doesn't measure SVG text, so this reads each drawing as a person does: size on screen, contrast with
// every tint painted under the text, and whether it stays inside its box.
const readDiagrams = (page: Page) =>
  page.evaluate(() => {
    const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    const rgba = (color: string, opacity = 1) => {
      canvas.clearRect(0, 0, 1, 1);
      canvas.fillStyle = color;
      canvas.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
      return { rgb: [r, g, b], a: (a / 255) * opacity };
    };
    const over = (top: { rgb: number[]; a: number }, under: number[]) => under.map((v, i) => top.rgb[i] * top.a + v * (1 - top.a));
    const luminance = (rgb: number[]) => {
      const [r, g, b] = rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const contrast = (a: number[], b: number[]) => {
      const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
      return (x + 0.05) / (y + 0.05);
    };
    // The color under a point of the drawing, with every shape painted before `el`.
    const under = (el: SVGGraphicsElement, x: number, y: number, shapes = 'rect, circle') => {
      let color = rgba(getComputedStyle(el.closest('[data-diagram]')!).backgroundColor).rgb;
      for (const shape of el.ownerSVGElement!.querySelectorAll<SVGGraphicsElement>(shapes)) {
        const b = shape.getBBox();
        if (!(shape.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) || x < b.x || x > b.x + b.width || y < b.y || y > b.y + b.height) continue;
        const style = getComputedStyle(shape);
        color = over(rgba(style.fill, Number(style.fillOpacity)), color);
      }
      return color;
    };
    const outlines = [...document.querySelectorAll<SVGRectElement>('[data-diagram] .group > rect, [data-diagram] .node > rect:first-child')].map((rect) => {
      const box = rect.getBBox();
      const outside = under(rect, box.x - 2, box.y + box.height / 2, 'rect');
      const style = getComputedStyle(rect);
      return { shape: rect.parentElement!.textContent!.trim().slice(0, 40), contrast: contrast(over(rgba(style.stroke, Number(style.strokeOpacity)), outside), outside) };
    });
    const texts = [...document.querySelectorAll<SVGTextElement>('[data-diagram] .canvas text')].map((text) => {
      const svg = text.ownerSVGElement!;
      const box = text.getBBox();
      const behind = under(text, box.x + box.width / 2, box.y + box.height / 2);
      const style = getComputedStyle(text);
      const own = text.closest('.node')?.querySelector('rect')?.getBBox();
      return {
        text: text.textContent!,
        px: parseFloat(style.fontSize) * (svg.getBoundingClientRect().width / svg.viewBox.baseVal.width),
        contrast: contrast(over(rgba(style.fill), behind), behind),
        inside: !own || (box.x >= own.x && box.x + box.width <= own.x + own.width && box.y + box.height <= own.y + own.height + 2),
      };
    });
    return { texts, outlines };
  });

for (const path of ['pt-br/saa-c03/reference-architectures/', 'pt-br/saa-c03/kms/', 'dop-c02/codedeploy/']) {
  test(`diagram text on ${path} is large enough, stands out and stays in its box`, async ({ page }) => {
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      const { texts, outlines } = await readDiagrams(page);
      expect(texts.length).toBeGreaterThan(0);
      expect(texts.filter((t) => t.px < 9.5).map((t) => `${t.text}: ${t.px.toFixed(1)}px`)).toEqual([]);
      expect(texts.filter((t) => t.contrast < 4.5).map((t) => `${t.text}: ${t.contrast.toFixed(2)}:1 (${colorScheme})`)).toEqual([]);
      expect(texts.filter((t) => !t.inside).map((t) => t.text)).toEqual([]);
      expect(outlines.filter((o) => o.contrast < 3).map((o) => `${o.shape}: ${o.contrast.toFixed(2)}:1 (${colorScheme})`)).toEqual([]);
    }
  });
}

test('diagram notes and steps work from the keyboard, and Escape closes them', async ({ page }) => {
  await page.goto('dop-c02/codedeploy/');
  const diagram = page.locator('[data-diagram]').first();
  const note = diagram.getByRole('tooltip');
  const box = diagram.getByRole('button', { name: 'ApplicationStop, previous revision' });
  await box.focus();
  await expect(note).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(note).toBeHidden();
  await page.keyboard.press('Enter');
  await expect(box).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');

  const step = diagram.getByRole('button', { name: 'Highlight step 1' }).first();
  await step.focus();
  await page.keyboard.press('Enter');
  await step.blur();
  await expect(step).toHaveAttribute('aria-pressed', 'true');
  await expect(diagram.locator('.steps li').first()).toHaveClass(/\bhot\b/);
  await page.keyboard.press('Escape');
  await expect(diagram.locator('.steps li').first()).not.toHaveClass(/\bhot\b/);
});

test('the keyboard can skip the menus and scroll a wide table', async ({ page }) => {
  await page.goto('pt-br/saa-c03/s3/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Ir para o conteúdo' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();

  await page.setViewportSize({ width: 400, height: 800 });
  const wide = await page.locator('.article table').evaluateAll((tables) => tables.map((t) => ({ scrolls: t.scrollWidth > t.clientWidth, stop: t.hasAttribute('tabindex'), name: t.getAttribute('aria-label') })));
  expect(wide.some((t) => t.scrolls)).toBe(true);
  expect(wide.filter((t) => t.scrolls !== t.stop || !t.name)).toEqual([]);
});

test('the counts on a certification page say what they count', async ({ page }) => {
  await page.goto('saa-c03/');
  for (const name of ['Topics', 'Flashcards', 'Exam guide items covered']) await expect(page.locator('.stats').getByRole('img', { name, exact: true })).toBeVisible();
});

test('the page fits from phone width to 200% zoom without sideways scroll', async ({ page }) => {
  for (const path of ['pt-br/saa-c03/iam/', 'golden-jacket/', '']) {
    await page.goto(`./${path}`);
    for (const width of [360, 561, 641, 683, 720, 781, 820, 901]) {
      await page.setViewportSize({ width, height: 700 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${path || 'home'} at ${width}px`).toBe(0);
    }
  }
});

test('Escape closes a glossary definition', async ({ page }) => {
  await page.goto('dop-c02/codedeploy/');
  const term = page.locator('.term dfn').first();
  const definition = page.locator('.term-def').first();
  await term.focus();
  await expect(definition).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(definition).toBeHidden();
});

test('a flashcard keeps its answer from screen readers until it flips, and Space still works its buttons', async ({ page }) => {
  await page.goto('dop-c02/flashcards/');
  const [front, back] = [page.locator('[data-front]'), page.locator('[data-back]')];
  await expect(back).toHaveAttribute('inert', '');
  await page.keyboard.press('Space');
  await expect(back).not.toHaveAttribute('inert');
  await expect(front).toHaveAttribute('inert', '');
  await page.locator('[data-grade="good"]').focus();
  await page.keyboard.press('Space');
  await expect.poll(() => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('easyreview:progress:v1') ?? '{}')).length)).toBe(1);
  await expect(back).toHaveAttribute('inert', '');
});

test('after a click on Answer the number keys grade the card', async ({ page }) => {
  await page.goto('dop-c02/flashcards/');
  await page.getByRole('button', { name: 'Answer' }).click();
  await page.keyboard.press('3');
  await expect.poll(() => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('easyreview:progress:v1') ?? '{}')).length)).toBe(1);
  await expect(page.locator('[data-flash]')).toBeFocused();
});

test('the deck keys work after the skip link', async ({ page }) => {
  await page.goto('dop-c02/flashcards/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.locator('[data-back]')).not.toHaveAttribute('inert');
});

test('Space scrolls the notes instead of flipping a card further down the page', async ({ page }) => {
  await page.goto('dop-c02/codedeploy/');
  await page.keyboard.press('Space');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await expect(page.locator('[data-back]')).toHaveAttribute('inert', '');
});
