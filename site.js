const viralWorks = [
  {
    id: 'aria',
    name: 'Aria Dreams',
    topic: '系列内容策划',
    video: '和未来婆婆抢火鸡',
    file: 'media/aria-web.mp4',
    poster: 'media/aria-viral.jpg',
    duration: '0:25',
    source: 'https://www.instagram.com/reel/DgNctdiq3gw/',
    views: '106万',
    subtitle: '把家庭关系写成可持续更新的短剧',
    strategy: '用准婆媳关系搭起系列，把节日餐桌、食物和家庭规矩做成可替换的冲突。保留熟悉的角色关系，每集换一个观众能立刻看懂的起因。',
    evidence: '同系列南瓜派篇约 236 万播放。11.30–12.06 周发 7 条，账号周播放约 586 万，环比增长 250.8%。',
  },
  {
    id: 'gugu',
    name: '咕咕嘎嘎',
    topic: '角色 IP 定位',
    video: '帮人类处理伤口',
    file: 'media/gugu-web.mp4',
    poster: 'media/gugu-viral.jpg',
    duration: '0:15',
    source: 'https://www.tiktok.com/@medeo_recipe3/video/7624267408584314143',
    views: '200万',
    subtitle: '让同一个角色走进不同的人类场景',
    strategy: '确定小角色认真帮忙的反差，把生活任务写成角色能主动解决的问题。制作上固定角色外观和行为方式，随选题替换任务和道具。',
    evidence: '同系列「真实世界抓鱼」篇播放量达 110 万。',
  },
  {
    id: 'pet',
    name: '宠物内容矩阵',
    topic: '垂类账号定位',
    video: '宠物天堂',
    file: 'media/pet-web.mp4',
    poster: 'media/pet-viral.jpg',
    duration: '0:15',
    source: 'https://www.instagram.com/reel/DfCr3fHuFHc/',
    subtitle: '用两个账号承接两种宠物内容需求',
    strategy: '把宠物纪念和宠物搞怪做成独立账号，前者侧重陪伴与治愈，后者用反差和笑点吸引观众。两边分别组织选题和制作模板。',
    evidence: '09.28–10.12，宠物纪念和搞怪账号合计约 170.3 万播放。',
  },
  {
    id: 'worldcup',
    name: '世界杯热点',
    topic: 'Medeo 官号 · 热点创意与版本测试',
    video: '世界杯热点',
    file: 'media/worldcup-web.mp4',
    poster: 'media/worldcup-viral.jpg',
    duration: '0:08',
    subtitle: '把世界杯话题转成一眼能懂的短视频',
    strategy: '围绕亚马尔和梅西设计球场婴儿车的反差画面，并用同题材的 3D 动画版本测试另一种表现方式。',
    evidence: '同一选题的两条发布成片中，婴儿车篇约 93.4 万播放，奖杯篇约 4.6 万播放。',
  },
].map(work => ({ ...work, isViral: true }));

const brandWorks = [
  {
    id: 'brand-budget',
    file: 'media/brand-budget-web.mp4',
    duration: '1:16',
    name: '小预算，拍出品牌大片',
    topic: 'Medeo 官号 · 品牌宣传',
    video: 'Tiny budget? Make it look expensive with Medeo!',
    strategy: '从低预算的广告需求出发，用不同商业视觉场景展现 Medeo Recipe 的生成效果。',
    art: 'landscape',
  },
  {
    id: 'brand-trend',
    file: 'media/brand-trend-web.mp4',
    duration: '0:38',
    name: '用 AI 把热点变成自己的内容',
    topic: 'Medeo 官号 · 品牌宣传',
    video: 'See a Trend You Love? Make Your Own with AI',
    strategy: '以热门内容为起点，呈现 Medeo Creative OS 从趋势发现、制作到社媒发布的使用场景。',
    art: 'landscape',
  },
];

