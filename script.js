const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.primary-nav');

navToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 20);
}, { passive:true });

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold:0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 1100;
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3))) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold:0.5 });
document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

async function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  try {
    const response = await fetch('products.json');
    if (!response.ok) throw new Error('Could not load product data');
    const products = await response.json();
    grid.innerHTML = products.slice(0, 6).map(product => `
      <article class="product-card reveal visible">
        <div class="product-image">
          <img src="${product.image}" alt="Placeholder image for ${product.name}" width="600" height="420" loading="lazy">
          <span class="product-category">${product.category}</span>
        </div>
        <div class="product-content">
          <h3>${product.name}</h3>
          <p>${product.short}</p>
          <a href="product-detail.html?id=${product.id}" aria-label="View details for ${product.name}">View details →</a>
        </div>
      </article>
    `).join('');
  } catch (error) {
    grid.innerHTML = '<p>Product information is temporarily unavailable.</p>';
  }
}

document.getElementById('year').textContent = new Date().getFullYear();
renderProducts();

async function getProducts() {
  const response = await fetch('products.json');
  if (!response.ok) throw new Error('Could not load product data');
  return response.json();
}

async function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;
  const products = await getProducts();
  function display(filter = 'All') {
    const visible = filter === 'All' ? products : products.filter(product => product.category === filter);
    grid.innerHTML = visible.map(product => `
      <article class="product-card" id="${product.id}">
        <div class="product-image"><img src="${product.image}" alt="Placeholder image for ${product.name}" width="600" height="420" loading="lazy"><span class="product-category">${product.category}</span></div>
        <div class="product-content"><h3>${product.name}</h3><p>${product.short}</p><a href="product-detail.html?id=${product.id}" aria-label="View details for ${product.name}">View details →</a></div>
      </article>
    `).join('');
  }
  display();
  document.querySelectorAll('.filter-button').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      display(button.dataset.filter);
    });
  });
}

async function renderProductDetail() {
  const mount = document.getElementById('product-detail');
  if (!mount) return;
  const id = new URLSearchParams(window.location.search).get('id');
  const products = await getProducts();
  const product = products.find(item => item.id === id) || products[0];
  const specs = Object.entries(product.specs).map(([name, value]) => `<tr><th>${name}</th><td>${value}</td></tr>`).join('');
  const benefits = (product.benefits || ['Application-led specification','Easy operating workflow','Service-friendly construction','Support from selection to commissioning']).map(item => `<li>${item}</li>`).join('');
  document.title = `${product.name} | Nitramax Water Technology`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', `${product.short} Explore specifications and request a quote from Nitramax Water Technology.`);
  mount.innerHTML = `
    <div class="detail-layout">
      <div class="detail-image"><img src="${product.image}" alt="Placeholder image for ${product.name}" width="600" height="420"></div>
      <div class="detail-copy">
        <div class="breadcrumb"><a href="index.html">Home</a> / <a href="products.html">Products</a> / ${product.name}</div>
        <h1>${product.name}</h1>
        <p class="detail-lead">${product.short}</p>
        <p>${product.description || 'Purpose-selected equipment that helps your team control quality, operating cost and uptime. Configuration is finalized around your site data and process requirement.'}</p>
        <div class="detail-actions"><button class="button button-accent open-enquiry" type="button">Enquire about this product</button><a class="button button-ghost" style="color:var(--navy);border-color:var(--line)" href="tel:+918849698317">Call now</a></div>
        <table class="spec-table" aria-label="${product.name} specifications"><tbody>${specs}</tbody></table>
        <h2 style="font-family:var(--heading);font-size:26px">Key benefits</h2><ul class="benefit-list">${benefits}</ul>
        <p><strong>Typical applications:</strong> ${product.uses || 'Industrial facilities, hotels, residential developments and commercial buildings.'}</p>
      </div>
    </div>
  `;
  injectProductSchema(product);
  document.querySelector('.open-enquiry')?.addEventListener('click', () => openModal(product.name));
}

function injectProductSchema(product) {
  const old = document.getElementById('product-schema');
  old?.remove();
  const script = document.createElement('script');
  script.id = 'product-schema';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context':'https://schema.org','@type':'Product','name':product.name,
    'description':product.short,'brand':{'@type':'Brand','name':'Nitramax Water Technology'},
    'category':product.category,'image':new URL(product.image, window.location.href).href
  });
  document.head.appendChild(script);
}

function openModal(productName = '') {
  const modal = document.querySelector('.modal-backdrop');
  if (!modal) return;
  if (productName) {
    const productField = modal.querySelector('[name="product"]');
    if (productField) productField.value = productName;
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  modal.querySelector('input, button')?.focus();
}

function closeModal() {
  const modal = document.querySelector('.modal-backdrop');
  modal?.classList.remove('open');
  modal?.setAttribute('aria-hidden','true');
}

document.querySelectorAll('[data-open-enquiry]').forEach(button => button.addEventListener('click', () => openModal()));
document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', closeModal));
document.querySelector('.modal-backdrop')?.addEventListener('click', event => {
  if (event.target === event.currentTarget) closeModal();
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

renderCatalog();
renderProductDetail();

document.querySelectorAll('.js-contact-form, .js-enquiry-form').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const status = form.querySelector('.form-status');
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    submit.textContent = 'Sending…';
    status.textContent = '';
    status.className = 'form-status';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.message || 'Unable to send your enquiry.');
      status.textContent = result.message;
      status.classList.add('success');
      form.reset();
    } catch (error) {
      status.textContent = error.message;
      status.classList.add('error');
    } finally {
      submit.disabled = false;
      submit.textContent = 'Send enquiry';
    }
  });
});
