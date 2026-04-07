const CHARACTERS = [{"id": 1, "name": "Авиатор Пинг", "src": "img/char_01.jpg", "price": 0, "click": 1, "afk": 0.2}, {"id": 2, "name": "Лесной Гоб", "src": "img/char_02.jpg", "price": 60, "click": 2, "afk": 0.4}, {"id": 3, "name": "Огнедино", "src": "img/char_03.jpg", "price": 140, "click": 2, "afk": 0.4}, {"id": 4, "name": "Шеф Мишка", "src": "img/char_04.jpg", "price": 280, "click": 4, "afk": 0.7}, {"id": 5, "name": "Кроле-Маг", "src": "img/char_05.jpg", "price": 520, "click": 6, "afk": 1.1}, {"id": 6, "name": "Исследомыш", "src": "img/char_06.jpg", "price": 900, "click": 9, "afk": 1.6}, {"id": 7, "name": "Неомыш-Рыцарь", "src": "img/char_07.jpg", "price": 1500, "click": 14, "afk": 2.5}, {"id": 8, "name": "Лютнежаб", "src": "img/char_08.jpg", "price": 2400, "click": 21, "afk": 3.8}, {"id": 9, "name": "Космоид", "src": "img/char_09.jpg", "price": 3800, "click": 33, "afk": 5.9}, {"id": 10, "name": "Теневой Гоб", "src": "img/char_10.jpg", "price": 6000, "click": 52, "afk": 9.4}, {"id": 11, "name": "Листохвост", "src": "img/char_11.jpg", "price": 9500, "click": 80, "afk": 14.4}, {"id": 12, "name": "Панда-Сыщик", "src": "img/char_12.jpg", "price": 15000, "click": 124, "afk": 22.3}, {"id": 13, "name": "Плазмоэльф", "src": "img/char_13.jpg", "price": 24000, "click": 192, "afk": 34.6}, {"id": 14, "name": "Пират Пух", "src": "img/char_14.jpg", "price": 38000, "click": 298, "afk": 53.6}, {"id": 15, "name": "Алхимяу", "src": "img/char_15.jpg", "price": 60000, "click": 462, "afk": 83.2}, {"id": 16, "name": "Робобот", "src": "img/char_16.jpg", "price": 95000, "click": 716, "afk": 128.9}, {"id": 17, "name": "Северный Викинг", "src": "img/char_17.jpg", "price": 150000, "click": 1110, "afk": 199.8}, {"id": 18, "name": "Медовый Жук", "src": "img/char_18.jpg", "price": 240000, "click": 1720, "afk": 309.6}, {"id": 19, "name": "Ниндромыш", "src": "img/char_19.jpg", "price": 380000, "click": 2667, "afk": 480.1}, {"id": 20, "name": "Йети-Снежок", "src": "img/char_20.jpg", "price": 600000, "click": 4133, "afk": 743.9}, {"id": 21, "name": "Фея Искра", "src": "img/char_21.jpg", "price": 950000, "click": 6407, "afk": 1153.3}, {"id": 22, "name": "Гоблин Мешочник", "src": "img/char_22.jpg", "price": 1450000, "click": 9930, "afk": 1787.4}, {"id": 23, "name": "Космо-Зет", "src": "img/char_23.jpg", "price": 2100000, "click": 15392, "afk": 2770.6}, {"id": 24, "name": "Лютнист Ляг", "src": "img/char_24.jpg", "price": 3000000, "click": 23858, "afk": 4294.4}, {"id": 25, "name": "Мышарь Паладин", "src": "img/char_25.jpg", "price": 4100000, "click": 36979, "afk": 6656.2}, {"id": 26, "name": "Картограф Крот", "src": "img/char_26.jpg", "price": 5500000, "click": 57318, "afk": 10317.2}, {"id": 27, "name": "Шеф-Мишка", "src": "img/char_27.jpg", "price": 7000000, "click": 88843, "afk": 15991.7}, {"id": 28, "name": "Дино-Снежок", "src": "img/char_28.jpg", "price": 8200000, "click": 137707, "afk": 24787.3}, {"id": 29, "name": "Гоблин Друид", "src": "img/char_29.jpg", "price": 9200000, "click": 213446, "afk": 38420.3}, {"id": 30, "name": "Крол Магистр", "src": "img/char_30.jpg", "price": 10000000, "click": 330841, "afk": 59551.4}];

const state = {
  money: 0,
  owned: { 1: 1 },
  activeId: 1,
  rebirths: 0,
  multiplier: 1,
  adBoostUntil: 0,
  lastTick: Date.now()
};

const SAVE_KEY = 'brainrot_clicker_mobile_v2';

function fmt(n) {
  n = Number(n || 0);
  if (Math.abs(n) >= 1000) return '$' + Math.floor(n).toLocaleString('en-US');
  if (Math.abs(n - Math.round(n)) < 0.0001) return '$' + Math.round(n);
  return '$' + (Math.round(n * 10) / 10).toString();
}
function fmtPlain(n) {
  n = Number(n || 0);
  if (Math.abs(n) >= 1000) return Math.floor(n).toLocaleString('en-US');
  if (Math.abs(n - Math.round(n)) < 0.0001) return String(Math.round(n));
  return String(Math.round(n * 10) / 10);
}
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const heroImg = $('#heroImg');
const stage = $('#stage');

let playerCloud = null;
let cloudEnabled = false;
let saveCloudTimer = null;
const DEFAULT_SETTINGS = { master: 1, sfx: 0.8, bg: 0.25 };
const COMBO_STEPS = [
  { clicks: 50, mult: 1.5, sound: 'combo1', delay: 100 },
  { clicks: 150, mult: 2.0, sound: 'combo2', delay: 100 },
  { clicks: 350, mult: 2.5, sound: 'combo2', delay: 100 },
  { clicks: 500, mult: 3.0, sound: 'combo3', delay: 100 },
  { clicks: 650, mult: 3.3, sound: 'combo4', delay: 200 },
  { clicks: 750, mult: 3.5, sound: 'combo4', delay: 200 },
  { clicks: 800, mult: 4.0, sound: 'combo5', delay: 300 },
  { clicks: 1000, mult: 5.0, sound: 'combo5', delay: 300, finale: 'full' }
];
let comboClicks = 0;
let comboLevelIndex = -1;
let comboMultiplier = 1;
let comboTimer = null;
const audioState = { inited:false, unlocked:false, master:1, sfx:0.8, bg:0.25, assets:{}, ctx:null, bgGain:null };