const avatarWorks = [
  {
    id: 'christmas-avatars',
    name: '圣诞爱情短片',
    topic: 'Medeo 官号 · 数字演员演示',
    video: '圣诞爱情短片',
    strategy: '把角色参考和最终画面放在一起，展示数字演员在节日剧情中的造型、表情与互动。',
    file: 'media/christmas-avatars-web.mp4',
    duration: '0:28',
  },
  {
    id: 'floating-ad',
    name: '悬浮咖啡产品广告',
    topic: 'Medeo 官号 · 数字演员广告',
    video: '悬浮咖啡产品广告',
    strategy: '将人物与产品参考转化为广告画面，展示数字演员如何通过动作带出悬浮产品。',
    file: 'media/floating-ad-web.mp4',
    duration: '0:12',
  },
  {
    id: 'aria-christmas',
    name: 'Aria Dreams · 欢迎加入这个家',
    topic: 'Aria Dreams · 数字人剧情演绎',
    video: 'Aria Dreams · 欢迎加入这个家',
    strategy: '用节日团聚场景展示数字演员的对白、反应和人物关系。',
    file: 'media/aria-christmas-web.mp4',
    duration: '0:30',
  },
  {
    id: 'aria-goth',
    name: 'Aria Dreams · 奶奶的哥特改造',
    topic: 'Aria Dreams · 数字人角色造型',
    video: 'Aria Dreams · 奶奶的哥特改造',
    strategy: '围绕祖孙互动安排造型反差，用服化、表情和动作让角色变化推动剧情。',
    file: 'media/aria-goth-web.mp4',
    duration: '0:29',
  },
];

const reviewWorks = [
  {
    id: 'model-match',
    name: 'GPT-6 Sol 与 Fable5.1 对比',
    topic: '视频模型对比 · 水墨短片',
    video: 'GPT-6 Sol 与 Fable5.1 对比',
    strategy: '并排展示同一水墨动作主题下的两版成片，便于对照角色动作、画面风格与镜头表现。',
    file: 'media/model-match-web.mp4',
    duration: '0:30',
    art: 'landscape',
  },
  {
    id: 'pet-mv',
    name: 'Seedance 2.5 · 宠物 K-pop MV',
    topic: 'Medeo 官号 · 模型应用测试',
    video: 'Seedance 2.5 · 宠物 K-pop MV',
    strategy: '并列展示分镜、提示词与生成片段，呈现同一个宠物角色在不同舞台镜头里的造型与动作。',
    file: 'media/pet-mv-web.mp4',
    duration: '0:30',
  },
];

const cover = ({ id, poster }) => poster ?? `media/${id}-cover.jpg`;
const playbackTitle = project => project.isViral ? project.video : project.name;
const player = document.querySelector('.player');
const playerContent = player.querySelector('.player-content');
const playerError = player.querySelector('.player-error');
let previousFocus;

function showVideo(project, trigger) {
  if (!project.file) return;
  previousFocus = trigger;
  player.querySelector('h2').textContent = playbackTitle(project);
  player.classList.toggle('player--landscape', project.art === 'landscape');
  playerError.hidden = true;
  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.poster = cover(project);
  video.setAttribute('aria-label', project.video);
  video.addEventListener('error', () => {
    if (video.isConnected) playerError.hidden = false;
  });
  video.addEventListener('playing', () => { playerError.hidden = true; });
  video.src = project.file;
  playerContent.replaceChildren(video);
  player.showModal();
  // Keep the user gesture for mobile playback. Native controls remain available.
  video.play().catch(() => {});
}

playerError.querySelector('button').addEventListener('click', () => {
  const video = playerContent.querySelector('video');
  if (!video) return;
  playerError.hidden = true;
  video.load();
  video.play().catch(() => {});
});
function closePlayer() {
  const video = playerContent.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  playerContent.replaceChildren();
  if (player.open) player.close();
  previousFocus?.focus({ preventScroll: true });
  previousFocus = null;
}
player.querySelector('[data-close]').addEventListener('click', closePlayer);
player.addEventListener('click', event => {
  if (event.target === player) closePlayer();
});
player.addEventListener('close', () => {
  if (!player.open && playerContent.firstChild) closePlayer();
});

function playable(project, className) {
  const control = document.createElement(project.file ? 'button' : 'a');
  control.className = className;
  if (project.file) {
    control.type = 'button';
    control.setAttribute('aria-label', '播放《' + playbackTitle(project) + '》');
    control.setAttribute('aria-haspopup', 'dialog');
  } else {
    control.href = '#' + project.id;
    control.setAttribute('aria-label', '查看图文案例《' + project.name + '》');
  }
  return control;
}

