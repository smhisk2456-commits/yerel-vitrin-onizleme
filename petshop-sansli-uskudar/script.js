
function updateStoreStatus() {
  const dot = document.getElementById('liveDot');
  const text = document.getElementById('liveText');
  if (!dot || !text) return;
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Istanbul',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const hourVal = (Number(map.hour) % 24) + Number(map.minute) / 60;
    const isSunday = map.weekday === 'Sun';
    const is24h = 0 === 0 && 24 === 24;
    if (is24h) {
      dot.classList.toggle('is-closed', false);
      text.textContent = 'Şu an açık · 7/24 Kesintisiz';
      return;
    }
    const fmtClock = (h) => {
      const n = ((h % 24) + 24) % 24;
      const hh = Math.floor(n);
      const mm = Math.round((n - hh) * 60);
      return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
    };
    const fmtRem = (mins) => {
      const m = Math.max(1, Math.round(mins));
      const h = Math.floor(m / 60);
      const r = m % 60;
      if (h > 0 && r > 0) return h + ' sa ' + r + ' dk';
      if (h > 0) return h + ' sa';
      return r + ' dk';
    };
    const eff = (24 > 24 && hourVal < (24 - 24)) ? hourVal + 24 : hourVal;
    const isOpen = !(false && isSunday) && eff >= 0 && eff < 24;
    dot.classList.toggle('is-closed', !isOpen);
    
    if (isOpen) {
      const remMins = (24 - eff) * 60;
      text.textContent = 'Şu an açık · Kapanışa ' + fmtRem(remMins);
    } else {
      text.textContent = 'Şu an kapalı · ' + fmtClock(0) + "'da açılıyor";
    }
  } catch {
    text.textContent = '7/24 Kesintisiz Açık';
  }
}
updateStoreStatus();
setInterval(updateStoreStatus, 30000);

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

document.querySelectorAll('img').forEach((img) => {
  img.addEventListener('error', () => {
    if (img.dataset.retried) return;
    img.dataset.retried = '1';
    img.src = img.src.split('?')[0] + '?retry=' + Date.now();
  });
});

const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');
if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}


function sendWhatsApp(lines) {
  const msg = ['Merhaba Petshop şanslı (Üsküdar),', ...lines].join('\n');
  window.open('https://wa.me/905075118702?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
}


const SCENARIOS = {
  acil: {
    badge: '7/24 Anında Hazır',
    owner: 'Ömer Bey & Selçuk Bey',
    title: 'Gece Biten Mama ve Kedi Kumu İhtiyacı',
    desc: 'Akşam geç saatlerde veya sabahın erken saatlerinde mama ya da kum bittiğinde Nuhkuyusu Caddesi üzerindeki mağazamızdan bekletmeden temin edebilirsiniz.',
    points: ['1.5 kg, 3 kg ve pratik günlük mama boyları', 'Yüksek topaklanmalı bentonit ve aktif karbonlu kumlar', 'Gelmeden önce 0507 511 87 02 ile anında stok ayırtma']
  },
  kedi: {
    badge: 'Uygun Mahalle Fiyatı',
    owner: 'Kedi Beslenme Desteği',
    title: 'Kedi Maması, Yaş Mama & Malt Seçimi',
    desc: 'Kısırlaştırılmış, yavru veya hassas mideli kediniz için güncel tarihli kuru mamalar ve tüy yumağı önleyici maltları özenle seçiyoruz.',
    points: ['Ekonomik ve süper premium kedi mamaları', 'Tekli veya çoklu pouch/konserve yaş mamalar', 'Mide hassasiyeti ve yaşa özel birebir öneri']
  },
  kopek: {
    badge: 'Tam Çeşit Stok',
    owner: 'Köpek Beslenme Reyonu',
    title: 'Irk Boyutuna Uygun Köpek Maması & Ödül',
    desc: 'Küçük, orta ve büyük ırk dostlarımız için kuzu, somon veya tavuk bazlı kuru mamalar, eğitim ödülleri ve kemikler mağazamızda hazır.',
    points: ['Small, Medium ve Maxi tane boyutları', 'Diş bakım çubukları ve doğal ödül mamaları', 'Ömer Bey ile bütçeye en uygun formül önerisi']
  },
  kafes: {
    badge: 'Aksesuar & Yaşam',
    owner: 'Selçuk Bey Danışmanlığı',
    title: 'Kuş Yemi, Taşıma Boxı & Günlük Ekipman',
    desc: 'Veteriner ziyareti öncesi sağlam taşıma çantası, yeni tasma veya muhabbet kuşu/kemirgen yemi gerektiğinde her saat kapımız açık.',
    points: ['Hava alan kilitli kedi-köpek taşıma boxları', 'Sağlıklı taze kuş yemleri ve kafes ekipmanları', 'Sakin, samimi ve yardımcı esnaf ilgisi']
  }
};

let currentScenario = 'acil';
const scTitle = document.getElementById('scTitle');
const scBadge = document.getElementById('scBadge');
const scOwner = document.getElementById('scOwner');
const scDesc = document.getElementById('scDesc');
const scPoints = document.getElementById('scPoints');

document.querySelectorAll('.sc-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.sc;
    const item = SCENARIOS[key];
    if (!item) return;
    currentScenario = key;
    document.querySelectorAll('.sc-btn').forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');
    if (scBadge) scBadge.textContent = item.badge;
    if (scOwner) scOwner.textContent = item.owner;
    if (scTitle) scTitle.textContent = item.title;
    if (scDesc) scDesc.textContent = item.desc;
    if (scPoints) scPoints.innerHTML = item.points.map((pt) => '<li>' + pt + '</li>').join('');
  });
});

