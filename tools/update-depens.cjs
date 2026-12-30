const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const file = name => path.join(__dirname, '..', name);
const read = name => fs.readFileSync(file(name), 'utf8').replace(/\r\n/g, '\n');
const section = read('README.md').split(/^## Прямые зависимости\s*$/m)[1]?.split(/^## /m)[0].trim();
const parts = section?.match(/^([\s\S]*?)\s*```mermaid\n([\s\S]+?)\n```\s*([\s\S]*)$/);
if (!parts) throw new Error('В README.md не найдена схема прямых зависимостей');
const [, legend, source, note] = parts;

const html = read('depens.html');
const block = /<!-- depens:start -->\n([\s\S]*?)\n<!-- depens:end -->/;
const previous = html.match(block)?.[1];
if (!previous) throw new Error('В depens.html не найден блок схемы');
const digest = svg => createHash('sha256').update(section + '\n' + svg).digest('hex');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

async function render() {
  const { chromium } = require('playwright-core');
  const js = process.env.MERMAID_JS || path.join(path.dirname(require.resolve('mermaid')), 'mermaid.min.js');
  const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
  const browser = await chromium.launch({
    executablePath: process.env.BROWSER_PATH || (fs.existsSync(edge) ? edge : undefined)
  });
  try {
    const page = await browser.newPage();
    await page.addScriptTag({ path: js });
    return await page.evaluate(async graph => {
      mermaid.initialize({
        startOnLoad: false, securityLevel: 'strict', deterministicIds: true, htmlLabels: false,
        theme: 'base', themeVariables: { fontFamily: 'Segoe UI', fontSize: '15px' },
        flowchart: { useMaxWidth: false, nodeSpacing: 46, rankSpacing: 140, padding: 14, wrappingWidth: 320 }
      });
      const { svg } = await mermaid.render('depmap', graph);
      document.body.innerHTML = svg;
      const root = document.querySelector('svg');
      const box = root.viewBox.baseVal;
      const size = [Math.ceil(box.width) + 52, Math.ceil(box.height) + 52];
      const output = [`<g id="drawing" transform="translate(${26 - box.x} ${26 - box.y})">`];
      const nodes = new Map();
      for (const n of root.querySelectorAll('g.node')) {
        const id = n.id.match(/flowchart-(.+)-\d+$/)?.[1];
        if (!id || nodes.has(id)) throw new Error('Некорректный узел ' + n.id);
        nodes.set(id, n);
      }

      // Сохраняем геометрию Mermaid. Для просмотра с диска достаточно обычного SVG.
      const edges = new Map();
      for (const line of root.querySelectorAll('path.flowchart-link')) {
        const id = line.dataset.id;
        const [, from, to] = id.match(/^L_([A-Za-z0-9]+)_([A-Za-z0-9]+)_\d+$/) || [];
        if (!nodes.has(from) || !nodes.has(to)) throw new Error('Не удалось определить концы связи ' + id);
        const attrs = `data-from="${from}" data-to="${to}"`;
        edges.set(id, { attrs, line });
        const type = line.classList.contains('edge-pattern-dotted') ? 'optional' : 'required';
        output.push(`<path class="edge ${type}" ${attrs} d="${line.getAttribute('d')}"/>`);
      }

      const position = el => el.transform.baseVal.consolidate().matrix;
      const occupied = [...nodes.values()].map(n => {
        const { e: x, f: y } = position(n);
        const { width: w, height: h } = n.getBBox();
        return { x, y, w, h };
      });

      function label(el, attrs, w, h, line) {
        let { e, f } = position(el);
        if (line) {
          // Если надписи пересеклись, ищем ближайшее свободное место на той же стрелке.
          const free = (x, y) => occupied.every(b =>
            Math.abs(b.x - x) >= (b.w + w) / 2 + 3 || Math.abs(b.y - y) >= (b.h + h) / 2 + 3);
          const half = line.getTotalLength() / 2;
          for (let d = 0; !free(e, f) && d < half; d += 4) {
            for (const distance of [half + d, half - d]) {
              const { x, y } = line.getPointAtLength(distance);
              if (free(x, y)) { e = x; f = y; break; }
            }
          }
          if (!free(e, f)) throw new Error('Пересечение подписей у ' + line.dataset.id);
          occupied.push({ x: e, y: f, w, h });
        }
        const rows = [...el.querySelectorAll('tspan.row')];
        if (!rows.length) throw new Error('У элемента нет подписи ' + attrs);
        const text = rows.map((row, i) => {
          const t = document.createElementNS(root.namespaceURI, 'text');
          t.setAttribute('y', (i - (rows.length - 1) / 2) * 17 + 5);
          t.textContent = row.textContent.trim();
          return t.outerHTML;
        }).join('');
        output.push(`<g ${attrs} transform="translate(${e.toFixed(2)} ${f.toFixed(2)})">` +
          `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="6"/>${text}</g>`);
      }
      for (const el of root.querySelectorAll('g.edgeLabel')) {
        if (!el.textContent.trim()) continue;
        const edge = edges.get(el.querySelector('.label').dataset.id);
        if (!edge) throw new Error('Подпись без связи');
        const rect = el.querySelector('rect.background');
        label(el, `class="label" ${edge.attrs}`, Math.ceil(rect.width.baseVal.value) + 4,
          Math.ceil(rect.height.baseVal.value), edge.line);
      }
      for (const [id, el] of nodes) {
        const rect = el.querySelector('rect');
        const type = el.classList.contains('spark') ? 'spark' : 'external';
        const style = `--bg:${rect.style.fill};--border:${rect.style.stroke};--fg:${el.querySelector('text').style.fill}`;
        label(el, `class="node ${type}" data-node="${id}" tabindex="0" role="button" style="${style}"`,
          Math.ceil(rect.width.baseVal.value), Math.ceil(rect.height.baseVal.value));
      }
      output.push('</g>');
      return { size: size.join(' '), drawing: output.join('\n') };
    }, source);
  } finally {
    await browser.close();
  }
}

async function update() {
  if (process.argv.includes('--check')) {
    const svg = previous.slice(previous.indexOf('\n') + 1);
    if (previous !== `<!-- sha256 ${digest(svg)} -->\n${svg}`) {
      throw new Error('Схема устарела. Запустите node tools/update-depens.cjs');
    }
    console.log('Схема в depens.html соответствует README.md');
    return;
  }
  const { size, drawing } = await render();
  const svg = `<svg id="map" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size}" role="group" aria-labelledby="graphTitle">
<title id="graphTitle">Прямые зависимости модов Spark108</title>
<desc>${escape(legend)}</desc>
<defs><marker id="arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#536e89"/></marker></defs>
${drawing}
</svg>
<template id="note">${escape(note)}</template>`;
  const next = `<!-- depens:start -->\n<!-- sha256 ${digest(svg)} -->\n${svg}\n<!-- depens:end -->`;
  fs.writeFileSync(file('depens.html'), html.replace(block, () => next));
  console.log('Обновлена схема в depens.html');
}

update().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
