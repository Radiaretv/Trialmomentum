
// products.js must be loaded before this file (window.PRODUCTS)

const i18n = {
  ru: { nav_home: "Главная", nav_catalog: "Каталог", nav_about: "О бренде", nav_contacts: "Контакты",
        hero_title:"Поймай момент с Instax", hero_subtitle:"Мгновенные фотографии для каждой истории",
        hero_cta:"Перейти в каталог", hero_cta2:"Вдохновение", featured_title:"Популярные модели",
        insp_title:"Вдохновение", insp_text:"Поделитесь фото с #instaxuzbekistan и получите шанс попасть в галерею.",
        about_title:"О бренде", about_text:"Instax — часть Fujifilm, создающая уникальные мгновенные фотографии с 1998 года." },
  uz: { nav_home: "Bosh sahifa", nav_catalog: "Katalog", nav_about: "Brend haqida", nav_contacts: "Kontaktlar",
        hero_title:"Instax bilan onlarni tuting", hero_subtitle:"Har bir hikoya uchun tezkor suratlar",
        hero_cta:"Katalogga o'tish", hero_cta2:"Ilhom", featured_title:"Mashhur modellari",
        insp_title:"Ilhom", insp_text:"#instaxuzbekistan bilan rasmlaringizni ulashing va galereyaga tanlaning.",
        about_title:"Brend haqida", about_text:"Instax — Fujifilm kompaniyasining bir qismi bo'lib, 1998-yildan beri oniy tasvirlarni yaratadi." },
  en: { nav_home: "Home", nav_catalog: "Catalog", nav_about: "About", nav_contacts: "Contacts",
        hero_title:"Capture the moment with Instax", hero_subtitle:"Instant photos for every story",
        hero_cta:"Go to catalog", hero_cta2:"Inspiration", featured_title:"Popular models",
        insp_title:"Inspiration", insp_text:"Share your photos with #instaxuzbekistan and get featured.",
        about_title:"About", about_text:"Instax — part of Fujifilm, creating unique instant photos since 1998." }
};