const scWaBtn = document.getElementById('scWaBtn');
if (scWaBtn) {
  scWaBtn.addEventListener('click', () => {
    const item = SCENARIOS[currentScenario];
    sendWhatsApp(['7/24 İhtiyaç Konusu: ' + item.title, 'Ömer Bey / Selçuk Bey, güncel stok ve fiyat bilgisi alabilir miyim?']);
  });
}

document.querySelectorAll('.fp-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.fp-btn').forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    document.querySelectorAll('.prod-card').forEach((card) => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.cat !== filter);
    });
  });
});

document.querySelectorAll('[data-ask]').forEach((btn) => {
  btn.addEventListener('click', () => {
    sendWhatsApp(['Ürün Talebi: ' + btn.getAttribute('data-ask'), 'Stok durumu hakkında bilgi almak istiyorum.']);
  });
});


// 9-layer Awwwards motion choreography, Lenis smooth scroll, spotlight cards & trust counters
(function initPremiumMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHoverFine = window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches || navigator.maxTouchPoints === 0;

  // 1. Top reading/scroll progress bar
  const progressBar = document.createElement('div');
  progressBar.className = 'fx-scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.prepend(progressBar);

  // 1b. Ambient Hero Aura layers
  const heroSection = document.querySelector('main > section:first-of-type');
  if (heroSection && !heroSection.querySelector('.fx-hero-aura')) {
    const aura = document.createElement('div');
    aura.className = 'fx-hero-aura';
    aura.setAttribute('aria-hidden', 'true');
    aura.innerHTML = '<span class="fx-aura-blob fx-aura-a"></span><span class="fx-aura-blob fx-aura-b"></span>';
    heroSection.prepend(aura);
  }

  // 1c. Circular SVG Progress Back-to-Top button
  const backTopBtn = document.createElement('button');
  backTopBtn.type = 'button';
  backTopBtn.className = 'fx-back-top';
  backTopBtn.setAttribute('aria-label', 'Yukarı çık');
  backTopBtn.innerHTML =
    '<svg class="fx-bt-ring" viewBox="0 0 40 40" aria-hidden="true">' +
      '<circle class="fx-bt-track" cx="20" cy="20" r="18"></circle>' +
      '<circle class="fx-bt-fill" cx="20" cy="20" r="18"></circle>' +
    '</svg>' +
    '<svg class="fx-bt-arrow" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(backTopBtn);
  const btFill = backTopBtn.querySelector('.fx-bt-fill');

  backTopBtn.addEventListener('click', () => {
    if (window.__fxLenis) {
      window.__fxLenis.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  });

  // 1d. Hide floating mobile dock & back-to-top while software keyboard is open
  const isTextField = (el) => {
    if (!el) return false;
    const tag = el.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (tag === 'INPUT') {
      const t = (el.type || 'text').toLowerCase();
      return !['checkbox', 'radio', 'button', 'submit', 'reset', 'range', 'color', 'file'].includes(t);
    }
    return Boolean(el.isContentEditable);
  };
  let kbTimer = null;
  document.addEventListener('focusin', (e) => {
    if (window.innerWidth <= 900 && isTextField(e.target)) {
      clearTimeout(kbTimer);
      document.body.classList.add('fx-kb-open');
    }
  });
  document.addEventListener('focusout', () => {
    clearTimeout(kbTimer);
    kbTimer = window.setTimeout(() => {
      if (!isTextField(document.activeElement)) {
        document.body.classList.remove('fx-kb-open');
      }
    }, 120);
  });

  // 1e. Orientation-aware smart subject framing (landscape center, portrait upper-face focus)
  const classifyImg = (img) => {
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    const ratio = img.naturalHeight / img.naturalWidth;
    img.classList.remove('fx-img-land', 'fx-img-portrait', 'fx-img-tall');
    if (ratio >= 1.55) img.classList.add('fx-img-tall');
    else if (ratio > 1.05) img.classList.add('fx-img-portrait');
    else if (ratio <= 0.92) img.classList.add('fx-img-land');
  };
  document.querySelectorAll('main img').forEach((img) => {
    if (img.complete && img.naturalWidth) classifyImg(img);
    img.addEventListener('load', () => classifyImg(img));
  });

  // 1f. Fullscreen native <dialog> Lightbox on main content photos
  let fxLightbox = null;
  const getLightbox = () => {
    if (fxLightbox) return fxLightbox;
    fxLightbox = document.createElement('dialog');
    fxLightbox.className = 'fx-lightbox';
    fxLightbox.setAttribute('closedby', 'any');
    fxLightbox.setAttribute('aria-label', 'Görsel önizleme');
    fxLightbox.innerHTML =
      '<img class="fx-lb-img" alt="" />' +
      '<div class="fx-lb-foot"><span class="fx-lb-cap"></span><button type="button" class="fx-lb-close" aria-label="Görseli kapat">&times;</button></div>';
    document.body.appendChild(fxLightbox);
    fxLightbox.querySelector('.fx-lb-close').addEventListener('click', () => fxLightbox.close());
    fxLightbox.addEventListener('click', (e) => {
      if (e.target === fxLightbox) fxLightbox.close();
    });
    return fxLightbox;
  };
  document.querySelectorAll('main img').forEach((img) => {
    if (img.closest('a, button') || img.hasAttribute('data-no-lightbox')) return;
    const nw = img.naturalWidth || Number(img.getAttribute('width')) || 0;
    if (nw > 0 && nw < 120) return;
    img.dataset.fxZoom = '1';
    img.addEventListener('click', () => {
      const lb = getLightbox();
      const lbImg = lb.querySelector('.fx-lb-img');
      const lbCap = lb.querySelector('.fx-lb-cap');
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || '';
      if (lbCap) lbCap.textContent = img.alt || '';
      if (typeof lb.showModal === 'function') lb.showModal();
    });
  });

  // 1g. Native Web Share & clipboard copy fallback on [data-fx-share]
  document.addEventListener('click', async (e) => {
    const shareBtn = e.target.closest('[data-fx-share]');
    if (!shareBtn) return;
    const orig = shareBtn.dataset.origLabel || shareBtn.textContent.trim();
    shareBtn.dataset.origLabel = orig;
    const url = window.location.href;
    const text = shareBtn.dataset.shareText || document.title;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, text, url });
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      }
      shareBtn.textContent = 'Bağlantı Kopyalandı ✓';
      window.setTimeout(() => { shareBtn.textContent = orig; }, 2200);
    } catch {}
  });

  // 2. Smart scrolled header glass state, circular back-top ring & progress bar sync
  const stickyHeader = document.querySelector('header, .pill-nav-wrap, .salon-header, .site-header');
  const syncScrollUi = () => {
    const sy = window.scrollY || document.documentElement.scrollTop || 0;
    if (stickyHeader) stickyHeader.classList.toggle('is-scrolled', sy > 24);
    const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, sy / maxY));
    progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    backTopBtn.classList.toggle('is-visible', sy > 360);
    if (btFill) btFill.style.strokeDashoffset = (113.1 * (1 - ratio)).toFixed(2);
  };
  window.addEventListener('scroll', syncScrollUi, { passive: true });
  window.addEventListener('resize', syncScrollUi, { passive: true });
  syncScrollUi();

  // 2b. Scroll-Spy active underline on top navigation section links
  const spyLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"], .links a[href^="#"], .menu a[href^="#"]'));
  const spyTargets = spyLinks
    .map((a) => ({ link: a, sec: document.querySelector(a.getAttribute('href')) }))
    .filter((item) => item.sec);
  if (spyTargets.length && 'IntersectionObserver' in window) {
    const spyObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        spyTargets.forEach((item) => item.link.classList.toggle('is-current', item.link.getAttribute('href') === id));
      });
    }, { rootMargin: '-28% 0px -56% 0px', threshold: 0.01 });
    spyTargets.forEach((item) => spyObs.observe(item.sec));
  }

  // 3. Tactile confirmation pop & origin ripple wave on buttons/chips
  document.addEventListener('click', (e) => {
    const ctrl = e.target.closest('.filter-btn, .tab-btn, .dept-tab, .sp-btn, .cat-btn, .rev-nav-btn');
    if (ctrl && !reduced) {
      ctrl.classList.remove('fx-pop');
      void ctrl.offsetWidth;
      ctrl.classList.add('fx-pop');
    }
    const rTarget = e.target.closest('.btn, .card-btn, .card-cta, .filter-btn, .tab-btn, .dept-tab, .sp-btn, .cat-btn, .dock-btn');
    if (rTarget && !reduced) {
      const rect = rTarget.getBoundingClientRect();
      if (rect.width && rect.height) {
        const rip = document.createElement('span');
        rip.className = 'fx-ripple';
        const size = Math.max(rect.width, rect.height);
        rip.style.width = size + 'px';
        rip.style.height = size + 'px';
        const rx = e.clientX ? e.clientX - rect.left : rect.width / 2;
        const ry = e.clientY ? e.clientY - rect.top : rect.height / 2;
        rip.style.left = rx + 'px';
        rip.style.top = ry + 'px';
        rTarget.appendChild(rip);
        window.setTimeout(() => rip.remove(), 600);
      }
    }
  });

  // 4. Desktop cursor spotlight (--mx, --my) works always (light only); 3D micro-tilt gated to no-preference
  if (canHoverFine) {
    const tiltCards = document.querySelectorAll(
      '.prod-card, .m-card, .p-card, .step-card, .tier-card, .vet-card, .pil-box, .guide-card, .dept-showcase, .size-panel, .wiz-panel'
    );
    tiltCards.forEach((card) => {
      const updateTilt = (e) => {
        if (e.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', x.toFixed(1) + 'px');
        card.style.setProperty('--my', y.toFixed(1) + 'px');
        if (reduced || card.dataset.fxRevealing === '1') return;
        const rx = ((rect.height / 2 - y) / rect.height) * 4.5;
        const ry = ((x - rect.width / 2) / rect.width) * 4.5;
        card.style.transform = 'perspective(900px) translateY(-4px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      };
      card.addEventListener('pointerenter', updateTilt);
      card.addEventListener('pointermove', updateTilt);
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    // Spotlight on review slides (flat hover without heavy 3D skew while dragging)
    document.querySelectorAll('.rev-slide').forEach((slide) => {
      const updateSlideSpot = (e) => {
        if (e.pointerType === 'touch') return;
        const rect = slide.getBoundingClientRect();
        slide.style.setProperty('--mx', (e.clientX - rect.left).toFixed(1) + 'px');
        slide.style.setProperty('--my', (e.clientY - rect.top).toFixed(1) + 'px');
      };
      slide.addEventListener('pointerenter', updateSlideSpot);
      slide.addEventListener('pointermove', updateSlideSpot);
    });
  }

  if (reduced) return;

  if (!(window.gsap && window.ScrollTrigger)) return;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // ScrollTrigger keeps progress bar synced even under smooth scroll momentum
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        progressBar.style.transform = 'scaleX(' + self.progress.toFixed(4) + ')';
      }
    });

    // 5. Smooth Lenis scrolling on desktop + smooth anchor clicks
    let lenis = null;
    if (window.Lenis && window.innerWidth > 960) {
      lenis = new window.Lenis({ duration: 1.0, smoothWheel: true, syncTouch: false });
      window.__fxLenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const rafFn = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(rafFn);
      gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        if (lenis) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -76, duration: 0.95 });
        }
      });
    });

    // 6. Magnetic CTA micro-attraction on desktop fine pointers
    if (canHoverFine) {
      document.querySelectorAll('.btn, .floating-wa').forEach((btn) => {
        const mag = { x: 0, y: 0 };
        btn.addEventListener('pointermove', (e) => {
          const b = btn.getBoundingClientRect();
          const tx = Math.max(-7, Math.min(7, (e.clientX - (b.left + b.width / 2)) * 0.2));
          const ty = Math.max(-6, Math.min(6, (e.clientY - (b.top + b.height / 2)) * 0.2));
          gsap.to(mag, {
            x: tx, y: ty, duration: 0.35, ease: 'power3.out',
            onUpdate: () => gsap.set(btn, { x: mag.x, y: mag.y })
          });
        });
        btn.addEventListener('pointerleave', () => {
          gsap.to(mag, {
            x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.45)',
            onUpdate: () => gsap.set(btn, { x: mag.x, y: mag.y, clearProps: 'transform' })
          });
        });
      });
    }

    // 7. Hero entrance choreography (fast-out, keeps first paint visible)
    const hero = document.querySelector('main > section:first-of-type');
    if (hero) {
      const heroBadges = hero.querySelectorAll('.eyebrow, .badge, .g-pill, .g-badge, .open-24-pill, .late-pill, .brand-badge, .sub-badge, .score-badge');
      const heroTitle = hero.querySelector('h1');
      const heroText = hero.querySelectorAll('p, .hero-desc, .hero-p, .hero-lead, .hero-sub, .trust-stats, .metrics-3, .clean-stats, .perk-badges, .badges-2');
      const heroBtns = hero.querySelectorAll('.hero-cta, .hero-actions, .hero-btns, .cta-row');
      const mediaFrames = hero.querySelectorAll('.bento-photo-card, .arch-card, .hero-frame, .hv-card, .hero-mosaic, .hero-duo, .hero-cards, .hero-visuals, .hero-feature');
      const heroImgs = mediaFrames.length ? mediaFrames : hero.querySelectorAll('img');

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      if (heroBadges.length) {
        tl.fromTo(heroBadges, { y: 10, opacity: 0.72 }, { y: 0, opacity: 1, duration: 0.48, stagger: 0.04, clearProps: 'transform,opacity,willChange' }, 0);
      }
      if (heroTitle) {
        tl.fromTo(heroTitle, { y: 14, opacity: 0.9 }, { y: 0, opacity: 1, duration: 0.62, clearProps: 'transform,opacity,willChange' }, 0.04);
      }
      if (heroText.length) {
        tl.fromTo(heroText, { y: 12, opacity: 0.88 }, { y: 0, opacity: 1, duration: 0.56, stagger: 0.05, clearProps: 'transform,opacity,willChange' }, 0.1);
      }
      if (heroBtns.length) {
        tl.fromTo(heroBtns, { y: 12, opacity: 0.88 }, { y: 0, opacity: 1, duration: 0.54, clearProps: 'transform,opacity,willChange' }, 0.16);
      }
      if (heroImgs.length) {
        tl.fromTo(
          heroImgs,
          { clipPath: 'inset(0% 0% 8% 0% round 16px)', scale: 1.05 },
          { clipPath: 'inset(0% 0% 0% 0% round 16px)', scale: 1, duration: 0.95, stagger: 0.08, clearProps: 'transform,clipPath,willChange' },
          0.1
        );
      }

      // Subtle hero photo parallax on scroll
      hero.querySelectorAll('img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -2, scale: 1.06 },
          {
            yPercent: 2,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.75 }
          }
        );
      });

      // Safe Trust Counters (Google rating 4.x/5.0 & review counts only — never mutates phones or times)
      const metricEls = hero.querySelectorAll('.g-pill, .g-badge, .score-badge, .trust-stats strong, .metrics-3 strong, .clean-stats strong, .bento-main-card strong');
      metricEls.forEach((el) => {
        if (el.dataset.fxCounted || el.children.length > 0) return;
        const raw = (el.textContent || '').trim();
        const dualMatch = raw.match(/^(.*?)([45]\.[0-9])(\s*★\s*·\s*)(\d{2,3})(\s+.*)$/);
        if (dualMatch) {
          const tRating = parseFloat(dualMatch[2]);
          const tReviews = parseInt(dualMatch[4], 10);
          const obj = { r: Math.max(3.6, tRating - 1.1), c: Math.floor(tReviews * 0.35) };
          el.dataset.fxCounted = '1';
          gsap.to(obj, {
            r: tRating,
            c: tReviews,
            duration: 1.05,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = dualMatch[1] + obj.r.toFixed(1) + dualMatch[3] + Math.round(obj.c) + dualMatch[5]; },
            onComplete: () => { el.textContent = raw; }
          });
          return;
        }
        const ratingMatch = raw.match(/^([45]\.[0-9])(\s*★+\s*)?$/);
        if (ratingMatch) {
          const target = parseFloat(ratingMatch[1]);
          const suffix = ratingMatch[2] || '';
          const counter = { val: Math.max(3.5, target - 1.2) };
          el.dataset.fxCounted = '1';
          gsap.to(counter, {
            val: target,
            duration: 0.95,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = counter.val.toFixed(1) + suffix; },
            onComplete: () => { el.textContent = ratingMatch[1] + suffix; }
          });
          return;
        }
        const fractionMatch = raw.match(/^(\d{2,3})\s*\/\s*(\d{2,3})$/);
        if (fractionMatch) {
          const tA = parseInt(fractionMatch[1], 10);
          const obj = { val: Math.max(0, Math.floor(tA * 0.45)) };
          el.dataset.fxCounted = '1';
          gsap.to(obj, {
            val: tA,
            duration: 1.0,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(obj.val) + ' / ' + fractionMatch[2]; },
            onComplete: () => { el.textContent = raw; }
          });
        }
      });
    }

    // 8. Section heading entrances
    document.querySelectorAll('main > section:not(:first-of-type) h2').forEach((h2) => {
      const r = h2.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94) return;
      gsap.fromTo(
        h2,
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.72, ease: 'expo.out',
          scrollTrigger: { trigger: h2, start: 'top 90%', once: true },
          onComplete: () => gsap.set(h2, { clearProps: 'transform,opacity,willChange' })
        }
      );
    });

    // 9. Staggered ScrollTrigger.batch cascade wave for cards below fold
    const batchTargets = Array.from(document.querySelectorAll(
      '.prod-card, .rev-card, .rev-box, .step-card, .tier-card, .vet-card, .m-card, .p-card, .pil-box, .guide-card, .loc-card, .contact-card, .dept-showcase, .size-panel, .wiz-panel, .order-box, .mini-cart, .calc-result'
    )).filter((el) => el.getBoundingClientRect().top >= window.innerHeight * 0.94);

    if (batchTargets.length) {
      gsap.set(batchTargets, { opacity: 0, y: 24, scale: 0.975 });
      batchTargets.forEach((el) => { el.dataset.fxRevealing = '1'; });
      ScrollTrigger.batch(batchTargets, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            stagger: 0.07,
            ease: 'expo.out',
            clearProps: 'transform,opacity,willChange',
            onComplete: () => {
              batch.forEach((el) => { el.dataset.fxRevealing = '0'; });
            }
          });
        }
      });
    }
  });

  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
})();