function addWork(project, grid) {
  const article = document.createElement('article');
  article.className = 'showcase';
  article.id = project.id;
  const media = project.file ? playable(project, 'showcase-art') : document.createElement('div');
  if (!project.file) media.className = 'showcase-art';
  if (project.art === 'landscape') media.classList.add('showcase-art--landscape');
  media.style.setProperty('--cover', "url('" + cover(project) + "')");
  const poster = new Image();
  poster.alt = project.file ? '' : project.video;
  poster.loading = 'lazy';
  poster.src = cover(project);
  const badge = document.createElement('span');
  badge.className = 'media-badge';
  badge.textContent = project.file ? project.duration : '图文案例';
  media.append(poster, badge);
  if (project.file) {
    media.insertAdjacentHTML('beforeend', '<span class="play-icon" aria-hidden="true">▶</span>');
    media.addEventListener('click', () => showVideo(project, media));
  }
  const details = document.createElement('div');
  details.className = 'showcase-copy';
  details.innerHTML = `
    <p class="eyebrow">${project.topic}</p>
    <h4>${project.name}</h4>
    ${project.isViral && project.name !== project.video ? `<p class="showcase-feature">${project.video}${project.views ? ' · ' + project.views + '播放' : ''}</p>` : ''}
    <p>${project.strategy}</p>
    ${project.evidence ? `<p class="showcase-evidence">${project.evidence}</p>` : ''}
    `;
  if (project.source) {
    const source = document.createElement('a');
    source.className = 'work-source';
    source.href = project.source;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    const platform = new URL(project.source).hostname === 'www.tiktok.com' ? 'TikTok' : 'Instagram';
    source.textContent = platform + ' 原帖 ↗';
    source.setAttribute('aria-label', '在新窗口查看《' + project.video + '》的 ' + platform + ' 原帖');
    details.append(source);
  }
  article.append(media, details);
  grid.append(article);
}

for (const [category, works] of Object.entries({brand: brandWorks, viral: viralWorks, avatar: avatarWorks, review: reviewWorks})) {
  const grid = document.querySelector(`[data-works="${category}"]`);
  for (const project of works) addWork(project, grid);
}

const filterButtons = [...document.querySelectorAll('[data-filter]')];
const groups = [...document.querySelectorAll('.work-group')];
function filterWorks(category) {
  for (const button of filterButtons) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  for (const group of groups) group.hidden = category !== 'all' && group.id !== category;
}

for (const button of filterButtons) {
  button.addEventListener('click', () => filterWorks(button.dataset.filter));
}
document.querySelectorAll('[data-filter-link]').forEach(link => {
  link.addEventListener('click', () => filterWorks(link.dataset.filterLink));
});
function revealWorkFromHash() {
  const target = document.getElementById(location.hash.slice(1));
  const group = target?.closest('.work-group');
  if (group?.hidden) {
    filterWorks(group.id);
    target.scrollIntoView();
  }
}
const initialGroup = document.getElementById(location.hash.slice(1))?.closest('.work-group');
filterWorks(initialGroup?.id ?? 'brand');
window.addEventListener('hashchange', revealWorkFromHash);

const workflow = document.querySelector('#workflow');
function revealWorkflowFromHash() {
  if (location.hash === '#workflow') workflow.open = true;
}
revealWorkflowFromHash();
window.addEventListener('hashchange', revealWorkflowFromHash);
document.querySelector('a[href="#workflow"]').addEventListener('click', () => { workflow.open = true; });

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const featured = [brandWorks[0], viralWorks[0], avatarWorks[0], reviewWorks[1]];

// The shelf and the work library share their media and playback destinations.
const shelfNames = {
  'floating-ad': '产品广告系列',
  aria: '高质量数字人账号案例',
  'aria-christmas': '高质量数字人账号案例',
  'aria-goth': '高质量数字人账号案例',
  'model-match': '模型测评',
  'pet-mv': '模型测评',
  gugu: 'viral短视频案例',
  pet: 'viral短视频案例',
};