function getSettings(){
  try { return { ...DEFAULT_SETTINGS, ...(JSON.parse(localStorage.getItem('brainrot_settings_v1') || '{}')) }; } catch(e){ return { ...DEFAULT_SETTINGS }; }
}
function saveSettings(){
  localStorage.setItem('brainrot_settings_v1', JSON.stringify({ master: audioState.master, sfx: audioState.sfx, bg: audioState.bg }));
}
function initAudio(){
  if (audioState.inited) return;
  audioState.inited = true;
  const s = getSettings();
  audioState.master = Number(s.master); audioState.sfx = Number(s.sfx); audioState.bg = Number(s.bg);
  const files = { combo1:'audio/combo1.mp3', combo2:'audio/combo2.mp3', combo3:'audio/combo3.mp3', combo4:'audio/combo4.mp3', combo5:'audio/combo5.mp3', full:'audio/full_combo.mp3', semi:'audio/semi_combo.mp3' };
  Object.entries(files).forEach(([k,v]) => { const a = new Audio(v); a.preload = 'auto'; audioState.assets[k] = a; });
}
function unlockAudio(){
  initAudio();
  if (audioState.unlocked) return;
  audioState.unlocked = true;
  try{
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioState.ctx = new Ctx();
    startAmbient();
  }catch(e){}
}
function playSfx(name, delay=0){
  initAudio();
  const base = audioState.assets[name];
  if (!base) return;
  const run = () => {
    try{
      const a = base.cloneNode();
      a.volume = Math.max(0, Math.min(1, audioState.master * audioState.sfx));
      a.play().catch(()=>{});
    }catch(e){}
  };
  if (delay > 0) setTimeout(run, delay); else run();
}
function startAmbient(){
  if (!audioState.ctx || audioState.bgGain) return;
  const ctx = audioState.ctx;
  const gain = ctx.createGain();
  gain.gain.value = Math.max(0.0001, audioState.master * audioState.bg * 0.08);
  gain.connect(ctx.destination);
  const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), lfo = ctx.createOscillator();
  const g1 = ctx.createGain(), g2 = ctx.createGain(), lfoGain = ctx.createGain();
  o1.type='sine'; o2.type='triangle'; lfo.type='sine';
  o1.frequency.value=110; o2.frequency.value=165; lfo.frequency.value=.12;
  g1.gain.value=.25; g2.gain.value=.12; lfoGain.gain.value=20;
  lfo.connect(lfoGain); lfoGain.connect(o2.frequency);
  o1.connect(g1); g1.connect(gain); o2.connect(g2); g2.connect(gain);
  o1.start(); o2.start(); lfo.start();
  audioState.bgGain = gain;
}
function updateAmbientVolume(){
  if (audioState.bgGain) audioState.bgGain.gain.value = Math.max(0.0001, audioState.master * audioState.bg * 0.08);
}
function bindSettingsControls(){
  const m = $('#masterVolume'), s = $('#sfxVolume'), b = $('#bgVolume');
  if (m){ m.value = audioState.master; m.oninput = ()=>{ audioState.master = Number(m.value); saveSettings(); updateAmbientVolume(); }; }
  if (s){ s.value = audioState.sfx; s.oninput = ()=>{ audioState.sfx = Number(s.value); saveSettings(); }; }
  if (b){ b.value = audioState.bg; b.oninput = ()=>{ audioState.bg = Number(b.value); saveSettings(); updateAmbientVolume(); }; }
}
function updateMenuPauseState(){
  isMenuPaused = !!(document.body.classList.contains('mode-shop') || document.body.classList.contains('mode-casino') || ['#dailyOverlay','#settingsOverlay','#langOverlay'].some(sel => { const el = $(sel); return el && el.classList.contains('show'); }));
  syncGameplayState(true);
}
function openSettings(){ bindSettingsControls(); $('#settingsOverlay').classList.add('show'); updateMenuPauseState(); }
function closeSettings(){ $('#settingsOverlay').classList.remove('show'); updateMenuPauseState(); }
function openLang(){ renderLanguageList(); $('#langOverlay').classList.add('show'); updateMenuPauseState(); }
function closeLang(){ $('#langOverlay').classList.remove('show'); updateMenuPauseState(); }

function serializeState(){ return JSON.parse(JSON.stringify(state)); }
async function initCloudPlayer(){
  if (!ysdk || !ysdk.getPlayer) return null;
  try{
    playerCloud = await ysdk.getPlayer();
    cloudEnabled = true;
    const data = await playerCloud.getData(['brainrotSave']);
    if (data && data.brainrotSave){
      Object.assign(state, data.brainrotSave);
      if (!state.owned || typeof state.owned !== 'object') state.owned = {1:1};
      if (!state.activeId) state.activeId = 1;
    }
    return playerCloud;
  }catch(e){ return null; }
}
function scheduleCloudSave(force=false){
  if (!cloudEnabled || !playerCloud) return;
  clearTimeout(saveCloudTimer);
  const runner = async ()=>{ try{ await playerCloud.setData({ brainrotSave: serializeState() }, !!force); }catch(e){} };
  if (force) runner(); else saveCloudTimer = setTimeout(runner, 600);
}
function saveEverywhere(force=false){
  autoSave();
  scheduleCloudSave(force);
}
function getComboStepIndex(clicks){
  let idx = -1;
  for (let i = 0; i < COMBO_STEPS.length; i++) if (clicks >= COMBO_STEPS[i].clicks) idx = i;
  return idx;
}
function showComboBanner(text, sub){
  const el = $('#comboBanner');
  if (!el) return;
  el.innerHTML = `<div class="comboTitle">${text}</div><div class="comboSub">${sub}</div>`;
  el.className = 'comboBanner show';
  const lv = Math.max(0, comboLevelIndex + 1);
  el.classList.add('lv' + Math.min(5, lv));
  document.body.classList.remove('combo-heat-1','combo-heat-2','combo-heat-3','combo-heat-4','combo-heat-5');
  if (lv > 0) document.body.classList.add('combo-heat-' + Math.min(5, lv));
}
function queueComboSounds(step){
  const names = [];
  if (step.sound === 'combo1') names.push('combo1');
  if (step.sound === 'combo2') names.push('combo1','combo2');
  if (step.sound === 'combo3') names.push('combo1','combo2','combo3');
  if (step.sound === 'combo4') names.push('combo1','combo2','combo3','combo4');
  if (step.sound === 'combo5') names.push('combo1','combo2','combo3','combo4','combo5');
  if (step.finale === 'full') names.push('full','semi');
  else if (step.mult >= 3.3) names.push('semi');
  names.forEach((n, i)=>playSfx(n, i * (step.delay || 100)));
}
function updateComboCounter(){
  const el = $('#comboCounter');
  if (!el) return;
  if (comboClicks >= 10){
    el.innerHTML = `<div class="comboCounterValue">${comboClicks}</div><div class="comboCounterLabel">COMBO CLICKS</div>`;
    el.classList.add('show');
  } else {
    el.classList.remove('show');
  }
}
function resetComboVisuals(){
  comboClicks = 0;
  comboLevelIndex = -1;
  comboMultiplier = 1;
  const el = $('#comboBanner');
  if (el) el.className = 'comboBanner';
  document.body.classList.remove('combo-heat-1','combo-heat-2','combo-heat-3','combo-heat-4','combo-heat-5');
  const counter = $('#comboCounter');
  if (counter) counter.classList.remove('show');
}
function onComboClick(){
  comboClicks += 1;
  clearTimeout(comboTimer);
  comboTimer = setTimeout(()=>{ resetComboVisuals(); }, 3000);
  const prev = comboLevelIndex;
  comboLevelIndex = getComboStepIndex(comboClicks);
  comboMultiplier = comboLevelIndex >= 0 ? COMBO_STEPS[comboLevelIndex].mult : 1;
  updateComboCounter();
  if (comboLevelIndex > prev){
    const step = COMBO_STEPS[comboLevelIndex];
    showComboBanner(`${step.mult}X COMBO!!!`, `BOOST x${String(step.mult).replace('.0','')}`);
    queueComboSounds(step);
  }
}

let ysdk = null;
let sdkReady = false;
let gameReadySent = false;
let isPagePaused = false;
let isMenuPaused = false;
let isSdkPaused = false;
let gameplayActive = false;

