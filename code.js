import { html } from 'yandom';
import { highlight } from './highlight.js';

async function copy(button, text) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Select text';
  }
  setTimeout(() => (button.textContent = 'Copy'), 1500);
}

export const Code = (text) =>
  html.div({ class: 'c' },
    html.pre({}, ...highlight(text)),
    html.button({ onClick: (e) => copy(e.currentTarget, text) }, 'Copy')
  );
