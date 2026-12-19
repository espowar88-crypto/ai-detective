// 교사용 수업지도안 PDF 만들기: node topdf.js  (Playwright 필요: NODE_PATH=$(npm root -g))
const { chromium } = require('playwright'); const path = require('path');
const DOCS = { '00-overview': '00_단원개요', 'curriculum-map': '01_교육과정연계표', 'case-01': '1차시_수상한택배문자', 'case-02': '2차시_공짜날개의비밀', 'case-03': '3차시_수상한엄마의전화', 'case-04': '4차시_수상한친구의부탁_수료식', all: '전체' };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [k, name] of Object.entries(DOCS)) {
    await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?doc=' + k); await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(__dirname, 'pdf', `케이스파일_교사용지도안_${name}.pdf`), format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true });
    console.log('pdf', name);
  }
  await p.setViewportSize({ width: 1200, height: 900 }); await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?doc=case-03');
  await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: '/tmp/t3.png', fullPage: false });
  await b.close();
})();