function safeSDK(fn){
  try { return fn(); } catch (e) { return null; }
}
function getAdBoostMultiplier(){
  return Date.now() < Number(state.adBoostUntil || 0) ? 2 : 1;
}
function canGameplayRun(){
  return !document.hidden && !isPagePaused && !isMenuPaused && !isSdkPaused;
}
function syncGameplayState(force){
  const shouldRun = canGameplayRun();
  if (!ysdk || !ysdk.features || !ysdk.features.GameplayAPI) return;
  if (force || shouldRun !== gameplayActive){
    gameplayActive = shouldRun;
    safeSDK(() => shouldRun ? ysdk.features.GameplayAPI.start() : ysdk.features.GameplayAPI.stop());
  }
}
function pauseAudio(){
  safeSDK(() => audioState.ctx && audioState.ctx.state === 'running' && audioState.ctx.suspend());
  Object.values(audioState.assets || {}).forEach(a => { try { a.pause(); } catch(e){} });
}
function resumeAudio(){
  if (!canGameplayRun()) return;
  safeSDK(() => audioState.ctx && audioState.ctx.state === 'suspended' && audioState.ctx.resume());
}
function markGameReady(){
  if (gameReadySent || !ysdk || !ysdk.features || !ysdk.features.LoadingAPI) return;
  gameReadySent = true;
  safeSDK(() => ysdk.features.LoadingAPI.ready());
}
function handleSdkPause(){
  isSdkPaused = true;
  pauseAudio();
  syncGameplayState(true);
}
function handleSdkResume(){
  isSdkPaused = false;
  resumeAudio();
  syncGameplayState(true);
}

function initYandexSDK(){
  if (typeof YaGames === 'undefined') return Promise.resolve(null);
  return YaGames.init().then(async instance => {
    ysdk = instance;
    sdkReady = true;
    window.ysdk = instance;
    if (ysdk.on) {
      ysdk.on('game_api_pause', handleSdkPause);
      ysdk.on('game_api_resume', handleSdkResume);
    }
    try { await initCloudPlayer(); } catch (e) {}
    return instance;
  }).catch(() => null);
}

const LANGUAGE_OPTIONS = [
  ['ru','🇷🇺','Русский','Русский'],
  ['en','🇬🇧','English','English'],
  ['tr','🇹🇷','Türkçe','Турецкий'],
  ['uk','🇺🇦','Українська','Украинский'],
  ['be','🇧🇾','Беларуская','Белорусский'],
  ['kk','🇰🇿','Қазақша','Казахский'],
  ['uz','🇺🇿',"O'zbekcha",'Узбекский'],
  ['cs','🇨🇿','Čeština','Чешский'],
  ['fa','🇮🇷','فارسی','Персидский'],
  ['he','🇮🇱','עברית','Иврит'],
  ['hy','🇦🇲','Հայերեն','Армянский'],
  ['ja','🇯🇵','日本語','Японский'],
  ['lt','🇱🇹','Lietuvių','Литовский'],
  ['mn','🇲🇳','Монгол','Монгольский'],
  ['ne','🇳🇵','नेपाली','Непальский'],
  ['pt','🇵🇹','Português','Португальский'],
  ['sw','🇹🇿','Kiswahili','Суахили'],
  ['th','🇹🇭','ไทย','Тайский'],
  ['zh','🇨🇳','中文','Китайский'],
  ['am','🇪🇹','አማርኛ','Амхарский'],
  ['bg','🇧🇬','Български','Болгарский'],
  ['da','🇩🇰','Dansk','Датский'],
  ['es','🇪🇸','Español','Испанский'],
  ['fi','🇫🇮','Suomi','Финский'],
  ['hi','🇮🇳','हिन्दी','Хинди'],
  ['id','🇮🇩','Indonesia','Индонезийский'],
  ['ka','🇬🇪','ქართული','Грузинский'],
  ['ko','🇰🇷','한국어','Корейский'],
  ['lv','🇱🇻','Latviešu','Латышский'],
  ['mr','🇮🇳','मराठी','Маратхи'],
  ['nl','🇳🇱','Nederlands','Нидерландский'],
  ['ro','🇷🇴','Română','Румынский'],
  ['sl','🇸🇮','Slovenščina','Словенский'],
  ['ta','🇮🇳','தமிழ்','Тамильский'],
  ['pl','🇵🇱','Polski','Польский'],
  ['de','🇩🇪','Deutsch','Немецкий'],
  ['fr','🇫🇷','Français','Французский'],
  ['it','🇮🇹','Italiano','Итальянский'],
  ['hu','🇭🇺','Magyar','Венгерский'],
  ['sk','🇸🇰','Slovenčina','Словацкий'],
  ['sr','🇷🇸','Srpski','Сербский'],
  ['tk','🇹🇲','Türkmençe','Туркменский'],
  ['vi','🇻🇳','Tiếng Việt','Вьетнамский'],
  ['ar','🇸🇦','العربية','Арабский'],
  ['az','🇦🇿','Azərbaycanca','Азербайджанский'],
  ['ca','🇪🇸','Català','Каталанский'],
];


const HERO_NAMES = {
  ru: ['Авиатор Пинг','Лесной Гоб','Огнедино','Шеф Мишка','Кроле-Маг','Исследомыш','Неомыш-Рыцарь','Фея Искра','Гоблин Мешочник','Космо-Зет','Лютнист Ляг','Мышарь Паладин','Картограф Крот','Шеф-Мишка Премиум','Дино-Снежок','Гоблин Друид','Крол Магистр','Панда Сыщик','Инопланетник','Ляг-Бард','Мышь-Страж','Факельщик','Кекс-Мишка','Дино Снежок+','Друид Лесник','Крол Волшебник','Пират Хомяк','Алхимаг','Робо-Бот','Вики-Кот'],
  en: ['Pilot Ping','Forest Gob','Firedino','Chef Bear','Mage Bunny','Mouse Explorer','Neo Mouse Knight','Spark Fairy','Bag Goblin','Cosmo-Zet','Frog Lutenist','Paladin Mouse','Mole Cartographer','Premium Chef Bear','Snow Dino','Goblin Druid','Rabbit Magister','Detective Panda','Alien Trooper','Frog Bard','Guard Mouse','Torch Scout','Cupcake Bear','Snow Dino+','Forest Druid','Wizard Bunny','Pirate Hamster','Alche-Mage','Robo Bot','Viking Cat'],
  tr: ['Pilot Ping','Orman Gob','Ateş Dino','Aşçı Ayı','Büyücü Tavşan','Fare Kaşif','Neo Fare Şövalye','Kıvılcım Peri','Çuval Goblin','Kozmo-Zet','Kurbağa Lutenist','Paladin Fare','Köstebek Haritacı','Premium Aşçı Ayı','Kar Dino','Goblin Druid','Tavşan Magister','Dedektif Panda','Uzaylı Asker','Kurbağa Ozan','Muhafız Fare','Meşale İzci','Kek Ayı','Kar Dino+','Orman Druid','Büyücü Tavşan','Korsan Hamster','Simya Büyücüsü','Robo Bot','Viking Kedi']
};
function getHeroDisplayName(id){
  const list = HERO_NAMES[currentLang] || HERO_NAMES.en;
  return list[id - 1] || (HERO_NAMES.en[id - 1] || ('Hero ' + id));
}

