import { LIBRARY_CSS } from './site';
import { TINTS } from './home';

const block = (theme: 'light' | 'dark') => {
  const body = LIBRARY_CSS.match(new RegExp(`\\[data-theme="${theme}"\\]\\s*\\{([^}]*)\\}`))?.[1] ?? '';
  return Object.fromEntries([...body.matchAll(/(--k-[\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()]));
};

const LIGHT = block('light');
const DARK = block('dark');

export interface ColorToken {
  token: string;
  utility: string;
  use: string;
  light: string;
  dark: string;
}

const USES: [name: string, use: string][] = [
  ['housing', 'The page, panels and tables.'],
  ['housing-up', 'Hover fills and the top of raised parts.'],
  ['housing-down', 'Fields, tracks and wells.'],
  ['ink', 'Body text.'],
  ['ink-2', 'Secondary text.'],
  ['ink-3', 'Placeholders.'],
  ['lcd', 'The LCD glass.'],
  ['lcd-ink', 'Figures on the LCD.'],
  ['lcd-dim', 'Labels and units on the LCD.'],
  ['signal', 'The one primary action in a view.'],
  ['signal-ink', 'Text on signal orange.'],
  ['signal-text', 'Orange text on the plain surface.'],
  ['go', 'Confirm actions.'],
  ['go-ink', 'Text on green.'],
  ['danger', 'Error text.'],
  ['warn', 'Warning text.'],
  ['ok', 'Success text.'],
];

export const COLOR_TOKENS: ColorToken[] = USES.map(([name, use]) => ({
  token: `--k-${name}`,
  utility: name,
  use,
  light: LIGHT[`--k-${name}`],
  dark: DARK[`--k-${name}`],
}));

const LCD_VARS = ['--k-lcd', '--k-lcd-ink', '--k-lcd-dim'];
const decls = (values: string[]) => LCD_VARS.map((v, i) => `  ${v}: ${values[i]};`).join('\n');

export const LCD_TINTS = TINTS.map(({ name, label, light, dark }) => ({
  name,
  label,
  css: `:root,\n[data-theme="light"] {\n${decls(light)}\n}\n[data-theme="dark"] {\n${decls(dark)}\n}`,
  style: { light: LCD_VARS.map((v, i) => `${v}:${light[i]}`).join(';'), dark: LCD_VARS.map((v, i) => `${v}:${dark[i]}`).join(';') },
}));

export const THEME_HTML = `<html data-theme="dark">
  <body>
    <section data-theme="light" class="bg-housing text-ink">…</section>
  </body>
</html>`;

export const DEPTH_HTML = `<section class="depth-soft">…</section>
<section class="depth-deep">…</section>
<section style="--k-depth: 1.3">…</section>`;

export const SIGNAL_CSS = `:root,
[data-theme="light"] {
  --k-signal: #1f5f8b;
  --k-signal-up: #2a6f9e;
  --k-signal-text: #174a6d;
}
[data-theme="dark"] {
  --k-signal: #1f5f8b;
  --k-signal-up: #2a6f9e;
  --k-signal-text: #8cc4ea;
}`;
