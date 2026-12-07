{
  // Timeline data. Months are 0-based; end:null means "ongoing".
  const items = [
    {g:'study', t:'Yıldız Technical University', s:[2022,9], e:[2026,6], h:'education.html'},
    {g:'work', t:'etcBASE intern', s:[2025,0], e:[2025,1], h:'experience.html#etcbase'},
    {g:'work', t:'Arçelik intern', s:[2025,6], e:[2025,7], h:'experience.html#arcelik'},
    {g:'work', t:'Ziraat Teknoloji, part time', s:[2025,9], e:[2026,7], h:'experience.html'},
    {g:'work', t:'Ziraat Teknoloji', s:[2026,7], e:null, h:'experience.html'},
    {g:'proj', t:'Developer Forum', s:[2024,6], e:[2025,7], h:'projects.html#devforum'},
    {g:'proj', t:'Music Genre Classification', s:[2025,6], e:[2025,6], h:'projects.html#music'},
    {g:'proj', t:'Racing Central', s:[2026,6], e:null, h:'projects.html#racing'},
    {g:'proj', t:'claude-code-local-llm', s:[2026,7], e:[2026,8], h:'projects.html#gateway'},
    {g:'proj', t:'Street Juggle', s:[2026,10], e:null, h:'projects.html#juggle'}
  ];
  const now = new Date();
  const mo = d => d[0]*12 + d[1];
  const nowM = now.getFullYear()*12 + now.getMonth();
  const startY = 2022, endM = Math.max(nowM + 2, (startY+4)*12 + 11);
  const col = {study:'var(--study)', work:'var(--pink)', proj:'var(--teal)'};
  const txt = {study:'var(--bg)', work:'#fff', proj:'var(--onteal)'};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const svg = document.getElementById('tlsvg');
  const box = document.getElementById('tl');
  const draw = () => {
    const W = box.clientWidth; if (!W) return;
    const narrow = W < 520;
    const top = 26, row = narrow ? 28 : 32, barH = narrow ? 20 : 22, padL = 2, padR = 2;
    const H = top + items.length*row + 6;
    const x0 = (startY*12 + 8);
    const x = m => padL + (m - x0) / (endM - x0) * (W - padL - padR);
    const cw = narrow ? 6.6 : 7.2;
    let out = '';
    for (let y = startY + 1; y*12 <= endM; y++) {
      const gx = x(y*12);
      out += `<line x1="${gx}" x2="${gx}" y1="18" y2="${H}" stroke="var(--line)" stroke-width="1"/>`;
      if (gx + 40 < x(nowM + 0.5) - (narrow ? 34 : 44)) out += `<text x="${gx+4}" y="13" fill="var(--soft)">${narrow ? "'" + String(y).slice(2) : y}</text>`;
    }
    const nx = x(nowM + 0.5);
    out += `<line x1="${nx}" x2="${nx}" y1="18" y2="${H}" stroke="var(--pink)" stroke-width="2" stroke-dasharray="3 3"/>`;
    out += `<text x="${nx-4}" y="13" fill="var(--pinkink)" text-anchor="end">Today</text>`;
    items.forEach((it, i) => {
      const s = mo(it.s), e = it.e ? mo(it.e) + 1 : nowM + 1;
      const bx = x(s), bw = Math.max(x(e) - bx, 8), by = top + i*row + (row - barH)/2;
      const tw = it.t.length * cw;
      let lx, anchor = 'start', fill = 'var(--ink)';
      if (bw > tw + 20) { lx = bx + 10; fill = txt[it.g]; }
      else if (bx + bw + 8 + tw < W) lx = bx + bw + 8;
      else { lx = bx - 8; anchor = 'end'; }
      const open = it.e ? '' : `, ongoing`;
      out += `<a href="${esc(it.h)}" aria-label="${esc(it.t + open)}"><title>${esc(it.t + open)}</title>`;
      out += `<rect class="bar" x="${bx}" y="${by}" width="${bw}" height="${barH}" rx="5" fill="${col[it.g]}"/>`;
      if (!it.e) out += `<rect x="${bx+bw-6}" y="${by}" width="6" height="${barH}" rx="2" fill="${col[it.g]}" opacity=".5" transform="translate(6 0)"/>`;
      out += `<text x="${lx}" y="${by + barH/2 + 4.5}" fill="${fill}" text-anchor="${anchor}">${esc(it.t)}</text></a>`;
    });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    svg.innerHTML = out;
  };
  const tlObserver = new ResizeObserver(draw);
  tlObserver.observe(box);
  draw();
}
