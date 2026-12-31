import { html } from 'yandom';

const TOKEN = /(\/\/[^\n]*)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(<\/?[a-zA-Z][\w-]*|\/>)|\b(import|from|export|default|const|let|return|if|else|await|async|new|true|false|null|undefined)\b|\b(\d+)\b|([A-Za-z_$][\w$]*)(?=\()/g;
const TYPES = ['comment', 'string', 'tag', 'keyword', 'number', 'call'];

export const highlight = (code) => {
  const parts = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const [token, ...groups] = match;
    const type = TYPES[groups.findIndex((g) => g !== undefined)];
    if (match.index > last) parts.push(code.slice(last, match.index));
    parts.push(html.span({ class: `tk-${type}` }, token));
    last = match.index + token.length;
  }
  if (last < code.length) parts.push(code.slice(last));
  return parts;
};
