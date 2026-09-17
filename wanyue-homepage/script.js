(function () {
  const content = window.siteContent;
  // v2 intentionally starts in English; later choices are remembered under a versioned key.
  let lang = localStorage.getItem('wz-lang-v2') || 'en';

  const t = (value) => (value && typeof value === 'object' ? (value[lang] || value.zh) : value);

  function renderPublications() {
    document.querySelector('#publication-list').innerHTML = content.publications.map((item) => `
      <article class="pub-item">
        <div class="pub-thumb thumb-${item.theme}" aria-label="${t(item.title)} overview">${item.image ? `<img src="${item.image}" alt="${t(item.title)} overview" loading="lazy" />` : '<span>OVERVIEW</span><i></i><b></b>'}</div>
        <div class="pub-year">${item.year}</div>
        <div>
          <h3 class="pub-title">${t(item.title)}</h3>
          <div class="pub-authors">${t(item.authors)}</div>
          <div class="pub-meta"><span class="pub-tag">${t(item.type)}</span></div>
        </div>
        <div class="pub-actions">${item.links.map((link) => `<a class="pub-link" href="${link.url}" target="_blank" rel="noreferrer"><span class="link-icon">${link.icon || '↗'}</span><span>${link.label}</span></a>`).join('')}</div>
      </article>`).join('');
  }

  function renderProjects() {
    document.querySelector('#project-grid').innerHTML = content.projects.map((item) => `
      <article class="project-card" data-number="${item.number}">
        <div><div class="project-type">${t(item.type)}</div><h3>${t(item.title)}</h3><p>${t(item.desc)}</p></div>
        <div class="project-foot"><span>${item.year}</span><span class="project-arrow">↗</span></div>
      </article>`).join('');
  }

  function renderTimeline(selector, items) {
    document.querySelector(selector).innerHTML = items.map((item) => `
      <article class="timeline-item"><div class="timeline-date">${item.date}</div><div class="timeline-copy"><div class="timeline-title">${t(item.title)}</div><div class="timeline-desc">${t(item.desc)}</div></div><div class="timeline-media ${item.image ? '' : 'empty'}">${item.image ? `<img src="${item.image}" alt="${t(item.title)}" loading="lazy" />` : '<span>ADD<br />PHOTO</span>'}</div></article>`).join('');
  }

  function renderHighlights() {
    document.querySelector('#highlight-grid').innerHTML = content.highlights.map((item) => `
      <article class="highlight-card"><div class="highlight-media ${item.image ? '' : 'empty'}">${item.image ? `<img src="${item.image}" alt="${t(item.title)}" loading="lazy" />` : `<span>${item.icon}</span>`}</div><h3>${t(item.title)}</h3><p>${t(item.desc)}</p></article>`).join('');
  }

  function renderLife() {
    document.querySelector('#life-grid').innerHTML = content.life.map((item) => `
      <article class="life-card"><img src="${item.image}" alt="${t(item.title)}" loading="lazy" /><div class="life-overlay"><span>${t(item.label)}</span><strong>${t(item.title)}</strong></div></article>`).join('');
  }

  function renderTravel() {
    const markerRoot = document.querySelector('#travel-markers');
    const caption = document.querySelector('#map-caption');
    markerRoot.innerHTML = content.travel.map((item, index) => `<button class="travel-marker ${index === 0 ? 'selected' : ''}" style="left:${item.x}%;top:${item.y}%" data-travel-index="${index}" aria-label="${t(item.name)}"><span></span><b>${t(item.name)}</b></button>`).join('');
    const show = (index) => {
      const item = content.travel[index];
      caption.innerHTML = `<img src="${item.image}" alt="${t(item.name)}" loading="lazy" /><div><span class="caption-kicker">${t(item.region)}</span><strong>${t(item.name)}</strong><p>${t(item.note)}</p></div>`;
      markerRoot.querySelectorAll('.travel-marker').forEach((marker) => marker.classList.toggle('selected', Number(marker.dataset.travelIndex) === index));
    };
    markerRoot.querySelectorAll('.travel-marker').forEach((marker) => marker.addEventListener('click', () => show(Number(marker.dataset.travelIndex))));
    show(0);
  }

  function setLanguage(nextLang) {
    lang = nextLang;
    localStorage.setItem('wz-lang-v2', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.body.classList.toggle('lang-en', lang === 'en');
    document.body.classList.toggle('lang-zh', lang === 'zh');
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n.split('.');
      let value = window.i18n;
      key.forEach((part) => { value = value && value[part]; });
      if (value) node.innerHTML = value[lang] || value.zh;
    });
    document.querySelectorAll('.lang-btn').forEach((button) => button.classList.toggle('active', button.dataset.lang === lang));
    renderPublications(); renderProjects(); renderTimeline('#reward-list', content.rewards); renderTimeline('#leadership-list', content.leadership); renderHighlights(); renderLife(); renderTravel();
  }

  window.i18n = {
    nav: { home: { zh: '首页', en: 'Home' }, publication: { zh: '论文', en: 'Publication' }, project: { zh: '项目', en: 'Projects' }, reward: { zh: '荣誉', en: 'Awards' }, life: { zh: '生活', en: 'Life' } },
    hero: { eyebrow: { zh: '多模态智能 · 空间推理 · 世界模型', en: 'MULTIMODAL INTELLIGENCE · SPATIAL REASONING · WORLD MODELS' }, intro: { zh: '中国科学院自动化研究所直博生，研究如何让模型看懂空间、想象变化，并在真实世界中行动。', en: 'Ph.D. researcher at the Institute of Automation, Chinese Academy of Sciences. I study how models understand space, imagine change, and act in the real world.' }, cta: { zh: '浏览研究', en: 'Explore research' }, contact: { zh: '联系我', en: 'Say hello' }, locationLabel: { zh: '目前在', en: 'Based in' }, focusLabel: { zh: '专注于', en: 'Focused on' }, portraitNote: { zh: '把好奇心变成可验证的系统', en: 'Turning curiosity into verifiable systems' }, marquee: { zh: '精选研究 · 空间智能 · 多模态模型 · 具身智能 · ', en: 'SELECTED WORK · SPATIAL INTELLIGENCE · MULTIMODAL MODELS · EMBODIED AGENTS · ' }, scroll: { zh: '向下探索', en: 'Scroll to explore' } },
    about: { kicker: { zh: 'ABOUT / 关于我', en: 'ABOUT' }, title: { zh: '让模型拥有<br /><em>空间感</em>与想象力。', en: 'Giving models a<br /><em>sense of space</em> and imagination.' }, body: { zh: '我的研究围绕多模态大模型、空间理解、世界模型与具身智能展开。我关心的不只是模型“看到了什么”，也关心它能否在观察变化时保持一个稳定、可推演的世界状态。', en: 'My research explores multimodal large language models, spatial understanding, world models, and embodied intelligence. I care not only about what a model sees, but whether it can maintain a stable, predictable world state as observations change.' }, body2: { zh: '目前是中国科学院大学自然语言处理方向直博生，培养单位为中国科学院自动化研究所。曾在启元实验室、360 智脑团队参与研究型实习，长期与开放社区分享数据集、基准和工具。', en: 'I am a direct-entry Ph.D. student in NLP at UCAS, based at the Institute of Automation. I have worked with Qiyuan Lab and 360 Zhinao, and share datasets, benchmarks, and tools with the open research community.' } },
    stats: { research: { zh: '核心研究主线', en: 'research threads' }, dataset: { zh: 'ChineseWebText 2.0 数据集', en: 'ChineseWebText 2.0 dataset' }, download: { zh: 'MulSeT 累计下载', en: 'MulSeT downloads' }, speed: { zh: '推理速度提升（项目目标）', en: 'target inference speed-up' } },
    publication: { kicker: { zh: 'PUBLICATION / 论文', en: 'PUBLICATION' }, all: { zh: 'Google Scholar', en: 'Google Scholar' } },
    project: { kicker: { zh: 'PROJECT / 项目', en: 'PROJECTS' }, note: { zh: '从研究问题到可用工具', en: 'From research questions to useful tools' } },
    reward: { kicker: { zh: 'REWARD / 荣誉', en: 'AWARDS' }, title: { zh: '每一次认可，<br /><em>都指向下一次出发。</em>', en: 'Every recognition<br /><em>points to what comes next.</em>' } },
    leadership: { kicker: { zh: 'COMMUNITY / 学生工作', en: 'COMMUNITY' }, title: { zh: '把研究之外的<br /><em>连接</em>也做好。', en: 'Building the<br /><em>connections</em> around research.' } },
    highlights: { kicker: { zh: 'MORE / 其他亮点', en: 'MORE' }, note: { zh: '研究之外，也保持表达与行动', en: 'Staying expressive and active beyond research' } },
    life: { kicker: { zh: 'LIFE / 生活记录', en: 'LIFE' }, note: { zh: '在路上，保持感受力', en: 'Stay receptive, wherever you are' }, title: { zh: '研究之外，<br /><em>也要去看世界。</em>', en: 'Beyond research,<br /><em>go see the world.</em>' }, body: { zh: '这里会持续记录活动、旅行和那些让日常变得有光的瞬间。照片可以直接放进 assets/life/ 文件夹，再在内容文件里替换路径。', en: 'A living archive of activities, travels, and the small moments that make ordinary days luminous. Drop photos into assets/life/ and replace the paths in the content file.' }, routeLabel: { zh: 'GLOBAL MAP / 全球地图', en: 'GLOBAL MAP' }, routeFuture: { zh: '下一站？', en: 'Next stop?' }, routeFutureSub: { zh: '等一场新的相遇', en: 'Waiting for a new encounter' } },
    footer: { made: { zh: '持续研究，持续生活。', en: 'Keep researching. Keep living.' }, update: { zh: '最后更新：2026.09', en: 'Updated: 2026.09' } }
  };

  document.querySelectorAll('.lang-btn').forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = navLinks.map((link) => document.getElementById(link.dataset.section)).filter(Boolean);
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle('active', link.dataset.section === entry.target.id)); }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => observer.observe(section));
  setLanguage(lang);
})();
