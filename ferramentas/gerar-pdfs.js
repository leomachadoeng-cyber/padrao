// Gera miolos, amostra colorida e capas KDP a partir dos index.html.
// Uso: npm run gerar            (todos os livros)
//      npm run gerar -- festival-das-cores
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');
const { PDFDocument } = require('pdf-lib');

const RAIZ = path.resolve(__dirname, '..');
const LIVROS = {
  'livro-ursinhos': { largura: 8.5, altura: 8.5 },
  'festival-das-cores': { largura: 8.5, altura: 11 },
};
const SAIDA = process.env.SAIDA; // opcional: outra pasta de destino

async function abrir(page, livro) {
  await page.goto(pathToFileURL(path.join(RAIZ, livro, 'index.html')).href);
  await page.waitForFunction(() => window.__book);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
}

(async () => {
  const pedidos = process.argv.slice(2);
  const nomes = pedidos.length ? pedidos : Object.keys(LIVROS);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
  const erros = [];
  page.on('pageerror', e => erros.push(e.message));

  for (const livro of nomes) {
    const cfg = LIVROS[livro];
    if (!cfg) throw new Error('Livro desconhecido: ' + livro);
    const out = SAIDA ? path.join(SAIDA, livro) : path.join(RAIZ, livro, 'pdf');
    fs.mkdirSync(out, { recursive: true });

    await abrir(page, livro);
    for (const [lang, modo, versoBranco] of [['pt', 'color', 1], ['en', 'color', 1], ['es', 'color', 1], ['pt', 'full', 0]]) {
      await page.evaluate(([l, m, v]) => {
        window.__book.reset(); window.__book.setLang(l); window.__book.setMode(m);
        document.querySelectorAll('.blank').forEach(e => e.classList.toggle('blankhide', !v));
      }, [lang, modo, versoBranco]);
      await page.evaluate(() => document.fonts.ready);
      const nome = modo === 'full' ? `amostra-colorida-${lang}.pdf` : `miolo-colorir-${lang}.pdf`;
      await page.pdf({ path: path.join(out, nome), width: cfg.largura + 'in', height: cfg.altura + 'in', printBackground: true, preferCSSPageSize: true });
      console.log(livro, nome);
    }

    for (const lang of ['pt', 'en', 'es']) {
      await abrir(page, livro);
      const [w, h] = await page.evaluate(l => {
        window.__book.setLang(l);
        const svg = document.querySelector('#kdp svg').cloneNode(true);
        svg.querySelectorAll('.gd').forEach(e => e.remove()); // guias não saem no PDF
        const k = window.__book.kdp, w = k.KW / 100, h = k.KH / 100;
        document.body.innerHTML = ''; document.body.appendChild(svg);
        svg.setAttribute('style', `display:block;width:${w}in;height:${h}in`);
        document.body.style.cssText = 'margin:0;background:#fff';
        const st = document.createElement('style');
        st.textContent = `@page{size:${w}in ${h}in;margin:0}`;
        document.head.appendChild(st);
        return [w, h];
      }, lang);
      await page.evaluate(() => document.fonts.ready);
      const bytes = await page.pdf({ width: w + 'in', height: h + 'in', printBackground: true });
      // O navegador arredonda o tamanho: acerta a caixa para a medida exata do KDP.
      const doc = await PDFDocument.load(bytes);
      while (doc.getPageCount() > 1) doc.removePage(1);
      const pg = doc.getPage(0), y = pg.getHeight() - h * 72;
      for (const set of ['setMediaBox', 'setCropBox', 'setTrimBox', 'setBleedBox']) pg[set](0, y, w * 72, h * 72);
      fs.writeFileSync(path.join(out, `capa-kdp-${lang}.pdf`), await doc.save());
      await page.setViewportSize({ width: Math.round(w * 100) + 5, height: Math.round(h * 100) + 5 });
      await page.locator('svg').first().screenshot({ path: path.join(out, `capa-kdp-${lang}.png`) });
      await page.setViewportSize({ width: 1400, height: 1000 });
      console.log(livro, `capa-kdp-${lang}.pdf`, w.toFixed(3), 'x', h.toFixed(3), 'pol');
    }
  }
  await browser.close();
  if (erros.length) { console.error(erros.join('\n')); process.exit(1); }
})();