const jackets = {
  impact: ['AI MCN', '海外内容增长', 'gold', 'block', 'media/aria-christmas-cover.jpg'],
  tob: ['Duolingo', '品牌 IP 工作流提案', 'ivory', 'script', 'media/duo-step.jpg'],
  product: ['MEME STICKER', 'AI 产品运营', 'red', 'poster', 'media/meme-quiz.jpg'],
  'brand-budget': ['MEDEO', '品牌视觉策划', 'indigo', 'sport'],
  'brand-trend': ['Trend Lab', '热点创意转化', 'black', 'script'],
  aria: [shelfNames.aria, '系列短剧策划', 'ivory', 'script'],
  gugu: [shelfNames.gugu, '角色 IP 定位', 'sky', 'block'],
  pet: ['Pet Stories', '垂类账号定位', 'wine', 'script'],
  worldcup: ['WORLD CUP', '热点创意测试', 'gold', 'sport'],
  'christmas-avatars': ['Christmas', '数字演员选角', 'black', 'script'],
  'floating-ad': ['COFFEE', '数字人广告', 'cream', 'block'],
  'aria-christmas': ['Homecoming', '数字人剧情演绎', 'sky', 'script'],
  'aria-goth': ['GOTHIC', '数字人造型设计', 'red', 'poster'],
  'model-match': ['水墨对决', '模型对比测评', 'ivory', 'block'],
  'pet-mv': ['K-POP', '模型应用测试', 'indigo', 'sport'],
};

function printWear() {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 760;
  const ctx = canvas.getContext('2d');
  const pixels = ctx.createImageData(canvas.width, canvas.height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const x = i / 4 % canvas.width;
    const y = Math.floor(i / 4 / canvas.width);
    const edge = Math.min(x, canvas.width - x, y * 2, (canvas.height - y) * 2);
    const worn = Math.random() * 10 > edge;
    const color = worn || Math.random() < .5 ? 255 : 0;
    pixels.data.fill(color, i, i + 3);
    pixels.data[i + 3] = Math.random() * (worn ? 210 : 55);
  }
  ctx.putImageData(pixels, 0, 0);
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    ctx.strokeStyle = 'rgba(255,248,222,.34)';
    ctx.lineWidth = Math.random() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.random() * 12 - 6, y + Math.random() * 16);
    ctx.stroke();
  }
  return 'url(' + canvas.toDataURL() + ')';
}