function formatPrice(v){ return v.toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ') + ' UZS'; }

function getLang(){ return localStorage.getItem('site-lang') || 'ru'; }
function setLang(l){ localStorage.setItem('site-lang', l); applyI18n(); renderAll(); }

function applyI18n(){
  const lang = getLang();
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(i18n[lang] && i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  document.querySelectorAll('.nav a').forEach(a=>{
    const key = a.getAttribute('data-i18n');
    if(key && i18n[lang][key]) a.textContent = i18n[lang][key];
  });
}

function renderFeatured(){
  const container = document.getElementById('featured-grid'); if(!container) return;
  container.innerHTML='';
  const lang = getLang();
  const featured = window.PRODUCTS.slice(0,6);
  featured.forEach(p=>{
    const el = document.createElement('div'); el.className='product';
    el.innerHTML = `
      <div class="image"><img src="${p.images[0]}" alt="${p.name.en}"></div>
      <div style="font-weight:700;margin-top:6px">${p.name[lang]}</div>
      <div style="color:var(--muted);font-size:14px">${p.desc[lang]}</div>
      <div class="meta"><div class="price">${formatPrice(p.price)}</div><a class="btn" href="product.html?id=${p.id}">Подробнее</a></div>
    `;
    container.appendChild(el);
  });
}

function renderProductsGrid(filterText='', category='all'){
  const grid = document.getElementById('products-grid'); if(!grid) return;
  grid.innerHTML='';
  const lang = getLang();
  const list = window.PRODUCTS.filter(p=>{
    const matchesCat = category==='all' || p.category===category;
    const matchesText = p.name[lang].toLowerCase().includes(filterText.toLowerCase()) || p.desc[lang].toLowerCase().includes(filterText.toLowerCase());
    return matchesCat && matchesText;
  });
  if(list.length===0){ grid.innerHTML = '<div style="grid-column:1/-1;color:var(--muted)">No products found</div>'; return; }
  list.forEach(p=>{
    const el = document.createElement('div'); el.className='product';
    el.innerHTML = `
      <div class="image">
        ${p.images.map((im,idx)=>`<img src="${im}" style="width:100%;height:100%;object-fit:cover;display:${idx===0?'block':'none'}">`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center"><div style="font-weight:700">${p.name[lang]}</div>${p.is_new?'<span style="background:var(--accent2);padding:4px;border-radius:6px;font-weight:700;font-size:12px">NEW</span>':''}</div>
      <div style="color:var(--muted);font-size:14px">${p.desc[lang]}</div>
      <div class="thumbs">${p.images.map((im,idx)=>`<img src="${im}" data-src="${im}" class="thumb ${idx===0?'active':''}">`).join('')}</div>
      <div class="meta"><div class="price">${formatPrice(p.price)}</div><div style="display:flex;gap:8px"><a class="btn" href="https://t.me/your_username?text=Здравствуйте!%20Хочу%20заказать%20${encodeURIComponent(p.name.ru)}" target="_blank">Заказать</a><a class="btn ghost" href="https://t.me/your_username?text=Нужна%20помощь%20с%20${encodeURIComponent(p.name.ru)}" target="_blank">Помощь</a></div></div>
    `;
    grid.appendChild(el);
  });
  // attach hover/thumbnail handlers
  document.querySelectorAll('.product').forEach(card=>{
    const imgs = Array.from(card.querySelectorAll('.image img'));
    const thumbs = Array.from(card.querySelectorAll('.thumb'));
    let hoverInterval; let idx=0;
    card.addEventListener('mouseenter', ()=>{
      hoverInterval = setInterval(()=>{
        imgs.forEach(im=> im.style.display='none');
        idx = (idx + 1) % imgs.length;
        imgs[idx].style.display='block';
      }, 900);
    });
    card.addEventListener('mouseleave', ()=>{
      clearInterval(hoverInterval);
      imgs.forEach((im,i)=> im.style.display = i===0 ? 'block' : 'none');
      idx = 0;
    });
    thumbs.forEach(t=> t.addEventListener('click', ()=>{
      const src = t.getAttribute('data-src');
      imgs.forEach(im=> im.style.display = im.getAttribute('src')===src ? 'block' : 'none');
      thumbs.forEach(x=> x.classList.remove('active'));
      t.classList.add('active');
    }));
  });
}

function renderProductPage(){
  const container = document.getElementById('product-container'); if(!container) return;
  const params = new URLSearchParams(location.search); const id = params.get('id'); const p = window.PRODUCTS.find(x=>x.id===id);
  if(!p){ container.innerHTML = '<p>Product not found</p>'; return; }
  const lang = getLang();
  container.innerHTML = `
    <div style="display:grid;grid-template-columns:420px 1fr;gap:20px;align-items:start">
      <div>
        <div class="image" style="height:360px">${p.images.map((im,idx)=>`<img src="${im}" style="width:100%;height:100%;object-fit:cover;display:${idx===0?'block':'none'}">`).join('')}</div>
      </div>
      <div>
        <h1 style="margin:0 0 8px">${p.name[lang]}</h1>
        <div style="color:var(--muted);margin-bottom:10px">${p.sku}</div>
        <div style="font-size:20px;font-weight:800;margin-bottom:8px">${formatPrice(p.price)}</div>
        <div style="margin-bottom:12px">${p.desc[lang]}</div>
        <div style="display:flex;gap:8px">
          <a class="btn" href="https://t.me/your_username?text=Здравствуйте!%20Хочу%20заказать%20${encodeURIComponent(p.name.ru)}" target="_blank">Заказать</a>
          <a class="btn ghost" href="https://t.me/your_username?text=Нужна%20помощь%20с%20${encodeURIComponent(p.name.ru)}" target="_blank">Помощь</a>
        </div>
      </div>
    </div>
  `;
  const imgs = container.querySelectorAll('.image img'); let idx=0; let iv;
  container.querySelector('.image')?.addEventListener('mouseenter', ()=>{ iv = setInterval(()=>{ imgs[idx].style.display='none'; idx=(idx+1)%imgs.length; imgs[idx].style.display='block'; }, 900); });
  container.querySelector('.image')?.addEventListener('mouseleave', ()=>{ clearInterval(iv); imgs.forEach((im,i)=> im.style.display = i===0 ? 'block' : 'none'); idx=0; });
}

let cart = [];
function addToCart(id){ const p = window.PRODUCTS.find(x=>x.id===id); if(!p) return alert('Product not found'); cart.push(p); alert('Добавлено в корзину: ' + p.name[getLang()]); }

function renderAll(){ renderFeatured(); renderProductsGrid(document.getElementById('search')?document.getElementById('search').value:'', document.getElementById('filter-cat')?document.getElementById('filter-cat').value:'all'); renderProductPage(); }

document.addEventListener('DOMContentLoaded', ()=>{
  if(localStorage.getItem('site-theme') === 'dark') document.body.classList.add('dark');
  document.getElementById('themeToggle')?.addEventListener('click', ()=>{ document.body.classList.toggle('dark'); localStorage.setItem('site-theme', document.body.classList.contains('dark') ? 'dark' : 'light'); });
  const sel = document.querySelectorAll('#langSwitcher'); sel.forEach(s=>{ s.value = localStorage.getItem('site-lang') || 'ru'; s.addEventListener('change',(e)=>{ localStorage.setItem('site-lang', e.target.value); applyI18n(); renderAll(); }); });
  applyI18n();
  document.getElementById('search')?.addEventListener('input',(e)=> renderProductsGrid(e.target.value, document.getElementById('filter-cat').value));
  document.getElementById('filter-cat')?.addEventListener('change',(e)=> renderProductsGrid(document.getElementById('search')?document.getElementById('search').value:'', e.target.value));
  renderAll();
});
