const body = document.body;
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');

const textMap = {
  zh: {
    langLabel: 'EN / 中文',
    themeLabel: '深色 / 淺色',
    drawerHero: '我是 MAX，打造品牌資本與未來財富。',
    heroText: '身為全球首富級投資人，我與企業共同創造超高價值融資、品牌升級與極致體驗，讓客戶評價始終五星滿分。',
    aboutTitle: '從科技到金融，讓每一次投資都成為經典。',
    aboutText: '我曾與世界頂級企業、金融基金與創意團隊合作，將品牌價值轉換成可衡量的資產。從策略、設計到資本運營，我的每一步都專注於高價值成長與極致影響力。',
    worksTitle: '虛擬專案精選',
    contactTitle: '全球資本、媒體邀約與高價值合作',
    contactText: '若您是企業主、投資人、或品牌主管，邀請與我一起打造高價值、極致體驗與長期資本成長。'
  },
  en: {
    langLabel: 'EN / 中文',
    themeLabel: 'Dark / Light',
    drawerHero: 'I’m MAX, building brand capital and future wealth.',
    heroText: 'As a global top investor, I create high-value financing, brand elevation, and premium experiences that keep clients giving five-star reviews.',
    aboutTitle: 'From tech to finance, every investment becomes iconic.',
    aboutText: 'I collaborate with elite companies, funds, and creative teams to turn brand value into measurable assets. Every step focuses on high-value growth and ultimate impact.',
    worksTitle: 'Selected Virtual Projects',
    contactTitle: 'Global capital, media invites, and premium partnerships',
    contactText: 'If you are an executive, investor, or brand leader, let’s build high-value, premium experiences and long-term capital growth together.'
  }
};

function updateLanguage(lang) {
  body.dataset.lang = lang;
  const copy = textMap[lang];
  document.querySelector('.hero h1').textContent = copy.drawerHero;
  document.querySelector('.hero-text').textContent = copy.heroText;
  document.querySelector('.about h2').textContent = copy.aboutTitle;
  document.querySelector('.about p').textContent = copy.aboutText;
  document.querySelector('.projects h2').textContent = copy.worksTitle;
  document.querySelector('.contact h2').textContent = copy.contactTitle;
  document.querySelector('.contact p').textContent = copy.contactText;
  langToggle.textContent = copy.langLabel;
  themeToggle.textContent = copy.themeLabel;
}

function toggleTheme() {
  body.classList.toggle('theme-dark');
  body.classList.toggle('theme-light');
}

langToggle.addEventListener('click', () => {
  const newLang = body.dataset.lang === 'zh' ? 'en' : 'zh';
  updateLanguage(newLang);
});

themeToggle.addEventListener('click', toggleTheme);

window.addEventListener('DOMContentLoaded', () => {
  updateLanguage('zh');
  animatePage();
});

function animatePage() {
  gsap.from('.topbar, .hero-copy, .hero-visual, .section', {
    opacity: 0,
    y: 40,
    duration: 1.2,
    ease: 'power3.out',
    stagger: 0.15,
  });

  gsap.from('.hero-stats div, .feature-card, .project-card, .contact-card, .social-card', {
    opacity: 0,
    y: 30,
    duration: 1,
    ease: 'power2.out',
    stagger: 0.1,
    delay: 0.6,
  });

  gsap.from('.portrait-frame', {
    rotation: -10,
    opacity: 0,
    duration: 1.3,
    ease: 'elastic.out(1, 0.6)',
    delay: 0.5,
  });

  gsap.to('.glow-circle', {
    scale: 1.1,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  const labels = document.querySelectorAll('.project-tag');
  gsap.from(labels, {
    x: -20,
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    stagger: 0.12,
    delay: 1,
  });
}