const I18N = {
  ru: {
    ui_active:'Активный', ui_click:'За клик', ui_afk:'AFK / сек',
    tab_rebirth:'Перерождение', tab_shop:'Магазин',
    rebirth_title:'♻ Перерождение',
    rebirth_desc:'Когда накопишь {need}, можно сделать перерождение. Деньги и покупки сбросятся, но ты получишь постоянный множитель ко всему доходу.',
    multiplier:'Множитель', rebirths:'Перерождений', do_rebirth:'Сделать перерождение',
    save:'Сохранить', reset:'Сброс',
    casino:'КАЗИНО', casino_sub:'Камера едет вверх · слоты, колесо фортуны и рулетка',
    close:'Закрыть', slots:'Слоты', wheel:'Колесо', roulette:'Рулетка',
    slots_title:'Слоты на $', slots_note:'3 одинаковых символа = x6. 2 одинаковых = x2. 🍀 иногда спасает.',
    wheel_title:'🎡 Колесо фортуны', wheel_note:'Крути за ставку. Можно выбить x0, x1.5, x2, x3 или x5.',
    roulette_title:'🎯 Рулетка', roulette_note:'Красное/чёрное = x2. Зелёное = x14, но шанс очень маленький.',
    shop:'МАГАЗИН БРЕЙНРОТОВ', shop_sub:'Баланс остаётся виден · доход за клик и в секунду', balance:'Баланс',
    gifts:'ПОДАРКИ ЗА ВРЕМЯ В ИГРЕ', gifts_sub:'Подарки за время в игре. Список листается вниз пальцем и колёсиком мыши.',
    languages:'Языки', languages_sub:'Если игра запущена на Яндекс Играх, язык по умолчанию берётся из SDK. Здесь можно переключить его вручную.',
    bought:'Куплено', active_status:'Активный', can_pick:'Можно выбрать', buy_first:'Сначала купи',
    ordinary:'Обычный', rare:'Редкий', epic:'Эпик', legendary:'Легендарный',
    per_click:'💥 За клик', per_sec:'⏱ AFK / сек', price:'Цена', buy:'Купить', selected:'Выбран', pick:'Выбрать', unavailable:'Недоступно',
    need_more:'Не хватает $', bought_toast:'Куплен: {name}', active_changed:'Активный изменён',
    gift:'Подарок', ready:'Готов к получению', already_taken:'Уже забран', claim:'Забрать', opened_in:'Открывается через {time}', timer:'Таймер: {time}', immediate:'Сразу доступен', opened_mins:'Открывается через {mins} мин в игре', got:'Получено',
    gift_taken:'Подарок: {value}', too_early:'Пока рано забирать', gift_already:'Этот подарок уже забран', today_empty:'Пусто', miss:'Мимо',
    income_line:'+ {click} за клик · + {afk}/сек · Перерождений: {rebirths}{boost}', settings:'Настройки', bg_music:'Громкость фона', bg_music_sub:'Музыка и атмосферный фон', sfx:'Громкость звуков', sfx_sub:'Клики, казино, комбо', master:'Общая громкость', master_sub:'Влияет на все звуки игры', rewarded_ad:'🎁 Реклама x2 на 30 сек', cloud_login:'☁️ Войти и сохранить', ad_boost:' · Буст x2: {time}', ad_rewarded:'Буст x2 активирован на 30 сек', ad_unavailable:'Реклама сейчас недоступна', cloud_saved:'Облачное сохранение включено', cloud_unavailable:'Облако недоступно', login_error:'Не удалось войти', reset_done:'Сброшено', need_more_money:'Нужно больше денег', win:'Выигрыш: {value}', roulette_red_100:'Красное $100', roulette_black_100:'Чёрное $100', roulette_green_100:'Зелёное $100', roulette_red_1000:'Красное $1000'
  },
  en: {
    ui_active:'Active', ui_click:'Per tap', ui_afk:'AFK / sec',
    tab_rebirth:'Rebirth', tab_shop:'Shop',
    rebirth_title:'♻ Rebirth',
    rebirth_desc:'When you reach {need}, you can rebirth. Money and purchases reset, but you get a permanent multiplier to all income.',
    multiplier:'Multiplier', rebirths:'Rebirths', do_rebirth:'Do rebirth',
    save:'Save', reset:'Reset',
    casino:'CASINO', casino_sub:'Camera goes up · slots, wheel of fortune and roulette',
    close:'Close', slots:'Slots', wheel:'Wheel', roulette:'Roulette',
    slots_title:'Slots for $', slots_note:'3 identical symbols = x6. 2 identical symbols = x2. 🍀 can save you.',
    wheel_title:'🎡 Wheel of Fortune', wheel_note:'Spin for a bet. You can hit x0, x1.5, x2, x3 or x5.',
    roulette_title:'🎯 Roulette', roulette_note:'Red/black = x2. Green = x14, but the chance is very small.',
    shop:'BRAINROT SHOP', shop_sub:'Balance stays visible · per tap and per second income', balance:'Balance',
    gifts:'PLAYTIME REWARDS', gifts_sub:'Rewards for time spent in game. Scroll the list vertically with touch or mouse wheel.',
    languages:'Languages', languages_sub:'On Yandex Games, the default language is taken from the SDK. You can override it manually here.',
    bought:'Owned', active_status:'Active', can_pick:'Can select', buy_first:'Buy first',
    ordinary:'Common', rare:'Rare', epic:'Epic', legendary:'Legendary',
    per_click:'💥 Per tap', per_sec:'⏱ AFK / sec', price:'Price', buy:'Buy', selected:'Selected', pick:'Select', unavailable:'Unavailable',
    need_more:'Not enough $', bought_toast:'Bought: {name}', active_changed:'Active changed',
    gift:'Reward', ready:'Ready to claim', already_taken:'Already claimed', claim:'Claim', opened_in:'Unlocks in {time}', timer:'Timer: {time}', immediate:'Available immediately', opened_mins:'Unlocks after {mins} min in game', got:'Claimed',
    gift_taken:'Reward: {value}', too_early:'Too early to claim', gift_already:'This reward has already been claimed', today_empty:'Empty', miss:'Miss',
    income_line:'+ {click} per tap · + {afk}/sec · Rebirths: {rebirths}{boost}', settings:'Settings', bg_music:'Background volume', bg_music_sub:'Music and ambience', sfx:'Sound effects volume', sfx_sub:'Clicks, casino, combo', master:'Master volume', master_sub:'Affects all game sounds', rewarded_ad:'🎁 Ad for x2 for 30 sec', cloud_login:'☁️ Sign in and save', ad_boost:' · x2 boost: {time}', ad_rewarded:'x2 boost activated for 30 sec', ad_unavailable:'Ad is unavailable right now', cloud_saved:'Cloud save enabled', cloud_unavailable:'Cloud save is unavailable', login_error:'Sign-in failed', reset_done:'Reset done', need_more_money:'Need more money', win:'Win: {value}', roulette_red_100:'Red $100', roulette_black_100:'Black $100', roulette_green_100:'Green $100', roulette_red_1000:'Red $1000'
  },
  tr: {
    ui_active:'Aktif', ui_click:'Tıklama başına', ui_afk:'AFK / sn',
    tab_rebirth:'Yeniden doğuş', tab_shop:'Mağaza',
    rebirth_title:'♻ Yeniden doğuş',
    rebirth_desc:'{need} olduğunda yeniden doğuş yapabilirsin. Para ve satın alımlar sıfırlanır, ama tüm gelire kalıcı çarpan alırsın.',
    multiplier:'Çarpan', rebirths:'Yeniden doğuşlar', do_rebirth:'Yeniden doğuş yap',
    save:'Kaydet', reset:'Sıfırla',
    casino:'KUMARHANE', casino_sub:'Kamera yukarı gider · slotlar, çark ve rulet',
    close:'Kapat', slots:'Slotlar', wheel:'Çark', roulette:'Rulet',
    slots_title:'$ için slotlar', slots_note:'3 aynı sembol = x6. 2 aynı sembol = x2. 🍀 bazen kurtarır.',
    wheel_title:'🎡 Şans Çarkı', wheel_note:'Bahisle çevir. x0, x1.5, x2, x3 veya x5 gelebilir.',
    roulette_title:'🎯 Rulet', roulette_note:'Kırmızı/siyah = x2. Yeşil = x14, ama olasılık çok küçük.',
    shop:'BRAINROT MAĞAZASI', shop_sub:'Bakiye görünür kalır · tıklama ve saniye geliri', balance:'Bakiye',
    gifts:'OYUN SÜRESİ ÖDÜLLERİ', gifts_sub:'Oyunda geçirilen süre için ödüller. Listeyi parmakla veya fare tekeriyle aşağı kaydır.',
    languages:'Diller', languages_sub:'Yandex Games üzerinde varsayılan dil SDK’dan alınır. Buradan elle değiştirebilirsin.',
    bought:'Alındı', active_status:'Aktif', can_pick:'Seçilebilir', buy_first:'Önce satın al',
    ordinary:'Sıradan', rare:'Nadir', epic:'Epik', legendary:'Efsanevi',
    per_click:'💥 Tıklama başına', per_sec:'⏱ AFK / sn', price:'Fiyat', buy:'Satın al', selected:'Seçildi', pick:'Seç', unavailable:'Kullanılamaz',
    need_more:'Yeterli $ yok', bought_toast:'Satın alındı: {name}', active_changed:'Aktif kahraman değişti',
    gift:'Ödül', ready:'Alınmaya hazır', already_taken:'Zaten alındı', claim:'Al', opened_in:'{time} sonra açılır', timer:'Sayaç: {time}', immediate:'Hemen kullanılabilir', opened_mins:'Oyunda {mins} dk sonra açılır', got:'Alındı',
    gift_taken:'Ödül: {value}', too_early:'Almak için çok erken', gift_already:'Bu ödül zaten alındı', today_empty:'Boş', miss:'Kaçtı',
    income_line:'+ {click} tıklama başına · + {afk}/sn · Yeniden doğuş: {rebirths}{boost}', settings:'Ayarlar', bg_music:'Arka plan sesi', bg_music_sub:'Müzik ve ortam sesi', sfx:'Efekt sesi', sfx_sub:'Tıklamalar, kumarhane, kombo', master:'Genel ses seviyesi', master_sub:'Oyundaki tüm sesleri etkiler', rewarded_ad:'🎁 30 sn için x2 reklam', cloud_login:'☁️ Giriş yap ve kaydet', ad_boost:' · x2 güçlendirme: {time}', ad_rewarded:'30 sn boyunca x2 güçlendirme aktif', ad_unavailable:'Reklam şu anda kullanılamıyor', cloud_saved:'Bulut kaydı etkin', cloud_unavailable:'Bulut kaydı kullanılamıyor', login_error:'Giriş başarısız', reset_done:'Sıfırlandı', need_more_money:'Daha fazla para gerek', win:'Kazanç: {value}', roulette_red_100:'Kırmızı $100', roulette_black_100:'Siyah $100', roulette_green_100:'Yeşil $100', roulette_red_1000:'Kırmızı $1000'
  }
};
for (const [code] of LANGUAGE_OPTIONS) { if (!I18N[code]) I18N[code] = { ...I18N.en }; }