function initTapeShelf() {
  const shelf = document.querySelector('.shelf');
  const stage = shelf.querySelector('.shelf-stage');
  const tapes = shelf.querySelector('[data-tapes]');
  const filters = [...shelf.querySelectorAll('[data-shelf-filter]')];
  const title = shelf.querySelector('.shelf-title');
  const actions = shelf.querySelector('.shelf-actions');
  const projects = [...document.querySelectorAll('.project-list > article')].map(article => ({
    id: article.id, name: article.querySelector('h3').textContent,
  }));
  const collections = { project: projects, brand: brandWorks, viral: viralWorks, avatar: avatarWorks, review: reviewWorks };
  const entries = [];
  shelf.style.setProperty('--print-wear', printWear());
  const bio = document.querySelector('.hero-aside p');
  bio.classList.add('hero-bio');
  document.querySelector('.hero-role').after(bio);
  for (const [group, items] of Object.entries(collections)) {
    const label = filters.find(filter => filter.dataset.shelfFilter === group).textContent;
    for (const work of items) {
      const name = shelfNames[work.id];
      const item = name ? { ...work, name } : work;
      const [lettering, skill, color, style, art] = jackets[item.id];
      const image = '<span class="still"><img src="' + (art || cover(item)) + '" alt="" draggable="false"></span>';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'shelf-tape ' + color + ' ' + style;
      button.dataset.jacket = item.id;
      button.setAttribute('aria-label', label + ' · ' + item.name + ' · ' + skill);
      button.innerHTML = `
        <span class="tape-body" aria-hidden="true">
          <span class="tape-spine">
            <span class="vhs-logo">VHS</span>
            <span class="ornament">${style === 'sport' ? '★' : '✦'}</span>
            <b>${lettering}</b>
            ${image}
            <span class="tape-code">YU–${String(entries.length + 1).padStart(2, '0')}</span>
          </span>
          <span class="tape-cassette"><i></i></span>
          <span class="tape-front">
            <span class="jacket-top"><span class="vhs-logo">VHS</span> YUNI YU</span>
            ${image}
            <b>${lettering}</b>
            <span class="jacket-skill">${skill}</span>
          </span>
        </span>`;
      if (item.id === 'impact') {
        const collage = button.querySelector('.tape-front .still');
        collage.replaceChildren(...viralWorks.map(work => {
          const frame = new Image();
          frame.src = cover(work);
          frame.alt = '';
          frame.draggable = false;
          return frame;
        }));
      }
      button.setAttribute('aria-controls', 'shelf-info');
      const entry = { item, group, skill, button };
      entries.push(entry);
      button.addEventListener('click', () => {
        if (!dragged) select(visible.indexOf(entry), entry !== opened);
      });
      button.addEventListener('pointerenter', event => {
        if (!opened && !drag && event.pointerType === 'mouse') title.textContent = skill + ' · ' + item.name;
      });
      button.addEventListener('pointerleave', () => {
        if (!opened) title.textContent = '点击录像带，展开封面';
      });
      tapes.append(button);
    }
  }

  let visible = entries;
  const firstSlot = () => visible.length === entries.length ? 1 : Math.floor(visible.length / 2);
  let center = firstSlot();
  let opened;
  let drag;
  let dragged = false;
  function layout() {
    const count = visible.length;
    visible.forEach(({ button }, index) => {
      // Wrap cases at the far edges while keeping the opened sleeve centered.
      let distance = index - center;
      if (distance > count / 2) distance -= count;
      if (distance < -count / 2) distance += count;
      if (!opened && count <= 4) distance = index - (count - 1) / 2;
      const previous = Number(button.style.getPropertyValue('--slot'));
      const wrap = count > 4 && Math.abs(previous - distance) > count / 2;
      if (wrap) button.style.transition = 'none';
      button.style.setProperty('--slot', distance);
      button.style.setProperty('--side', opened ? Math.sign(distance) : 0);
      button.tabIndex = index === center ? 0 : -1;
      button.setAttribute('aria-expanded', String(opened?.button === button));
      if (wrap) {
        button.getBoundingClientRect();
        button.style.transition = '';
      }
    });
  }

  function select(index, expand = true) {
    center = (index + visible.length) % visible.length;
    opened = expand ? visible[center] : null;
    layout();
    actions.replaceChildren();
    if (!opened) {
      title.textContent = '点击录像带，展开封面';
      return;
    }
    const { item, group, skill } = opened;
    title.textContent = item.name;
    const detail = document.createElement('span');
    detail.textContent = skill + (item.views ? ' · ' + item.views + '播放' : '');
    const action = document.createElement('a');
    action.href = '#' + item.id;
    action.textContent = group === 'project' ? '查看项目' : '查看作品详情';
    actions.append(detail, action);
    if (group !== 'project') {
      action.addEventListener('click', () => filterWorks(group));
      if (item.file) {
        const play = playable(item, 'tape-play');
        play.textContent = '播放作品';
        play.addEventListener('click', () => showVideo(item, play));
        actions.append(play);
      } else {
        action.textContent = '查看图文案例';
      }
    }
  }

  for (const filter of filters) {
    filter.addEventListener('click', () => {
      const category = filter.dataset.shelfFilter;
      filters.forEach(option => option.setAttribute('aria-pressed', String(filter === option)));
      visible = entries.filter(entry => category === 'all' || entry.group === category);
      entries.forEach(entry => { entry.button.hidden = !visible.includes(entry); });
      select(firstSlot(), false);
    });
  }
  shelf.querySelector('.tape-prev').addEventListener('click', () => select(center - 1));
  shelf.querySelector('.tape-next').addEventListener('click', () => select(center + 1));
  shelf.addEventListener('keydown', event => {
    if (event.key === 'Escape' && opened) {
      select(center, false);
    } else if (tapes.contains(event.target) && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      select(center + (event.key === 'ArrowLeft' ? -1 : 1));
    } else return;
    visible[center].button.focus({ preventScroll: true });
  });

  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    dragged = false;
    drag = { id: event.pointerId, x: event.clientX };
  });
  stage.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!dragged && Math.abs(dx) < 9) return;
    dragged = true;
    stage.setPointerCapture(event.pointerId);
    tapes.style.transform = 'translateX(' + dx * .55 + 'px)';
  });
  function finishDrag(event) {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    drag = null;
    tapes.style.transform = '';
    if (event.type === 'pointerup' && dragged && Math.abs(dx) > 25) {
      select(center - Math.sign(dx));
    }
    window.setTimeout(() => { dragged = false; }, 0);
  }
  stage.addEventListener('pointerup', finishDrag);
  stage.addEventListener('pointercancel', finishDrag);
  stage.addEventListener('pointerleave', finishDrag);
  select(center, false);
}

