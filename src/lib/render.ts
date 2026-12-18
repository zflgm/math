import katex from 'katex';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function mathToHtml(expr: string, display: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode: display,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
    });
  } catch {
    return `<code>${escapeHtml(expr)}</code>`;
  }
}

export function renderInline(input: string): string {
  const tokens: string[] = [];
  let s = input.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_m, d, i) => {
    const html = mathToHtml(d ?? i, Boolean(d));
    tokens.push(html);
    return `\u0000${tokens.length - 1}\u0000`;
  });
  s = escapeHtml(s);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_m, idx) => tokens[Number(idx)]);
  return s;
}

export function renderRich(text: string): string {
  if (!text) return '';
  const lines = text.replace(/\r/g, '').split('\n');
  const out: string[] = [];
  let inList = false;
  const closeList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line === '---') {
      closeList();
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${renderInline(line.replace(/^[-*]\s+/, ''))}</li>`);
      continue;
    }
    closeList();
    if (/^\*\*[^*]+\*\*$/.test(line)) {
      out.push(`<p><strong>${renderInline(line.replace(/\*\*/g, ''))}</strong></p>`);
    } else {
      out.push(`<p>${renderInline(line)}</p>`);
    }
  }
  closeList();
  return out.join('\n');
}

export function extractPitfall(solution: string): string {
  const strict = solution.match(/\*\*易错\*\*[ \u3000]*([^\n]+)/);
  if (strict) return strict[1].trim();
  const m = solution.match(/易错[^\n]*\n?([^\n]*)/);
  if (!m) return '';
  const line = (m[0] || '').replace(/^易错\*{0,2}[ \u3000]*[:：]?[ \u3000]*/, '').trim();
  return line;
}