let currentLang = 'ru';
function getBrowserLang(){
  try { return (navigator.language || 'en').slice(0,2).toLowerCase(); } catch(e){ return 'en'; }
}
function getDefaultLang(){
  const manual = localStorage.getItem('brainrot_lang');
  if (manual) return manual;
  try {
    if (window.ysdk && ysdk && ysdk.environment && ysdk.environment.i18n && ysdk.environment.i18n.lang) {
      return String(ysdk.environment.i18n.lang).slice(0,2).toLowerCase();
    }
  } catch(e){}
  return getBrowserLang();
}
function normLang(code){
  const supported = new Set(LANGUAGE_OPTIONS.map(x => x[0]));
  if (supported.has(code)) return code;
  return ['ru','tr'].includes(code) ? code : 'en';
}
function tr(key, params={}){
  const base = I18N[currentLang] || I18N.en;
  const fallback = I18N.en[key] || key;
  let str = base[key] || fallback;
  Object.keys(params).forEach(k => {
    str = str.replaceAll('{' + k + '}', params[k]);
  });
  return str;
}
function setLanguage(code, save=true){
  currentLang = normLang(code);
  if (save) localStorage.setItem('brainrot_lang', currentLang);
  applyTranslations();
  renderShop();
  renderDaily();
  updateUI();
  renderLanguageList();
}
function renderLanguageList(){
  const box = $('#langList');
  if (!box) return;
  box.innerHTML = LANGUAGE_OPTIONS.map(([code, flag, nativeName, ruName]) => `
    <div class="langItem ${currentLang === code ? 'active' : ''}" data-lang="${code}">
      <div class="langMeta">
        <div class="langFlag">${flag}</div>
        <div class="langNames">
          <div class="langName">${ruName}</div>
          <div class="langNative">${nativeName}</div>
        </div>
      </div>
      <div class="langCode">${code.toUpperCase()}</div>
    </div>
  `).join('');
  $$('[data-lang]').forEach(el => el.onclick = () => setLanguage(el.dataset.lang));
}
function applyTranslations(){
  const map = {
    labelActive:'ui_active', labelClick:'ui_click', labelAfk:'ui_afk',
    tabRebirth:'tab_rebirth', openShopTab:'tab_shop',
    rebirthTitle:'rebirth_title', labelMultiplier:'multiplier', labelRebirthCount:'rebirths',
    rebirthBtn:'do_rebirth', saveBtn:'save', resetBtn:'reset',
    casinoTitle:'casino', casinoSub:'casino_sub', closeCasino:'close',
    casinoTabSlots:'slots', casinoTabWheel:'wheel', casinoTabRoulette:'roulette',
    slotsTitle:'slots_title', slotsNote:'slots_note', wheelTitle:'wheel_title', wheelNote:'wheel_note',
    rouletteTitle:'roulette_title', rouletteNote:'roulette_note',
    shopTitle:'shop', shopSub:'shop_sub', closeShop:'close', dailyTitle:'gifts', dailySub:'gifts_sub', closeDaily:'close',
    langTitle:'languages', langSub:'languages_sub', langOverlaySub:'languages_sub', closeSettings:'close', closeLang:'close', settingsTitle:'settings', bgMusicLabel:'bg_music', bgMusicSub:'bg_music_sub', sfxLabel:'sfx', sfxSub:'sfx_sub', masterLabel:'master', masterSub:'master_sub', languageButtonLabel:'languages', openLangList:'pick', rewardedAdBtn:'rewarded_ad', cloudLoginBtn:'cloud_login'
  };
  Object.entries(map).forEach(([id,key]) => { const el = $('#' + id); if (el) el.textContent = tr(key); });
  const bal = $('#shopBalanceValue');
  const balBox = $('#shopBalanceValue'); if (balBox) { const labelSpan = balBox.parentElement.querySelector('span'); if (labelSpan) labelSpan.textContent = tr('balance'); }
  const langBtn = $('#openLangList'); if (langBtn) langBtn.textContent = tr('pick');
  const desc = $('#rebirthDesc');
  if (desc) desc.innerHTML = tr('rebirth_desc', {need:`<b id="rebirthNeed">${$('#rebirthNeed') ? $('#rebirthNeed').textContent : '$25000'}</b>`});
  const rouletteLabels = [tr('roulette_red_100'), tr('roulette_black_100'), tr('roulette_green_100'), tr('roulette_red_1000')];
  $$('.rouletteBet').forEach((btn, idx) => { if (rouletteLabels[idx]) btn.textContent = rouletteLabels[idx]; });
}

