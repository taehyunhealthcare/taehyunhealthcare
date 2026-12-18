/* =====================================================================
   ACCUMEDI — app.js  (데이터는 data.js 에서 불러옵니다)
   ===================================================================== */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 제품 사진의 배경색(모서리 색)을 읽어 사진 주변 여백을 같은 색으로 채웁니다.
     → 사진 비율이 칸과 달라도 사진과 칸이 하나로 이어져 보입니다. 모서리 색이 제각각이면 흰색 유지. */
  function matchPhotoBg(img) {
    try {
      if (!img.naturalWidth) return;
      const S = 24, cv = document.createElement('canvas'); cv.width = cv.height = S;
      const cx = cv.getContext('2d', { willReadFrequently: true });
      cx.drawImage(img, 0, 0, S, S);
      const pts = [[0, 0], [S - 4, 0], [0, S - 4], [S - 4, S - 4]];
      const avg = pts.map(([x, y]) => {
        const d = cx.getImageData(x, y, 4, 4).data; let r = 0, g = 0, b = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
        return [r / n, g / n, b / n];
      });
      const spread = [0, 1, 2].map(k => Math.max(...avg.map(a => a[k])) - Math.min(...avg.map(a => a[k])));
      if (Math.max(...spread) > 28) { img.style.backgroundColor = ''; return; }
      const m = [0, 1, 2].map(k => Math.round(avg.reduce((s, a) => s + a[k], 0) / 4));
      img.style.backgroundColor = `rgb(${m[0]}, ${m[1]}, ${m[2]})`;
    } catch (e) { /* 캔버스를 못 쓰는 환경(file:// 등)에서는 흰 배경 그대로 */ }
  }
  const PHOTO_SEL = '.pd-gallery .main img';
  document.addEventListener('load', e => { if (e.target.matches && e.target.matches(PHOTO_SEL)) matchPhotoBg(e.target); }, true);
  document.querySelectorAll(PHOTO_SEL).forEach(i => { if (i.complete) matchPhotoBg(i); });
  const catById = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
  const prodById = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

  /* ---------- 깨진 이미지 처리 ---------- */
  document.addEventListener('error', e => {
    if (e.target && e.target.tagName === 'IMG') e.target.classList.add('img-broken');
  }, true);

  /* ---------- 토스트 ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 4200);
  }

  /* ---------- 다이얼로그 공통 ---------- */
  function openDialog(d) {
    if (!d.open) d.showModal();
    document.body.classList.add('modal-open');
  }
  $$('dialog').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => {
      if (!$$('dialog[open]').length) document.body.classList.remove('modal-open');
    });
    $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
  });

  /* ---------- 헤더 / 내비게이션 ---------- */
  const header = $('#siteHeader');
  const floaters = $('#floaters');
  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 8);
    floaters.classList.toggle('show', scrollY > 400);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('#burger');
  const nav = $('#nav');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }
  function closeSubs() {
    $$('.has-sub.open').forEach(li => { li.classList.remove('open'); li.firstElementChild.setAttribute('aria-expanded', 'false'); });
  }
  burger.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  $('#scrim').addEventListener('click', () => setNav(false));
  $$('.has-sub > .menu-link').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    const li = btn.parentElement;
    const willOpen = !li.classList.contains('open');
    closeSubs();
    li.classList.toggle('open', willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
  }));
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) { closeSubs(); setNav(false); document.activeElement?.blur(); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.has-sub')) closeSubs(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeSubs(); setNav(false); } });

  /* ---------- 위 / 아래 스크롤 ---------- */
  $('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  $('#toBottom').addEventListener('click', () => scrollTo({ top: document.documentElement.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------- 스크롤 등장 효과 ---------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }), { threshold: .12, rootMargin: '0px 0px -40px 0px' })
    : null;
  function observeReveal(root = document) {
    $$('.reveal:not(.in)', root).forEach(el => io ? io.observe(el) : el.classList.add('in'));
  }

  /* ---------- 제품 목록 ---------- */
  const catTabs = $('#catTabs');
  const grid = $('#productGrid');
  const catIntro = $('#catIntro');
  let currentCat = 'all';

  function renderCatTabs() {
    const all = [{ id: 'all', name: '전체', icon: 'fa-border-all', count: PRODUCTS.length }]
      .concat(CATEGORIES.map(c => ({ ...c, count: PRODUCTS.filter(p => p.cat === c.id).length })));
    catTabs.innerHTML = all.map(c => `
      <button type="button" role="tab" data-cat-tab="${c.id}" class="${c.id === currentCat ? 'on' : ''}" aria-selected="${c.id === currentCat}">
        <i class="fa-solid ${c.icon}"></i> ${esc(c.name)} <em>${c.count}</em>
      </button>`).join('');
  }

  function renderProducts() {
    const list = PRODUCTS.filter(p => currentCat === 'all' || p.cat === currentCat);
    const c = catById[currentCat];
    catIntro.innerHTML = c ? `<b>${esc(c.name)}</b> ${esc(c.ko)} — ${esc(c.blurb)}` : '';
    grid.innerHTML = list.map(p => `
      <button type="button" class="p-card reveal" data-product="${p.id}" aria-label="${esc(p.title)} 자세히 보기">
        <div class="p-info">
          ${p.pending ? '<span class="badge">허가 등록중</span>' : ''}
          <span class="p-cat">${esc(catById[p.cat].name)}</span>
          <h3>${esc(p.model)}</h3>
          <p>${esc(p.label)}</p>
          <span class="p-go">자세히 보기 <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </button>`).join('');
    observeReveal(grid);
  }

  function setCategory(id) {
    currentCat = (id === 'all' || catById[id]) ? id : 'all';
    renderCatTabs();
    renderProducts();
  }
  catTabs.addEventListener('click', e => {
    const b = e.target.closest('[data-cat-tab]');
    if (b) setCategory(b.dataset.catTab);
  });
  grid.addEventListener('click', e => {
    const card = e.target.closest('[data-product]');
    if (card) openProduct(card.dataset.product);
  });

  /* ---------- 제품 상세 ---------- */
  const productDialog = $('#productDialog');
  const productBody = $('#productBody');
  const buyDialog = $('#buyDialog');
  let activeProduct = null;

  function openProduct(id) {
    const p = prodById[id];
    if (!p) return;
    activeProduct = p;
    const c = catById[p.cat];

    productBody.innerHTML = `
      <div class="pd">
        <div class="pd-gallery">
          <div class="main"><img id="pdMain" src="${esc(p.images[0])}" alt="${esc(p.title)}"></div>
          <div class="thumbs">
            ${p.images.map((src, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-thumb="${esc(src)}" aria-label="제품 이미지 ${i + 1}"><img src="${esc(src)}" alt="미리보기 ${i + 1}"></button>`).join('')}
          </div>
        </div>
        <div class="pd-info">
          <span class="p-cat">${esc(c.name)} · ${esc(c.ko)}</span>
          <h3>${esc(p.title)}</h3>
          <p class="label">[${esc(c.name)}] ${esc(p.label)}</p>
          <h4>${esc(p.principleTitle)}</h4>
          <p class="pd-desc">${esc(p.desc)}</p>
          <h4>${esc(p.featuresTitle)}</h4>
          <ul class="feat">${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
          ${p.pending
            ? `<div class="notice-box"><b>[구매안내]</b>${esc(PENDING_NOTE)}</div>
               <div class="pd-actions"><a class="btn btn-primary" href="#b2b" data-close-dlg>B2B 문의하기 <i class="fa-solid fa-arrow-right"></i></a></div>`
            : `<p class="cert">※ ${esc(CERT_NOTE)}</p>
               <div class="pd-actions"><button class="btn btn-primary" type="button" id="pdBuy"><i class="fa-solid fa-cart-shopping"></i> 구매하러가기</button></div>`}
        </div>
      </div>
      ${p.detail.length ? `<div class="pd-detail"><h5>DETAIL</h5>${p.detail.map((src, i) => `<img src="${esc(src)}" alt="${esc(p.title)} 상세 ${i + 1}" loading="lazy">`).join('')}</div>` : ''}`;

    openDialog(productDialog);
    productDialog.scrollTop = 0;
    history.replaceState(null, '', `#product-${p.id}`);
  }

  productDialog.addEventListener('click', e => {
    const th = e.target.closest('[data-thumb]');
    if (th) {
      $('#pdMain').src = th.dataset.thumb;
      $$('.thumbs button', productDialog).forEach(b => b.classList.toggle('on', b === th));
      return;
    }
    if (e.target.closest('#pdBuy')) { openBuy(activeProduct); return; }
    if (e.target.closest('[data-close-dlg]')) productDialog.close();
  });
  productDialog.addEventListener('close', () => {
    if (location.hash.startsWith('#product-')) history.replaceState(null, '', '#products');
  });

  function openBuy(p) {
    const set = (el, url) => {
      el.href = url || '#';
      el.setAttribute('aria-disabled', url ? 'false' : 'true');
      el.dataset.empty = url ? '' : '1';
    };
    set($('#buyCoupang'), p.buy.coupang);
    set($('#buyNaver'), p.buy.naver);
    openDialog(buyDialog);
  }
  buyDialog.addEventListener('click', e => {
    const a = e.target.closest('.buy-btn');
    if (a && a.dataset.empty) { e.preventDefault(); toast('구매 링크를 준비중입니다. 고객센터(062-233-6015)로 문의해 주세요.'); }
  });

  /* ---------- 게시판 ---------- */
  const BOARD_META = {
    qna:    { desc: '제품 문의, 사용 상담, 서비스 요청을 남겨주세요. 문의는 회사 메일로 접수되며 담당자가 확인 후 연락드립니다. (문의 내용은 게시판에 공개되지 않습니다.)', canWrite: true, list: false },
    memo:   { desc: 'Fetal Doppler, Nebulizer, Pulse Oximeter 등 의료기기의 제품설명서, 품질검수서 및 관련 자료를 확인하고 다운로드할 수 있습니다.', canWrite: false },
    notice: { desc: '아큐메디의 최신 소식과 안내사항을 확인하실 수 있습니다.', canWrite: false }
  };
  let currentBoard = 'qna';
  const boardBody = $('#boardBody');
  const boardTabs = $('#boardTabs');

  const sortedPosts = key => (BOARDS[key] || []).slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || String(b.date || '').localeCompare(String(a.date || '')));

  function renderBoard() {
    const rows = sortedPosts(currentBoard);
    $('#boardDesc').textContent = BOARD_META[currentBoard].desc;
    $('#qnaWrite').hidden = !BOARD_META[currentBoard].canWrite;
    $('#boardTable').hidden = BOARD_META[currentBoard].list === false;
    $$('[data-board-tab]', boardTabs).forEach(b => b.classList.toggle('on', b.dataset.boardTab === currentBoard));
    const normal = rows.filter(r => !r.pinned).length;
    let seq = normal;
    boardBody.innerHTML = rows.length
      ? rows.map(r => `
        <tr data-post="${currentBoard}:${esc(r.id)}" tabindex="0"${r.pinned ? ' class="pinned"' : ''}>
          <td class="n">${r.pinned ? '<i class="fa-solid fa-thumbtack" title="고정글"></i>' : seq--}</td>
          <td class="ttl">${esc(r.title)}${(r.files && r.files.length) ? ' <i class="fa-solid fa-paperclip"></i>' : ''}</td>
          <td class="d">${esc(r.date)}</td>
          <td class="a">${esc(r.author || '아큐메디')}</td>
        </tr>`).join('')
      : '<tr class="empty"><td colspan="4">등록된 게시글이 없습니다.</td></tr>';
  }
  function setBoard(key) {
    if (!BOARD_META[key]) return;
    currentBoard = key;
    renderBoard();
  }
  boardTabs.addEventListener('click', e => {
    const b = e.target.closest('[data-board-tab]');
    if (b) setBoard(b.dataset.boardTab);
  });

  function openPost(key, id) {
    const post = (BOARDS[key] || []).find(p => String(p.id) === String(id));
    if (!post) return;
    $('#postBody').innerHTML = `
      <div class="post">
        <h3>${esc(post.title)}</h3>
        <div class="meta">${esc(post.date)} · ${esc(post.author || '아큐메디')}</div>
        <div class="content">${esc(post.content || '').replace(/\n/g, '<br>')}</div>
        ${(post.files || []).map(f => `<a class="file" href="${esc(encodeURI(f.url))}" download><i class="fa-solid fa-file-arrow-down"></i> ${esc(f.name)}</a>`).join(' ')}
      </div>`;
    openDialog($('#postDialog'));
  }
  boardBody.addEventListener('click', e => {
    const tr = e.target.closest('[data-post]');
    if (tr) { const [k, id] = tr.dataset.post.split(':'); openPost(k, id); }
  });
  boardBody.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const tr = e.target.closest('[data-post]'); if (tr) { const [k, id] = tr.dataset.post.split(':'); openPost(k, id); } }
  });

  /* 홈 미리보기 (공지사항 / 자료실) */
  const newsList = $('#newsList');
  let newsKey = 'notice';
  function renderNews() {
    const rows = sortedPosts(newsKey).slice(0, 5);
    newsList.innerHTML = rows.length
      ? rows.map(r => `<li><a href="#community" data-board="${newsKey}" data-open="${newsKey}:${esc(r.id)}"><span>${esc(r.title)}</span><time>${esc(r.date)}</time></a></li>`).join('')
      : '<li class="empty">등록된 게시글이 없습니다.</li>';
  }
  $('#newsTabs').addEventListener('click', e => {
    const b = e.target.closest('[data-news]');
    if (!b) return;
    newsKey = b.dataset.news;
    $$('#newsTabs button').forEach(x => x.classList.toggle('on', x === b));
    renderNews();
  });
  // "더보기" 링크의 대상 게시판은 현재 선택된 탭을 따라감
  $('.more').addEventListener('click', () => { $('.more').dataset.board = newsKey; });

  /* ---------- 문서 전체 링크 위임 (카테고리/게시판/제품 딥링크) ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    if (a.dataset.cat) setCategory(a.dataset.cat);
    if (a.dataset.board) setBoard(a.dataset.board);
    if (a.dataset.open) { const [k, id] = a.dataset.open.split(':'); setTimeout(() => openPost(k, id), 250); }
    const m = (a.getAttribute('href') || '').match(/^#product-(jaepum\d+)$/);
    if (m) { e.preventDefault(); openProduct(m[1]); }
  });

  function handleHash() {
    const h = location.hash;
    let m = h.match(/^#product-(jaepum\d+)$/);
    if (m) { openProduct(m[1]); return; }
    // 기존 주소(01_products.html 등)에서 넘어온 경우: #cat-doppler / #board-memo
    m = h.match(/^#cat-(\w+)$/);
    if (m) { setCategory(m[1]); $('#products').scrollIntoView(); return; }
    m = h.match(/^#board-(qna|memo|notice)$/);
    if (m) { setBoard(m[1]); $('#community').scrollIntoView(); }
  }
  addEventListener('hashchange', handleHash);

  /* ---------- 폼 전송 (B2B / Q&A) ---------- */
  const LABELS = { company: '상호명', name: '대표자명', phone: '연락처', message: '문의 내용', title: '제목', author: '작성자', contact: '연락처/이메일' };

  // 기존 홈페이지와 같은 EmailJS 서비스/템플릿으로 발송합니다. (템플릿 변수: company, name, phone, message)
  async function sendInquiry(kind, fields) {
    const cfg = SITE.emailjs;
    const params = kind === 'Q&A'
      ? { company: `[Q&A] ${fields.title}`, name: fields.author, phone: fields.contact, message: fields.message }
      : { company: fields.company, name: fields.name, phone: fields.phone, message: fields.message };
    if (window.emailjs && cfg && cfg.publicKey) {
      emailjs.init({ publicKey: cfg.publicKey });
      await emailjs.send(cfg.serviceId, cfg.templateId, params);
      return 'sent';
    }
    // EmailJS를 불러오지 못한 경우(광고 차단 등): 메일 앱으로 대체
    const subject = `[아큐메디 ${kind}] ${params.company}`;
    const body = Object.entries(fields).map(([k, v]) => `${LABELS[k] || k}: ${v}`).join('\n');
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return 'mailto';
  }
  const formData = form => Object.fromEntries(new FormData(form).entries());
  const afterSend = (mode, form, dlg, doneUrl) => {
    if (mode === 'sent' && doneUrl) { location.href = doneUrl; return; }
    toast(mode === 'sent' ? '문의가 접수되었습니다. 확인 후 연락드리겠습니다.' : '메일 앱이 열립니다. 내용을 확인하고 전송해 주세요.');
    form.reset();
    if (dlg && dlg.open) dlg.close();
  };

  // B2B: 제출 → 쿠키 수집 동의 → 전송
  const b2bForm = $('#b2bForm');
  const consentDialog = $('#consentDialog');
  b2bForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!b2bForm.reportValidity()) return;
    openDialog(consentDialog);
  });
  $('#consentNo').addEventListener('click', () => {
    consentDialog.close();
    toast('쿠키 수집에 동의하지 않으면 문의 내용을 제출할 수 없습니다.');
  });
  $('#consentYes').addEventListener('click', async () => {
    const btn = $('#consentYes');
    btn.disabled = true;
    try {
      const mode = await sendInquiry('B2B 문의', formData(b2bForm));
      consentDialog.close();
      afterSend(mode, b2bForm, null, '03_partnership.html');
    } catch(err) {
      console.error('EmailJS 오류:', err);
      consentDialog.close();
      toast('전송에 실패했습니다. 062-233-6015 로 문의해 주세요.');
    } finally { btn.disabled = false; }
  });

  // Q&A 문의
  const qnaDialog = $('#qnaDialog');
  const qnaForm = $('#qnaForm');
  $('#qnaWrite').addEventListener('click', () => openDialog(qnaDialog));
  qnaForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (!qnaForm.reportValidity()) return;
    const data = formData(qnaForm); delete data.agree;
    try {
      const mode = await sendInquiry('Q&A', data);
      afterSend(mode, qnaForm, qnaDialog, '01_partnership.html');
    } catch { toast('전송에 실패했습니다. 062-233-6015 로 문의해 주세요.'); }
  });

  /* ---------- 개인정보처리방침 ---------- */
  const privacyDialog = $('#privacyDialog');
  $('#openPrivacy').addEventListener('click', () => openDialog(privacyDialog));
  document.addEventListener('click', e => {
    if (e.target.closest('[data-privacy]')) openDialog(privacyDialog);
  });

  /* ---------- 푸터 연도 ---------- */
  const y = new Date().getFullYear();
  $('#year').textContent = y > 2025 ? `2025–${y}` : '2025';

  /* ---------- 초기화 ---------- */
  setCategory('all');
  setBoard('qna');
  renderNews();
  observeReveal();
  handleHash();
})();
