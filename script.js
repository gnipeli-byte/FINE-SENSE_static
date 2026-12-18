const dialog = document.querySelector('#reservation-dialog');
// Align the desktop image edge with the N in the header wordmark.
const logoN = document.querySelector('#logo-n');
const alignHero = () => {
  document.documentElement.style.setProperty('--hero-inset', `${logoN.getBoundingClientRect().left}px`);
};
alignHero();
new ResizeObserver(alignHero).observe(document.querySelector('header'));
document.fonts.ready.then(alignHero);

document.querySelectorAll('#open-reservation, [data-reservation-open]').forEach(button => {
  button.addEventListener('click', () => dialog.showModal());
});
dialog.querySelectorAll('.dialog-close, .dialog-back').forEach(button => {
  button.addEventListener('click', () => dialog.close());
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

// The home hero cycles through the three photographs every 3.3 seconds.
const heroAutoplay = true;
const hero = document.querySelector('.hero');
if (hero) {
  const slides = [...hero.querySelectorAll('.hero-slide')];
  const playback = hero.querySelector('.hero-playback');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentSlide = 0;
  let paused = !heroAutoplay || motionPreference.matches;
  let slideTimer;

  // Template contents do not request images until inserted after the initial load.
  const loadRemainingSlides = async () => {
    for (const template of hero.querySelectorAll('.hero-slide-template')) {
      const slide = template.content.firstElementChild.cloneNode(true);
      const image = slide.querySelector('img');
      hero.insertBefore(slide, playback);
      try {
        await image.decode();
        if (image.naturalWidth) slides.push(slide);
        else slide.remove();
      } catch {
        // A failed photograph must not interrupt the remaining slideshow.
        slide.remove();
      }
      template.remove();
    }
  };
  const scheduleRemainingSlides = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadRemainingSlides, { timeout: 1000 });
    } else {
      window.setTimeout(loadRemainingSlides, 200);
    }
  };
  if (document.readyState === 'complete') scheduleRemainingSlides();
  else window.addEventListener('load', scheduleRemainingSlides, { once: true });

  const showNextSlide = () => {
    if (slides.length < 2) return;
    const nextIndex = (currentSlide + 1) % slides.length;
    const nextSlide = slides[nextIndex];
    const nextImage = nextSlide.querySelector('img');
    // Keep the current photograph visible until the next one has loaded.
    if (!nextImage.complete || !nextImage.naturalWidth) return;
    slides[currentSlide].classList.remove('is-active');
    slides[currentSlide].setAttribute('aria-hidden', 'true');
    nextSlide.classList.add('is-active');
    nextSlide.removeAttribute('aria-hidden');
    currentSlide = nextIndex;
  };

  const updatePlayback = () => {
    window.clearInterval(slideTimer);
    playback.setAttribute('aria-label', paused ? 'スライドショーを再生' : 'スライドショーを一時停止');
    playback.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
    if (!paused && !document.hidden) {
      slideTimer = window.setInterval(showNextSlide, 3300);
    }
  };

  playback.hidden = false;
  playback.addEventListener('click', () => {
    paused = !paused;
    updatePlayback();
  });
  document.addEventListener('visibilitychange', updatePlayback);
  motionPreference.addEventListener('change', () => {
    paused = !heroAutoplay || motionPreference.matches;
    updatePlayback();
  });
  updatePlayback();
}

// Use the same navigation links in a compact, accessible mobile menu.
const menuToggle = document.querySelector('.menu-toggle');
const siteNavigation = document.querySelector('.site-nav');
if (menuToggle && siteNavigation) {
  const mobileMenu = document.createElement('dialog');
  mobileMenu.id = 'mobile-menu';
  mobileMenu.setAttribute('aria-labelledby', 'mobile-menu-title');
  mobileMenu.innerHTML = `
    <button class="mobile-menu-close" type="button" aria-label="メニューを閉じる" autofocus><span aria-hidden="true">×</span></button>
    <h2 id="mobile-menu-title">Menu</h2>
    <nav class="mobile-menu-links" aria-label="スマートフォン用ナビゲーション"></nav>
    <button class="reserve mobile-menu-reserve" type="button" aria-haspopup="dialog" aria-controls="reservation-dialog">RESERVE <span aria-hidden="true">↗</span></button>
  `;
  const mobileLinks = mobileMenu.querySelector('.mobile-menu-links');
  siteNavigation.querySelectorAll('a').forEach(link => {
    const mobileLink = link.cloneNode(true);
    mobileLink.addEventListener('click', () => mobileMenu.close());
    mobileLinks.append(mobileLink);
  });
  const phoneLink = document.querySelector('a[href^="tel:"]');
  if (phoneLink) {
    const mobilePhone = phoneLink.cloneNode(true);
    mobilePhone.className = 'tel mobile-menu-phone';
    mobileMenu.append(mobilePhone);
  }
  document.body.append(mobileMenu);

  menuToggle.hidden = false;
  document.documentElement.classList.add('mobile-nav-ready');
  menuToggle.addEventListener('click', () => {
    mobileMenu.showModal();
    menuToggle.setAttribute('aria-expanded', 'true');
  });
  mobileMenu.querySelector('.mobile-menu-close').addEventListener('click', () => mobileMenu.close());
  mobileMenu.addEventListener('close', () => menuToggle.setAttribute('aria-expanded', 'false'));
  mobileMenu.addEventListener('click', event => {
    if (event.target !== mobileMenu) return;
    const rect = mobileMenu.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) mobileMenu.close();
  });
  mobileMenu.querySelector('.mobile-menu-reserve').addEventListener('click', () => {
    mobileMenu.close();
    dialog.showModal();
  });
  window.matchMedia('(max-width: 479px)').addEventListener('change', event => {
    if (!event.matches && mobileMenu.open) mobileMenu.close();
  });
}