function initRing() {
  const ring = document.querySelector('[data-ring]');
  const track = ring.querySelector('[data-track]');
  const cards = [];
  for (const [index, project] of [...featured, ...featured].entries()) {
    const card = playable(project, `ring-card ring-card--${project.id}`);
    const caption = project.views ? `${project.views}播放` : project.topic;
    card.innerHTML = `<img src="${cover(project)}" alt="" draggable="false"><span><b>${project.name}</b><small>${caption}</small></span>`;
    if (index >= featured.length) card.tabIndex = -1;
    card.addEventListener('click', event => {
      if (wasDragged) {
        event.preventDefault();
      } else if (project.file) {
        showVideo(project, card);
      }
    });
    track.append(card);
    cards.push(card);
  }

  let rotation = 20;
  let dragOrigin;
  let wasDragged = false;
  let submitFrame = 0;
  let currentWidth = ring.clientWidth;

  function drawRing() {
    const compact = currentWidth <= 680;
    const radius = Math.min(currentWidth * (compact ? .46 : .481), 930);
    const depth = compact ? 145 : 340;
    cards.forEach((card, i) => {
      const angle = (i * 45 + rotation) * Math.PI / 180;
      const front = Math.cos(angle);
      const x = Math.sin(angle) * radius;
      const z = front * depth * .58;
      const scale = .83 + (front + 1) * .13;
      const y = (1 - front) * (compact ? -17 : -36);
      card.style.setProperty('--pose', `translate3d(${x}px,${y}px,${z}px) rotateY(${Math.sin(angle) * -37}deg) scale(${scale})`);
      card.style.opacity = String(.36 + (front + 1) * .32);
      card.style.zIndex = String(Math.round(16 + front * 10));
    });
  }
  drawRing();
  new ResizeObserver(() => {
    currentWidth = ring.clientWidth;
    drawRing();
  }).observe(ring);

  function rotateBy(degrees) {
    cancelAnimationFrame(submitFrame);
    const start = rotation;
    if (reducedMotion.matches) {
      rotation += degrees;
      drawRing();
      return;
    }
    const startedAt = performance.now();
    function frame(now) {
      const progress = Math.min((now - startedAt) / 380, 1);
      rotation = start + degrees * (1 - (1 - progress) ** 3);
      drawRing();
      if (progress < 1) submitFrame = requestAnimationFrame(frame);
    }
    submitFrame = requestAnimationFrame(frame);
  }
  document.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => rotateBy(Number(button.dataset.step) * 45));
  });
  ring.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    rotateBy(event.key === 'ArrowRight' ? 45 : -45);
  });
  ring.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(submitFrame);
    dragOrigin = { x: event.clientX, rotation, pointer: event.pointerId };
    wasDragged = false;
  });
  ring.addEventListener('pointermove', event => {
    if (dragOrigin?.pointer !== event.pointerId) return;
    const delta = event.clientX - dragOrigin.x;
    if (!wasDragged && Math.abs(delta) < 7) return;
    if (!wasDragged) ring.setPointerCapture(event.pointerId);
    wasDragged = true;
    rotation = dragOrigin.rotation + delta * .23;
    drawRing();
  });
  function finishDrag(event) {
    if (dragOrigin?.pointer !== event.pointerId) return;
    dragOrigin = undefined;
    if (wasDragged) window.setTimeout(() => { wasDragged = false; }, 50);
  }
  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);
}

if (document.documentElement.dataset.hero === 'vhs') initTapeShelf();
else initRing();

const matrixScene = document.querySelector('[data-scroll-metrics]');
const matrixStage = matrixScene.querySelector('.impact-stage');
const stepStories = [...document.querySelectorAll('[data-step-story]')].map(scene => {
  const navigation = scene.querySelector('[data-story-navigation]');
  return {
    scene,
    stage: scene.querySelector('[data-story-stage]'),
    navigation,
    buttons: [...navigation.querySelectorAll('button')],
    panels: [...scene.querySelectorAll('[data-story-panel]')],
    active: -1,
  };
});
const compactHeight = matchMedia('(max-height: 500px)');
let scrollFrame;

