/* Kaizen Barberhouse - hairstyle quiz. Style facts come from Kaizen's own style cards. */
{
  const LEAD_URL = 'https://script.google.com/macros/s/AKfycbx9w1c_o73KFi7xWjCBBAK0N6zP_9CGGjJhI_23H1555WLd68DOh0kXUAonEKJosQtz6g/exec';
  const BOOK_URL = LEAD_URL;
  const ALL = ['tron', 'vuong', 'dai', 'oval', 'kimcuong', 'traitim'];

  // fh: forehead the style suits ('cao' high, 'thap' low, null either). maint: 1 easy - 3 needs daily styling.
  const STYLES = [
    { id: 'ivy-league', name: 'Ivy League', img: 'images/ivy-league.webp', faces: ALL, fh: null, vibe: ['gon', 'han'], maint: 1,
      facts: ['Phần đỉnh 10–14 cm, hai bên 3 mm, mái nhọn gọn', 'Dễ vuốt, giữ nếp tốt', 'Hợp cả sáu dáng mặt'] },
    { id: 'side-part-ru-dai', name: 'Side part rủ dài', img: 'images/side-part-ru-dai.webp', faces: ALL, fh: null, vibe: ['gon', 'han'], maint: 1,
      facts: ['Phần đỉnh 6–8 cm, hai bên mid fade', 'Vuốt lên dễ dàng, giữ nếp tốt', 'Lịch lãm, hợp nhiều phong cách'] },
    { id: 'under-cut', name: 'Under-cut', img: 'images/under-cut.webp', faces: ['oval', 'tron', 'vuong', 'dai', 'kimcuong'], fh: 'thap', vibe: ['gon', 'catinh'], maint: 2,
      facts: ['Tóc trên 6–8 cm, hai bên cắt ngắn', 'Mát mẻ, gọn gàng', 'Cần sấy vuốt để giữ nếp'] },
    { id: 'side-part-ngan', name: 'Side part ngắn', img: 'images/side-part-ngan.webp', faces: ['oval', 'tron', 'dai', 'vuong', 'kimcuong'], fh: 'thap', vibe: ['gon'], maint: 2,
      facts: ['Tóc 8–10 cm, mái rẽ ngôi tự nhiên', 'Hợp trán thấp, mọi thời tiết', 'Phù hợp đi học, đi làm'] },
    { id: 'layer-textured', name: 'Layer textured', img: 'images/layer-textured.webp', faces: ['oval', 'tron', 'dai', 'vuong', 'kimcuong'], fh: 'thap', vibe: ['han', 'catinh'], maint: 1,
      facts: ['Tóc 8–10 cm, layer tạo độ phồng tự nhiên', 'Dễ chăm, hợp người bận rộn', 'Hợp trán thấp'] },
    { id: 'layer-ngan-textured', name: 'Layer ngắn textured', img: 'images/layer-ngan-textured.webp', faces: ['tron', 'dai', 'oval', 'vuong', 'kimcuong'], fh: null, vibe: ['han', 'gon'], maint: 1, thin: true,
      facts: ['Mái ngang hoặc trên chân mày', 'Texture giúp tóc mỏng trông dày hơn', 'Dễ tạo kiểu, bền nếp'] },
    { id: 'messy-fringe', name: 'Messy fringe', img: 'images/messy-fringe.webp', faces: ['dai', 'oval', 'vuong'], fh: 'cao', vibe: ['han', 'catinh'], maint: 2, curly: true,
      facts: ['Tóc 13–15 cm, uốn nhẹ, mái rơi tự do', 'Hợp trán cao, che khuyết điểm chữ M', 'Kết hợp uốn để vuốt dễ hơn'] },
    { id: 'pixie-mulet', name: 'Pixie mullet', img: 'images/pixie-mulet.webp', faces: ['oval', 'dai', 'vuong', 'kimcuong'], fh: 'cao', vibe: ['catinh', 'han'], maint: 3,
      facts: ['Layer tỉa mỏng 13–15 cm, gáy để dài', 'Hợp trán cao', 'Cần sấy vuốt chăm hơn'] },
    { id: 'textured-mulet', name: 'Textured mullet', img: 'images/textured-mulet.webp', faces: ['oval', 'dai', 'vuong', 'kimcuong'], fh: 'cao', vibe: ['catinh'], maint: 3, curly: true,
      facts: ['Tóc 13–15 cm, layer tỉa mỏng tạo độ bay', 'Hợp trán cao, cá tính', 'Cần sấy vuốt chăm hơn'] }
  ];

  const QUESTIONS = [
    { key: 'face', q: 'Khuôn mặt bạn thuộc dạng nào?', hint: 'Vén tóc ra sau, nhìn gương chính diện.', opts: [
      ['tron', 'Tròn', 'Dài gần bằng rộng, hàm tròn'], ['vuong', 'Vuông / góc cạnh', 'Trán và hàm rộng, góc hàm rõ'],
      ['dai', 'Dài', 'Dài hơn hẳn chiều rộng'], ['oval', 'Trái xoan', 'Cân đối, cằm thon'],
      ['kimcuong', 'Kim cương', 'Gò má rộng, trán và cằm hẹp'], ['unknown', 'Chưa chắc', 'Thợ sẽ xem giúp bạn']] },
    { key: 'forehead', q: 'Trán của bạn?', opts: [
      ['cao', 'Cao / hơi hói chữ M', ''], ['thap', 'Thấp', ''], ['vua', 'Bình thường', '']] },
    { key: 'vibe', q: 'Bạn thích phong cách nào?', opts: [
      ['gon', 'Gọn gàng, lịch sự', 'Đi học, đi làm'], ['han', 'Trẻ trung kiểu Hàn', 'Bồng bềnh, nhẹ nhàng'], ['catinh', 'Cá tính, nổi bật', 'Khác biệt, gây chú ý']] },
    { key: 'time', q: 'Mỗi sáng bạn dành bao lâu cho tóc?', opts: [
      ['1', 'Gần như không', 'Gội xong là đi'], ['2', 'Khoảng 5 phút', 'Sấy và vuốt nhanh'], ['3', 'Thích chăm chút', 'Sấy, vuốt kỹ']] },
    { key: 'hair', q: 'Chất tóc của bạn?', opts: [
      ['day', 'Dày, cứng', ''], ['mong', 'Mỏng, thưa', ''], ['xoan', 'Hơi xoăn / gợn sóng', ''], ['thuong', 'Bình thường', '']] }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const root = $('#quiz');
  if (root) {
    const ans = {};
    let step = 0, ranked = [];

    const score = s => {
      let p = 0;
      if (ans.face === 'unknown') p += 1; else if (s.faces.includes(ans.face)) p += 3; else p -= 3;
      if (ans.forehead === 'cao') p += s.fh === 'cao' ? 2 : (s.fh === 'thap' ? -2 : 0);
      if (ans.forehead === 'thap') p += s.fh === 'thap' ? 2 : (s.fh === 'cao' ? -1 : 0);
      if (s.vibe[0] === ans.vibe) p += 3; else if (s.vibe.includes(ans.vibe)) p += 2;
      const t = +ans.time; if (s.maint > t) p -= 2 * (s.maint - t); else if (s.maint === t) p += 1;
      if (ans.hair === 'mong' && s.thin) p += 2;
      if (ans.hair === 'xoan' && s.curly) p += 2;
      return p;
    };

    const label = (key, v) => { const q = QUESTIONS.find(x => x.key === key); const o = q && q.opts.find(x => x[0] === v); return o ? o[1] : ''; };

    const renderQ = () => {
      const q = QUESTIONS[step];
      root.innerHTML = '';
      const bar = el('div', 'qbar'); const fill = el('i'); fill.style.width = ((step) / QUESTIONS.length * 100) + '%'; bar.appendChild(fill);
      root.appendChild(bar);
      root.appendChild(el('p', 'qstep', 'Câu ' + (step + 1) + ' / ' + QUESTIONS.length));
      root.appendChild(el('h3', 'qtitle', q.q));
      if (q.hint) root.appendChild(el('p', 'qhint', q.hint));
      const grid = el('div', 'qopts');
      q.opts.forEach(([v, t, sub]) => {
        const b = el('button', 'qopt' + (ans[q.key] === v ? ' on' : ''));
        b.type = 'button'; b.appendChild(el('b', null, t)); if (sub) b.appendChild(el('small', null, sub));
        b.onclick = () => { ans[q.key] = v; step++; step < QUESTIONS.length ? renderQ() : renderResult(); root.scrollIntoView({ block: 'start' }); };
        grid.appendChild(b);
      });
      root.appendChild(grid);
      if (step > 0) { const back = el('button', 'qback', '← Quay lại'); back.type = 'button'; back.onclick = () => { step--; renderQ(); }; root.appendChild(back); }
    };

    const renderResult = () => {
      ranked = STYLES.map(s => ({ s, p: score(s) })).sort((a, b) => b.p - a.p).map(x => x.s);
      const best = ranked[0], alts = ranked.slice(1, 3);
      root.innerHTML = '';
      root.appendChild(el('p', 'qstep', 'Kiểu tóc hợp với bạn nhất'));
      const res = el('div', 'qres');
      const fig = el('figure'); const img = el('img'); img.src = best.img; img.alt = 'Kiểu tóc ' + best.name; img.width = 800; img.height = 1000; fig.appendChild(img);
      fig.appendChild(el('figcaption', null, 'Ảnh minh họa (tạo bằng AI)'));
      res.appendChild(fig);
      const info = el('div');
      info.appendChild(el('h3', 'qtitle', best.name));
      const ul = el('ul', 'qfacts'); best.facts.forEach(f => ul.appendChild(el('li', null, f))); info.appendChild(ul);
      info.appendChild(el('p', 'qhint', 'Cũng hợp với bạn:'));
      const altBox = el('div', 'qalts');
      alts.forEach(a => { const d = el('div'); const i = el('img'); i.src = a.img; i.alt = 'Kiểu tóc ' + a.name; i.loading = 'lazy'; d.appendChild(i); d.appendChild(el('span', null, a.name)); altBox.appendChild(d); });
      info.appendChild(altBox);
      info.appendChild(form(best, alts));
      res.appendChild(info);
      root.appendChild(res);
      const again = el('button', 'qback', '↺ Làm lại quiz'); again.type = 'button'; again.onclick = () => { step = 0; Object.keys(ans).forEach(k => delete ans[k]); renderQ(); }; root.appendChild(again);
    };

    const form = (best, alts) => {
      const f = el('form', 'qform');
      f.innerHTML = '<p class="qlead">Để lại tên và Zalo – thợ Kaizen sẽ nhắn tư vấn kiểu <b></b> cho riêng bạn.</p>' +
        '<label>Tên<input name="name" maxlength="60" autocomplete="name" required></label>' +
        '<label>Zalo / Số điện thoại<input name="phone" type="tel" maxlength="14" autocomplete="tel" required placeholder="VD: 0901234567"></label>' +
        '<label class="hp">Website<input name="website" tabindex="-1" autocomplete="off"></label>' +
        '<label class="qcheck"><input type="checkbox" name="consent" required><span>Tôi đồng ý để Kaizen Barberhouse lưu tên, số điện thoại và kết quả quiz để nhắn tư vấn và gửi ưu đãi. Muốn ngừng, chỉ cần nhắn shop.</span></label>' +
        '<button class="btn" type="submit">Nhận tư vấn</button><p class="qerr"></p>' +
        '<p class="qor">hoặc <a href="' + BOOK_URL + '">đặt lịch luôn</a></p>';
      $('b', f).textContent = best.name;
      f.onsubmit = ev => {
        ev.preventDefault();
        const name = f.elements.namedItem('name').value.trim(), phone = f.elements.namedItem('phone').value.replace(/[^\d+]/g, '');
        const err = $('.qerr', f);
        if (!name) { err.textContent = 'Vui lòng nhập tên.'; return; }
        if (!/^(\+?84|0)\d{9}$/.test(phone)) { err.textContent = 'Số điện thoại / Zalo chưa đúng.'; return; }
        if (!f.elements.namedItem('consent').checked) { err.textContent = 'Vui lòng đánh dấu đồng ý để shop liên hệ.'; return; }
        const btn = $('button[type=submit]', f); btn.disabled = true; btn.textContent = 'Đang gửi…'; err.textContent = '';
        const body = { name, phone, consent: true, website: f.elements.namedItem('website').value, style: best.name, others: alts.map(a => a.name).join(', '),
          face: label('face', ans.face), forehead: label('forehead', ans.forehead), vibe: label('vibe', ans.vibe), time: label('time', ans.time), hair: label('hair', ans.hair) };
        fetch(LEAD_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
          .then(() => {
            f.innerHTML = '';
            f.appendChild(el('p', 'qdone', '✓ Đã gửi! Thợ Kaizen sẽ nhắn bạn qua Zalo sớm.'));
            const a = el('a', 'btn', 'Đặt lịch luôn'); a.href = BOOK_URL; f.appendChild(a);
          })
          .catch(() => { btn.disabled = false; btn.textContent = 'Nhận tư vấn'; err.textContent = 'Chưa gửi được, vui lòng thử lại hoặc nhắn Messenger.'; });
      };
      return f;
    };

    renderQ();
  }
}
