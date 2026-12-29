const $ = selector => document.querySelector(selector);
const robots = [
  { id: 'go2', name: 'Unitree Go2', type: 1, skill: ['上下台阶', 'Stair climbing'],
    info: ['台阶插件会让 Go2 自动上下台阶。你也可以用摇杆接管，观察每条腿在台阶边缘的落脚位置。', 'The steps plugin guides Go2 up and down stairs. Take over with the joystick to explore how each foot lands near the edge.'] },
  { id: 'g1', name: 'Unitree G1', type: 2, skill: ['舞蹈', 'Dance'],
    info: ['G1 的舞蹈插件包含「舞蹈 102」和「江南舞」。切换到侧视角，可以观察躯干和双腿如何协调运动。', 'G1 supports Dance 102 and Gangnam Style. Use the side view to see how the torso coordinates with the legs.'] },
  { id: 'm20', name: 'DEEP Robotics M20', type: 3, skill: ['轮足移动', 'Wheeled locomotion'],
    info: ['M20 用轮足移动。上下推动摇杆控制前进或后退，左右推动摇杆转向。', 'M20 moves on wheels mounted on its legs. Push the joystick up or down to drive forward or back, and sideways to steer.'] },
  { id: 'lite3', name: 'DEEP Robotics Lite3', type: 1, skill: ['行走', 'Walking'],
    info: ['Lite3 的行走插件支持前进、后退和转向。在俯视角下，可以观察机器人转向时的步态变化。', 'The Lite3 walking plugin supports forward and backward motion and turning. Inspect changes in gait from above.'] },
  { id: 't800', name: 'EngineAI T800', type: 2, skill: ['行走与舞蹈', 'Walking and dance'],
    info: ['T800 可以加载行走或舞蹈插件。行走时用摇杆控制方向，舞蹈模式会自动跟随参考轨迹，结束后暂停。', 'Steer T800 using the walking plugin, or load a dance routine. Playback pauses at the end of the reference motion.'] },
  { id: 'b2w', name: 'Unitree B2-W', type: 3, skill: ['轮足移动', 'Wheeled locomotion'],
    info: ['在操控模式下用摇杆驾驶 B2-W。切换到侧视角，可以同时观察轮子的旋转和腿部姿态。', 'Drive B2-W with the joystick in Control mode. The side view shows the wheel rotation and leg posture together.'] }
];

const filters = [...document.querySelectorAll('.filters button')];
let lang = 0;
let slide = 0;
const imagePath = robot => 'assets/' + robot.id + '.webp';
const cards = robots.map(robot => {
  const card = document.createElement('button');
  card.className = 'card';
  card.innerHTML = `<img src="${imagePath(robot)}" alt="" loading="lazy"><span class="kind"></span>
    <strong>${robot.name}</strong><span class="skill"></span><svg><use href="#arrow"/></svg>`;
  card.onclick = () => openModal(robot.name, robot.info[lang], robot);
  $('#cards').append(card);
  return card;
});
function labelCards() {
  cards.forEach((card, i) => {
    card.querySelector('.kind').textContent = filters[robots[i].type].textContent;
    card.querySelector('.skill').textContent = robots[i].skill[lang];
  });
}
labelCards();
filters.forEach((button, type) => {
  button.onclick = () => {
    filters.forEach(filter => filter.setAttribute('aria-pressed', filter === button));
    cards.forEach((card, i) => { card.hidden = type !== 0 && robots[i].type !== type; });
  };
});

function move(delta) {
  slide = (slide + delta + 3) % 3;
  const robot = robots[slide];
  $('#featured').src = imagePath(robot);
  $('#featured').alt = $('#caption').textContent = robot.name;
  $('.stage').dataset.model = robot.id;
  $('#number').textContent = '0' + (slide + 1);
  $('.track i').style.transform = 'translateX(' + slide * 100 + '%)';
}
$('#next').onclick = () => move(1);
$('#prev').onclick = () => move(-1);
let startX;
$('.stage').onpointerdown = e => { startX = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); };
$('.stage').onpointerup = e => {
  if (Math.abs(e.clientX - startX) > 45) move(e.clientX < startX ? 1 : -1);
};

const modal = $('#modal');
const video = $('video');
function openModal(title, description, robot, demo = false) {
  $('#dialogTitle').textContent = title;
  $('#description').textContent = description;
  $('#detail').hidden = !robot;
  if (robot) $('#detail').src = imagePath(robot);
  video.hidden = !demo;
  modal.showModal();
  if (demo) video.play().catch(() => { /* Native controls remain available. */ });
}
$('#watch').onclick = () => openModal(
  ['Unitree Go2 · 上下台阶', 'Unitree Go2 · Stair climbing'][lang],
  ['在这段 MuJoCo 仿真中，Go2 的 ONNX 运动策略根据前进指令、机身姿态和关节状态，协调四条腿上下台阶。',
   'In this MuJoCo simulation, an ONNX control policy guides Go2 up and down the stairs. It uses the forward command, body orientation and joint states to coordinate all four legs.'][lang],
  null, true
);
$('#credits').onclick = () => openModal($('#credits').textContent,
  ['机器人展示图根据宇树科技、云深处科技和众擎机器人的仿真模型渲染，材质与配色用于示意。视频使用 MuJoCo 和 Go2 台阶插件录制。各品牌与商标归相应权利人所有。',
   'The illustrations use simulation models from Unitree, DEEP Robotics and EngineAI. Materials and colors are illustrative. The recording uses MuJoCo and the Go2 steps plugin. Trademarks belong to their respective owners.'][lang]);
$('#dismiss').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
modal.onclose = () => { video.pause(); if (video.readyState) video.currentTime = 0; };

const menu = $('#menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  $('#nav').classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
const links = [...document.querySelectorAll('nav a')];
function markSection() {
  const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = end ? links.at(-1) : links.filter(link => $(link.hash).getBoundingClientRect().top <= 120).at(-1);
  links.forEach(link => link.classList.toggle('current', link === current));
}
window.addEventListener('scroll', markSection, { passive: true });
markSection();

const labels = [...document.querySelectorAll('[data-en]')];
labels.forEach(el => el.dataset.zh = el.textContent);
$('#lang').onclick = () => {
  lang = 1 - lang;
  document.documentElement.lang = lang ? 'en' : 'zh-CN';
  document.title = ['RobotX · 移动端机器人仿真平台', 'RobotX · Robot simulation on mobile'][lang];
  labels.forEach(el => el.textContent = lang ? el.dataset.en : el.dataset.zh);
  $('#lang').setAttribute('aria-label', lang ? '切换到中文' : 'Switch to English');
  labelCards();
};