function readScrollScene(scene, stage) {
  const bounds = scene.getBoundingClientRect();
  const pinTop = parseFloat(getComputedStyle(stage).top);
  const distance = Math.max(1, bounds.height - stage.offsetHeight);
  return {
    progress: Math.max(0, Math.min(1, (pinTop - bounds.top) / distance)),
    start: window.scrollY + bounds.top - pinTop,
    distance,
  };
}

function showStoryStep(story, progress) {
  story.scene.style.setProperty('--progress', progress.toFixed(3));
  const step = Math.min(story.panels.length - 1, Math.floor(progress * story.panels.length));
  if (step === story.active) return;
  story.stage.style.setProperty('--direction', step > story.active ? 1 : -1);
  story.stage.style.setProperty('--step', step);
  story.active = step;
  story.panels.forEach((panel, index) => {
    panel.classList.toggle('is-current', index === step);
    panel.inert = index !== step;
  });
  story.buttons.forEach((button, index) => {
    if (index === step) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
}

function setStoryMotion(story, animate) {
  if (story.scene.hasAttribute('data-ready') === animate) return;
  story.scene.toggleAttribute('data-ready', animate);
  story.navigation.hidden = !animate;
  if (animate) return;
  clearTimeout(story.scrollTimer);
  story.selecting = false;
  story.active = -1;
  story.panels.forEach(panel => {
    panel.inert = false;
    panel.classList.remove('is-current');
  });
}

// A direct selection skips intermediate panels during smooth page scrolling.
function resumeStoryScroll(story) {
  clearTimeout(story.scrollTimer);
  story.scrollTimer = setTimeout(() => {
    story.selecting = false;
    queueScrollStoryUpdate();
  }, 140);
}

function updateScrollStories() {
  scrollFrame = undefined;
  const animate = !reducedMotion.matches && !compactHeight.matches;
  if (matrixScene.hasAttribute('data-ready') !== animate) matrixScene.toggleAttribute('data-ready', animate);
  const matrixProgress = animate ? readScrollScene(matrixScene, matrixStage).progress : 1;
  matrixScene.style.setProperty('--progress', matrixProgress.toFixed(3));
  for (const story of stepStories) {
    setStoryMotion(story, animate);
    if (!animate) continue;
    if (story.selecting) resumeStoryScroll(story);
    else showStoryStep(story, readScrollScene(story.scene, story.stage).progress);
  }
}

function queueScrollStoryUpdate() {
  if (scrollFrame === undefined) scrollFrame = requestAnimationFrame(updateScrollStories);
}

for (const story of stepStories) {
  story.buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const { start, distance } = readScrollScene(story.scene, story.stage);
      const fraction = (index + .18) / story.buttons.length;
      story.selecting = true;
      showStoryStep(story, fraction);
      resumeStoryScroll(story);
      window.scrollTo({ top: start + fraction * distance, behavior: 'smooth' });
    });
  });
}

const sampleQuiz = document.querySelector('.meme-panel--quiz');
const tryQuiz = document.querySelector('.meme-try');
tryQuiz.hidden = false;
tryQuiz.addEventListener('click', () => {
  const quizStep = document.querySelector('.meme-navigation button:nth-child(2)');
  if (quizStep.closest('[data-ready]')) quizStep.click();
  else sampleQuiz.scrollIntoView({ block: 'center', behavior: 'instant' });
  sampleQuiz.querySelector('h5').focus({ preventScroll: true });
});
const answers = sampleQuiz.querySelectorAll('[data-leaf]');
for (const answer of answers) {
  answer.addEventListener('click', () => {
    const correct = answer.dataset.leaf === 'maple';
    for (const option of answers) option.setAttribute('aria-pressed', option === answer);
    sampleQuiz.dataset.result = correct ? 'correct' : 'retry';
    sampleQuiz.querySelector('.sample-feedback').textContent = correct
      ? '答对了！加拿大国旗中央是一片红枫叶。'
      : '再试一次，想想加拿大的别称「枫叶之国」。';
  });
}

updateScrollStories();
window.addEventListener('scroll', queueScrollStoryUpdate, { passive: true });
window.addEventListener('resize', queueScrollStoryUpdate, { passive: true });
reducedMotion.addEventListener('change', queueScrollStoryUpdate);
compactHeight.addEventListener('change', queueScrollStoryUpdate);