function applyTapGlow() {
  const glow = Math.max(0, (Object.keys(state.owned || {}).length - 1) * 10);
  heroImg.style.boxShadow = glow > 0 ? `0 0 ${glow*1.1}px rgba(255,225,120,.45), 0 18px 40px rgba(0,0,0,.35)` : '0 18px 40px rgba(0,0,0,.35)';
}
function setMode(mode){
  document.body.classList.remove('mode-shop','mode-casino');
  const hasMode = mode === 'shop' || mode === 'casino';
  $('#shopSheet').classList.toggle('open', mode === 'shop');
  $('#casinoSheet').classList.toggle('open', mode === 'casino');
  if (mode === 'shop') document.body.classList.add('mode-shop');
  if (mode === 'casino') document.body.classList.add('mode-casino');
  $('#backdrop').classList.toggle('show', hasMode);
  updateMenuPauseState();
}

function getChar(id) { return CHARACTERS.find(c => c.id === id); }
function ownedCount(id) { return state.owned[id] || 0; }
function getMultiplier() { return 1 + state.rebirths * 0.25; }
function getClickIncome() {
  const active = getChar(state.activeId);
  return active.click * getMultiplier() * comboMultiplier * getAdBoostMultiplier();
}
function getAfkPerSec() {
  return CHARACTERS.reduce((sum, ch) => sum + ownedCount(ch.id) * ch.afk * getMultiplier(), 0) * getAdBoostMultiplier();
}
function buyPrice(ch) {
  const owned = ownedCount(ch.id);
  return Math.floor(ch.price * Math.pow(1.3, owned));
}

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(()=>el.classList.remove('show'), 1400);
}

function save() {
  saveEverywhere(true);
  toast(currentLang === 'ru' ? 'Сохранено' : (currentLang === 'tr' ? 'Kaydedildi' : 'Saved'));
}
function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    Object.assign(state, data);
    if (!state.owned || typeof state.owned !== 'object') state.owned = {1:1};
    if (!state.activeId) state.activeId = 1;
    if (!Number.isFinite(Number(state.adBoostUntil))) state.adBoostUntil = 0;
  } catch(e) {}
}
function resetGame() {
  localStorage.removeItem(SAVE_KEY); scheduleCloudSave(true);
  state.money = 0;
  state.owned = {1:1};
  state.activeId = 1;
  state.rebirths = 0;
  state.multiplier = 1;
  state.lastTick = Date.now();
  updateUI();
  applyTapGlow();
  renderShop();
  applyTapGlow();
  toast(tr('reset_done'));
}

function updateUI() {
  state.multiplier = getMultiplier();
  const active = getChar(state.activeId);
  $('#moneyLabel').textContent = fmt(state.money);
  const shopBalanceValue = $('#shopBalanceValue'); if (shopBalanceValue) shopBalanceValue.textContent = fmt(state.money);
  const boostLeft = Math.max(0, Math.ceil((Number(state.adBoostUntil || 0) - Date.now()) / 1000));
  const boostText = boostLeft > 0 ? tr('ad_boost', {time: formatTimer(boostLeft)}) : '';
  $('#incomeLabel').textContent = tr('income_line', {click: fmt(getClickIncome()), afk: fmt(getAfkPerSec()), rebirths: state.rebirths, boost: boostText});
  $('#heroName').textContent = getHeroDisplayName(active.id);
  $('#clickValue').textContent = fmt(getClickIncome());
  $('#afkValue').textContent = fmt(active.afk * getMultiplier());
  $('#multValue').textContent = 'x' + state.multiplier.toFixed(2);
  $('#rebirthCount').textContent = state.rebirths;
  const need = rebirthNeed();
  $('#rebirthNeed').textContent = fmt(need);
  heroImg.src = active.src;
  applyTapGlow();
  applyTranslations();
}



function getRarityById(id){
  if (id >= 28) return ['legendary', tr('legendary')];
  if (id >= 22) return ['epic', tr('epic')];
  if (id >= 14) return ['rare', tr('rare')];
  return ['common', tr('ordinary')];
}
function renderShop() {
  const wrap = $('#shopList');
  wrap.innerHTML = '';
  CHARACTERS.forEach(ch => {
    const price = buyPrice(ch);
    const canBuy = state.money >= price;
    const owned = ownedCount(ch.id);
    const isOwned = owned > 0;
    const isActive = state.activeId === ch.id;
    const [rarityClass, rarityLabel] = getRarityById(ch.id);
    const pickClass = isOwned ? (isActive ? 'activeNow' : 'notActive') : 'locked';
    const pickLabel = isOwned ? (isActive ? tr('selected') : tr('pick')) : tr('unavailable');
    const card = document.createElement('div');
    card.className = 'shopCard' + (isActive ? ' activeOwned' : '');
    card.innerHTML = `
      <div class="shopImageWrap"><img class="shopImage" src="${ch.src}" alt="${getHeroDisplayName(ch.id)}"></div>
      <div class="shopMeta">
        <div class="shopName">${getHeroDisplayName(ch.id)}</div>
        <div class="shopOwned">${tr('bought')}: ${owned} · ${isActive ? tr('active_status') : (isOwned ? tr('can_pick') : tr('buy_first'))}</div>
        <div class="shopBadge ${rarityClass}">${rarityLabel}</div>
        <div class="shopBars">
          <div class="bar">${tr('per_click')}: <b>${fmt(ch.click * getMultiplier())}</b></div>
          <div class="bar">${tr('per_sec')}: <b>${fmt(ch.afk * getMultiplier())}</b></div>
        </div>
        <div class="priceBar">${tr('price')}: <b>${fmt(price)}</b></div>
      </div>
      <div class="shopActions">
        <button class="buyBtn ${canBuy ? '' : 'locked'}" data-buy="${ch.id}">${tr('buy')}</button>
        <button class="buyBtn pickBtn ${pickClass}" data-pick="${ch.id}">${pickLabel}</button>
      </div>
    `;
    wrap.appendChild(card);
  });

  $$('[data-buy]').forEach(btn => btn.onclick = () => {
    const ch = getChar(Number(btn.dataset.buy));
    const price = buyPrice(ch);
    if (state.money < price) return toast(tr('need_more'));
    state.money -= price;
    state.owned[ch.id] = ownedCount(ch.id) + 1;
    if (!state.activeId || ownedCount(state.activeId) <= 0) state.activeId = ch.id;
    updateUI(); renderShop(); saveEverywhere(false);
    applyTapGlow();
    toast(tr('bought_toast', {name: getHeroDisplayName(ch.id)}));
  });

  $$('[data-pick]').forEach(btn => btn.onclick = () => {
    const id = Number(btn.dataset.pick);
    if (ownedCount(id) <= 0) return toast(tr('buy_first'));
    state.activeId = id;
    updateUI(); renderShop(); saveEverywhere(false);
    applyTapGlow();
    toast(tr('active_changed'));
  });
}