// Interactive horizontal Google Reviews carousel (buttons, drag, dots, accessible pause/play toggle)
(function initReviewCarousels() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pauseIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
  const playIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

  document.querySelectorAll('[data-rev-carousel]').forEach((wrap) => {
    const track = wrap.querySelector('.rev-carousel-track');
    const prev = wrap.querySelector('[data-rev-prev]');
    const next = wrap.querySelector('[data-rev-next]');
    const toggle = wrap.querySelector('[data-rev-toggle]');
    const slides = Array.from(wrap.querySelectorAll('.rev-slide'));
    const dots = Array.from(wrap.querySelectorAll('[data-rev-dot]'));
    if (!track || !slides.length) return;

    const getStep = () => {
      const s0 = slides[0];
      const gap = slides[1] ? (slides[1].offsetLeft - (s0.offsetLeft + s0.offsetWidth)) : 20;
      return s0.getBoundingClientRect().width + Math.max(12, gap);
    };

    const syncDots = () => {
      const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
      const sl = track.scrollLeft;
      let activeIdx = 0;
      if (sl >= maxScroll - 6) {
        activeIdx = dots.length - 1;
      } else {
        const step = getStep();
        activeIdx = Math.min(dots.length - 1, Math.max(0, Math.round(sl / step)));
      }
      dots.forEach((d, idx) => d.classList.toggle('is-active', idx === activeIdx));
    };

    let syncTimer = null;
    const scheduleSync = () => {
      syncDots();
      if (syncTimer) window.clearTimeout(syncTimer);
      syncTimer = window.setTimeout(syncDots, 520);
    };

    const goNext = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: reduced ? 'auto' : 'smooth' });
      } else {
        track.scrollBy({ left: getStep(), behavior: reduced ? 'auto' : 'smooth' });
      }
      scheduleSync();
    };

    const goPrev = () => {
      if (track.scrollLeft <= 8) {
        track.scrollTo({ left: track.scrollWidth, behavior: reduced ? 'auto' : 'smooth' });
      } else {
        track.scrollBy({ left: -getStep(), behavior: reduced ? 'auto' : 'smooth' });
      }
      scheduleSync();
    };

    if (next) next.addEventListener('click', goNext);
    if (prev) prev.addEventListener('click', goPrev);

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        const target = slides[idx];
        if (!target) return;
        const left = target.offsetLeft - track.offsetLeft;
        track.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
        dots.forEach((d, di) => d.classList.toggle('is-active', di === idx));
        scheduleSync();
      });
    });

    let rafId = null;
    track.addEventListener('scroll', () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        syncDots();
        rafId = null;
      });
    }, { passive: true });
    track.addEventListener('scrollend', syncDots, { passive: true });
    window.addEventListener('resize', syncDots, { passive: true });

    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      isDown = true;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      track.scrollLeft = startScroll - (e.clientX - startX);
    });
    const endDrag = () => {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    let timer = null;
    let userPaused = false;
    const syncToggleUi = () => {
      if (!toggle) return;
      toggle.innerHTML = userPaused ? playIcon : pauseIcon;
      toggle.setAttribute('aria-label', userPaused ? 'Otomatik kaydırmayı başlat' : 'Otomatik kaydırmayı duraklat');
    };
    const startAuto = () => {
      if (reduced || userPaused || timer) return;
      timer = window.setInterval(goNext, 4800);
    };
    const stopAuto = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };
    if (toggle) {
      syncToggleUi();
      toggle.addEventListener('click', () => {
        userPaused = !userPaused;
        if (userPaused) stopAuto();
        else startAuto();
        syncToggleUi();
      });
    }
    wrap.addEventListener('pointerenter', stopAuto);
    wrap.addEventListener('pointerleave', startAuto);
    wrap.addEventListener('touchstart', stopAuto, { passive: true });
    wrap.addEventListener('focusin', stopAuto);
    wrap.addEventListener('focusout', startAuto);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAuto();
      else startAuto();
    });
    startAuto();
  });
})();