function clickHero(ev) {
  unlockAudio();
  const income = getClickIncome();
  state.money += income;
  heroImg.classList.remove('pop');
  void heroImg.offsetWidth;
  heroImg.classList.add('pop');

  const rect = stage.getBoundingClientRect();
  const x = ev ? ev.clientX - rect.left : rect.width/2;
  const y = ev ? ev.clientY - rect.top : rect.height/2;

  const fx = document.createElement('div');
  fx.className = 'fx';
  fx.style.left = x + 'px';
  fx.style.top = y + 'px';
  fx.textContent = '+' + fmtPlain(income);
  stage.appendChild(fx);
  setTimeout(()=>fx.remove(), 720);

  for (let i=0;i<6;i++) {
    const s = document.createElement('div');
    s.className = 'spark';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    s.style.setProperty('--dx', (Math.random()*90-45)+'px');
    s.style.setProperty('--dy', (-20 - Math.random()*70)+'px');
    stage.appendChild(s);
    setTimeout(()=>s.remove(), 560);
  }
  onComboClick();
  updateUI();
  saveEverywhere(false);
}

function passiveTick() {
  const now = Date.now();
  const dt = Math.min(1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (!canGameplayRun()) { updateUI(); return; }
  state.money += getAfkPerSec() * dt;
  updateUI();
}

function autoSave() {
  clearTimeout(window.saveTimer);
  window.saveTimer = setTimeout(()=>localStorage.setItem(SAVE_KEY, JSON.stringify(state)), 200);
}

function rebirthNeed() {
  return Math.floor(25000 * Math.pow(1.9, state.rebirths));
}
function doRebirth() {
  const need = rebirthNeed();
  if (state.money < need) return toast(tr('need_more_money'));
  state.rebirths += 1;
  state.money = 0;
  state.owned = {1:1};
  state.activeId = 1;
  state.lastTick = Date.now();
  updateUI(); renderShop(); saveEverywhere(true);
  toast(currentLang === 'ru' ? 'Перерождение сделано' : (currentLang === 'tr' ? 'Yeniden doğuş yapıldı' : 'Rebirth done'));
}

const symbols = ['🍀','💎','🐸','⭐','🔥','🪙'];
function spin(bet) {
  if (state.money < bet) return toast(tr('need_more'));
  state.money -= bet;
  updateUI();
  let ticks = 0;
  const timer = setInterval(() => {
    $('#r1').textContent = symbols[Math.floor(Math.random()*symbols.length)];
    $('#r2').textContent = symbols[Math.floor(Math.random()*symbols.length)];
    $('#r3').textContent = symbols[Math.floor(Math.random()*symbols.length)];
    ticks++;
    if (ticks > 12) {
      clearInterval(timer);
      const a = $('#r1').textContent, b = $('#r2').textContent, c = $('#r3').textContent;
      let reward = 0;
      if (a === b && b === c) reward = bet * 6;
      else if (a === b || b === c || a === c) reward = bet * 2;
      else if ([a,b,c].includes('🍀') && Math.random() < 0.35) reward = Math.floor(bet * 1.5);
      if (reward > 0) {
        state.money += reward;
        toast(tr('win', {value: fmt(reward)}));
      } else {
        toast(tr('miss'));
      }
      updateUI(); saveEverywhere(false);
    }
  }, 85);
}

function spinWheel(bet){
  if (state.money < bet) return toast(tr('need_more'));
  state.money -= bet;
  updateUI();
  const vals = [0,1.5,2,3,5];
  const wheel = $('#wheelResult');
  let tick = 0;
  wheel.classList.remove('resultWin','resultLose');
  wheel.classList.add('spinPulse');
  const timer = setInterval(()=>{
    const view = vals[Math.floor(Math.random()*vals.length)];
    wheel.textContent = 'x' + view;
    tick++;
    if(tick > 16){
      clearInterval(timer);
      const rng = Math.random();
      const mult = rng < 0.28 ? 0 : rng < 0.56 ? 1.5 : rng < 0.78 ? 2 : rng < 0.94 ? 3 : 5;
      wheel.classList.remove('spinPulse');
      wheel.textContent = 'x' + mult;
      const reward = Math.floor(bet * mult);
      if(reward > 0){
        state.money += reward;
        wheel.classList.add('resultWin');
        toast(tr('gift_taken', {value: fmt(reward)}));
      } else {
        wheel.classList.add('resultLose');
        toast(tr('today_empty'));
      }
      updateUI(); saveEverywhere(false);
      setTimeout(()=>wheel.classList.remove('resultWin','resultLose'), 800);
    }
  }, 80);
}
function spinRoulette(color, bet){
  if (state.money < bet) return toast(tr('need_more'));
  state.money -= bet;
  updateUI();
  const seq = ['red','black','red','black','green'];
  const rr = $('#rouletteResult');
  let tick = 0;
  rr.classList.remove('resultWin','resultLose');
  rr.classList.add('spinPulse');
  const timer = setInterval(()=>{
    const cur = seq[Math.floor(Math.random()*seq.length)];
    rr.textContent = cur === 'red' ? '🔴' : cur === 'black' ? '⚫' : '🟢';
    tick++;
    if(tick > 16){
      clearInterval(timer);
      const rng = Math.random();
      const finalColor = rng < 0.47 ? 'red' : rng < 0.94 ? 'black' : 'green';
      rr.classList.remove('spinPulse');
      rr.textContent = finalColor === 'red' ? '🔴' : finalColor === 'black' ? '⚫' : '🟢';
      const mult = finalColor === 'green' ? 14 : 2;
      if(finalColor === color){
        const reward = bet * mult;
        state.money += reward;
        rr.classList.add('resultWin');
        toast(tr('gift_taken', {value: fmt(reward)}));
      } else {
        rr.classList.add('resultLose');
        toast(tr('miss'));
      }
      updateUI(); saveEverywhere(false);
      setTimeout(()=>rr.classList.remove('resultWin','resultLose'), 800);
    }
  }, 80);
}

function setTab(name) {
  $$('.tabBtn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + name));
}


function getDailyState(){
  const saved = JSON.parse(localStorage.getItem('brainrot_daily_v2') || '{}');
  return {
    claimed: Array.isArray(saved.claimed) ? saved.claimed : [],
    playSeconds: Number(saved.playSeconds || 0),
  };
}
function saveDailyState(ds){
  localStorage.setItem('brainrot_daily_v2', JSON.stringify(ds));
}
function getDailyRewards(){
  return [
    { id: 1, wait: 0, reward: 100 },
    { id: 2, wait: 10 * 60, reward: 300 },
    { id: 3, wait: 20 * 60, reward: 1000 },
    { id: 4, wait: 30 * 60, reward: 2500 },
    { id: 5, wait: 45 * 60, reward: 7000 },
    { id: 6, wait: 60 * 60, reward: 15000 },
    { id: 7, wait: 90 * 60, reward: 35000 }
  ];
}
function formatTimer(sec){
  sec = Math.max(0, Math.ceil(sec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
function renderDaily(){
  const box = $('#dailyGrid');
  if (!box) return;
  const ds = getDailyState();
  const rewards = getDailyRewards();
  box.innerHTML = rewards.map(item => {
    const claimed = ds.claimed.includes(item.id);
    const ready = ds.playSeconds >= item.wait;
    const left = Math.max(0, item.wait - ds.playSeconds);
    let action = '';
    if (claimed) {
      action = `<button class="dailyDoneBtn" disabled>${tr('got')}</button>`;
    } else if (ready) {
      action = `<button class="dailyClaimBtn" data-claim-gift="${item.id}">${tr('claim')}</button>`;
    } else {
      action = `<button class="dailyWaitBtn" disabled>${tr('opened_in', {time: formatTimer(left)})}</button>`;
    }
    return `<div class="dayCard ${claimed ? 'done' : ''} ${(!claimed && ready) ? 'today' : ''}">
      <div class="dayInfo">
        <div class="dayNum">${tr('gift')} ${item.id}</div>
        <div class="reward">${fmt(item.reward)}</div>
        <div class="dayMeta">${item.wait === 0 ? tr('immediate') : tr('opened_mins', {mins: Math.round(item.wait / 60)})}</div>
      </div>
      <div class="claimWrap">
        <div class="timerText">${claimed ? tr('already_taken') : ready ? tr('ready') : tr('timer', {time: formatTimer(left)})}</div>
        ${action}
      </div>
    </div>`;
  }).join('');
  $$('[data-claim-gift]').forEach(btn => btn.onclick = () => claimDaily(Number(btn.dataset.claimGift)));
}
function openDaily(){
  renderDaily();
  const el = $('#dailyOverlay');
  if (el) el.classList.add('show');
  updateMenuPauseState();
}
function closeDaily(){
  const el = $('#dailyOverlay');
  if (el) el.classList.remove('show');
  updateMenuPauseState();
}
function claimDaily(id){
  const ds = getDailyState();
  const item = getDailyRewards().find(x => x.id === id);
  if (!item) return;
  if (ds.claimed.includes(id)) return toast(tr('gift_already'));
  if (ds.playSeconds < item.wait) return toast(tr('too_early'));
  ds.claimed.push(id);
  saveDailyState(ds);
  state.money += item.reward;
  updateUI();
  renderDaily();
  saveEverywhere(false);
  toast(tr('gift_taken', {value: fmt(item.reward)}));
}

async function showRewardedBoost(){
  unlockAudio();
  if (!ysdk || !ysdk.adv || !ysdk.adv.showRewardedVideo) return toast(tr('ad_unavailable'));
  safeSDK(() => ysdk.features && ysdk.features.GameplayAPI && ysdk.features.GameplayAPI.stop());
  return ysdk.adv.showRewardedVideo({
    callbacks: {
      onOpen: () => { isSdkPaused = true; pauseAudio(); syncGameplayState(true); },
      onRewarded: () => {
        state.adBoostUntil = Date.now() + 30000;
        updateUI();
        saveEverywhere(false);
        toast(tr('ad_rewarded'));
      },
      onClose: () => {
        isSdkPaused = false;
        resumeAudio();
        syncGameplayState(true);
      },
      onError: () => {
        isSdkPaused = false;
        resumeAudio();
        syncGameplayState(true);
        toast(tr('ad_unavailable'));
      }
    }
  }).catch(() => toast(tr('ad_unavailable')));
}
async function loginCloud(){
  if (!ysdk || !ysdk.auth || !ysdk.auth.openAuthDialog) return toast(tr('cloud_unavailable'));
  try{
    await ysdk.auth.openAuthDialog();
    await initCloudPlayer();
    saveEverywhere(true);
    toast(tr('cloud_saved'));
  }catch(e){
    toast(tr('login_error'));
  }
}

function openCasino() {
  setMode('casino');
}
function closeCasino() {
  if (document.body.classList.contains('mode-casino')) setMode(null);
}
function openShop() {
  setMode('shop');
}
function closeShop() {
  if (document.body.classList.contains('mode-shop')) setMode(null);
}

$('#openCasino').onclick = openCasino;
$('#closeCasino').onclick = closeCasino;
$('#openShopTab').onclick = openShop;
$('#closeShop').onclick = closeShop;
const openDailyBtn = $('#openDaily'); if (openDailyBtn) openDailyBtn.onclick = openDaily;
const closeDailyBtn = $('#closeDaily'); if (closeDailyBtn) closeDailyBtn.onclick = closeDaily;
const openSettingsBtn = $('#openSettings'); if (openSettingsBtn) openSettingsBtn.onclick = openSettings;
const closeSettingsBtn = $('#closeSettings'); if (closeSettingsBtn) closeSettingsBtn.onclick = closeSettings;
const openLangListBtn = $('#openLangList'); if (openLangListBtn) openLangListBtn.onclick = openLang;
const closeLangBtn = $('#closeLang'); if (closeLangBtn) closeLangBtn.onclick = closeLang;
bindSettingsControls();
$('#backdrop').onclick = () => { setMode(null); closeDaily(); closeSettings(); closeLang(); };
heroImg.addEventListener('click', clickHero);
heroImg.addEventListener('touchstart', e => { clickHero(e.touches[0]); }, {passive:true});
$$('.tabBtn[data-tab]').forEach(btn => btn.onclick = () => setTab(btn.dataset.tab));
const openShopTabBtn = $('#openShopTab');
if (openShopTabBtn) openShopTabBtn.onclick = openShop;
$$('.betBtn[data-bet]').forEach(btn => btn.onclick = () => spin(Number(btn.dataset.bet)));
$$('.casinoGameBtn').forEach(btn => btn.onclick = () => {
  $$('.casinoGameBtn').forEach(b => b.classList.toggle('active', b.dataset.casino === btn.dataset.casino));
  $$('.casinoGame').forEach(p => {
    const active = p.id === 'casino-' + btn.dataset.casino;
    p.classList.toggle('active', active);
    p.style.display = active ? 'block' : 'none';
  });
});
$$('.wheelBet').forEach(btn => btn.onclick = () => spinWheel(Number(btn.dataset.wheel)));
$$('.rouletteBet').forEach(btn => btn.onclick = () => spinRoulette(btn.dataset.color, Number(btn.dataset.rbet)));
$('#rebirthBtn').onclick = doRebirth;
$('#saveBtn').onclick = save;
const rewardedAdBtn = $('#rewardedAdBtn'); if (rewardedAdBtn) rewardedAdBtn.onclick = showRewardedBoost;
const cloudLoginBtn = $('#cloudLoginBtn'); if (cloudLoginBtn) cloudLoginBtn.onclick = loginCloud;
$('#resetBtn').onclick = () => {
  if (confirm(currentLang === 'ru' ? 'Сбросить прогресс?' : (currentLang === 'tr' ? 'İlerleme sıfırlansın mı?' : 'Reset progress?'))) resetGame();
};

load();
state.lastTick = Date.now();
setLanguage(getDefaultLang(), false);
updateUI();
renderShop();
setInterval(passiveTick, 100);
setInterval(()=>saveEverywhere(false), 5000);

setTimeout(()=>{ applyTapGlow(); setMode(null); }, 60);

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMode(null); closeDaily(); closeSettings(); closeLang(); } });

let dailyPlayTick = 0;
setInterval(() => {
  if (document.hidden) return;
  dailyPlayTick += 1;
  if (dailyPlayTick >= 1) {
    const ds = getDailyState();
    ds.playSeconds += dailyPlayTick;
    dailyPlayTick = 0;
    saveDailyState(ds);
    const overlay = $('#dailyOverlay');
    if (overlay && overlay.classList.contains('show')) renderDaily();
  }
}, 1000);

document.addEventListener('visibilitychange', () => {
  isPagePaused = document.hidden;
  if (document.hidden) {
    scheduleCloudSave(true);
    pauseAudio();
  } else {
    resumeAudio();
  }
  syncGameplayState(true);
});
window.addEventListener('beforeunload', () => { scheduleCloudSave(true); });
window.addEventListener('game_api_pause', handleSdkPause);
window.addEventListener('game_api_resume', handleSdkResume);
document.addEventListener('pointerdown', unlockAudio, { once:true });
window.addEventListener('load', () => {
  initAudio();
  setLanguage(getDefaultLang(), false);
  updateMenuPauseState();
  syncGameplayState(true);
  initYandexSDK().then(() => {
    setLanguage(getDefaultLang(), false);
    updateUI();
    renderShop();
  }).finally(() => {
    setTimeout(() => {
      markGameReady();
      syncGameplayState(true);
    }, 150);
  });
});
