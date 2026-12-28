// ==========================================
// 《鈴蘭前的守望》完整版（v19：修復公主房卡住、通道改下方、地牢過場統一、棺木氣泡）
// ==========================================

const GAME_TITLE = "鈴蘭前的守望";

const ALL_WRONG_FILE = "全錯動畫.gif";
const CANDLE_LIT_ANIM_FILE = "燭台點燃.gif";

const ASSET_MAP = {
  title_bg: "遊戲標題.png",
  bella_sleep: "沉睡中的貝拉.png",
  bella_bad_end: "貝拉長眠.png",
  bella_wake_anim: "四格少女甦醒瞬間 (0.75x).gif",
  reunion_male: "百合花誓約的重逢.png",
  reunion_female: "百合花誓約的重逢_女主.png",
  card_back: "卡背.png",
  door_closed: "關閉的門.png",
  door_open: "開門.png",
  candelabra: "燭台.png",
  mystery_note: "字條.gif",
  cross_necklace: "十字架項鍊.png",
  coin_icon: "錢幣.png",
  break_curse_pendant: "破魔吊墜.png",
  cathedral_key_icon: "教堂大門鑰匙.png",
  dungeon_key_icon: "地牢鑰匙.png",
  amulet_icon: "護身符.png",
  chest_icon: "寶箱.png",
  chest_open_icon: "寶箱開啟.png",
  lily_ornament: "百合花飾.png",
  mirror_floor_big: "鏡像迴廊地板.png",
  angel_feather: "天使的羽毛.png",
  glass_shard: "玻璃碎片.png",
  magic_circle: "傳送陣.png",
  angel_sprite: "天使立繪.png",
  angel_2d: "天使2D像素.png",
  priest: "神父.png",
  priest_sprite: "神父立繪.png",
  priest_2d: "神父2D.png",
  nun_sprite: "修女.png",
  nun_2d_front: "修女2D正.png",
  nun_2d_back: "修女2D反.png",
  goddess_statue: "女神像.png",
  temple_altar: "祭壇.png",
  pew_front: "長椅.png",
  pew_back: "長椅背對.png",
  mirror_corridor: "鏡像迴廊.png",
  mirror_intact: "鏡子.png",
  mirror_cracked: "破鏡.png",
  broken_mirror_demon: "破鏡夢魔.png",
  surrounded_angel: "被包圍的天使.png",
  female_sprite: "女主立繪.png",
  male_sprite: "男主立繪.png",
  male_portrait: "男主.png",
  female_portrait: "女主.png",
  female_wrong_anim: "女主答錯.png",
  male_wrong_anim: "男主答錯.png",
  all_wrong_anim: "全錯動畫.png",
  portal_open: "通路_開啟.png",
  cathedral_bright: "夢幻玫瑰彩窗大教堂.png",
  cathedral_dark: "紫霧玫瑰水晶大教堂.png",
  cathedral_bw: "黑白大教堂.png",
  lily_cathedral: "鈴蘭教堂.png",
  lily_nightmare: "鈴蘭夢魔.png",
  lily_branch: "鈴蘭枝條.png",
  cathedral_door: "教堂大門.png",
  floor_tile: "教堂地板.png",
  floor_tile_alt: "地磚_黑白.png",
  pillar_sprite: "鈴蘭石柱.png",
  pillar_sprite_alt: "石柱_黑底.png",
  altar_sprite: "聖壇.png",
  altar_sprite_alt: "祭壇_黑底.png",
  hero_pixel: "主角_像素.png",
  male_pixel: "男主_像素.png",
  castle_hall: "城堡大廳.png",
  castle_carpet: "地毯.png",
  castle_thrones: "王座.png",
  king_portrait: "國王肖像.png",
  queen_portrait: "皇后肖像.png",
  gothic_candelabra: "哥德式燭台.png",
  dining_table: "餐桌.png",
  fireplace: "壁爐.png",
  prince_sprite: "王子立繪.png",
  prince_2d: "王子2D像素.png",
  maid_sprite: "女僕立繪.png",
  maid_2d: "女僕2D像素.png",
  black_rabbit: "黑色兔子玩偶.png",
  prince_floor: "地磚.png",
  prince_carpet: "王子房地毯.png",
  prince_bed: "王子床.png",
  prince_desk: "王子的書桌.png",
  desk_chair: "書桌椅.png",
  bookcase: "書櫃.png",
  ornate_mirror: "雕花立鏡.png",
  graffiti: "塗鴉.png",
  prince_room_bg: "王子房間背景.png",
  bella_room_bg: "貝拉房間背景.png",
  dungeon_bg: "地牢背景.png",
  dungeon_bars: "地牢鐵柵欄.png",
  dungeon_torch: "地牢火把.png",
  bone_pile: "骸骨堆.png",
  skull_prop: "骷髏頭.png",
  coffin_prop: "棺木.png",
};

const ASSET_FALLBACK_MAP = {
  mirror_corridor: "鏡像迴廊.png",
  mirror_floor_big: "教堂地板.png",
  magic_circle: "通路_開啟.png",
  angel_sprite: "天使2D像素.png",
  gothic_candelabra: "燭台.png",
  dungeon_key_icon: "教堂大門鑰匙.png",
  amulet_icon: "破魔吊墜.png",
  chest_icon: "寶箱.png",
  chest_open_icon: "寶箱.png",
  castle_thrones: "兩個王座.png",
  fireplace: "燭台.png",
  prince_sprite: "男主立繪.png",
  prince_2d: "男主_像素.png",
  maid_sprite: "修女.png",
  maid_2d: "修女2D正.png",
  prince_floor: "教堂地板.png",
  prince_carpet: "地毯.png",
  desk_chair: "王子的書桌.png",
  ornate_mirror: "鏡子.png",
  graffiti: "字條.gif",
  prince_room_bg: "地磚.png",
  bella_room_bg: "王子房間背景.png",
  dungeon_bg: "城堡大廳.png",
  dungeon_bars: "關閉的門.png",
  dungeon_torch: "燭台.png",
  bone_pile: "寶箱.png",
  skull_prop: "寶箱.png",
  coffin_prop: "寶箱.png",
};

const PIXEL_FOLDER_CONFIG = {
  male: { folder: "男主2D像素", fallbackKey: "male_pixel" },
  female: { folder: "女主2D像素", fallbackKey: "hero_pixel" },
};

const PIXEL_DIRS = [
  { key: "down", label: "前" },
  { key: "up", label: "後" },
  { key: "left", label: "左" },
  { key: "right", label: "右" },
];

const PIXEL_DIR_REMAP = { down: "up", up: "down", left: "left", right: "right" };
const PIXEL_FRAME_NAMES = ["0.png", "1.png", "2.png"];

const REMOVE_BG_KEYS = [
  "priest_sprite", "priest_2d", "nun_2d_front", "nun_2d_back", "goddess_statue", "temple_altar",
  "pew_front", "pew_back", "pillar_sprite", "pillar_sprite_alt", "altar_sprite",
  "altar_sprite_alt", "lily_nightmare", "lily_branch", "cross_necklace", "candelabra",
  "coin_icon", "break_curse_pendant", "cathedral_key_icon", "dungeon_key_icon", "amulet_icon",
  "chest_icon", "chest_open_icon", "lily_ornament", "angel_feather", "glass_shard",
  "magic_circle", "angel_2d", "portal_open", "door_closed", "door_open", "hero_pixel",
  "male_pixel", "mirror_intact", "mirror_cracked", "broken_mirror_demon",
  "castle_carpet", "castle_thrones", "king_portrait", "queen_portrait", "gothic_candelabra",
  "dining_table", "fireplace", "prince_sprite", "prince_2d", "maid_sprite", "maid_2d",
  "black_rabbit", "prince_carpet", "prince_bed", "prince_desk", "desk_chair",
  "bookcase", "ornate_mirror", "graffiti",
  "dungeon_bars", "dungeon_torch", "bone_pile", "skull_prop", "coffin_prop",
];

const AUDIO_MAP = { ambient: "背景音樂 常態.mp3", dialog: "對話用音樂.mp3" };
const SFX_MAP = {
  door_open: "門開了.mp3",
  pickup: "撿拾.mp3",
  obtain: "獲得.mp3",
  ignite: "點燃.mp3",
  bell: "鐘聲.mp3",
};
const SFX_FALLBACK_MAP = { bell: "鐘聲.mp3", obtain: "撿拾.mp3" };

const assets = {};
const sfxBuffers = {};
const pixelFolderFrames = {
  male: { down: [], up: [], left: [], right: [] },
  female: { down: [], up: [], left: [], right: [] },
};

let blackStoneFloorTile = null;
let loadedCount = 0;
let totalAssetCount = 0;
let assetsFinished = false;
let fatalErrorMsg = "";
let coinCount = 0;
let hudStarted = false;

const obtainQueue = [];
let activeObtainPopup = null;
const bagScroll = { offset: 0, maxOffset: 0 };

window.addEventListener("error", (e) => {
  const loc = e?.filename ? ` (${e.filename}:${e.lineno})` : "";
  fatalErrorMsg = (e?.message || "腳本發生未知錯誤") + loc;
});
window.addEventListener("unhandledrejection", (e) => {
  fatalErrorMsg = `Promise 錯誤：${String(e?.reason?.message || e?.reason || "未知")}`;
});

function safeGetAudioCtx() {
  try {
    if (typeof getAudioContext === "function") return getAudioContext();
  } catch (_) {}
  try {
    if (typeof getAudioCtx === "function") return getAudioCtx();
  } catch (_) {}
  return null;
}

let allWrongMedia = null, allWrongIsVideo = false, allWrongEndedByEvent = false;
let candleDomMedia = null, candleAnimActive = false, candleAnimTimer = 0;
const CANDLE_ANIM_DURATION = 3.0;
let goodEndWakeMedia = null;

let noteGifDom = null, noteGifDomId = null;
let noteInspectGifDom = null;
let selectedBagItem = null;

const noteInspectState = {
  active: false,
  step: "NOTE",
  noteText: "「鐘聲會替記得誓言的人留一扇窗；若你聽見花落，別急著回頭。」",
  glitchText: "※⌬§†‡⍰⟁⌘₪∅⧖◈ ░▒▓█ ᛟᚲᛝ ꧅ꦈ꧉ ☥☧☨",
  sourceItem: null,
  fromAngelLetter: false,
};

const nunCrossQuest = {
  menuActive: false,
  awaitingBagCrossPick: false,
  returnedCrossDone: false,
  goddessEchoDone: false,
  rightDoorOpen: false,
  bottomDoorUnlocked: false,
  chapterIntroActive: false,
  chapterIntroTimer: 0,
  chapterIntroShownOnce: false,
  chapterBellPlayed: false,
  castlePortalSpawned: false,
  castleIntroActive: false,
  castleIntroShownOnce: false,
  castleIntroTimer: 0,
  castleIntroStage: "TITLE",
  castleBellPlayed: false,
};

const castleState = {
  kingInspected: false,
  queenKeyFound: false,
  leftDoorUnlocked: false,
  chestOpened: false,
  dialogActive: false,
  dialogText: "",
  pendingKeyAfterDialog: false,
  portraitInspectActive: false,
  portraitInspectType: null,
  portraitComment: "",
};

const dungeonCellState = {
  dialogActive: false,
  dialogText: "",
  introActive: false,
  introTimer: 0,
  introDuration: 2.0,
  bellPlayed: false,
  coffinStage: "CLOSED",
  coffinLineIdx: 0,
  quizKind: null,
  qIdx: 0,
  quizAnswers: [],
  wrongAnimTimer: 0,
  wrongAnimActive: false,
  wrongAnimIsAll: false,
  doomedDialogActive: false,
};

const diningState = {
  enteredOnce: false,
  introDialogActive: false,
  dialogActive: false,
  dialogLines: [],
  dialogIdx: 0,
  princeLineToggle: 0,
  rabbitQuestStarted: false,
  rabbitReturnedDone: false,
  epilogueDialogActive: false,
  pendingRabbitReward: false,
};

const PRINCE_DOOR_POS = {
  bottom: { x: 5.5, y: 6.45 },
  right:  { x: 10.05, y: 6.25 },
};

const BELLA_DOOR_POS = {
  bottom: { x: 5.5, y: 6.45 },
};

const princeRoomState = {
  dialogActive: false,
  dialogText: "",
  checkedBedForRabbit: false,
  rabbitFound: false,
};

const bellaRoomState = {
  dialogActive: false,
  dialogText: "",
  memoryTriggered: false,
};

const TREASURE_CHEST_POS = { x: 5.5, y: 3.5 };
const TREASURE_BOTTOM_DOOR_POS = { x: 5.5, y: 6.5 };
const TREASURE_TOP_DOOR_POS = { x: 5.5, y: 0.5 };

const DINING_POS = {
  fireplace: { x: 5.5, y: 1.0 },
  table: { x: 5.5, y: 3.25 },
  prince: { x: 2.65, y: 4.65 },
  maid: { x: 9.45, y: 4.65 },
  leftDoor: { x: 0.5, y: 3.5 },
  bottomDoor: { x: 5.5, y: 6.5 },
};

const PRINCE_ROOM_FURNITURE = [
  { id: "fireplace", name: "壁爐", x: 0.7, y: 0.8, w: 1.8, h: 1.25, r: 0.9, desc: "火光靜靜跳動，上頭插著一束仍帶微香的鈴蘭。" },
  { id: "bookcase",  name: "書櫃", x: 3.0, y: 0.8, w: 2.1, h: 1.25, r: 0.95, desc: "泛黃的王室手記裡夾著壓乾的鈴蘭，邊角寫著：「別讓她一個人等太久。」" },
  { id: "bed",       name: "王子床", x: 8.35, y: 1.35, w: 2.35, h: 2.25, r: 1.25, desc: "絲綢被單摺得極齊，枕頭凹陷處還留著一點暖意——但這裡沒有黑色兔子玩偶。" },
  { id: "desk",      name: "王子的書桌", x: 1.0, y: 5.2, w: 1.9, h: 1.45, r: 0.95, desc: "墨水早已乾涸，信紙上只留下一半的稱呼，像是在寫給誰卻突然失去了勇氣。" },
  { id: "mirror",    name: "雕花立鏡", x: 9.25, y: 4.35, w: 1.15, h: 1.25, r: 0.75, desc: "銀框映出的不是你的臉，而是空蕩蕩的餐桌與一雙發亮的深色耳朵。" },
  { id: "trunk",     name: "床邊箱子", x: 7.45, y: 5.45, w: 1.35, h: 1.15, r: 0.75, desc: "一只上鎖的小皮箱，角邊磨損嚴重，像是曾經陪伴主人去過很遠的地方。" },
];

const BELLA_ROOM_FURNITURE = [
  { id: "fireplace", name: "壁爐", x: 0.75, y: 0.8, w: 1.8, h: 1.25, r: 0.9, desc: "銀白色的壁爐早已熄滅，爐台上擺著一只停在半夜的鈴蘭音樂盒。" },
  { id: "bookcase",  name: "書櫃", x: 3.0, y: 0.8, w: 2.1, h: 1.25, r: 0.95, desc: "整排綁著淺色絲帶的日記本，最後一冊停在貝拉沉睡前那一夜。" },
  { id: "bed",       name: "貝拉的床", x: 8.3, y: 1.35, w: 2.35, h: 2.25, r: 1.35, desc: "銀紗帳幔還留著淡淡的鈴蘭香，枕邊放著一束早已風乾卻沒捨得丟的白色花枝。" },
  { id: "desk",      name: "閱讀桌", x: 1.0, y: 4.4, w: 1.9, h: 1.35, r: 0.95, desc: "攤開的詩集頁邊夾著一枚銀色書籤，上頭寫著：「願醒來時仍聽見鐘聲。」" },
  { id: "vanity",    name: "梳妝台", x: 8.8, y: 4.2, w: 1.45, h: 1.3, r: 0.85, desc: "鏡面蒙著一層薄霜，髮簪與銀扣整齊排好，像是等著哪天有人替她梳起長髮。" },
];

let phase = "TITLE", activeModal = null;
let introTimer = 0, shakeTimer = 0, fadeAlpha = 0, blessingTimer = 0;
let storyStep = 0, storyStepTimer = 0, storyDoorChimePlayed = false;

const storyLines = [
  "「當最後一片鈴蘭在風裡低語……」",
  "「沉睡的誓言，總會找到願意走進黑夜的人。」",
];
const priestLines = [
  "……你終於醒了。在你沉睡的這些年裡，貝拉公主已把夢境織成了長眠。",
  "結界正在鬆動，但鐘樓深處仍守著舊日的問答——唯有記住名字與誓言，才能推開那扇門。",
  "在踏入黑夜之前，告訴我——你叫什麼名字？你打算以什麼姿態去喚醒她？",
];
let lineIdx = 0;

const cathedralDialogue = [
  { speaker: "priest", label: "神父", text: "女神的目光仍停在祭壇之上。你走到了這裡，別忘了自己為何而來。" },
  { speaker: "player", label: null, text: "……我會喚醒公主殿下的。就算前路全是霧與鐘聲，我也會走到盡頭。" },
  { speaker: "priest", label: "神父", text: "很好。願鈴蘭的微光替你記住方向——現在，走進教堂深處吧。" },
];
let gameDialogIdx = 0;

const BASE_DUNGEON_MAP = [
  "###########",
  "#..#...#..#",
  "#..#.M.#..#",
  "#C.......R#",
  "#..#..A...#",
  "#..#...#..#",
  "#....S....#",
  "###########",
];

const ROOM2_MAP = [
  "###########",
  "#..L.P.R..#",
  "#....N....#",
  "OS.b...b..E",
  "#.........#",
  "#..b...b..#",
  "#....D....#",
  "###########",
];

const MIRROR_CORRIDOR_MAP = [
  "#############",
  "#..L.L.R.R..#",
  "#...........#",
  "#..L.....R..#",
  "OS.........E#",
  "#..L.....R..#",
  "#...........#",
  "#..L.L.R.R..#",
  "#############",
];

const CASTLE_HALL_MAP = [
  "#############",
  "#.....T.....#",
  "#...........#",
  "L...........E",
  "#...........#",
  "#...........#",
  "#.....S.....#",
  "#############",
];

const DUNGEON_CELL_MAP = [
  "###########",
  "#.........#",
  "#.........#",
  "#........E#",
  "#.........#",
  "#.........#",
  "#.........#",
  "###########",
];

const TREASURE_ROOM_MAP = [
  "###########",
  "#....O....#",
  "#.........#",
  "O.........#",
  "#.........#",
  "#.........#",
  "#....O....#",
  "###########",
];

const DINING_ROOM_MAP = [
  "###########",
  "#.........#",
  "#.........#",
  "O.........#",
  "#.........#",
  "#.........#",
  "#....O....#",
  "###########",
];

const PRINCE_ROOM_MAP = [
  "###########",
  "#.........#",
  "#.........#",
  "#.........#",
  "#.........#",
  "#.........O",
  "#.........#",
  "#####O#####",
];

const BELLA_ROOM_MAP = [
  "###########",
  "#.........#",
  "#.........#",
  "#.........#",
  "#.........#",
  "#.........#",
  "#.........#",
  "#####O#####",
];

const MIRROR_NODES = [
  { id: "m1", c: 3, r: 1, rowHint: "上排", dir: "L", broken: false, isTarget: false },
  { id: "m2", c: 5, r: 1, rowHint: "上排", dir: "L", broken: false, isTarget: false },
  { id: "m3", c: 7, r: 1, rowHint: "上排", dir: "R", broken: false, isTarget: true },
  { id: "m4", c: 9, r: 1, rowHint: "上排", dir: "R", broken: false, isTarget: false },
  { id: "m5", c: 3, r: 3, rowHint: "中排", dir: "L", broken: false, isTarget: false },
  { id: "m6", c: 9, r: 3, rowHint: "中排", dir: "R", broken: false, isTarget: false },
  { id: "m7", c: 3, r: 5, rowHint: "中排", dir: "L", broken: false, isTarget: false },
  { id: "m8", c: 9, r: 5, rowHint: "中排", dir: "R", broken: false, isTarget: false },
  { id: "m9", c: 3, r: 7, rowHint: "下排", dir: "L", broken: false, isTarget: false },
  { id: "m10", c: 5, r: 7, rowHint: "下排", dir: "L", broken: false, isTarget: false },
  { id: "m11", c: 7, r: 7, rowHint: "下排", dir: "R", broken: false, isTarget: false },
  { id: "m12", c: 9, r: 7, rowHint: "下排", dir: "R", broken: false, isTarget: false },
];

const MIRROR_STRAIGHT_QUESTIONS = [
  {
    q: "第一隻破鏡夢魔低聲問：長文換來一句「已讀」，哪種回法最能保住鏡面不碎？",
    options: ["「嗯嗯」然後消失", "先給個安心回應，說自己看到了，晚點好好聊", "反問「你是在忙還是不想理我？」"],
    answer: 1,
    hint: "提示：先接住對方的狀態，別急著用沉默或質問推開她。",
    eulogy: "……原來你也懂得別把沉默當成答案……這把鑰匙，算你過關……",
    drop: { id: "cathedral_key", name: "教堂大門鑰匙", desc: "映著微光的消耗品鑰匙，使用後會從背包消失。", type: "item", assetKey: "cathedral_key_icon" },
  },
  {
    q: "第二隻破鏡夢魔問：對方忙完回訊「抱歉剛剛沒看到」，最適合怎麼接？",
    options: ["「算了，反正你也沒差」", "「沒事沒事，忙完了就好，現在有空嗎？」", "「你每次都這樣」"],
    answer: 1,
    hint: "提示：把焦點放回「現在」與「她忙完了」，而不是翻舊帳。",
    eulogy: "呵……總算沒把夜色弄得更冷……破魔吊墜交給你了……",
    drop: { id: "break_curse_pendant", name: "破魔吊墜", desc: "裂紋中泛著淨化光芒的吊墜，能震碎虛妄倒影。", type: "item", assetKey: "break_curse_pendant" },
  },
  {
    q: "第三隻破鏡夢魔問：對方說「晚餐隨便，你決定吧」，最穩的回答是？",
    options: ["「隨便啊，你挑」", "提出兩三個具體選項＋順便問她想吃熱的還是清爽的", "「那我們都別吃了」"],
    answer: 1,
    hint: "提示：給出具體方向並保留她的選擇權，最不容易踩雷。",
    eulogy: "鏡像散了……連倒影都替你收下了這份鈴幣……",
    drop: { id: "bell_coin_100", name: "鈴幣", desc: "刻著鈴蘭徽章的古老錢幣，入手微沉。", type: "coin", amount: 100, assetKey: "coin_icon" },
  },
];

const mirrorState = {
  cutsceneActive: false, cutsceneTimer: 0, cutsceneDuration: 3.0,
  quizActive: false, quizIdx: 0, eulogyActive: false, eulogyText: "", pendingDrops: [],
  wrongAnimActive: false, wrongAnimIsAll: false, wrongAnimTimer: 0, wrongAnimDuration: 1.7,
  doomedDialogActive: false, angelRescueActive: false, angelRescueText: "",
  cleared: false, angelSpawned: false, angelLeftAfterShard: false, featherCollected: false,
  angelX: 6.5, angelY: 4.5, featherDropped: false, shardFound: false, coinFirstNoticeShown: false,
  dialogActive: false, dialogLines: [], dialogIdx: 0, dialogHint: "點擊或按 Space 繼續",
  demons: [
    { id: "d1", x: 4.5, y: 3.5, baseX: 4.5, baseY: 3.5, phase: 0.0, alive: true, isPlea: false, pleaLines: [] },
    { id: "d2", x: 8.5, y: 4.5, baseX: 8.5, baseY: 4.5, phase: 1.7, alive: true, isPlea: true, pleaLines: ["救命…", "救救我…"] },
    { id: "d3", x: 4.5, y: 5.5, baseX: 4.5, baseY: 5.5, phase: 3.4, alive: true, isPlea: false, pleaLines: [] },
  ],
};

const PRIEST_PEP_LINES = [
  "別在這裡停留太久，前方的鈴蘭夢魔正等著聽見你的答案；我會在後方替你守望。",
  "溫柔不是退讓，而是懂她的心——去把鈴蘭夢魔喚醒並擊退吧。",
  "夢魔的氣息正在逼近，現在就出發，別讓公主在長夜裡等太久。",
  "祈禱只能照亮一小步，真正能打破結界的是你的決心。",
];

const TILE_SIZE = 72;
const player2D = { x: 5.5, y: 6.5, speed: 4.2, facing: "up", walkAnim: 0, isMoving: false };
const nun2D = { x: 5.5, y: 2.5, speed: 3.6, seatedOnLeftPew: false };
const inventory = [];

const questState = {
  nightmareDefeated: false, lilyDropped: false, hasLilyBranch: false,
  crossDropped: false, hasCrossNecklace: false, pathOpened: false,
  statusMsg: "", statusTimer: 0,
  prePickupDialogActive: false, prePickupDialogText: "",
  crossDialogActive: false, crossDialogText: "這枚十字架……該不會是神父留下的吧？他究竟去哪了……",
  altarDialogTriggered: false, altarDialogActive: false, altarDialogIdx: 0,
  altarDialogLines: [
    { speaker: "player", label: null, text: "這是什麼？" },
    { speaker: "priest", label: "神父", text: "……那是聖壇。承載著誓言與沉眠的祭壇；聽完便散去吧，孩子，別回頭。" },
  ],
  lockedDialogActive: false, lockedDialogText: "門鎖緊閉，像是還在等待某個信物。",
  priestPepDialogActive: false, priestPepDialogText: "", lastPriestPepIdx: -1,
  nunDialogActive: false, nunDialogLines: [], nunDialogIdx: 0,
  nunChoiceActive: false, nunQuestAccepted: false, hasCandelabra: false,
  altarCandleLit: false, nunBlessingDone: false, nunFacingFront: false,
};

const RAW_QUESTIONS = [
  { q: "第一題：女友生氣時說「我沒事，你去忙吧」，最安全的做法是？", options: ["太好了，那我先打遊戲了", "我知道你其實在氣，先陪你坐一下，想說再跟我說", "你每次都這樣不講清楚"], answer: 1, hint: "提示：留意對方說「沒事」時，是否可能是在示弱。" },
  { q: "第二題：女友問「你覺得我今天哪裡不一樣？」時，哪句最不容易踩雷？", options: ["好像換了個角度？", "你今天髮型跟眼妝很襯你，而且整個人看起來超亮眼", "跟平常差不多啊"], answer: 1, hint: "提示：誠實稱讚可觀察到的細節，比敷衍更可靠。" },
  { q: "第三題：約會遲到或惹她不高興時，第一步應該先做什麼？", options: ["先怪交通或塞車", "誠心道歉＋先確認她有沒有餓或累，不急著辯解", "轉移話題請她看迷因"], answer: 1, hint: "提示：先承擔責任，再確認對方此刻需要什麼。" },
];

const COFFIN_REVEAL_QUESTIONS = [
  { q: "惡魔的第一問：若有人只把你需要的話說得很好聽，你應先相信什麼？", options: ["華麗的承諾", "能經得起考驗的行動與代價", "說話最動人的那一張臉"], answer: 1, hint: "提示：承諾必須經得起行動與代價的考驗。" },
  { q: "惡魔的第二問：面對真正的誘惑，哪個選擇仍保有你的名字？", options: ["為一個願望犧牲別人的自由", "不拿犧牲真實情感的幸福換取捷徑", "只要願望能成真，代價不必知道"], answer: 1, hint: "提示：真正的願望不能犧牲他人的自由與真實情感。" },
  { q: "惡魔的第三問：被它誘騙時，你最後能抓住的證據是什麼？", options: ["它願望之外的虛偽笑容", "持續守護誓言的選擇與證據", "只需相信第一眼看到的天使立像"], answer: 1, hint: "提示：證據藏在持續守護誓言的行動裡。" },
];

const COFFIN_SECOND_QUIZ_QUESTIONS = [
  { q: "第二次考驗：如果一句話答應後又悄悄改變代價，你該怎麼做？", options: ["立刻信任新的代價", "確認契約是否傷害別人後拒絕欺瞞", "只看眼前能得到多少"], answer: 1, hint: "提示：契約若傷害自由，不應因含糊承諾而接受。" },
  { q: "第二次考驗：惡魔說「你只欠我一枚羽毛」，真正該問的是？", options: ["羽毛給了能換幾個願望", "它拿走羽毛後還想從你與公主身上得到什麼", "羽毛要包得多漂亮"], answer: 1, hint: "提示：注意惡魔拿走羽毛後，真正想取得的是什麼。" },
  { q: "第二次考驗：若惡魔承諾喚醒公主卻又意味著失去你的真實記憶，你該怎麼選？", options: ["仍然許願，讓自己不再難過", "拒絕虛假的喚醒，守住真正的誓言", "要求惡魔再製造另一個更美的公主"], answer: 1, hint: "提示：守住真正的誓言，不能用失去記憶的假公主交換。" },
];

const quizState = {
  qIdx: 0, answersLog: [], feedback: "", feedbackTimer: 0,
  defeatDialogActive: false, defeatLineIdx: 0,
  defeatLines: ["……呵，原來你真的懂得怎麼不惹她生氣。", "既然這份溫柔不是裝出來的……這株鈴蘭，便交給你帶去見她。"],
  questions: [], wrongAnimActive: false, wrongAnimIsAll: false, wrongAnimTimer: 0, wrongAnimDuration: 1.7,
  doomedDialogActive: false, pendingBadEndAfterAnim: false,
};

const badEndState = {
  stage: "FRONT", flipping: false, flipProgress: 0, flipTargetStage: "BACK",
  blackOverlayAlpha: 0, loreTimer: 0, loreSpeed: 22,
  loreText: "當最後一句敷衍落下，鈴蘭的寒意順著拱頂蔓延。貝拉受到的沉睡詛咒再度加深，連誓言也無法穿透層層霜霧——從此，再也沒有人能喚醒她的長眠。",
  variant: "LONG",
};

const goodEndState = {
  stage: "WAKE",
  wakeTimer: 0,
  reunionTimer: 0,
  loreTimer: 0,
  loreSpeed: 20,
  loreText: "",
};

const playerProfile = { name: "", gender: "female" };
const audioSettings = {
  bgmVolume: 0.5, sfxVolume: 0.6, muted: false,
  tracks: { ambient: null, dialog: null }, loaded: { ambient: false, dialog: false },
  currentTrack: null, audioCtx: null,
};

let nameInput, femaleBtn, maleBtn, confirmProfileBtn;
let bgmSlider, sfxSlider, muteBtn, replayIntroBtn, closeModalBtn;
let domReady = false;

function markAssetLoaded() { loadedCount++; if (loadedCount >= totalAssetCount) assetsFinished = true; }

function removeOuterBg(img, darkThreshold = 66, lightEdgeThreshold = 232) {
  if (!img || !img.width || !img.height) return img;
  try {
    img.loadPixels();
    const w = img.width, h = img.height, d = img.pixels;
    if (!d || d.length < w * h * 4) return img;
    const total = w * h, visited = new Uint8Array(total), bgMask = new Uint8Array(total), queue = new Int32Array(total);
    let head = 0, tail = 0;
    const isBgPixel = (idx) => {
      const r = d[idx * 4], g = d[idx * 4 + 1], b = d[idx * 4 + 2], a = d[idx * 4 + 3];
      if (a < 16) return true;
      if (Math.max(r, g, b) <= darkThreshold) return true;
      if (Math.min(r, g, b) >= lightEdgeThreshold && (Math.max(r, g, b) - Math.min(r, g, b)) <= 18) return true;
      return false;
    };
    const pushIf = (x, y) => {
      if (x < 0 || x >= w || y < 0 || y >= h) return;
      const idx = y * w + x;
      if (visited[idx]) return;
      visited[idx] = 1;
      if (isBgPixel(idx)) { bgMask[idx] = 1; queue[tail++] = idx; }
    };
    for (let x = 0; x < w; x++) { pushIf(x, 0); pushIf(x, h - 1); }
    for (let y = 0; y < h; y++) { pushIf(0, y); pushIf(w - 1, y); }
    while (head < tail) {
      const curr = queue[head++], cx = curr % w, cy = (curr - cx) / w;
      pushIf(cx + 1, cy); pushIf(cx - 1, cy); pushIf(cx, cy + 1); pushIf(cx, cy - 1);
    }
    for (let i = 0; i < total; i++) {
      if (bgMask[i]) { d[i * 4 + 3] = 0; continue; }
      const x = i % w, y = (i - x) / w;
      const adjBg = (x > 0 && bgMask[i - 1]) || (x < w - 1 && bgMask[i + 1]) || (y > 0 && bgMask[i - w]) || (y < h - 1 && bgMask[i + w]);
      if (adjBg) {
        const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2];
        if (Math.max(r, g, b) <= darkThreshold + 24) d[i * 4 + 3] = Math.min(d[i * 4 + 3], 64);
        else if (Math.min(r, g, b) >= lightEdgeThreshold - 18 && (Math.max(r, g, b) - Math.min(r, g, b)) <= 22) d[i * 4 + 3] = Math.min(d[i * 4 + 3], 55);
      }
    }
    img.updatePixels();
  } catch (_) {}
  return img;
}

function loadImageWithFallback(key, primaryPath, fallbackPath) {
  const darkT = key === "pew_front" || key === "pew_back" ? 78 : 62;
  try {
    loadImage(encodeURI(primaryPath), (img) => {
      let processed = img;
      if (processed && REMOVE_BG_KEYS.includes(key)) processed = removeOuterBg(processed, darkT);
      assets[key] = processed; markAssetLoaded();
    }, () => {
      if (!fallbackPath) { assets[key] = null; markAssetLoaded(); return; }
      try {
        loadImage(encodeURI(fallbackPath), (img) => {
          let processed = img;
          if (processed && REMOVE_BG_KEYS.includes(key)) processed = removeOuterBg(processed, darkT);
          assets[key] = processed; markAssetLoaded();
        }, () => { assets[key] = null; markAssetLoaded(); });
      } catch (_) { assets[key] = null; markAssetLoaded(); }
    });
  } catch (_) { assets[key] = null; markAssetLoaded(); }
}

function startBackgroundAssetLoading() {
  const keys = Object.keys(ASSET_MAP).filter((k) => k !== "mystery_note");
  const folderTasks = [];
  for (const genderKey of Object.keys(PIXEL_FOLDER_CONFIG)) {
    const cfg = PIXEL_FOLDER_CONFIG[genderKey];
    for (const dir of PIXEL_DIRS) {
      for (const frameName of PIXEL_FRAME_NAMES) folderTasks.push({ genderKey, dirKey: dir.key, path: `${cfg.folder}/${dir.label}/${frameName}` });
    }
  }
  const canLoadSound = typeof loadSound === "function";
  const audioKeys = canLoadSound ? Object.keys(AUDIO_MAP) : [];
  const sfxKeys = canLoadSound ? Object.keys(SFX_MAP) : [];
  totalAssetCount = keys.length + folderTasks.length + audioKeys.length + sfxKeys.length;
  loadedCount = 0; assetsFinished = totalAssetCount === 0;

  for (const key of keys) loadImageWithFallback(key, ASSET_MAP[key], ASSET_FALLBACK_MAP[key] || null);
  for (const task of folderTasks) {
    try { loadImage(encodeURI(task.path), (img) => { pixelFolderFrames[task.genderKey][task.dirKey].push(removeOuterBg(img)); markAssetLoaded(); }, () => markAssetLoaded()); }
    catch (_) { markAssetLoaded(); }
  }
  for (const trackKey of audioKeys) {
    try { loadSound(encodeURI(AUDIO_MAP[trackKey]), (snd) => { snd.setLoop(true); snd.setVolume(0); audioSettings.tracks[trackKey] = snd; audioSettings.loaded[trackKey] = true; markAssetLoaded(); }, () => { audioSettings.loaded[trackKey] = false; markAssetLoaded(); }); }
    catch (_) { markAssetLoaded(); }
  }
  for (const sfxKey of sfxKeys) {
    const filename = SFX_MAP[sfxKey], fb = SFX_FALLBACK_MAP[sfxKey];
    try {
      loadSound(encodeURI(filename), (snd) => { sfxBuffers[sfxKey] = snd; markAssetLoaded(); }, () => {
        if (!fb) { sfxBuffers[sfxKey] = null; markAssetLoaded(); return; }
        try { loadSound(encodeURI(fb), (snd2) => { sfxBuffers[sfxKey] = snd2; markAssetLoaded(); }, () => { sfxBuffers[sfxKey] = null; markAssetLoaded(); }); }
        catch (_) { sfxBuffers[sfxKey] = null; markAssetLoaded(); }
      });
    } catch (_) { sfxBuffers[sfxKey] = null; markAssetLoaded(); }
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1); textFont("sans-serif");
  coinCount = 0; hudStarted = false;
  blackStoneFloorTile = createBlackStoneFloorTile();
  resetPlayer2D(BASE_DUNGEON_MAP); resetNun2DPosition();
  try { setupDOM(); syncDOMVisibility(); } catch (e) { console.error(e); }
  startBackgroundAssetLoading();
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); if (domReady) layoutDOM(); }
function clampedDt() { return min((deltaTime || 16) / 1000, 0.05); }

function addCoins(amount) { const n = Number(amount) || 0; if (n > 0) coinCount += n; }
function addInventoryItem(item) { if (!inventory.some((x) => x.id === item.id)) inventory.push(item); }
function removeInventoryItem(id) {
  const i = inventory.findIndex((x) => x.id === id);
  if (i !== -1) inventory.splice(i, 1);
  if (selectedBagItem && selectedBagItem.id === id) selectedBagItem = null;
}
function setStatusMsg(msg, sec = 3.5) { questState.statusMsg = msg; questState.statusTimer = sec; }

function isGamePlayPhase(p = phase) {
  return p === "DUNGEON_2D" || p === "NEXT_ROOM" || p === "MIRROR_CORRIDOR" || p === "CASTLE_HALL" || p === "DUNGEON_CELL" || p === "TREASURE_ROOM" || p === "DINING_ROOM" || p === "PRINCE_ROOM" || p === "BELLA_ROOM";
}

function getDoorArrowBadgeRect(x, y, dir, label) {
  textSize(15);
  const labelW = textWidth(label);
  const w = max(112, labelW + 40);
  const h = 30;
  return { x: x - w * 0.5, y: y - h * 0.5, w, h };
}

function drawDoorArrowBadge(x, y, dir, label) {
  const r = getDoorArrowBadgeRect(x, y, dir, label);
  const hovered = mouseX >= r.x && mouseX <= r.x + r.w && mouseY >= r.y && mouseY <= r.y + r.h;
  const pulse = sin(millis() * 0.006) * 3.5;
  const arrowShiftX = dir === "left" ? -pulse : dir === "right" ? pulse : 0;
  const arrowShiftY = dir === "down" ? pulse : dir === "up" ? -pulse : 0;

  push();
  if (hovered) {
    noStroke();
    fill(255, 240, 210, 32);
    rect(r.x - 4, r.y - 2, r.w + 8, r.h + 4, 10);
  }
  const arrow = dir === "left" ? "◀" : dir === "right" ? "▶" : dir === "down" ? "▼" : "▲";
  const fullText = dir === "left" ? `${arrow} ${label}` : dir === "right" ? `${label} ${arrow}` : dir === "down" ? `${label} ${arrow}` : `${arrow} ${label}`;
  textSize(15);
  textAlign(CENTER, CENTER);
  stroke(12, 12, 20, 210);
  strokeWeight(3);
  fill(hovered ? color(255, 244, 214) : color(250, 246, 255));
  text(fullText, r.x + r.w * 0.5 + arrowShiftX * 0.35, r.y + r.h * 0.5 + arrowShiftY * 0.35);
  pop();
  return r;
}

function isPointInRect(px, py, r) {
  return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
}

function enqueueObtain(entry) {
  if (entry.type === "coin" && !mirrorState.coinFirstNoticeShown) {
    mirrorState.coinFirstNoticeShown = true;
    obtainQueue.push({ kind: "dialog", speaker: "player", label: null, text: "這是什麼……沉甸甸的鈴幣？" });
  }
  obtainQueue.push({
    kind: "obtain",
    id: entry.id, name: entry.name, desc: entry.desc || "",
    type: entry.type || "item", amount: entry.amount || 0,
    assetKey: entry.assetKey || null, sfxKey: entry.sfxKey || "obtain", applied: false,
  });
  if (!activeObtainPopup) popNextObtainPopup();
}

function popNextObtainPopup() {
  if (obtainQueue.length === 0) { activeObtainPopup = null; return; }
  activeObtainPopup = obtainQueue.shift();
  if (activeObtainPopup.kind === "obtain" && !activeObtainPopup.applied) {
    activeObtainPopup.applied = true;
    if (activeObtainPopup.type === "coin") addCoins(activeObtainPopup.amount || 0);
    else addInventoryItem({ id: activeObtainPopup.id, name: activeObtainPopup.name, desc: activeObtainPopup.desc });
    if (activeObtainPopup.sfxKey === "pickup") playSFX("pickup", playObtainSFX);
    else playObtainSFX();
  }
}

function advanceObtainPopup() {
  if (!activeObtainPopup) return;
  popNextObtainPopup();
  if (!activeObtainPopup) {
    if (phase === "MIRROR_CORRIDOR") {
      resolveMirrorOverlap();
      if (mirrorState.featherCollected) setStatusMsg("天使的羽毛已收進背包。", 3.5);
      else if (mirrorState.shardFound) setStatusMsg("玻璃碎片已收進背包，可拿去問問天使或修女。", 4.2);
      else if (mirrorState.cleared) setStatusMsg("正中央的天使正等待你上前致意。", 3.5);
    } else if (phase === "CASTLE_HALL" && castleState.queenKeyFound) setStatusMsg("地牢鑰匙已收進背包（使用後會消耗）。", 3.8);
    else if (phase === "TREASURE_ROOM" && castleState.chestOpened) setStatusMsg("護身符與 500 鈴幣已入手！寶箱已開啟。", 4.0);
    else if (phase === "BELLA_ROOM" && princeRoomState.rabbitFound) setStatusMsg("黑色兔子玩偶已收進背包！快帶回餐廳交給王子。", 4.2);
  }
}

function drawObtainPopup() {
  if (!activeObtainPopup) return;
  if (activeObtainPopup.kind === "dialog") {
    drawSpeakerAndGlassBox(0, { speaker: activeObtainPopup.speaker, label: activeObtainPopup.label, text: activeObtainPopup.text }, "點擊或按 Space 繼續");
    return;
  }
  noStroke(); fill(4, 5, 10, 225); rect(0, 0, width, height);
  const pw = min(width - 80, 460), ph = 295, px = (width - pw) * 0.5, py = (height - ph) * 0.5;
  fill(18, 19, 30, 255); rect(px, py, pw, ph, 18);
  stroke(236, 218, 168, 210); strokeWeight(2); noFill(); rect(px, py, pw, ph, 18);

  noStroke(); fill(255, 232, 168); textSize(22); textAlign(CENTER, CENTER); text("獲得", px + pw * 0.5, py + 38);
  const img = activeObtainPopup.assetKey ? assets[activeObtainPopup.assetKey] : null;
  if (img && img.width) {
    noStroke(); fill(10, 11, 18, 255); ellipse(px + pw * 0.5, py + 114, 92, 92);
    imageMode(CENTER); image(img, px + pw * 0.5, py + 114, 80, 80); imageMode(CORNER);
  } else { fill(245, 214, 128); ellipse(px + pw * 0.5, py + 114, 62, 62); }

  const label = activeObtainPopup.type === "coin" ? `${activeObtainPopup.name} × ${activeObtainPopup.amount}` : activeObtainPopup.name;
  fill(252, 248, 255); textSize(22); text(label, px + pw * 0.5, py + 184);
  fill(204, 198, 224); textSize(15);
  wrapCJKText(activeObtainPopup.desc, pw - 56, 15).slice(0, 2).forEach((ln, i) => text(ln, px + pw * 0.5, py + 216 + i * 20));
  fill(180, 175, 200); textSize(13); text("點擊畫面或按 Space 繼續", px + pw * 0.5, py + ph - 24);
  textAlign(LEFT, BASELINE);
}

function shouldShowCoinHUD() {
  if (!hudStarted || activeObtainPopup || activeModal || noteInspectState.active || candleAnimActive || nunCrossQuest.chapterIntroActive || nunCrossQuest.castleIntroActive || castleState.portraitInspectActive) return false;
  if (phase === "DUNGEON_CELL" && dungeonCellState.introActive) return false;
  if (phase === "LILY_QUIZ" && quizState.wrongAnimActive) return false;
  if (phase === "MIRROR_CORRIDOR" && (mirrorState.wrongAnimActive || mirrorState.doomedDialogActive || mirrorState.angelRescueActive)) return false;
  return isGamePlayPhase(phase);
}

function drawCoinHUD() {
  if (!shouldShowCoinHUD()) return;
  const x = 18, y = 16, w = 136, h = 42;
  push(); noStroke(); fill(16, 18, 28, 220); rect(x, y, w, h, 10);
  stroke(226, 206, 152, 160); noFill(); rect(x, y, w, h, 10);
  const icon = assets.coin_icon;
  if (icon && icon.width) image(icon, x + 10, y + 7, 28, 28);
  else { fill(245, 208, 92); ellipse(x + 24, y + 21, 24, 24); }
  noStroke(); fill(255, 242, 198); textSize(18); textAlign(LEFT, CENTER); text(`${coinCount}`, x + 46, y + 22); pop();
}

function resetNun2DPosition() { const nPos = findTilePos("N", ROOM2_MAP); if (nPos) { nun2D.x = nPos.x; nun2D.y = nPos.y; } nun2D.seatedOnLeftPew = false; }
function resetNunCrossQuest() {
  nunCrossQuest.menuActive = false; nunCrossQuest.awaitingBagCrossPick = false; nunCrossQuest.returnedCrossDone = false;
  nunCrossQuest.goddessEchoDone = false; nunCrossQuest.rightDoorOpen = false; nunCrossQuest.bottomDoorUnlocked = false;
  nunCrossQuest.chapterIntroActive = false; nunCrossQuest.chapterIntroTimer = 0; nunCrossQuest.chapterIntroShownOnce = false;
  nunCrossQuest.chapterBellPlayed = false; nunCrossQuest.castlePortalSpawned = false;
  nunCrossQuest.castleIntroActive = false; nunCrossQuest.castleIntroShownOnce = false; nunCrossQuest.castleIntroTimer = 0; nunCrossQuest.castleIntroStage = "TITLE"; nunCrossQuest.castleBellPlayed = false;
  castleState.kingInspected = false; castleState.queenKeyFound = false; castleState.leftDoorUnlocked = false;
  castleState.chestOpened = false; castleState.dialogActive = false; castleState.dialogText = ""; castleState.pendingKeyAfterDialog = false;
  castleState.portraitInspectActive = false; castleState.portraitInspectType = null; castleState.portraitComment = "";
  dungeonCellState.dialogActive = false; dungeonCellState.dialogText = ""; dungeonCellState.introActive = false; dungeonCellState.introTimer = 0; dungeonCellState.bellPlayed = false;
  diningState.enteredOnce = false; diningState.introDialogActive = false; diningState.dialogActive = false;
  diningState.dialogLines = []; diningState.dialogIdx = 0; diningState.princeLineToggle = 0;
  diningState.rabbitQuestStarted = false; diningState.rabbitReturnedDone = false;
  diningState.epilogueDialogActive = false; diningState.pendingRabbitReward = false;
  princeRoomState.dialogActive = false; princeRoomState.dialogText = ""; princeRoomState.checkedBedForRabbit = false; princeRoomState.rabbitFound = false;
  bellaRoomState.dialogActive = false; bellaRoomState.dialogText = ""; bellaRoomState.memoryTriggered = false;
}

function unlockAudioOnGesture() {
  if (typeof userStartAudio === "function") { try { userStartAudio(); } catch (_) {} }
  const ctx = safeGetAudioCtx();
  if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
  if (!audioSettings.currentTrack) switchBGM("ambient", 0.3);
  else applyAudioVolumes();
}

function playBellSFX() { playSFX("bell", () => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => playClickTone(f, 0.9, "sine", 0.05 / (i * 0.5 + 1)), i * 140))); }
function playObtainSFX() { playSFX("obtain", () => [587.33, 783.99, 987.77].forEach((f, i) => setTimeout(() => playClickTone(f, 0.25, "triangle", 0.06), i * 80))); }
function playSFX(key, fallbackFn) {
  if (audioSettings.muted || audioSettings.sfxVolume <= 0) return;
  const snd = sfxBuffers[key];
  if (snd && typeof snd.play === "function") { try { snd.setVolume(audioSettings.sfxVolume); snd.play(); return; } catch (_) {} }
  if (typeof fallbackFn === "function") fallbackFn();
}

function wrapCJKText(str, maxWidth, fontSize) {
  push(); textSize(fontSize);
  const lines = []; let current = "";
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "\n") { lines.push(current); current = ""; continue; }
    const candidate = current + ch;
    if (textWidth(candidate) <= maxWidth || current.length === 0) current = candidate;
    else { lines.push(current); current = ch; }
  }
  if (current.length > 0) lines.push(current);
  pop(); return lines;
}

function playPriestEchoSFX() { [392, 330, 262].forEach((f, i) => setTimeout(() => playClickTone(f, 0.75, "sine", 0.045 / (i + 1)), i * 170)); }
function pickRandomPriestPepLine() {
  let idx = Math.floor(Math.random() * PRIEST_PEP_LINES.length);
  if (PRIEST_PEP_LINES.length > 1 && idx === questState.lastPriestPepIdx) idx = (idx + 1 + Math.floor(Math.random() * (PRIEST_PEP_LINES.length - 1))) % PRIEST_PEP_LINES.length;
  questState.lastPriestPepIdx = idx; return PRIEST_PEP_LINES[idx];
}
function showLockedDoorDialog(msg = "好像鎖死了……") { questState.lockedDialogText = msg; questState.lockedDialogActive = true; playClickTone(190, 0.14, "triangle", 0.06); }

function initAllWrongMedia() {
  if (allWrongMedia) return;
  const src = encodeURI(ALL_WRONG_FILE);
  if (/\.mp4|\.webm|\.mov$/i.test(ALL_WRONG_FILE)) {
    allWrongIsVideo = true; allWrongMedia = createVideo(src); allWrongMedia.attribute("playsinline", ""); allWrongMedia.volume(0);
    allWrongMedia.onended(() => {
      allWrongEndedByEvent = true;
      if (phase === "LILY_QUIZ" && quizState.wrongAnimActive && quizState.wrongAnimIsAll) finishWrongAnimation();
      else if (phase === "MIRROR_CORRIDOR" && mirrorState.wrongAnimActive && mirrorState.wrongAnimIsAll) finishMirrorWrongAnimation();
    });
  } else { allWrongIsVideo = false; allWrongMedia = createImg(src, "全錯動畫"); }
  allWrongMedia.style("position", "fixed").style("inset", "0").style("width", "100vw").style("height", "100vh").style("object-fit", "cover").style("z-index", "50").hide();
}
function showAllWrongMedia() {
  initAllWrongMedia(); if (!allWrongMedia) return; allWrongEndedByEvent = false;
  if (allWrongIsVideo) { allWrongMedia.show(); try { allWrongMedia.time(0); allWrongMedia.play(); } catch (_) {} }
  else { try { allWrongMedia.elt.src = `${encodeURI(ALL_WRONG_FILE)}?t=${Date.now()}`; } catch (_) {} allWrongMedia.show(); }
}
function hideAllWrongMedia() { if (!allWrongMedia) return; if (allWrongIsVideo) { try { allWrongMedia.pause(); } catch (_) {} } allWrongMedia.hide(); }
function hideCandleDomMedia() { if (candleDomMedia) { try { candleDomMedia.remove(); } catch (_) {} candleDomMedia = null; } }

function triggerCandleLitAnimation() {
  hideCandleDomMedia(); candleAnimActive = true; candleAnimTimer = CANDLE_ANIM_DURATION;
  playSFX("ignite", playPrologueChimeSFX);
  const boxW = min(width - 48, height * (16 / 9) - 32), boxH = boxW * (9 / 16), bx = (width - boxW) * 0.5, by = (height - boxH) * 0.5;
  const src = `${encodeURI(CANDLE_LIT_ANIM_FILE)}?t=${Date.now()}`;
  candleDomMedia = /\.mp4|\.webm|\.mov$/i.test(CANDLE_LIT_ANIM_FILE) ? createVideo(src) : createImg(src, "燭台點燃");
  if (candleDomMedia.volume) candleDomMedia.volume(0);
  candleDomMedia.style("position", "fixed").style("left", `${bx}px`).style("top", `${by}px`).style("width", `${boxW}px`).style("height", `${boxH}px`).style("object-fit", "cover").style("border-radius", "14px").style("z-index", "45");
}
function drawCandleLitAnimation(dt) {
  candleAnimTimer = max(0, candleAnimTimer - dt); background(6, 7, 12);
  const boxW = min(width - 48, height * (16 / 9) - 32), boxH = boxW * (9 / 16), bx = (width - boxW) * 0.5, by = (height - boxH) * 0.5;
  stroke(236, 220, 185, 160); noFill(); rect(bx, by, boxW, boxH, 14);
  drawBottomHint("點擊或按 Space 略過動畫");
  if (candleAnimTimer <= 0) { candleAnimActive = false; hideCandleDomMedia(); setStatusMsg("聖壇上的燭火已亮起，像是替你記下了誓言。回神殿找修女吧。", 4.2); }
}

function syncNoteGifDom(rectObj, keyTag) {
  if (!rectObj) { hideNoteGifDom(); return; }
  const src = encodeURI(ASSET_MAP.mystery_note);
  if (!noteGifDom || noteGifDomId !== keyTag) { hideNoteGifDom(); noteGifDom = createImg(`${src}?t=${Date.now()}`, "神秘字條"); noteGifDomId = keyTag; }
  noteGifDom.style("position", "fixed").style("left", `${rectObj.x}px`).style("top", `${rectObj.y}px`).style("width", `${rectObj.w}px`).style("height", `${rectObj.h}px`).style("object-fit", "contain").style("border-radius", "8px").style("pointer-events", "none").style("z-index", "60").show();
}
function hideNoteGifDom() { if (noteGifDom) { try { noteGifDom.remove(); } catch (_) {} noteGifDom = null; noteGifDomId = null; } }
function hideNoteInspectGifDom() { if (noteInspectGifDom) { try { noteInspectGifDom.remove(); } catch (_) {} noteInspectGifDom = null; } }

function openMysteryNoteInspect(item, fromAngelLetter = false) {
  selectedBagItem = item; activeModal = null; hideNoteGifDom(); hideNoteInspectGifDom(); syncDOMVisibility();
  noteInspectState.active = true; noteInspectState.step = "NOTE";
  noteInspectState.sourceItem = item; noteInspectState.fromAngelLetter = false;
  noteInspectState.noteText = item.noteContent || "「鐘聲會替記得誓言的人留一扇窗；若你聽見花落，別急著回頭。」";
  playClickTone(520, 0.12, "sine", 0.06);
}
function advanceNoteInspectStep() {
  if (noteInspectState.step === "NOTE") { noteInspectState.step = "GLITCH"; playClickTone(310, 0.12, "sawtooth", 0.04); }
  else if (noteInspectState.step === "GLITCH") { noteInspectState.step = "PLAYER"; playClickTone(580, 0.08, "sine", 0.05); }
}
function closeMysteryNoteInspectToBag() {
  noteInspectState.active = false; noteInspectState.step = "NOTE"; hideNoteInspectGifDom(); activeModal = "BAG"; syncDOMVisibility(); playClickTone(440, 0.09, "triangle", 0.05);
}
function getNoteInspectCloseBtnRect() { const w = 180, h = 46; return { x: (width - w) * 0.5, y: height - 92, w, h }; }

function drawNoteInspectScreen(dt) {
  background(4, 5, 9);
  if (noteInspectState.step === "NOTE" || noteInspectState.step === "GLITCH") {
    const gifW = min(width * 0.42, 360), gifH = gifW * 0.72, gx = (width - gifW) * 0.5, gy = height * 0.18;
    if (!noteInspectGifDom) {
      noteInspectGifDom = createImg(`${encodeURI(ASSET_MAP.mystery_note)}?t=${Date.now()}`, "神秘字條");
      noteInspectGifDom.style("position", "fixed").style("left", `${gx}px`).style("top", `${gy}px`).style("width", `${gifW}px`).style("height", `${gifH}px`).style("object-fit", "contain").style("pointer-events", "none").style("z-index", "65");
    }
    noStroke(); textAlign(CENTER, CENTER); fill(244, 236, 255); textSize(24); text("神秘字條", width * 0.5, gy + gifH + 42);
    if (noteInspectState.step === "NOTE") { textSize(20); fill(228, 224, 240); text(noteInspectState.noteText, width * 0.5, gy + gifH + 86); }
    else { textSize(21); fill(215, 190, 255, 235); text(noteInspectState.glitchText, width * 0.5 + random(-2.5, 2.5), gy + gifH + 86 + random(-1.5, 1.5)); }
    textSize(15); fill(185, 180, 204); text("點擊畫面或按 Space 繼續", width * 0.5, height - 132); textAlign(LEFT, BASELINE);
  } else {
    hideNoteInspectGifDom();
    drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: "背面有一團扭曲的墨痕……像是有人在最後一刻匆忙寫下又劃掉。" }, "點擊下方「收起字條」回到背包");
  }
  const btn = getNoteInspectCloseBtnRect(), hovered = mouseX >= btn.x && mouseX <= btn.x + btn.w && mouseY >= btn.y && mouseY <= btn.y + btn.h;
  push(); noStroke(); fill(hovered ? color(238, 212, 242) : color(36, 38, 56, 245)); rect(btn.x, btn.y, btn.w, btn.h, 12);
  stroke(226, 214, 246, 190); noFill(); rect(btn.x, btn.y, btn.w, btn.h, 12);
  noStroke(); fill(hovered ? color(18, 15, 24) : color(250, 246, 255)); textSize(17); textAlign(CENTER, CENTER); text("收起字條", btn.x + btn.w * 0.5, btn.y + btn.h * 0.5 + 1); pop();
}

function draw() {
  try {
    drawScene();
  } catch (err) {
    fatalErrorMsg = `${err?.message || err} @ draw`;
    background(10, 11, 16);
    fill(255, 190, 200); textSize(18); textAlign(CENTER, CENTER);
    text(`畫面發生錯誤：${fatalErrorMsg}\n請按 F12 查看 Console`, width * 0.5, height * 0.5); textAlign(LEFT, BASELINE);
  }
}

function drawScene() {
  background(10, 11, 16);
  if (fatalErrorMsg) {
    fill(255, 190, 200); textSize(18); textAlign(CENTER, CENTER);
    text(`畫面發生錯誤：${fatalErrorMsg}\n請按 F12 查看 Console`, width * 0.5, height * 0.5); textAlign(LEFT, BASELINE); return;
  }
  const dt = clampedDt();
  if (shakeTimer > 0) shakeTimer = max(0, shakeTimer - dt);
  if (questState.statusTimer > 0) questState.statusTimer = max(0, questState.statusTimer - dt);

  if (activeObtainPopup) { hideNoteGifDom(); hideNoteInspectGifDom(); hideAllWrongMedia(); drawObtainPopup(); return; }
  if (candleAnimActive) { hideNoteGifDom(); hideNoteInspectGifDom(); drawCandleLitAnimation(dt); return; }
  if (noteInspectState.active) { hideNoteGifDom(); drawNoteInspectScreen(dt); return; }
  if (nunCrossQuest.chapterIntroActive) { hideNoteGifDom(); hideNoteInspectGifDom(); drawChapterOneIntro(dt); return; }
  if (nunCrossQuest.castleIntroActive) { hideNoteGifDom(); hideNoteInspectGifDom(); drawChapterTwoIntro(dt); return; }

  push();
  if (shakeTimer > 0) { const mag = map(shakeTimer, 0, 2.0, 1.5, 11); translate(random(-mag, mag), random(-mag, mag)); }
  const keepAllWrong = (phase === "LILY_QUIZ" && quizState.wrongAnimActive && quizState.wrongAnimIsAll) ||
    (phase === "MIRROR_CORRIDOR" && mirrorState.wrongAnimActive && mirrorState.wrongAnimIsAll);
  if (!keepAllWrong) hideAllWrongMedia();

  if (phase === "TITLE") drawTitleScreen();
  else if (phase === "WAKE_INTRO") drawWakeIntro(dt);
  else if (phase === "PRIEST_DIALOG") drawPriestDialog(dt);
  else if (phase === "PROFILE_SETUP") drawProfileSetup();
  else if (phase === "INTRO_STORY") drawIntroStory(dt);
  else if (phase === "GAME_READY") drawGameReady(dt);
  else if (phase === "BLESSING_FADE") drawBlessingFade(dt);
  else if (phase === "DUNGEON_2D") drawDungeon2D(dt);
  else if (phase === "LILY_QUIZ") drawLilyQuiz(dt);
  else if (phase === "BAD_END_CARD") drawBadEndCard(dt);
  else if (phase === "NEXT_ROOM") drawNextRoom(dt);
  else if (phase === "MIRROR_CORRIDOR") drawMirrorCorridor(dt);
  else if (phase === "CASTLE_HALL") drawCastleHall(dt);
  else if (phase === "DUNGEON_CELL") drawDungeonCell(dt);
  else if (phase === "TREASURE_ROOM") drawTreasureRoom(dt);
  else if (phase === "DINING_ROOM") drawDiningRoom(dt);
  else if (phase === "PRINCE_ROOM") drawPrinceRoom(dt);
  else if (phase === "BELLA_ROOM") drawBellaRoom(dt);
  else if (phase === "GOOD_END_CARD") drawGoodEndCard(dt);
  pop();

  drawCoinHUD();

  if (!assetsFinished && totalAssetCount > 0) {
    noStroke(); fill(18, 20, 32, 200); rect(width - 196, 16, 180, 30, 8);
    fill(225, 218, 242); textSize(13); textAlign(RIGHT, CENTER); text(`素材載入 ${loadedCount}/${totalAssetCount}`, width - 28, 31); textAlign(LEFT, BASELINE);
  }

  if (activeModal === "HELP") { hideNoteGifDom(); hideNoteInspectGifDom(); drawHelpModal(); }
  else if (activeModal === "SETTINGS") { hideNoteGifDom(); hideNoteInspectGifDom(); drawSettingsModal(); }
  else if (activeModal === "BAG") { hideNoteGifDom(); hideNoteInspectGifDom(); drawBagModal(); }
  else { hideNoteGifDom(); hideNoteInspectGifDom(); }

  if (fadeAlpha > 0) { noStroke(); fill(0, 0, 0, fadeAlpha); rect(0, 0, width, height); fadeAlpha = max(0, fadeAlpha - 12 * dt * 60); }
}

function drawTitleScreen() {
  drawImageCover("title_bg", color(22, 20, 34));
  const ctx = drawingContext, grad = ctx.createLinearGradient(0, 0, width * 0.52, 0);
  grad.addColorStop(0, "rgba(10, 11, 18, 0.84)"); grad.addColorStop(1, "rgba(10, 11, 18, 0)");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, width * 0.52, height);
  const btnX = 68, btnW = 240, btnH = 54, gap = 18, startY = height * 0.52;
  drawMenuButton("開始遊戲", btnX, startY, btnW, btnH, true);
  drawMenuButton("遊戲說明", btnX, startY + (btnH + gap), btnW, btnH, false);
  drawMenuButton("設定", btnX, startY + (btnH + gap) * 2, btnW, btnH, false);
  drawBottomHint(`${GAME_TITLE}｜點擊左側選單開始`);
}

function drawMenuButton(label, x, y, w, h, primary) {
  const hovered = !activeModal && mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
  noStroke(); fill(primary ? (hovered ? color(242, 208, 234, 245) : color(222, 186, 214, 215)) : (hovered ? color(48, 46, 66, 235) : color(20, 21, 32, 195)));
  rect(x, y, w, h, 10);
  stroke(primary ? color(255, 245, 252, 180) : color(218, 206, 234, hovered ? 220 : 110)); noFill(); rect(x, y, w, h, 10);
  noStroke(); fill(primary ? color(18, 15, 24) : color(244, 238, 252)); textSize(20); textAlign(CENTER, CENTER); text(label, x + w * 0.5, y + h * 0.5 + 1); textAlign(LEFT, BASELINE);
}

function drawWakeIntro(dt) {
  introTimer += dt; let zoom = 1.08, ox = 0, oy = 0;
  if (introTimer >= 1.2 && introTimer < 3.4) zoom = lerp(1.08, 1.0, min((introTimer - 1.2) / 1.4, 1));
  else if (introTimer >= 3.4 && introTimer < 4.0) { ox = random(-9, 9); oy = random(-7, 7); }
  push(); translate(width * 0.5 + ox, height * 0.5 + oy); scale(zoom); translate(-width * 0.5, -height * 0.5); drawImageCover("bella_sleep", color(28, 26, 40)); pop();
  if (introTimer >= 4.0 && introTimer < 4.9) { noStroke(); fill(0, 0, 0, map(introTimer, 4.0, 4.9, 0, 255)); rect(0, 0, width, height); }
  else if (introTimer >= 4.9) { phase = "PRIEST_DIALOG"; lineIdx = 0; fadeAlpha = 220; switchBGM("dialog"); return; }
  const lidH = height * 0.5 * (1 - easeOutCubic(constrain(introTimer / 1.2, 0, 1)));
  if (lidH > 1) { noStroke(); fill(4, 5, 9); rect(0, 0, width, lidH); rect(0, height - lidH, width, lidH); }
  drawBottomHint("按空白鍵可跳過開場");
}

function drawPriestDialog(dt) {
  drawSpeakerAndGlassBox(dt, { speaker: "priest", label: "神父", text: priestLines[lineIdx] }, "點擊或按 Space / Enter 繼續", null, { backdropKey: "priest", backdropAlpha: 185, overlayAlpha: 72 });
}
function advancePriestDialog() { playClickTone(580, 0.09, "sine", 0.05); lineIdx++; if (lineIdx >= priestLines.length) { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } }

function getProfileCardRect() {
  const showSidePreview = width >= 920, cardW = min(width - 56, showSidePreview ? 820 : 540), cardH = min(height - 72, 430);
  const cardX = (width - cardW) * 0.5, cardY = (height - cardH) * 0.5, formW = showSidePreview ? cardW * 0.58 : cardW;
  return { showSidePreview, cardX, cardY, cardW, cardH, formX: cardX, formW, previewX: cardX + formW + 22, previewY: cardY + 24, previewW: cardW - formW - 44, previewH: cardH - 48 };
}
function drawProfileSetup() {
  const r = getProfileCardRect();
  push(); drawingContext.filter = "blur(4px) saturate(0.65) brightness(0.68)"; drawImageCover("cathedral_dark", color(22, 20, 32)); drawingContext.filter = "none"; pop();
  noStroke(); fill(13, 14, 22, 210); rect(r.cardX, r.cardY, r.cardW, r.cardH, 20); stroke(228, 210, 242, 145); noFill(); rect(r.cardX, r.cardY, r.cardW, r.cardH, 20);
  const previewImg = playerProfile.gender === "female" ? (assets.female_portrait || assets.female_sprite) : (assets.male_portrait || assets.male_sprite || assets.female_portrait);
  if (r.showSidePreview && previewImg && previewImg.width && previewImg.height) drawImageBoxImg(previewImg, r.previewX, r.previewY, r.previewW, r.previewH, 14);
  const centerX = r.formX + r.formW * 0.5;
  noStroke(); fill(246, 238, 252); textAlign(CENTER); textSize(29); text("喚醒者登錄", centerX, r.cardY + 64);
  textSize(16); fill(208, 201, 222); text("輸入姓名並選擇性別，為公主殿下而行", centerX, r.cardY + 96); textAlign(LEFT);
}

function startIntroStory() { phase = "INTRO_STORY"; storyStep = 0; storyStepTimer = 0; storyDoorChimePlayed = false; fadeAlpha = 255; }
function advanceIntroStory() { if (storyStep < 3) { storyStep++; storyStepTimer = 0; if (storyStep === 3) { storyDoorChimePlayed = false; playCathedralDoorSFX(); } } else { switchBGM("ambient", 1.2); gameDialogIdx = 0; phase = "GAME_READY"; } }
function drawIntroStory(dt) {
  background(5, 5, 8); storyStepTimer += dt; textAlign(CENTER, CENTER);
  if (storyStep <= 2) {
    const lines = [storyLines[0], storyLines[1], `「去吧，${playerProfile.name}——別讓貝拉等太久。」`];
    for (let i = 0; i <= storyStep; i++) {
      const p = i === storyStep ? constrain(storyStepTimer / 2.2, 0, 1) : 1;
      fill(238, 228, 252, 240); textSize(25); text(lines[i].substring(0, Math.floor(lines[i].length * p)), width * 0.5, height * 0.30 + i * 68);
    }
  } else {
    if (!storyDoorChimePlayed && storyStepTimer >= 0.65) { storyDoorChimePlayed = true; playPrologueChimeSFX(); }
    drawImageCover("cathedral_door", color(12, 10, 20));
    fill(6, 7, 12, 130); rect(0, height * 0.36, width, height * 0.28); fill(255, 252, 248); textSize(34); text("《序章：誓約與微光之門》", width * 0.5, height * 0.47);
  }
  textAlign(LEFT, BASELINE); drawBottomHint(storyStep === 3 ? "按 Space / Enter 進入教堂" : "按 Space / Enter 繼續");
}

function resolveActiveSprite(speaker) {
  if (speaker === "none") return null;
  if (speaker === "priest") return assets.priest_sprite || null;
  if (speaker === "nun") return assets.nun_sprite || null;
  if (speaker === "angel") return assets.angel_sprite || assets.angel_2d || null;
  if (speaker === "prince") return assets.prince_sprite || assets.prince_2d || null;
  if (speaker === "maid") return assets.maid_sprite || assets.maid_2d || null;
  return playerProfile.gender === "female" ? (assets.female_sprite || assets.female_portrait || null) : (assets.male_sprite || assets.male_portrait || assets.female_sprite || null);
}

function drawSpeakerAndGlassBox(dt, entry, hintText, choices = null, options = {}) {
  const isPlayer = entry.speaker === "player";
  const spriteImg = options.portraitOverride || resolveActiveSprite(entry.speaker);
  const boxMargin = min(width * 0.06, 84), boxW = width - boxMargin * 2;
  const hasChoices = Boolean(choices && choices.length > 0);
  const bodySize = boxW < 540 ? 17 : 20;
  const wrappedLines = wrapCJKText(entry.text || "", boxW - 56, bodySize);
  const textBlockH = max(54, wrappedLines.length * 30 + 12);
  const boxH = (hasChoices ? 140 : 108) + textBlockH;
  const boxX = boxMargin, boxY = max(24, height - boxH - 64);

  if (options.backdropKey && assets[options.backdropKey] && assets[options.backdropKey].width) {
    noStroke(); fill(8, 9, 14); rect(0, 0, width, height);
    push(); tint(255, options.backdropAlpha ?? 115); drawImageCover(options.backdropKey, color(14, 15, 22)); noTint(); pop();
    fill(8, 9, 15, options.overlayAlpha ?? 110); rect(0, 0, width, height);
  } else if (options.useLilyBackdrop) {
    noStroke(); fill(8, 9, 14); rect(0, 0, width, height);
    push(); tint(255, 110); drawingContext.filter = "grayscale(65%) brightness(0.68)"; drawImageCover("lily_cathedral", color(14, 15, 22)); drawingContext.filter = "none"; noTint(); pop();
    fill(8, 9, 15, 125); rect(0, 0, width, height);
  } else {
    noStroke(); fill(6, 7, 12, 215); rect(0, 0, width, height);
  }

  if (spriteImg && spriteImg.width && spriteImg.height) {
    const targetH = min(height * 0.50, max(140, boxY - 28));
    const portW = spriteImg.width * (targetH / spriteImg.height);
    const portY = boxY - targetH + 8;
    const portX = isPlayer ? width * 0.12 : width * 0.88 - portW;
    push(); tint(255, 248); image(spriteImg, portX, portY, portW, targetH); noTint(); pop();
  }

  noStroke(); fill(14, 15, 23, 252); rect(boxX, boxY, boxW, boxH, 16);
  stroke(226, 230, 240, 155); noFill(); rect(boxX, boxY, boxW, boxH, 16);
  noStroke(); fill(238, 232, 250); textSize(21); text(isPlayer ? (playerProfile.name || "旅人") : (entry.label || "神父"), boxX + 28, boxY + 38);
  fill(252, 250, 255); textSize(bodySize);
  wrappedLines.forEach((ln, i) => text(ln, boxX + 28, boxY + 74 + i * 30));

  if (hasChoices) {
    const gap = 16, btnH = 44, cy = boxY + boxH - btnH - 18, innerW = boxW - 56;
    const btnW = (innerW - gap * (choices.length - 1)) / choices.length;
    choices.forEach((opt, i) => {
      const cx = boxX + 28 + i * (btnW + gap);
      const hovered = mouseX >= cx && mouseX <= cx + btnW && mouseY >= cy && mouseY <= cy + btnH;
      noStroke(); fill(hovered ? color(238, 232, 248, 245) : color(26, 28, 42, 240)); rect(cx, cy, btnW, btnH, 10);
      stroke(228, 224, 238, 175); noFill(); rect(cx, cy, btnW, btnH, 10);
      noStroke(); fill(hovered ? color(18, 16, 24) : color(250, 248, 255)); textSize(17); textAlign(CENTER, CENTER); text(opt, cx + btnW * 0.5, cy + btnH * 0.5 + 1); textAlign(LEFT, BASELINE);
    });
  }
  drawBottomHint(hintText);
}

function getChoiceRects(count = 2) {
  const boxMargin = min(width * 0.06, 84), boxW = width - boxMargin * 2, boxH = 196;
  const boxX = boxMargin, boxY = height - boxH - 64, gap = 16, btnH = 44, cy = boxY + boxH - btnH - 18;
  const btnW = (boxW - 56 - gap * (count - 1)) / count;
  const arr = [];
  for (let i = 0; i < count; i++) arr.push({ x: boxX + 28 + i * (btnW + gap), y: cy, w: btnW, h: btnH });
  return arr;
}

function drawGameReady(dt) {
  const bgKey = assets.cathedral_bw ? "cathedral_bw" : "cathedral_dark";
  push(); drawingContext.filter = "grayscale(100%) contrast(1.1) brightness(0.76)"; drawImageCover(bgKey, color(18, 19, 24)); drawingContext.filter = "none"; pop();
  drawSpeakerAndGlassBox(dt, cathedralDialogue[gameDialogIdx], "點擊或按 Space 切換對話");
}
function advanceGameDialogue() { if (gameDialogIdx < cathedralDialogue.length - 1) gameDialogIdx++; else { blessingTimer = 0; phase = "BLESSING_FADE"; playCathedralDoorSFX(); } }

function drawBlessingFade(dt) {
  blessingTimer += dt; background(5, 6, 10); fill(238, 234, 248, min(255, blessingTimer * 260));
  textAlign(CENTER, CENTER); textSize(24); text("神父的祝禱在穹頂迴盪……", width * 0.5, height * 0.48); textAlign(LEFT, BASELINE);
  if (blessingTimer >= 1.35) {
    coinCount = 0; hudStarted = true; obtainQueue.length = 0; activeObtainPopup = null;
    resetPlayer2D(BASE_DUNGEON_MAP); resetNun2DPosition(); resetNunCrossQuest();
    inventory.length = 0; selectedBagItem = null;
    noteInspectState.active = false; noteInspectState.step = "NOTE"; hideNoteInspectGifDom();
    questState.nightmareDefeated = false; questState.lilyDropped = false; questState.hasLilyBranch = false;
    questState.crossDropped = false; questState.hasCrossNecklace = false; questState.pathOpened = false;
    questState.prePickupDialogActive = false; questState.crossDialogActive = false;
    questState.altarDialogTriggered = false; questState.altarDialogActive = false; questState.altarDialogIdx = 0;
    questState.lockedDialogActive = false; questState.priestPepDialogActive = false; questState.lastPriestPepIdx = -1;
    questState.nunDialogActive = false; questState.nunDialogIdx = 0;
    questState.nunChoiceActive = false; questState.nunQuestAccepted = false; questState.hasCandelabra = false;
    questState.altarCandleLit = false; questState.nunBlessingDone = false; questState.nunFacingFront = false;
    mirrorState.cleared = false; mirrorState.angelSpawned = false; mirrorState.angelLeftAfterShard = false; mirrorState.featherCollected = false; mirrorState.featherDropped = false; mirrorState.shardFound = false;
    mirrorState.wrongAnimActive = false; mirrorState.wrongAnimIsAll = false; mirrorState.doomedDialogActive = false; mirrorState.angelRescueActive = false;
    MIRROR_NODES.forEach((m) => (m.broken = false));
    shakeTimer = 0; fadeAlpha = 230; phase = "DUNGEON_2D"; switchBGM("ambient", 0.6);
  }
}

function getCurrentMap() {
  if (phase === "NEXT_ROOM") return ROOM2_MAP;
  if (phase === "CASTLE_HALL") return CASTLE_HALL_MAP;
  if (phase === "DUNGEON_CELL") return DUNGEON_CELL_MAP;
  if (phase === "TREASURE_ROOM") return TREASURE_ROOM_MAP;
  if (phase === "DINING_ROOM") return DINING_ROOM_MAP;
  if (phase === "PRINCE_ROOM") return PRINCE_ROOM_MAP;
  if (phase === "BELLA_ROOM") return BELLA_ROOM_MAP;
  return BASE_DUNGEON_MAP;
}
function getMapChar(r, c, mapData = getCurrentMap()) {
  const ch = mapData[r][c];
  if (mapData === BASE_DUNGEON_MAP && ch === "R") return questState.pathOpened ? "N" : "R";
  if (mapData === ROOM2_MAP && ch === "D" && nunCrossQuest.bottomDoorUnlocked) return "O";
  return ch;
}

function resetPlayer2D(mapData = BASE_DUNGEON_MAP, spawnFacing = null) {
  for (let r = 0; r < mapData.length; r++) {
    const c = mapData[r].indexOf("S");
    if (c !== -1) { player2D.x = c + 0.5; player2D.y = r + 0.5; player2D.facing = spawnFacing || (mapData === ROOM2_MAP ? "right" : "up"); return; }
  }
}
function findTilePos(target, mapData = getCurrentMap()) {
  for (let r = 0; r < mapData.length; r++) { const c = mapData[r].indexOf(target); if (c !== -1) return { r, c, x: c + 0.5, y: r + 0.5 }; }
  return null;
}
function isNearTile(target, radius = 1.65, mapData = getCurrentMap()) {
  const pos = findTilePos(target, mapData); if (!pos) return false;
  return Math.hypot(player2D.x - pos.x, player2D.y - pos.y) <= radius;
}
function isNearNun(radius = 1.95) { return Math.hypot(player2D.x - nun2D.x, player2D.y - nun2D.y) <= radius; }

function isTileBlocked(gx, gy, mapData = getCurrentMap()) {
  const col = Math.floor(gx), row = Math.floor(gy);
  if (row < 0 || row >= mapData.length || col < 0 || col >= mapData[0].length) return true;
  const ch = getMapChar(row, col, mapData);
  if (mapData === CASTLE_HALL_MAP && (ch === "L" || ch === "E")) return false;
  if (mapData === DUNGEON_CELL_MAP && ch === "E") return false;
  if (mapData === TREASURE_ROOM_MAP && ch === "O") return false;
  if (mapData === DINING_ROOM_MAP && ch === "O") return false;
  if (mapData === PRINCE_ROOM_MAP && ch === "O") return false;
  if (mapData === BELLA_ROOM_MAP && ch === "O") return false;
  return ch === "#" || ch === "A" || ch === "R" || ch === "L" || ch === "b" || ch === "D" || ch === "E" || ch === "N" || ch === "T";
}

function overlapsRect(px, py, pad, box) {
  return (px + pad > box.x && px - pad < box.x + box.w && py + pad > box.y && py - pad < box.y + box.h);
}

function enterNextRoom() {
  playSFX("door_open", playCathedralDoorSFX); fadeAlpha = 255; phase = "NEXT_ROOM";
  questState.nunDialogActive = false; questState.nunChoiceActive = false; questState.nunDialogIdx = 0; nunCrossQuest.menuActive = false;
  resetPlayer2D(ROOM2_MAP, "right"); setStatusMsg("進入神殿廳堂！左側大門已永久開放。", 3.2);
}
function returnToFirstRoom() {
  playSFX("door_open", playCathedralDoorSFX); fadeAlpha = 255; phase = "DUNGEON_2D";
  const rPos = findTilePos("R", BASE_DUNGEON_MAP);
  if (rPos) { player2D.x = rPos.x - 1.1; player2D.y = rPos.y; player2D.facing = "left"; }
  else resetPlayer2D(BASE_DUNGEON_MAP, "left");
  setStatusMsg("回到第一個房間（大門已永久開放）。", 2.8);
}

function startChapterOneTransition() {
  if (!nunCrossQuest.chapterIntroShownOnce) {
    nunCrossQuest.chapterIntroShownOnce = true; nunCrossQuest.chapterIntroActive = true;
    nunCrossQuest.chapterIntroTimer = 0; nunCrossQuest.chapterBellPlayed = false; playBellSFX();
  } else finishChapterOneTransition(false);
}

function finishChapterOneTransition(fromRightDoor = false) {
  nunCrossQuest.chapterIntroActive = false; fadeAlpha = 255; phase = "MIRROR_CORRIDOR";
  mirrorState.cutsceneActive = false; mirrorState.quizActive = false; mirrorState.eulogyActive = false; mirrorState.dialogActive = false;
  mirrorState.wrongAnimActive = false; mirrorState.wrongAnimIsAll = false; mirrorState.doomedDialogActive = false; mirrorState.angelRescueActive = false;
  if (mirrorState.shardFound && mirrorState.angelLeftAfterShard) mirrorState.angelSpawned = false;
  if (fromRightDoor) { player2D.x = 11.2; player2D.y = 4.5; player2D.facing = "left"; switchBGM("ambient", 0.9); setStatusMsg("從右側門回到鏡像迴廊。", 2.8); return; }
  const sPos = findTilePos("S", MIRROR_CORRIDOR_MAP);
  player2D.x = sPos ? sPos.x + 0.6 : 2.5; player2D.y = sPos ? sPos.y : 4.5; player2D.facing = "right";
  switchBGM("ambient", 0.9); setStatusMsg("踏入鏡像迴廊！靠近求救夢魔觸發演出，或按 Enter 從左門回神殿。", 4.2);
}

function drawChapterOneIntro(dt) {
  nunCrossQuest.chapterIntroTimer += dt;
  if (!nunCrossQuest.chapterBellPlayed && nunCrossQuest.chapterIntroTimer >= 0.35) { nunCrossQuest.chapterBellPlayed = true; playBellSFX(); }
  drawImageCover("mirror_corridor", color(6, 6, 12));
  noStroke(); fill(4, 5, 10, 95); rect(0, 0, width, height);
  const alpha = min(255, nunCrossQuest.chapterIntroTimer * 260);
  push(); textAlign(CENTER, CENTER); noStroke(); fill(252, 248, 255, alpha); textSize(38); text("第一章：鏡像迴廊", width * 0.5, height * 0.48); pop();
  drawBottomHint("點擊或按 Space 立即進入");
  if (nunCrossQuest.chapterIntroTimer >= 2.0) finishChapterOneTransition(false);
}

function startChapterTwoTransition() {
  if (!nunCrossQuest.castleIntroShownOnce) {
    nunCrossQuest.castleIntroShownOnce = true; nunCrossQuest.castleIntroActive = true;
    nunCrossQuest.castleIntroTimer = 0; nunCrossQuest.castleIntroStage = "TITLE"; nunCrossQuest.castleBellPlayed = false; playBellSFX();
  } else finishChapterTwoTransition();
}

function finishChapterTwoTransition() {
  nunCrossQuest.castleIntroActive = false; fadeAlpha = 255; phase = "CASTLE_HALL";
  resetPlayer2D(CASTLE_HALL_MAP, "up"); switchBGM("ambient", 0.9); setStatusMsg("踏入城堡大廳。", 3.2);
}

function drawChapterTwoIntro(dt) {
  nunCrossQuest.castleIntroTimer += dt;
  if (!nunCrossQuest.castleBellPlayed && nunCrossQuest.castleIntroTimer >= 0.35) { nunCrossQuest.castleBellPlayed = true; playBellSFX(); }
  if (nunCrossQuest.castleIntroStage === "TITLE") {
    background(3, 3, 7);
    const alpha = min(255, nunCrossQuest.castleIntroTimer * 240);
    push(); textAlign(CENTER, CENTER); noStroke(); fill(252, 246, 255, alpha); textSize(40); text("第二章：城堡大廳", width * 0.5, height * 0.48); pop();
    drawBottomHint("點擊或按 Space 繼續");
    if (nunCrossQuest.castleIntroTimer >= 1.5) { nunCrossQuest.castleIntroStage = "HALL"; nunCrossQuest.castleIntroTimer = 0; }
  } else {
    drawImageCover("castle_hall", color(8, 8, 14));
    drawBottomHint("點擊或按 Space 進入城堡大廳");
    if (nunCrossQuest.castleIntroTimer >= 2.0) finishChapterTwoTransition();
  }
}

function isMirrorBlocked(gx, gy) {
  const c = Math.floor(gx), r = Math.floor(gy);
  if (r <= 0 || r >= MIRROR_CORRIDOR_MAP.length - 1 || c <= 0 || c >= MIRROR_CORRIDOR_MAP[0].length - 1) {
    if (r === 4 && (c === 0 || c === MIRROR_CORRIDOR_MAP[0].length - 1)) return false;
    return true;
  }
  const ch = MIRROR_CORRIDOR_MAP[r][c];
  if (ch === "L" || ch === "R") return true;
  if (mirrorState.angelSpawned && Math.hypot(gx - mirrorState.angelX, gy - mirrorState.angelY) < 0.42) return true;
  return false;
}

function resolveMirrorOverlap() {
  if (!mirrorState.angelSpawned) return;
  const dx = player2D.x - mirrorState.angelX, dy = player2D.y - mirrorState.angelY, dist = Math.hypot(dx, dy), minDist = 0.72;
  if (dist < minDist) {
    const nx = dist > 0.001 ? dx / dist : 0, ny = dist > 0.001 ? dy / dist : 1;
    const tx = mirrorState.angelX + nx * minDist, ty = mirrorState.angelY + ny * minDist;
    if (!isMirrorBlocked(tx, ty)) { player2D.x = tx; player2D.y = ty; }
    else player2D.y = min(MIRROR_CORRIDOR_MAP.length - 1.5, mirrorState.angelY + minDist);
  }
}

function openMirrorDialog(lines, hint = "點擊或按 Space 繼續") { mirrorState.dialogLines = lines; mirrorState.dialogIdx = 0; mirrorState.dialogHint = hint; mirrorState.dialogActive = true; }
function advanceMirrorDialog() {
  if (mirrorState.dialogIdx < mirrorState.dialogLines.length - 1) { mirrorState.dialogIdx++; playClickTone(560, 0.08, "sine", 0.05); return; }
  mirrorState.dialogActive = false; mirrorState.dialogLines = []; mirrorState.dialogIdx = 0; resolveMirrorOverlap();
}
function triggerMirrorSurroundedCutscene() { mirrorState.cutsceneActive = true; mirrorState.cutsceneTimer = 0; shakeTimer = 1.1; playClickTone(240, 0.25, "sawtooth", 0.06); }
function startMirrorQuizAfterCutscene() {
  mirrorState.cutsceneActive = false; mirrorState.quizActive = true; mirrorState.quizIdx = 0;
  mirrorState.eulogyActive = false; mirrorState.wrongAnimActive = false; mirrorState.wrongAnimIsAll = false;
  mirrorState.doomedDialogActive = false; mirrorState.angelRescueActive = false; mirrorState.pendingDrops = [];
}

function finishMirrorWrongAnimation() {
  const wasAll = mirrorState.wrongAnimIsAll;
  mirrorState.wrongAnimActive = false;
  mirrorState.wrongAnimIsAll = false;
  hideAllWrongMedia();
  if (wasAll) {
    const q = MIRROR_STRAIGHT_QUESTIONS[mirrorState.quizIdx];
    mirrorState.angelRescueActive = true;
    mirrorState.angelRescueText = `「別怕，我替你穩住裂開的鏡面了！」——天使伸手護住你，並低聲道：${q ? q.hint : "先安撫對方的情緒，再談想法。"}`;
    playPrologueChimeSFX();
  }
}

function answerMirrorQuiz(idx) {
  if (!mirrorState.quizActive || mirrorState.eulogyActive || mirrorState.wrongAnimActive || mirrorState.doomedDialogActive || mirrorState.angelRescueActive) return;
  const q = MIRROR_STRAIGHT_QUESTIONS[mirrorState.quizIdx]; if (!q) return;
  const demon = mirrorState.demons[mirrorState.quizIdx];
  if (idx === q.answer) {
    playPrologueChimeSFX();
    if (demon && demon.alive) { demon.alive = false; mirrorState.pendingDrops.push({ ...q.drop }); }
    mirrorState.eulogyActive = true; mirrorState.eulogyText = q.eulogy;
  } else {
    hideAllWrongMedia();
    mirrorState.wrongAnimActive = true;
    mirrorState.wrongAnimIsAll = idx === 0;
    mirrorState.wrongAnimTimer = mirrorState.wrongAnimIsAll ? 3.2 : 1.7;
    shakeTimer = mirrorState.wrongAnimIsAll ? 1.5 : 0.85;
    playClickTone(mirrorState.wrongAnimIsAll ? 155 : 210, 0.25, "sawtooth", 0.08);
    if (mirrorState.wrongAnimIsAll) mirrorState.doomedDialogActive = true;
  }
}

function advanceMirrorEulogy() {
  mirrorState.eulogyActive = false;
  if (mirrorState.quizIdx < MIRROR_STRAIGHT_QUESTIONS.length - 1) mirrorState.quizIdx++;
  else {
    mirrorState.quizActive = false; mirrorState.cleared = true; mirrorState.angelSpawned = true;
    resolveMirrorOverlap(); playBellSFX(); setStatusMsg("夢魔散去，迴廊正中央浮現了天使的身影。", 3.8);
    mirrorState.pendingDrops.forEach((drop) => enqueueObtain(drop)); mirrorState.pendingDrops = [];
  }
}
function getNearbyMirrorNode(radius = 1.55) { for (const m of MIRROR_NODES) { if (Math.hypot(player2D.x - (m.c + 0.5), player2D.y - (m.r + 0.5)) <= radius) return m; } return null; }

function handleMirrorAngelInteraction() {
  const hasShard = inventory.some((x) => x.id === "glass_shard");
  if (hasShard) {
    openMirrorDialog([
      { speaker: "player", label: null, text: "這片玻璃碎片是從異樣的破鏡中取出的，你知道它的來歷嗎？" },
      { speaker: "angel", label: "天使", text: "微光也無法映照它的本源……或許，你可以去問問神殿裡那位守望的修女。" },
    ]);
    return;
  }
  if (mirrorState.cleared) {
    openMirrorDialog([
      { speaker: "angel", label: "天使", text: "謝謝你……若不是你擊退了這些夢魔，我仍會被困在破碎的倒影裡。" },
      { speaker: "angel", label: "天使", text: "上排那一帶的鏡面有些不同，去試著觸碰看看吧。" },
    ]);
    return;
  }
  openMirrorDialog([{ speaker: "angel", label: "天使", text: "上排那一帶的鏡面有些不同，去試著觸碰看看吧。" }]);
}

function pickupAngelFeather() {
  if (mirrorState.featherCollected) return;
  mirrorState.featherCollected = true;
  mirrorState.featherDropped = false;
  enqueueObtain({
    id: "angel_feather",
    name: "天使的羽毛",
    desc: "天使離去後留下的純白羽毛，撿起後散發著微弱的光。",
    type: "item",
    assetKey: "angel_feather",
    sfxKey: "pickup",
  });
}

function updateMirrorCorridor(dt) {
  if (mirrorState.cutsceneActive) { mirrorState.cutsceneTimer += dt; if (mirrorState.cutsceneTimer >= mirrorState.cutsceneDuration) startMirrorQuizAfterCutscene(); return; }
  if (mirrorState.wrongAnimActive && !mirrorState.doomedDialogActive) {
    mirrorState.wrongAnimTimer = max(0, mirrorState.wrongAnimTimer - dt);
    if (mirrorState.wrongAnimIsAll && !allWrongMedia) showAllWrongMedia();
    if (mirrorState.wrongAnimTimer <= 0 || (mirrorState.wrongAnimIsAll && allWrongEndedByEvent)) finishMirrorWrongAnimation();
    return;
  }
  mirrorState.demons.forEach((d) => { if (!d.alive) return; d.x = d.baseX + Math.sin(millis() * 0.0014 + d.phase) * 0.35; d.y = d.baseY + Math.cos(millis() * 0.0011 + d.phase) * 0.2; });
  if (activeObtainPopup || activeModal || noteInspectState.active || mirrorState.quizActive || mirrorState.eulogyActive || mirrorState.dialogActive || mirrorState.doomedDialogActive || mirrorState.angelRescueActive) { player2D.isMoving = false; return; }
  let dx = 0, dy = 0;
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) dx -= 1; if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) dx += 1;
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) dy -= 1; if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) dy += 1;
  player2D.isMoving = dx !== 0 || dy !== 0;
  if (player2D.isMoving) {
    player2D.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
    const len = Math.hypot(dx, dy), vx = (dx / len) * player2D.speed * dt, vy = (dy / len) * player2D.speed * dt, pad = 0.24;
    if (!isMirrorBlocked(player2D.x + vx - pad, player2D.y - pad) && !isMirrorBlocked(player2D.x + vx + pad, player2D.y + pad)) player2D.x += vx;
    if (!isMirrorBlocked(player2D.x - pad, player2D.y + vy - pad) && !isMirrorBlocked(player2D.x + pad, player2D.y + vy + pad)) player2D.y += vy;
    player2D.walkAnim += dt * 9;
  }
  if (!mirrorState.cleared && !mirrorState.quizActive) { for (const d of mirrorState.demons) { if (d.alive && d.isPlea && Math.hypot(player2D.x - d.x, player2D.y - d.y) <= 1.25) { triggerMirrorSurroundedCutscene(); return; } } }
}

function drawMirrorCorridor(dt) {
  updateMirrorCorridor(dt);
  if (mirrorState.cutsceneActive) {
    background(6, 5, 11);
    if (assets.surrounded_angel && assets.surrounded_angel.width) { const s = max(width / assets.surrounded_angel.width, height / assets.surrounded_angel.height); image(assets.surrounded_angel, (width - assets.surrounded_angel.width * s) * 0.5, (height - assets.surrounded_angel.height * s) * 0.5, assets.surrounded_angel.width * s, assets.surrounded_angel.height * s); }
    noStroke(); fill(10, 9, 16, 185); rect(width * 0.5 - 320, height - 112, 640, 64, 12);
    fill(250, 244, 255); textSize(19); textAlign(CENTER, CENTER); text("「救命…救救我……」——破鏡夢魔正悄然逼近！", width * 0.5, height - 80); textAlign(LEFT, BASELINE);
    drawBottomHint("點擊或按 Space 略過演出，進入逐隻問答"); return;
  }
  if (mirrorState.wrongAnimActive && !mirrorState.doomedDialogActive && !mirrorState.wrongAnimIsAll) {
    const progress = 1 - mirrorState.wrongAnimTimer / mirrorState.wrongAnimDuration;
    const zoom = lerp(1.12, 1.0, min(progress * 1.4, 1));
    const shake = map(mirrorState.wrongAnimTimer, 0, mirrorState.wrongAnimDuration, 0, 8);
    const img = playerProfile.gender === "male" ? (assets.male_wrong_anim || assets.female_wrong_anim) : (assets.female_wrong_anim || assets.male_wrong_anim);
    push(); translate(width * 0.5 + random(-shake, shake), height * 0.5 + random(-shake, shake)); scale(zoom); translate(-width * 0.5, -height * 0.5);
    if (img && img.width && img.height) { const s = max(width / img.width, height / img.height); image(img, (width - img.width * s) * 0.5, (height - img.height * s) * 0.5, img.width * s, img.height * s); } else background(36, 12, 24); pop();
    drawBottomHint("答錯了……點擊或按 Space 繼續"); return;
  }

  const rows = MIRROR_CORRIDOR_MAP.length, cols = MIRROR_CORRIDOR_MAP[0].length, ox = (width - cols * TILE_SIZE) * 0.5, oy = (height - rows * TILE_SIZE) * 0.5 - 10;
  background(9, 10, 14);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = ox + c * TILE_SIZE, ty = oy + r * TILE_SIZE;
      image(blackStoneFloorTile, tx, ty, TILE_SIZE, TILE_SIZE);
      const isBorder = r === 0 || r === rows - 1 || c === 0 || c === cols - 1;
      if ((r === 4 && c === 0) || (r === 4 && c === cols - 1)) { if (assets.door_open) image(assets.door_open, tx + 2, ty - TILE_SIZE * 0.35, TILE_SIZE - 4, TILE_SIZE * 1.35); }
      else if (isBorder) { const pillarImg = assets.pillar_sprite || assets.pillar_sprite_alt; if (pillarImg && pillarImg.width) { const drawH = TILE_SIZE * 1.38, drawW = min(TILE_SIZE * 0.92, drawH * (pillarImg.width / pillarImg.height)); image(pillarImg, tx + (TILE_SIZE - drawW) * 0.5, ty + TILE_SIZE - drawH, drawW, drawH); } }
    }
  }
  for (const m of MIRROR_NODES) {
    const img = m.broken ? (assets.mirror_cracked || assets.mirror_intact) : (assets.mirror_intact || assets.mirror_cracked);
    if (!img || !img.width) continue;
    const cx = ox + (m.c + 0.5) * TILE_SIZE, cy = oy + (m.r + 0.45) * TILE_SIZE, mh = TILE_SIZE * 1.85, mw = mh * (img.width / img.height);
    push(); translate(cx, cy); if (m.dir === "R") scale(-1, 1); imageMode(CENTER); image(img, 0, 0, mw, mh); pop();
  }
  if (mirrorState.angelSpawned) {
    const ax = ox + mirrorState.angelX * TILE_SIZE, ay = oy + mirrorState.angelY * TILE_SIZE;
    if (assets.angel_2d && assets.angel_2d.width) { const ah = TILE_SIZE * 1.38, aw = ah * (assets.angel_2d.width / assets.angel_2d.height); push(); drawingContext.imageSmoothingEnabled = false; imageMode(CENTER); image(assets.angel_2d, ax, ay - 8, aw, ah); pop(); }
  } else if (mirrorState.featherDropped && !mirrorState.featherCollected) {
    const fx = ox + mirrorState.angelX * TILE_SIZE, fy = oy + mirrorState.angelY * TILE_SIZE;
    push(); drawingContext.imageSmoothingEnabled = false; imageMode(CENTER);
    if (assets.angel_feather) image(assets.angel_feather, fx, fy, 46, 46);
    noStroke(); fill(255, 244, 214); textSize(13); textAlign(CENTER); text("按 A 撿拾", fx, fy + 32); pop();
  }
  mirrorState.demons.forEach((d) => {
    if (!d.alive) return;
    const dx = ox + d.x * TILE_SIZE, dy = oy + d.y * TILE_SIZE;
    if (assets.broken_mirror_demon && assets.broken_mirror_demon.width) { push(); imageMode(CENTER); image(assets.broken_mirror_demon, dx, dy, TILE_SIZE * 1.15, TILE_SIZE * 1.25); pop(); }
    if (d.isPlea && !mirrorState.quizActive) drawSpeechBubble(dx, dy - TILE_SIZE * 0.5, d.pleaLines[Math.floor(millis() / 1500) % d.pleaLines.length]);
  });
  drawPlayer2DSprite(ox, oy);

  if (mirrorState.doomedDialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: "完蛋了！！三題全錯……！" }, "點擊或按 Space 播放全錯動畫");
  else if (mirrorState.angelRescueActive) drawSpeakerAndGlassBox(dt, { speaker: "angel", label: "天使", text: mirrorState.angelRescueText }, "點擊或按 Space 繼續作答");
  else if (mirrorState.eulogyActive) drawSpeakerAndGlassBox(dt, { speaker: "none", label: "破鏡夢魔的遺言", text: mirrorState.eulogyText }, "點擊或按 Space 繼續");
  else if (mirrorState.quizActive) { const q = MIRROR_STRAIGHT_QUESTIONS[mirrorState.quizIdx]; drawSpeakerAndGlassBox(dt, { speaker: "none", label: `破鏡夢魔（${mirrorState.quizIdx + 1}/3）`, text: q.q }, "點擊選項或按 1 / 2 / 3 作答", q.options, { backdropKey: "mirror_corridor", backdropAlpha: 82, overlayAlpha: 135 }); }
  else if (mirrorState.dialogActive && mirrorState.dialogLines[mirrorState.dialogIdx]) drawSpeakerAndGlassBox(dt, mirrorState.dialogLines[mirrorState.dialogIdx], mirrorState.dialogHint);
  else if (questState.statusTimer > 0 && questState.statusMsg) { noStroke(); fill(18, 20, 30, 225); rect(width * 0.5 - 330, 24, 660, 44, 10); fill(245, 240, 255); textSize(16); textAlign(CENTER, CENTER); text(questState.statusMsg, width * 0.5, 46); textAlign(LEFT, BASELINE); }
  drawBottomHint(`鏡像迴廊｜A 互動/撿拾｜Enter 通行｜B 背包(${inventory.length})`);
}

function isNearKingPortrait() { return Math.hypot(player2D.x - 4.0, player2D.y - 1.5) <= 2.6; }
function isNearQueenPortrait() { return Math.hypot(player2D.x - 9.0, player2D.y - 1.5) <= 2.6; }
function openPortraitInspect(type) {
  castleState.portraitInspectActive = true; castleState.portraitInspectType = type;
  castleState.portraitComment = type === "king" ? "國王的眼神帶著威嚴與疲憊……這座王座已經空了太久，連塵埃都在等主人。" : (castleState.queenKeyFound ? "皇后的笑容溫柔得讓人心疼，暗格已空，卻像還留著一句未完的囑託。" : "皇后的畫像後似乎有微弱的金屬聲……像是替守夜人藏好的鑰匙。");
  playClickTone(520, 0.12, "sine", 0.06);
}
function drawPortraitInspectOverlay(dt) {
  noStroke(); fill(0, 0, 0, 232); rect(0, 0, width, height);
  const img = castleState.portraitInspectType === "king" ? assets.king_portrait : assets.queen_portrait;
  const title = castleState.portraitInspectType === "king" ? "國王肖像" : "皇后肖像";
  const boxW = min(width * 0.34, 340), boxH = boxW, by = height * 0.14;
  if (img && img.width) { push(); imageMode(CENTER); image(img, width * 0.5, by + boxH * 0.5, boxW, boxH); pop(); }
  noStroke(); fill(245, 235, 255); textAlign(CENTER, CENTER); textSize(24); text(title, width * 0.5, by - 28); textAlign(LEFT, BASELINE);
  drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: castleState.portraitComment }, "按 X / Space / Enter 或點擊關閉");
}

function drawCastleHall(dt) {
  if (!castleState.portraitInspectActive) updateDungeon2D(dt, CASTLE_HALL_MAP);
  const rows = CASTLE_HALL_MAP.length, cols = CASTLE_HALL_MAP[0].length, ox = (width - cols * TILE_SIZE) * 0.5, oy = (height - rows * TILE_SIZE) * 0.5 - 8;
  background(26, 23, 36);
  if (assets.castle_hall && assets.castle_hall.width) { push(); tint(255, 115); drawImageCover("castle_hall", color(34, 30, 46)); noTint(); pop(); }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = ox + c * TILE_SIZE, ty = oy + r * TILE_SIZE;
      push(); tint(255, 210); image(blackStoneFloorTile, tx, ty, TILE_SIZE, TILE_SIZE); noTint(); pop();
      stroke(140, 126, 172, 48); noFill(); rect(tx, ty, TILE_SIZE, TILE_SIZE);
    }
  }
  const carpetImg = assets.castle_carpet;
  if (carpetImg && carpetImg.width) image(carpetImg, ox + 6.5 * TILE_SIZE - TILE_SIZE * 1.05, oy + 1.65 * TILE_SIZE, TILE_SIZE * 2.1, TILE_SIZE * 4.4);
  const throneImg = assets.castle_thrones, leftThroneX = ox + 6.12 * TILE_SIZE, rightThroneX = ox + 6.88 * TILE_SIZE, throneY = oy + 1.15 * TILE_SIZE;
  if (throneImg && throneImg.width) { const tw = TILE_SIZE * 1.18, th = min(TILE_SIZE * 1.48, tw * (throneImg.height / throneImg.width)); push(); imageMode(CENTER); image(throneImg, leftThroneX, throneY, tw, th); image(throneImg, rightThroneX, throneY, tw, th); pop(); }
  const kingX = ox + 4.0 * TILE_SIZE, queenX = ox + 9.0 * TILE_SIZE, kingY = throneY + 12, queenY = throneY + 12, portSize = TILE_SIZE * 1.42;
  if (assets.king_portrait && assets.king_portrait.width) { push(); imageMode(CENTER); image(assets.king_portrait, kingX, kingY, portSize, portSize); pop(); if (isNearKingPortrait() && !castleState.portraitInspectActive) { noStroke(); fill(255, 240, 196); textSize(13); textAlign(CENTER); text("探索", kingX, kingY + portSize * 0.56); textAlign(LEFT); } }
  if (assets.queen_portrait && assets.queen_portrait.width) { push(); imageMode(CENTER); image(assets.queen_portrait, queenX, queenY, portSize, portSize); pop(); if (isNearQueenPortrait() && !castleState.portraitInspectActive) { noStroke(); fill(255, 240, 196); textSize(13); textAlign(CENTER); text("探索", queenX, queenY + portSize * 0.56); textAlign(LEFT); } }
  const leftDoorX = ox + 0.5 * TILE_SIZE, rightDoorX = ox + (cols - 0.5) * TILE_SIZE, doorY = oy + 3.5 * TILE_SIZE;
  push(); imageMode(CENTER);
  const leftImg = castleState.leftDoorUnlocked ? (assets.door_open || assets.door_closed) : assets.door_closed;
  if (leftImg && leftImg.width) image(leftImg, leftDoorX, doorY, TILE_SIZE * 0.92, TILE_SIZE * 1.32);
  if (assets.door_open && assets.door_open.width) image(assets.door_open, rightDoorX, doorY, TILE_SIZE * 0.92, TILE_SIZE * 1.32);
  pop();
  const candleImg = assets.gothic_candelabra || assets.candelabra;
  if (candleImg && candleImg.width) [2.5, 4.5, 8.5, 10.5].forEach((cc) => { push(); imageMode(CENTER); image(candleImg, ox + cc * TILE_SIZE, oy + 6.0 * TILE_SIZE, TILE_SIZE * 0.92, TILE_SIZE * 1.22); pop(); });
  const portalX = ox + 6.5 * TILE_SIZE, portalY = oy + 6.95 * TILE_SIZE, portalImg = assets.magic_circle || assets.portal_open;
  push(); translate(portalX, portalY); imageMode(CENTER); if (portalImg && portalImg.width) { rotate(millis() * 0.00018); tint(255, 145); image(portalImg, 0, 0, TILE_SIZE * 1.48, TILE_SIZE * 1.48); noTint(); } pop();
  drawPlayer2DSprite(ox, oy);
  if (castleState.portraitInspectActive) { drawPortraitInspectOverlay(dt); return; }
  if (castleState.dialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: castleState.dialogText }, "點擊或按 Space 繼續");
  else if (questState.lockedDialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: questState.lockedDialogText }, "點擊或按 Space 繼續");
  else if (questState.statusTimer > 0 && questState.statusMsg) { noStroke(); fill(18, 20, 30, 232); rect(width * 0.5 - 330, 24, 660, 44, 10); fill(245, 240, 255); textSize(16); textAlign(CENTER, CENTER); text(questState.statusMsg, width * 0.5, 46); textAlign(LEFT, BASELINE); }
  drawBottomHint(`城堡大廳｜A 探索｜X 放大肖像｜Enter 通行｜B 背包(${inventory.length})`);
}

function enterDungeonCell() {
  playSFX("door_open", playCathedralDoorSFX);
  fadeAlpha = 255;
  phase = "DUNGEON_CELL";
  player2D.x = 8.4;
  player2D.y = 3.5;
  player2D.facing = "left";
  dungeonCellState.dialogActive = false;
  dungeonCellState.introActive = true;
  dungeonCellState.introTimer = 0;
  dungeonCellState.bellPlayed = false;
  dungeonCellState.coffinStage = "CLOSED";
  dungeonCellState.quizKind = null;
  dungeonCellState.qIdx = 0;
  dungeonCellState.quizAnswers = [];
  dungeonCellState.wrongAnimActive = false;
  dungeonCellState.wrongAnimIsAll = false;
  dungeonCellState.doomedDialogActive = false;
  playBellSFX();
  setStatusMsg("走進潮濕的地牢。靠近鐵柵欄、骸骨、骷髏頭或棺木按 A 查看。", 3.6);
}

function drawDungeonCellIntro(dt) {
  dungeonCellState.introTimer += dt;
  if (!dungeonCellState.bellPlayed && dungeonCellState.introTimer >= 0.35) {
    dungeonCellState.bellPlayed = true;
    playBellSFX();
  }
  if (assets.dungeon_bg && assets.dungeon_bg.width) drawImageCover("dungeon_bg", color(6, 6, 12));
  else background(6, 6, 12);
  noStroke(); fill(4, 5, 10, 95); rect(0, 0, width, height);
  const alpha = min(255, dungeonCellState.introTimer * 260);
  push(); textAlign(CENTER, CENTER); noStroke(); fill(252, 248, 255, alpha); textSize(38); text("地牢", width * 0.5, height * 0.48); pop();
  drawBottomHint("點擊或按 Space 立即進入");
  if (dungeonCellState.introTimer >= dungeonCellState.introDuration) dungeonCellState.introActive = false;
}

function drawDungeonCell(dt) {
  if (dungeonCellState.introActive) { drawDungeonCellIntro(dt); return; }

  updateDungeon2D(dt, DUNGEON_CELL_MAP);
  const rows = DUNGEON_CELL_MAP.length, cols = DUNGEON_CELL_MAP[0].length, ox = (width - cols * TILE_SIZE) * 0.5, oy = (height - rows * TILE_SIZE) * 0.5 - 8;
  background(6, 6, 10);

  const floorW = cols * TILE_SIZE, floorH = rows * TILE_SIZE;
  noStroke(); fill(16, 17, 25, 245); rect(ox - 10, oy - 10, floorW + 20, floorH + 20, 14);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = ox + c * TILE_SIZE, ty = oy + r * TILE_SIZE;
      push(); tint(105, 108, 128, 255); image(blackStoneFloorTile, tx, ty, TILE_SIZE, TILE_SIZE); noTint(); pop();
      stroke(48, 50, 68, 85); noFill(); rect(tx, ty, TILE_SIZE, TILE_SIZE);
    }
  }
  stroke(130, 124, 156, 120); strokeWeight(2); noFill(); rect(ox, oy, floorW, floorH, 8);

  push(); imageMode(CENTER);
  if (assets.dungeon_bars && assets.dungeon_bars.width) {
    [2.0, 4.3, 6.6].forEach((cc) => {
      const bx = ox + cc * TILE_SIZE, by = oy + 1.15 * TILE_SIZE;
      noStroke(); fill(0, 0, 0, 110); ellipse(bx, by + 26, TILE_SIZE * 1.35, 22);
      image(assets.dungeon_bars, bx, by, TILE_SIZE * 1.5, TILE_SIZE * 1.28);
    });
  }
  if (assets.dungeon_torch && assets.dungeon_torch.width) {
    [[1.25, 2.3], [9.65, 2.1], [1.25, 5.65], [9.35, 5.15]].forEach(([cc, rr], idx) => {
      const tx = ox + cc * TILE_SIZE, ty = oy + rr * TILE_SIZE;
      const pulse = sin(millis() * 0.009 + idx * 1.4) * 14;
      noStroke();
      fill(255, 158, 64, 34 + pulse * 0.6); ellipse(tx, ty, TILE_SIZE * 2.1, TILE_SIZE * 2.1);
      fill(255, 198, 110, 58 + pulse); ellipse(tx, ty, TILE_SIZE * 1.15, TILE_SIZE * 1.15);
      image(assets.dungeon_torch, tx, ty, TILE_SIZE * 0.84, TILE_SIZE * 1.02);
    });
  }

  const boneX = ox + 3.1 * TILE_SIZE, boneY = oy + 5.55 * TILE_SIZE;
  noStroke(); fill(150, 180, 235, 26); ellipse(boneX, boneY + 8, TILE_SIZE * 1.55, TILE_SIZE * 0.72);
  if (assets.bone_pile && assets.bone_pile.width) image(assets.bone_pile, boneX, boneY, TILE_SIZE * 1.35, TILE_SIZE * 0.95);

  const skullX = ox + 5.25 * TILE_SIZE, skullY = oy + 5.65 * TILE_SIZE;
  const glowPulse = sin(millis() * 0.005) * 0.5 + 0.5;
  noStroke();
  fill(145, 215, 255, 28 + glowPulse * 28); ellipse(skullX, skullY, TILE_SIZE * 1.95, TILE_SIZE * 1.95);
  fill(210, 242, 255, 65 + glowPulse * 55); ellipse(skullX, skullY, TILE_SIZE * 1.32, TILE_SIZE * 1.32);
  if (assets.skull_prop && assets.skull_prop.width) {
    push();
    drawingContext.shadowColor = "rgba(175, 232, 255, 0.95)";
    drawingContext.shadowBlur = 22 + glowPulse * 14;
    image(assets.skull_prop, skullX, skullY, TILE_SIZE * 1.18, TILE_SIZE * 1.18);
    pop();
  }

  const coffinX = ox + 7.35 * TILE_SIZE, coffinY = oy + 6.05 * TILE_SIZE;
  noStroke(); fill(0, 0, 0, 130); ellipse(coffinX, coffinY + 14, TILE_SIZE * 1.75, TILE_SIZE * 0.65);
  if (assets.coffin_prop && assets.coffin_prop.width) {
    push();
    drawingContext.shadowColor = "rgba(185, 165, 235, 0.35)";
    drawingContext.shadowBlur = 12;
    image(assets.coffin_prop, coffinX, coffinY, TILE_SIZE * 1.55, TILE_SIZE * 1.05);
    pop();
  }
  drawSpeechBubble(coffinX, coffinY - TILE_SIZE * 0.52, "有人嗎？");

  if (assets.door_open && assets.door_open.width) image(assets.door_open, ox + 9.5 * TILE_SIZE, oy + 3.5 * TILE_SIZE, TILE_SIZE * 0.92, TILE_SIZE * 1.32);
  pop();

  drawPlayer2DSprite(ox, oy);
  if (dungeonCellState.coffinStage !== "CLOSED") {
    drawCoffinOverlay(dt);
  } else if (dungeonCellState.dialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: dungeonCellState.dialogText }, "點擊或按 Space 繼續");
  else if (questState.statusTimer > 0 && questState.statusMsg) { noStroke(); fill(18, 20, 30, 232); rect(width * 0.5 - 330, 24, 660, 44, 10); fill(245, 240, 255); textSize(16); textAlign(CENTER, CENTER); text(questState.statusMsg, width * 0.5, 46); textAlign(LEFT, BASELINE); }
  drawBottomHint(`地牢｜A 調查｜Enter 回城堡大廳｜B 背包(${inventory.length})`);
}

function handleDungeonCellInteractA() {
  if (Math.hypot(player2D.x - 7.35, player2D.y - 6.05) <= 2.3) {
    if (dungeonCellState.coffinStage === "CLOSED") dungeonCellState.coffinStage = "DEMON_INTRO";
    dungeonCellState.dialogActive = false;
    playClickTone(210, 0.28, "sawtooth", 0.07);
  } else if (Math.hypot(player2D.x - 3.1, player2D.y - 5.55) <= 2.2) {
    dungeonCellState.dialogText = "骸骨堆旁散落著幾枚生鏽的鐵環，這裡已經很久沒有人來過了。";
  } else if (Math.hypot(player2D.x - 5.25, player2D.y - 5.65) <= 2.2) {
    dungeonCellState.dialogText = "一顆泛著幽藍冷光的骷髏頭靜靜躺在石縫中，像是在替誰守著未說完的秘密。";
  } else {
    dungeonCellState.dialogText = "厚重的鐵柵欄鎖著舊日的囚室，火把在潮濕空氣中微微搖晃。";
  }
  dungeonCellState.dialogActive = true; playClickTone(480, 0.1, "sine", 0.05);
}

function startCoffinRevealQuiz() {
  dungeonCellState.quizKind = "REVEAL";
  dungeonCellState.qIdx = 0;
  dungeonCellState.quizAnswers = [];
  dungeonCellState.coffinStage = "QUIZ";
  dungeonCellState.wrongAnimActive = false;
  dungeonCellState.wrongAnimIsAll = false;
  dungeonCellState.doomedDialogActive = false;
  switchBGM("dialog", 0.4);
  playClickTone(310, 0.35, "sawtooth", 0.06);
}

function startCoffinSecondQuiz() {
  dungeonCellState.quizKind = "SECOND";
  dungeonCellState.qIdx = 0;
  dungeonCellState.quizAnswers = [];
  dungeonCellState.coffinStage = "QUIZ";
  dungeonCellState.wrongAnimActive = false;
  dungeonCellState.wrongAnimIsAll = false;
  dungeonCellState.doomedDialogActive = false;
  switchBGM("dialog", 0.4);
  playClickTone(150, 0.45, "sawtooth", 0.08);
}

function getCoffinQuestions() {
  return dungeonCellState.quizKind === "SECOND" ? COFFIN_SECOND_QUIZ_QUESTIONS : COFFIN_REVEAL_QUESTIONS;
}

function enterCoffinBadEnd() {
  badEndState.variant = "LONG";
  badEndState.loreText = "惡魔的低笑穿透棺木裂縫，三道答案化作黑色鎖鏈纏住誓言。貝拉的沉眠再也不會醒來——你帶回的羽毛只證明了，虛假的願望從未救贖任何人。";
  enterBadEndCard();
}

function enterCoffinFakeEnd() {
  badEndState.variant = "FALSE";
  badEndState.loreText = "你許下喚醒公主的願望。棺木中的低笑並未停止：被喚醒的貝拉雖有熟悉的輪廓與聲音，卻沒有你守護過的記憶。真正的貝拉仍沉睡在詛咒深處，而那具空殼只會永遠等著一個本不存在的名字。";
  enterBadEndCard();
}

function enterGoodEnd() {
  hideGoodEndWakeMedia();
  goodEndState.stage = "WAKE";
  goodEndState.wakeTimer = 4.8;
  goodEndState.reunionTimer = 0;
  goodEndState.loreTimer = 0;
  goodEndState.loreText = playerProfile.gender === "male"
    ? "男主將羽毛交到天使手中。白光淨化了貝拉身上的詛咒，公主終於睁開眼；他望著那如雪般逐漸變白的髮絲，才明白守護並非擁有，而是允許所愛的人真正甦醒。"
    : "女主將羽毛交到天使手中。白光淨化了貝拉身上的詛咒，公主終於睁開眼；女主的髮絲也漸漸變得如雪一般潔白，見證了她用真心換來的真正奇蹟。";
  phase = "GOOD_END_CARD";
  switchBGM("ambient", 0.8);
  playPrologueChimeSFX();
  fadeAlpha = 255;
}

function answerCoffinQuiz(optionIdx) {
  if (dungeonCellState.wrongAnimActive || dungeonCellState.doomedDialogActive) return;
  const questions = getCoffinQuestions();
  const q = questions[dungeonCellState.qIdx];
  if (!q) return;
  const isCorrect = optionIdx === q.answer;
  dungeonCellState.quizAnswers.push(isCorrect);
  const isLast = dungeonCellState.qIdx >= questions.length - 1;
  const allWrong = dungeonCellState.quizAnswers.length === 3 && dungeonCellState.quizAnswers.every((v) => !v);
  if (allWrong) {
    dungeonCellState.doomedDialogActive = true;
    dungeonCellState.wrongAnimIsAll = true;
    dungeonCellState.coffinStage = "DOOMED";
    shakeTimer = 1.8;
    playClickTone(150, 0.5, "sawtooth", 0.09);
  } else if (isCorrect) {
    if (!isLast) {
      dungeonCellState.qIdx++;
      playClickTone(720, 0.14, "sine", 0.08);
    } else {
      dungeonCellState.coffinStage = "ANGEL_TALK";
      playPrologueChimeSFX();
    }
  } else if (isLast) {
    dungeonCellState.coffinStage = "ANGEL_TALK";
    playPrologueChimeSFX();
  } else if (!isCorrect) {
    dungeonCellState.wrongAnimActive = true;
    dungeonCellState.wrongAnimTimer = 1.7;
    dungeonCellState.wrongAnimIsAll = false;
    dungeonCellState.coffinStage = "WRONG_ANIM";
    shakeTimer = 0.85;
    playClickTone(220, 0.25, "sawtooth", 0.08);
  }
}

function finishCoffinWrongAnimation() {
  dungeonCellState.wrongAnimActive = false;
  if (dungeonCellState.wrongAnimIsAll) {
    dungeonCellState.wrongAnimIsAll = false;
    dungeonCellState.doomedDialogActive = false;
    enterCoffinBadEnd();
  } else if (dungeonCellState.qIdx < getCoffinQuestions().length - 1) {
    dungeonCellState.qIdx++;
    dungeonCellState.coffinStage = "QUIZ";
  }
}

function chooseCoffinInitial(idx) {
  if (idx === 0) {
    if (!inventory.some((x) => x.id === "break_curse_pendant")) {
      setStatusMsg("你沒有破魔吊墜，無法看清棺木裡的真面目。", 3.5);
      playClickTone(190, 0.18, "triangle", 0.06);
      return;
    }
    removeInventoryItem("break_curse_pendant");
    startCoffinRevealQuiz();
  } else {
    if (!inventory.some((x) => x.id === "angel_feather")) {
      setStatusMsg("你現在還沒有天使的羽毛。", 3.5);
      playClickTone(190, 0.18, "triangle", 0.06);
      return;
    }
    removeInventoryItem("angel_feather");
    dungeonCellState.coffinStage = "DEMON_FEATHER_LAUGH";
  }
}

function advanceCoffinStage() {
  if (dungeonCellState.coffinStage === "DEMON_INTRO") dungeonCellState.coffinStage = "INITIAL_CHOICE";
  else if (dungeonCellState.coffinStage === "DEMON_FEATHER_LAUGH") dungeonCellState.coffinStage = "DEMON_WISH";
  else if (dungeonCellState.coffinStage === "DEMON_ANGRY") startCoffinSecondQuiz();
  else if (dungeonCellState.coffinStage === "ANGEL_TALK") dungeonCellState.coffinStage = "ANGEL_WISH";
  else if (dungeonCellState.coffinStage === "WRONG_ANIM") finishCoffinWrongAnimation();
  else if (dungeonCellState.coffinStage === "DOOMED") enterCoffinBadEnd();
}

function chooseCoffinWish(idx) {
  if (idx === 0) enterCoffinFakeEnd();
  else dungeonCellState.coffinStage = "DEMON_ANGRY";
}

function chooseAngelWish(idx) {
  if (idx === 0) enterGoodEnd();
  else {
    addCoins(500);
    addInventoryItem({ id: "angel_feather", name: "天使的羽毛", desc: "天使答謝時再次賜予的羽毛，散發著純白而溫柔的光。", type: "item", assetKey: "angel_feather" });
    enqueueObtain({ id: "angel_feather", name: "天使的羽毛", desc: "天使再度賜予你一枚羽毛，並為你補上五百枚鈴幣。", type: "item", assetKey: "angel_feather" });
    dungeonCellState.coffinStage = "ANGEL_COIN_TALK";
  }
}

function drawCoffinOverlay(dt) {
  const stage = dungeonCellState.coffinStage;
  if (stage === "CLOSED" || stage === "ANGEL_COIN_TALK") return;

  if (stage === "DEMON_INTRO") {
    const img = assets.broken_mirror_demon;
    drawSpeakerAndGlassBox(dt, { speaker: "none", label: "棺木中的低語", text: "主角，別怕……我是來救你與公主的天使。把那枚天使羽毛交給我，我能替你許下任何願望。" }, "點擊或按 Space", img ? null : null, { portraitOverride: img });
  } else if (stage === "INITIAL_CHOICE") {
    drawSpeakerAndGlassBox(dt, { speaker: "none", label: "棺木中的低語", text: "你要選哪條路呢？相信它，或用破魔吊墜看清它？" }, "點擊選項或按 1 / 2", ["使用破魔吊墜，看清真面目", "交出天使的羽毛"], {});
  } else if (stage === "DEMON_FEATHER_LAUGH") {
    drawSpeakerAndGlassBox(dt, { speaker: "none", label: "惡魔", text: "「……呵呵呵呵。」它在羽毛碰到指尖時低低笑了起來。「好孩子。現在，許願吧。」" }, "點擊或按 Space");
  } else if (stage === "DEMON_WISH") {
    drawSpeakerAndGlassBox(dt, { speaker: "none", label: "惡魔", text: "選擇你的願望。" }, "點擊選項或按 1 / 2", ["喚醒貝拉公主", "再獲得一枚天使羽毛"], {});
  } else if (stage === "DEMON_ANGRY") {
    drawSpeakerAndGlassBox(dt, { speaker: "none", label: "惡魔", text: "「……你在耍我嗎？」它猛地收緊笑意。「既然想要兩枚羽毛，就先回答我真正的問題。」" }, "點擊或按 Space 開始三題問答");
  } else if (stage === "QUIZ") {
    const questions = getCoffinQuestions();
    const q = questions[dungeonCellState.qIdx];
    if (!q) return;
    const boxW = min(width - 80, 780), boxH = 275, boxX = (width - boxW) * 0.5, boxY = height - boxH - 64;
    fill(14, 15, 24, 236); rect(boxX, boxY, boxW, boxH, 16);
    stroke(224, 214, 244, 150); noFill(); rect(boxX, boxY, boxW, boxH, 16);
    noStroke(); fill(246, 242, 255); textSize(21); text(`${q.q}（${dungeonCellState.qIdx + 1}/3）`, boxX + 28, boxY + 42);
    q.options.forEach((opt, idx) => {
      const oy = boxY + 76 + idx * 54;
      const hovered = mouseX >= boxX + 28 && mouseX <= boxX + boxW - 28 && mouseY >= oy && mouseY <= oy + 44;
      fill(hovered ? color(68, 62, 92) : color(32, 34, 48)); rect(boxX + 28, oy, boxW - 56, 44, 8);
      fill(250, 248, 255); textSize(17); text(`${idx + 1}. ${opt}`, boxX + 44, oy + 28);
    });
    noStroke(); fill(220, 194, 238); textSize(14); text(q.hint || "提示：仔細比較選項中的代價與真正的守護。", boxX + 28, boxY + boxH - 12);
    drawBottomHint("點擊選項或按 1 / 2 / 3 作答");
  } else if (stage === "DOOMED") {
    drawSpeakerAndGlassBox(dt, { speaker: "none", label: "惡魔", text: "完蛋了……三題全答錯。它的笑意在黑暗中亮了起來。" }, "點擊或按 Space 進入壞結局");
  } else if (stage === "ANGEL_TALK") {
    const angel = assets.angel_2d || assets.angel_sprite;
    drawSpeakerAndGlassBox(dt, { speaker: "none", label: "天使", text: "果然認得出我們的不同。你沒有把羽毛交給假象，也沒有把真心交給惡意。現在，你也可以許一個願望。" }, "點擊或按 Space", angel ? null : null, { portraitOverride: angel });
  } else if (stage === "ANGEL_WISH") {
    drawSpeakerAndGlassBox(dt, { speaker: "none", label: "天使", text: "你要許什麼願望？" }, "點擊選項或按 1 / 2", ["喚醒貝拉公主", "獲得一大筆鈴幣"], {});
  } else if (stage === "WRONG_ANIM") {
    dungeonCellState.wrongAnimTimer = max(0, dungeonCellState.wrongAnimTimer - dt);
    noStroke(); fill(36, 10, 24, 150); rect(0, 0, width, height);
    fill(255, 232, 242); textAlign(CENTER, CENTER); textSize(24); text("答錯了……惡魔的契約更近了一步。", width * 0.5, height * 0.5);
    drawBottomHint("點擊或按 Space 繼續");
    if (dungeonCellState.wrongAnimTimer <= 0) finishCoffinWrongAnimation();
  }
}

function enterTreasureRoom() { playSFX("door_open", playCathedralDoorSFX); fadeAlpha = 255; phase = "TREASURE_ROOM"; player2D.x = 1.6; player2D.y = 3.5; player2D.facing = "right"; setStatusMsg("走進寶箱密室。", 2.8); }
function isTreasureBlocked(gx, gy) {
  const col = Math.floor(gx), row = Math.floor(gy);
  if (row <= 0 || row >= TREASURE_ROOM_MAP.length - 1 || col <= 0 || col >= TREASURE_ROOM_MAP[0].length - 1) {
    if (row === 3 && col === 0) return false; if (row === TREASURE_ROOM_MAP.length - 1 && col === 5) return false; if (row === 0 && col === 5) return false; return true;
  }
  return Math.hypot(gx - TREASURE_CHEST_POS.x, gy - TREASURE_CHEST_POS.y) < 0.82;
}
function updateTreasureRoom(dt) {
  if (activeObtainPopup || activeModal || noteInspectState.active || castleState.dialogActive) { player2D.isMoving = false; return; }
  let dx = 0, dy = 0;
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) dx -= 1; if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) dx += 1;
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) dy -= 1; if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) dy += 1;
  player2D.isMoving = dx !== 0 || dy !== 0;
  if (!player2D.isMoving) return;
  player2D.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  const len = Math.hypot(dx, dy), vx = (dx / len) * player2D.speed * dt, vy = (dy / len) * player2D.speed * dt, pad = 0.22;
  if (!isTreasureBlocked(player2D.x + vx - pad, player2D.y - pad) && !isTreasureBlocked(player2D.x + vx + pad, player2D.y + pad)) player2D.x += vx;
  if (!isTreasureBlocked(player2D.x - pad, player2D.y + vy - pad) && !isTreasureBlocked(player2D.x + pad, player2D.y + vy + pad)) player2D.y += vy;
  player2D.walkAnim += dt * 9;
}
function drawTreasureRoom(dt) {
  updateTreasureRoom(dt);
  const rows = TREASURE_ROOM_MAP.length, cols = TREASURE_ROOM_MAP[0].length, ox = (width - cols * TILE_SIZE) * 0.5, oy = (height - rows * TILE_SIZE) * 0.5 - 8;
  background(14, 14, 22);
  const floorBig = assets.mirror_floor_big || assets.floor_tile || blackStoneFloorTile;
  if (floorBig && floorBig.width) { push(); tint(255, 165); imageMode(CORNER); image(floorBig, ox, oy, cols * TILE_SIZE, rows * TILE_SIZE); noTint(); pop(); }
  const candleImg = assets.gothic_candelabra || assets.candelabra;
  if (candleImg && candleImg.width) [[1.2, 1.2], [9.8, 1.2], [9.8, 3.5], [1.2, 5.8], [9.8, 5.8]].forEach(([cc, rr]) => { push(); imageMode(CENTER); image(candleImg, ox + cc * TILE_SIZE, oy + rr * TILE_SIZE, TILE_SIZE * 0.86, TILE_SIZE * 1.12); pop(); });
  push(); imageMode(CENTER);
  if (assets.door_open && assets.door_open.width) {
    image(assets.door_open, ox + 0.5 * TILE_SIZE, oy + 3.5 * TILE_SIZE, TILE_SIZE * 0.92, TILE_SIZE * 1.32);
    image(assets.door_open, ox + TREASURE_BOTTOM_DOOR_POS.x * TILE_SIZE, oy + TREASURE_BOTTOM_DOOR_POS.y * TILE_SIZE, TILE_SIZE * 1.05, TILE_SIZE * 1.15);
    image(assets.door_open, ox + TREASURE_TOP_DOOR_POS.x * TILE_SIZE, oy + TREASURE_TOP_DOOR_POS.y * TILE_SIZE, TILE_SIZE * 1.05, TILE_SIZE * 1.15);
  }
  const chestX = ox + TREASURE_CHEST_POS.x * TILE_SIZE, chestY = oy + TREASURE_CHEST_POS.y * TILE_SIZE;
  noStroke(); fill(12, 10, 18, 220); ellipse(chestX, chestY + 12, TILE_SIZE * 1.65, TILE_SIZE * 1.05);
  stroke(242, 214, 148, 215); strokeWeight(2); fill(24, 20, 32, 220); ellipse(chestX, chestY + 10, TILE_SIZE * 1.48, TILE_SIZE * 0.92);
  const chestImg = castleState.chestOpened ? (assets.chest_open_icon || assets.chest_icon) : assets.chest_icon;
  if (chestImg && chestImg.width) image(chestImg, chestX, chestY, TILE_SIZE * 1.62, TILE_SIZE * 1.42);
  else { fill(232, 186, 84); rect(chestX - 38, chestY - 26, 76, 52, 8); }
  pop();
  drawPlayer2DSprite(ox, oy);
  if (questState.statusTimer > 0 && questState.statusMsg) { noStroke(); fill(18, 20, 30, 232); rect(width * 0.5 - 330, 24, 660, 44, 10); fill(245, 240, 255); textSize(16); textAlign(CENTER, CENTER); text(questState.statusMsg, width * 0.5, 46); textAlign(LEFT, BASELINE); }
  drawBottomHint(`寶箱密室｜A 開箱｜Enter 通行｜B 背包(${inventory.length})`);
}

function enterDiningRoom() {
  playSFX("door_open", playCathedralDoorSFX); fadeAlpha = 255; phase = "DINING_ROOM";
  player2D.x = DINING_POS.bottomDoor.x; player2D.y = DINING_POS.bottomDoor.y - 1.1; player2D.facing = "up";
  diningState.dialogActive = false; diningState.epilogueDialogActive = false;
  if (!diningState.enteredOnce) { diningState.enteredOnce = true; diningState.introDialogActive = true; }
  else setStatusMsg("回到餐廳。", 2.6);
}
function isDiningBlocked(gx, gy) {
  const col = Math.floor(gx), row = Math.floor(gy);
  if (row <= 0 || row >= DINING_ROOM_MAP.length - 1 || col <= 0 || col >= DINING_ROOM_MAP[0].length - 1) {
    if (row === 3 && col === 0) return false; if (row === DINING_ROOM_MAP.length - 1 && col === 5) return false; return true;
  }
  if (Math.hypot(gx - DINING_POS.table.x, gy - DINING_POS.table.y) < 1.32) return true;
  if (Math.hypot(gx - DINING_POS.fireplace.x, gy - DINING_POS.fireplace.y) < 0.85) return true;
  if (Math.hypot(gx - DINING_POS.prince.x, gy - DINING_POS.prince.y) < 0.52) return true;
  if (Math.hypot(gx - DINING_POS.maid.x, gy - DINING_POS.maid.y) < 0.52) return true;
  return false;
}
function updateDiningRoom(dt) {
  if (activeObtainPopup || activeModal || noteInspectState.active || diningState.introDialogActive || diningState.dialogActive || diningState.epilogueDialogActive) { player2D.isMoving = false; return; }
  let dx = 0, dy = 0;
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) dx -= 1; if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) dx += 1;
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) dy -= 1; if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) dy += 1;
  player2D.isMoving = dx !== 0 || dy !== 0;
  if (!player2D.isMoving) return;
  player2D.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  const len = Math.hypot(dx, dy), vx = (dx / len) * player2D.speed * dt, vy = (dy / len) * player2D.speed * dt, pad = 0.22;
  if (!isDiningBlocked(player2D.x + vx - pad, player2D.y - pad) && !isDiningBlocked(player2D.x + vx + pad, player2D.y + pad)) player2D.x += vx;
  if (!isDiningBlocked(player2D.x - pad, player2D.y + vy - pad) && !isDiningBlocked(player2D.x + pad, player2D.y + vy + pad)) player2D.y += vy;
  player2D.walkAnim += dt * 9;
}
function drawDiningRoom(dt) {
  updateDiningRoom(dt);
  const rows = DINING_ROOM_MAP.length, cols = DINING_ROOM_MAP[0].length, ox = (width - cols * TILE_SIZE) * 0.5, oy = (height - rows * TILE_SIZE) * 0.5 - 8;
  background(12, 12, 18);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      image(blackStoneFloorTile, ox + c * TILE_SIZE, oy + r * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      stroke(65, 68, 86, 55); noFill(); rect(ox + c * TILE_SIZE, oy + r * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    }
  }
  push(); imageMode(CENTER);
  if (assets.door_open && assets.door_open.width) {
    image(assets.door_open, ox + DINING_POS.leftDoor.x * TILE_SIZE, oy + DINING_POS.leftDoor.y * TILE_SIZE, TILE_SIZE * 0.92, TILE_SIZE * 1.32);
    image(assets.door_open, ox + DINING_POS.bottomDoor.x * TILE_SIZE, oy + DINING_POS.bottomDoor.y * TILE_SIZE, TILE_SIZE * 1.05, TILE_SIZE * 1.15);
  }
  const fpX = ox + DINING_POS.fireplace.x * TILE_SIZE, fpY = oy + DINING_POS.fireplace.y * TILE_SIZE;
  if (assets.fireplace && assets.fireplace.width) image(assets.fireplace, fpX, fpY, TILE_SIZE * 2.1, TILE_SIZE * 1.45);
  const tblX = ox + DINING_POS.table.x * TILE_SIZE, tblY = oy + DINING_POS.table.y * TILE_SIZE;
  if (assets.dining_table && assets.dining_table.width) image(assets.dining_table, tblX, tblY, TILE_SIZE * 3.35, TILE_SIZE * 1.95);
  pop();

  const targetPixelH = TILE_SIZE * 1.56;
  const prX = ox + DINING_POS.prince.x * TILE_SIZE, prY = oy + DINING_POS.prince.y * TILE_SIZE;
  push(); drawingContext.imageSmoothingEnabled = false; imageMode(CENTER);
  if (assets.prince_2d && assets.prince_2d.width) image(assets.prince_2d, prX, prY - 12, targetPixelH * (assets.prince_2d.width / assets.prince_2d.height), targetPixelH);
  pop();
  drawSpeechBubble(prX, prY - TILE_SIZE * 0.78, diningState.rabbitReturnedDone ? "謝謝…" : "………");

  const mdX = ox + DINING_POS.maid.x * TILE_SIZE, mdY = oy + DINING_POS.maid.y * TILE_SIZE;
  push(); drawingContext.imageSmoothingEnabled = false; imageMode(CENTER);
  if (assets.maid_2d && assets.maid_2d.width) image(assets.maid_2d, mdX, mdY - 12, targetPixelH * (assets.maid_2d.width / assets.maid_2d.height), targetPixelH);
  pop();

  drawPlayer2DSprite(ox, oy);
  if (diningState.introDialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: "暖爐還在跳動，餐桌上的紅茶卻涼了半截……那位坐在桌邊的少年，似乎在等誰。" }, "點擊或按 Space 繼續");
  else if (diningState.dialogActive && diningState.dialogLines[diningState.dialogIdx]) drawSpeakerAndGlassBox(dt, diningState.dialogLines[diningState.dialogIdx], "點擊或按 Space 繼續");
  else if (diningState.epilogueDialogActive) drawSpeakerAndGlassBox(dt, { speaker: "none", label: "餘音", text: "當黑色兔子回到王子懷裡，餐廳的鐘聲輕輕敲了一響——像是某段被遺忘的誓言，終於找到了歸處。" }, "點擊或按 Space 收下謝禮");
  else if (questState.statusTimer > 0 && questState.statusMsg) { noStroke(); fill(18, 20, 30, 232); rect(width * 0.5 - 330, 24, 660, 44, 10); fill(245, 240, 255); textSize(16); textAlign(CENTER, CENTER); text(questState.statusMsg, width * 0.5, 46); textAlign(LEFT, BASELINE); }
  drawBottomHint(`餐廳｜靠近王子/女僕按 A 對話｜左門往王子的房間｜下門回密室｜B 背包(${inventory.length})`);
}

function advanceDiningDialog() {
  if (diningState.dialogIdx < diningState.dialogLines.length - 1) { diningState.dialogIdx++; playClickTone(560, 0.08, "sine", 0.05); return; }
  diningState.dialogActive = false; diningState.dialogLines = []; diningState.dialogIdx = 0;
  if (diningState.pendingRabbitReward && !diningState.rabbitReturnedDone) {
    diningState.pendingRabbitReward = false; diningState.rabbitReturnedDone = true;
    removeInventoryItem("black_rabbit"); diningState.epilogueDialogActive = true; playBellSFX();
  }
}

function handleDiningInteractA() {
  const heroName = playerProfile.name || "旅人";
  const nearPrince = Math.hypot(player2D.x - DINING_POS.prince.x, player2D.y - DINING_POS.prince.y) <= 2.25;
  const nearMaid = Math.hypot(player2D.x - DINING_POS.maid.x, player2D.y - DINING_POS.maid.y) <= 2.25;
  if (nearPrince) {
    const hasRabbit = inventory.some((x) => x.id === "black_rabbit");
    if (hasRabbit && !diningState.rabbitReturnedDone) {
      diningState.pendingRabbitReward = true;
      diningState.dialogLines = [
        { speaker: "player", label: null, text: "我在貝拉公主的床上找到了這個——是這隻黑色兔子玩偶嗎？" },
        { speaker: "prince", label: "王子", text: "……它真的還在。我以為連最後一點童年，都被這座城堡弄丟了。" },
        { speaker: "prince", label: "王子", text: `謝謝你，${heroName}。或許貝拉醒來的那天，我也能鼓起勇氣去見她。` },
      ];
    } else if (diningState.rabbitReturnedDone) {
      diningState.dialogLines = [{ speaker: "prince", label: "王子", text: "有它在身邊，這張長桌好像不再那麼冷清了。" }];
    } else {
      const pool = ["在哪裡呢……明明睡前還抱在懷裡的。", "會不會被拿去貝拉公主的房間了……？"];
      diningState.dialogLines = [{ speaker: "prince", label: "王子", text: pool[diningState.princeLineToggle % pool.length] }];
      diningState.princeLineToggle++;
    }
    diningState.dialogIdx = 0; diningState.dialogActive = true; playClickTone(540, 0.1, "sine", 0.05); return;
  }
  if (nearMaid) {
    diningState.rabbitQuestStarted = true;
    diningState.dialogLines = diningState.rabbitReturnedDone
      ? [{ speaker: "maid", label: "女僕", text: `真是太感謝你了，${heroName}。王子殿下剛剛總算露出了久違的神情。` }]
      : [
          { speaker: "maid", label: "女僕", text: "站住……這裡不是外人該踏足的地方。你是誰？怎麼穿過結界來到這裡的？" },
          { speaker: "player", label: null, text: `我是${heroName}。我是循著鐘聲與線索而來的，想看看貝拉公主的狀況——並非有意冒犯。` },
          { speaker: "maid", label: "女僕", text: "啊……原來是客人啊。可這座城堡早已沒有餘力接待誰了，公主殿下昏迷至今，連餐桌都冷了。" },
          { speaker: "maid", label: "女僕", text: "……嘖，既然你連這裡都走到了，先去王子的房間找找黑色兔子玩偶吧；若不在那裡，就往更裡面的貝拉公主的房間看看。" },
        ];
    diningState.dialogIdx = 0; diningState.dialogActive = true; playClickTone(600, 0.1, "sine", 0.05);
  }
}

function enterPrinceRoom() { playSFX("door_open", playCathedralDoorSFX); fadeAlpha = 255; phase = "PRINCE_ROOM"; player2D.x = PRINCE_DOOR_POS.right.x - 1.1; player2D.y = PRINCE_DOOR_POS.right.y - 0.35; player2D.facing = "left"; princeRoomState.dialogActive = false; setStatusMsg("進入王子的房間。", 2.8); }
function returnToDiningFromPrinceRoom() { fadeAlpha = 255; phase = "DINING_ROOM"; player2D.x = DINING_POS.leftDoor.x + 1.1; player2D.y = DINING_POS.leftDoor.y; player2D.facing = "right"; playSFX("door_open", playCathedralDoorSFX); setStatusMsg("回到餐廳。", 2.8); }
function isPrinceRoomBlocked(gx, gy) {
  const col = Math.floor(gx), row = Math.floor(gy), pad = 0.22;
  if (row <= 0 || row >= PRINCE_ROOM_MAP.length - 1 || col <= 0 || col >= PRINCE_ROOM_MAP[0].length - 1) {
    if (row === PRINCE_ROOM_MAP.length - 1 && (col === 4 || col === 5 || col === 6)) return false;
    if ((row === 5 || row === 6) && col === PRINCE_ROOM_MAP[0].length - 1) return false;
    return true;
  }
  for (const f of PRINCE_ROOM_FURNITURE) { if (overlapsRect(gx, gy, pad, f)) return true; }
  return false;
}
function updatePrinceRoom(dt) {
  if (activeObtainPopup || activeModal || noteInspectState.active || princeRoomState.dialogActive) { player2D.isMoving = false; return; }
  let dx = 0, dy = 0;
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) dx -= 1; if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) dx += 1;
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) dy -= 1; if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) dy += 1;
  player2D.isMoving = dx !== 0 || dy !== 0;
  if (!player2D.isMoving) return;
  player2D.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  const len = Math.hypot(dx, dy), vx = (dx / len) * player2D.speed * dt, vy = (dy / len) * player2D.speed * dt;
  if (!isPrinceRoomBlocked(player2D.x + vx, player2D.y)) player2D.x += vx;
  if (!isPrinceRoomBlocked(player2D.x, player2D.y + vy)) player2D.y += vy;
  player2D.walkAnim += dt * 9;
}
function drawPrinceRoom(dt) {
  updatePrinceRoom(dt);
  const rows = PRINCE_ROOM_MAP.length, cols = PRINCE_ROOM_MAP[0].length, ox = (width - cols * TILE_SIZE) * 0.5, oy = (height - rows * TILE_SIZE) * 0.5 - 8;
  background(14, 12, 18);
  const bg = assets.prince_room_bg || assets.prince_floor || blackStoneFloorTile;
  if (bg && bg.width) { push(); imageMode(CORNER); image(bg, ox, oy, cols * TILE_SIZE, rows * TILE_SIZE); pop(); }
  drawPlayer2DSprite(ox, oy);
  drawDoorArrowBadge(ox + PRINCE_DOOR_POS.bottom.x * TILE_SIZE, oy + PRINCE_DOOR_POS.bottom.y * TILE_SIZE, "down", "貝拉公主的房間");
  drawDoorArrowBadge(ox + PRINCE_DOOR_POS.right.x * TILE_SIZE, oy + PRINCE_DOOR_POS.right.y * TILE_SIZE, "right", "餐廳");
  if (princeRoomState.dialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: princeRoomState.dialogText }, "點擊或按 Space 繼續");
  else if (questState.statusTimer > 0 && questState.statusMsg) { noStroke(); fill(18, 20, 30, 232); rect(width * 0.5 - 330, 24, 660, 44, 10); fill(245, 240, 255); textSize(16); textAlign(CENTER, CENTER); text(questState.statusMsg, width * 0.5, 46); textAlign(LEFT, BASELINE); }
  drawBottomHint(`王子的房間｜靠近家具按 A 查看｜▼ 貝拉公主的房間｜餐廳 ▶｜B 背包(${inventory.length})`);
}
function handlePrinceRoomInteractA() {
  for (const f of PRINCE_ROOM_FURNITURE) {
    const cx = f.x + f.w * 0.5, cy = f.y + f.h * 0.5;
    if (Math.hypot(player2D.x - cx, player2D.y - cy) <= f.r + 1.15) {
      if ((f.id === "bed" || f.id === "trunk" || f.id === "mirror") && !princeRoomState.rabbitFound && !diningState.rabbitReturnedDone) {
        princeRoomState.checkedBedForRabbit = true;
        princeRoomState.dialogText = `【${f.name}】翻找了一遍，這裡沒有黑色兔子玩偶……會不會被拿去貝拉公主的房間了？`;
        princeRoomState.dialogActive = true; playClickTone(520, 0.09, "sine", 0.05); return;
      }
      princeRoomState.dialogText = `【${f.name}】${f.desc}`; princeRoomState.dialogActive = true; playClickTone(520, 0.09, "sine", 0.05); return;
    }
  }
}

function enterBellaRoom() {
  playSFX("door_open", playCathedralDoorSFX);
  fadeAlpha = 255;
  phase = "BELLA_ROOM";
  player2D.x = BELLA_DOOR_POS.bottom.x;
  player2D.y = BELLA_DOOR_POS.bottom.y - 0.9;
  player2D.facing = "up";
  bellaRoomState.dialogActive = false;
  setStatusMsg("走進貝拉公主的房間。", 3.2);
}
function isBellaRoomBlocked(gx, gy) {
  const col = Math.floor(gx), row = Math.floor(gy), pad = 0.22;
  if (row <= 0 || row >= BELLA_ROOM_MAP.length - 1 || col <= 0 || col >= BELLA_ROOM_MAP[0].length - 1) {
    if (row === BELLA_ROOM_MAP.length - 1 && (col === 4 || col === 5 || col === 6)) return false;
    return true;
  }
  for (const f of BELLA_ROOM_FURNITURE) { if (overlapsRect(gx, gy, pad, f)) return true; }
  return false;
}
function updateBellaRoom(dt) {
  if (activeObtainPopup || activeModal || noteInspectState.active || bellaRoomState.dialogActive) { player2D.isMoving = false; return; }
  let dx = 0, dy = 0;
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) dx -= 1; if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) dx += 1;
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) dy -= 1; if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) dy += 1;
  player2D.isMoving = dx !== 0 || dy !== 0;
  if (!player2D.isMoving) return;
  player2D.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  const len = Math.hypot(dx, dy), vx = (dx / len) * player2D.speed * dt, vy = (dy / len) * player2D.speed * dt;
  if (!isBellaRoomBlocked(player2D.x + vx, player2D.y)) player2D.x += vx;
  if (!isBellaRoomBlocked(player2D.x, player2D.y + vy)) player2D.y += vy;
  player2D.walkAnim += dt * 9;
}
function drawBellaRoom(dt) {
  updateBellaRoom(dt);
  const rows = BELLA_ROOM_MAP.length, cols = BELLA_ROOM_MAP[0].length, ox = (width - cols * TILE_SIZE) * 0.5, oy = (height - rows * TILE_SIZE) * 0.5 - 8;
  background(16, 15, 24);
  const bg = assets.bella_room_bg || assets.prince_room_bg || assets.prince_floor || blackStoneFloorTile;
  if (bg && bg.width) { push(); imageMode(CORNER); image(bg, ox, oy, cols * TILE_SIZE, rows * TILE_SIZE); pop(); }
  drawPlayer2DSprite(ox, oy);
  drawDoorArrowBadge(ox + BELLA_DOOR_POS.bottom.x * TILE_SIZE, oy + BELLA_DOOR_POS.bottom.y * TILE_SIZE, "down", "王子的房間");
  if (bellaRoomState.dialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: bellaRoomState.dialogText }, "點擊或按 Space 繼續");
  else if (questState.statusTimer > 0 && questState.statusMsg) { noStroke(); fill(18, 20, 30, 232); rect(width * 0.5 - 330, 24, 660, 44, 10); fill(245, 240, 255); textSize(16); textAlign(CENTER, CENTER); text(questState.statusMsg, width * 0.5, 46); textAlign(LEFT, BASELINE); }
  drawBottomHint(`貝拉公主的房間｜靠近床按 A 找玩偶｜▼ 王子的房間｜B 背包(${inventory.length})`);
}
function handleBellaRoomInteractA() {
  for (const f of BELLA_ROOM_FURNITURE) {
    const cx = f.x + f.w * 0.5, cy = f.y + f.h * 0.5;
    if (Math.hypot(player2D.x - cx, player2D.y - cy) <= f.r + 1.15) {
      if (f.id === "bed" && !princeRoomState.rabbitFound && !diningState.rabbitReturnedDone) {
        princeRoomState.rabbitFound = true;
        bellaRoomState.dialogText = "【貝拉的床】果然在這裡！枕邊躺著一隻耳朵微垂的黑色兔子玩偶。";
        bellaRoomState.dialogActive = true;
        enqueueObtain({ id: "black_rabbit", name: "黑色兔子玩偶", desc: "在貝拉公主床上找到的黑色兔子玩偶，摸起來還帶著一點暖意。", type: "item", assetKey: "black_rabbit" });
        return;
      }
      bellaRoomState.dialogText = `【${f.name}】${f.desc}`; bellaRoomState.dialogActive = true; playClickTone(580, 0.09, "sine", 0.05); return;
    }
  }
}

function handleCastleQueenExplore() { if (!castleState.queenKeyFound) { castleState.queenKeyFound = true; castleState.pendingKeyAfterDialog = true; castleState.dialogText = "皇后肖像後面藏著一把地牢鑰匙……"; castleState.dialogActive = true; playClickTone(620, 0.12, "sine", 0.06); } else { castleState.pendingKeyAfterDialog = false; castleState.dialogText = "皇后肖像後方已經沒有其他東西了。"; castleState.dialogActive = true; } }
function handleCastleKingExplore() { castleState.kingInspected = true; castleState.pendingKeyAfterDialog = false; castleState.dialogText = "國王肖像前落了一層薄灰，沒有暗格。"; castleState.dialogActive = true; playClickTone(520, 0.1, "sine", 0.05); }
function handleTreasureChestInteraction() { if (castleState.chestOpened) { setStatusMsg("寶箱已經開啟了。", 2.6); return; } castleState.chestOpened = true; enqueueObtain({ id: "amulet", name: "護身符", desc: "散發著溫潤微光的護身符，能庇佑喚醒者前行。", type: "item", assetKey: "amulet_icon" }); enqueueObtain({ id: "castle_coins_500", name: "鈴幣", desc: "寶箱深處藏著的大量鈴幣。", type: "coin", amount: 500, assetKey: "coin_icon" }); }

function startNunInteraction() {
  questState.nunChoiceActive = false; nunCrossQuest.menuActive = false; questState.nunDialogIdx = 0;
  const hasShard = inventory.some((x) => x.id === "glass_shard");
  if (hasShard) { questState.nunDialogLines = [{ speaker: "player", label: null, text: "修女，我在鏡像迴廊的破鏡裡尋得了這片玻璃碎片……" }, { speaker: "nun", label: "修女", text: "女神大人會給你答案。" }]; questState.nunDialogActive = true; playPrologueChimeSFX(); return; }
  const hasNote = inventory.some((x) => x.id === "mystery_note");
  if (hasNote && !nunCrossQuest.returnedCrossDone) { nunCrossQuest.menuActive = true; playClickTone(540, 0.09, "sine", 0.05); return; }
  if (questState.altarCandleLit && !questState.nunBlessingDone) {
    questState.nunBlessingDone = true; questState.nunFacingFront = true; playPrologueChimeSFX();
    const isMale = playerProfile.gender === "male";
    questState.nunDialogLines = [
      { speaker: "nun", label: "修女", text: "！！！！" },
      { speaker: "nun", label: "修女", text: isMale ? "願女神的微光永遠與你同在……" : "願女神的微光永遠與你同在……聖女大人……" },
      { speaker: "nun", label: "修女", text: "……這張字條交給你。我先去祭壇旁的長椅歇息一下，按 B 打開背包可以點擊查看它。" },
    ];
    addInventoryItem({ id: "mystery_note", name: "神秘字條", desc: "修女給的神秘字條", noteContent: "「鐘聲會替記得誓言的人留一扇窗；若你聽見花落，別急著回頭。」" });
    playSFX("pickup", playPrologueChimeSFX); questState.nunDialogActive = true; return;
  }
  if (questState.nunBlessingDone) { questState.nunDialogLines = [{ speaker: "nun", label: "修女", text: "燭火仍在靜靜燃燒……也許你在女神面前能聽見不同的聲音。" }]; questState.nunDialogActive = true; return; }
  if (questState.hasCandelabra && !questState.altarCandleLit) { questState.nunDialogLines = [{ speaker: "nun", label: "修女", text: "嗚……帶著燭台回到第一關的聖壇按 A，就能把燭台放上去點燃了。" }]; questState.nunDialogActive = true; return; }
  questState.nunDialogLines = [{ speaker: "nun", label: "修女", text: "嗚……修女的光芒變得好微弱……" }]; questState.nunDialogActive = true;
}

function advanceNunDialog() {
  if (questState.nunDialogIdx < questState.nunDialogLines.length - 1) { questState.nunDialogIdx++; playClickTone(540, 0.09, "sine", 0.05); return; }
  questState.nunDialogActive = false;
  if (nunCrossQuest.goddessEchoDone && !nunCrossQuest.rightDoorOpen && !nunCrossQuest.castlePortalSpawned) { nunCrossQuest.rightDoorOpen = true; playBellSFX(); setStatusMsg("鐘聲響起——神殿右側的門開啟了！", 4.2); return; }
  if (!questState.nunQuestAccepted && !questState.altarCandleLit && !inventory.some((x) => x.id === "glass_shard")) questState.nunChoiceActive = true;
}
function chooseNunOption(idx) {
  questState.nunChoiceActive = false;
  if (idx === 1) { setStatusMsg("你暫時離開修女，去探索神殿的其他地方。", 2.8); return; }
  questState.nunQuestAccepted = true; questState.hasCandelabra = true;
  addInventoryItem({ id: "candelabra", name: "燭台", desc: "修女交託的銀白燭台，需放到第一關的聖壇上點燃。" });
  playSFX("pickup", playPrologueChimeSFX);
  const roleLine = playerProfile.gender === "male" ? "若公主便是聖女，那你就是被選中的人——這個燭台給你，只有真正被女神選上的人，才能夠讓蠟燭在聖壇上點燃。" : "這個燭台給你——只有真正被女神選上的人，才能夠讓蠟燭在聖壇上點燃。";
  questState.nunDialogLines = [
    { speaker: "nun", label: "修女", text: "這原本是神父與聖女在做的儀式……如今神父不見了，聖女也已數百年未降臨王國。" },
    { speaker: "nun", label: "修女", text: "我已經守望太久，快撐不住了……但你的眼神裡，似乎還留著古老的迴響。" },
    { speaker: "nun", label: "修女", text: roleLine },
  ];
  questState.nunDialogIdx = 0; questState.nunDialogActive = true;
}
function chooseNunCrossOrChat(idx) {
  nunCrossQuest.menuActive = false;
  if (idx === 0) {
    if (!inventory.some((x) => x.id === "cross_necklace")) { addInventoryItem({ id: "cross_necklace", name: "十字架項鍊", desc: "神父消失後留下的銀色十字架項鍊。" }); questState.hasCrossNecklace = true; }
    nunCrossQuest.awaitingBagCrossPick = true; selectedBagItem = inventory.find((x) => x.id === "cross_necklace") || null;
    activeModal = "BAG"; syncDOMVisibility(); setStatusMsg("在背包中點擊「十字架項鍊」拿給修女看。", 3.6);
  } else {
    questState.nunDialogLines = [{ speaker: "nun", label: "修女", text: "這座神殿安靜得太久了……去前面找女神像吧，也許你在女神面前能聽見不同的聲音。" }];
    questState.nunDialogIdx = 0; questState.nunDialogActive = true;
  }
}
function triggerGoddessStatueInteraction() {
  const hasShard = inventory.some((x) => x.id === "glass_shard");
  if (hasShard) {
    nunCrossQuest.castlePortalSpawned = true; playBellSFX();
    questState.nunDialogLines = [
      { speaker: "player", label: null, text: "（女神像發出了微光，她的嘴角好像淺淺笑了）" },
      { speaker: "none", label: "女神像", text: "「原來你已經聽見了鏡中的低語……這片碎片承載著往昔的誓言。」" },
      { speaker: "none", label: "女神像", text: "「這個魔法陣會送你到城堡。去吧，我的孩子。」" },
    ];
    questState.nunDialogIdx = 0; questState.nunDialogActive = true; setStatusMsg("傳送陣浮現在神殿正中央！走近並按 Enter 前往城堡。", 4.5); return;
  }
  nunCrossQuest.goddessEchoDone = true; playBellSFX();
  questState.nunDialogLines = [{ speaker: "none", label: "女神像的迴響", text: "「誓言未斷，鐘聲仍在。去尋找那位守夜人，他留下的線索就在你行囊之中。」" }];
  questState.nunDialogIdx = 0; questState.nunDialogActive = true;
}
function placeCandelabraOnFirstAltar() { if (!questState.hasCandelabra || questState.altarCandleLit) return; questState.hasCandelabra = false; questState.altarCandleLit = true; removeInventoryItem("candelabra"); triggerCandleLitAnimation(); }
function shuffleQuestionsForQuiz() { return RAW_QUESTIONS.map((item) => { const pairs = item.options.map((text, idx) => ({ text, isCorrect: idx === item.answer })); for (let i = pairs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pairs[i], pairs[j]] = [pairs[j], pairs[i]]; } return { q: item.q, options: pairs.map((p) => p.text), answer: pairs.findIndex((p) => p.isCorrect), hint: item.hint }; }); }
function advanceAltarDialog() { if (questState.altarDialogIdx < questState.altarDialogLines.length - 1) { questState.altarDialogIdx++; playPriestEchoSFX(); } else { questState.altarDialogActive = false; setStatusMsg("神父的迴盪漸漸消散在教堂深處……", 3.0); } }
function startLilyQuiz() { hideAllWrongMedia(); quizState.questions = shuffleQuestionsForQuiz(); quizState.qIdx = 0; quizState.answersLog = []; quizState.feedback = ""; quizState.feedbackTimer = 0; quizState.defeatDialogActive = false; quizState.defeatLineIdx = 0; quizState.wrongAnimActive = false; quizState.wrongAnimIsAll = false; quizState.doomedDialogActive = false; quizState.pendingBadEndAfterAnim = false; phase = "LILY_QUIZ"; switchBGM("dialog", 0.4); }
function triggerSingleWrongAnim() { hideAllWrongMedia(); quizState.wrongAnimActive = true; quizState.wrongAnimIsAll = false; quizState.pendingBadEndAfterAnim = false; quizState.wrongAnimDuration = 1.7; quizState.wrongAnimTimer = quizState.wrongAnimDuration; shakeTimer = 0.85; playClickTone(220, 0.25, "sawtooth", 0.08); }
function triggerAllWrongSequence() { quizState.doomedDialogActive = true; quizState.pendingBadEndAfterAnim = true; shakeTimer = 1.4; playClickTone(150, 0.45, "sawtooth", 0.09); }
function confirmDoomedDialog() { quizState.doomedDialogActive = false; quizState.wrongAnimActive = true; quizState.wrongAnimIsAll = true; quizState.wrongAnimDuration = 3.2; quizState.wrongAnimTimer = quizState.wrongAnimDuration; shakeTimer = 1.8; showAllWrongMedia(); }
function enterBadEndCard() { hideAllWrongMedia(); quizState.wrongAnimActive = false; quizState.wrongAnimIsAll = false; quizState.pendingBadEndAfterAnim = false; badEndState.stage = "FRONT"; badEndState.flipping = false; badEndState.flipProgress = 0; badEndState.flipTargetStage = "BACK"; badEndState.blackOverlayAlpha = 0; badEndState.loreTimer = 0; fadeAlpha = 255; phase = "BAD_END_CARD"; playCathedralDoorSFX(); }
function finishWrongAnimation() { const wasAllWrong = quizState.wrongAnimIsAll, goBadEnd = quizState.pendingBadEndAfterAnim; quizState.wrongAnimActive = false; quizState.wrongAnimIsAll = false; hideAllWrongMedia(); if (wasAllWrong && goBadEnd) { enterBadEndCard(); return; } if (wasAllWrong) { quizState.questions = shuffleQuestionsForQuiz(); quizState.qIdx = 0; quizState.answersLog = []; quizState.feedback = "三題全錯！夢魔結界反噬，重新開始本輪問答"; quizState.feedbackTimer = 2.2; return; } if (quizState.qIdx < quizState.questions.length - 1) { quizState.qIdx++; quizState.feedback = "這題答錯了，繼續下一題"; quizState.feedbackTimer = 1.6; } }
function advanceDefeatDialog() {
  playClickTone(520, 0.1, "sine", 0.06);
  if (quizState.defeatLineIdx < quizState.defeatLines.length - 1) quizState.defeatLineIdx++;
  else {
    quizState.defeatDialogActive = false; questState.nightmareDefeated = true; questState.lilyDropped = false; questState.hasLilyBranch = true;
    questState.crossDropped = true; questState.pathOpened = true; questState.prePickupDialogActive = true;
    questState.prePickupDialogText = "神父不知道什麼時候不見了……只剩鐘聲在空蕩的長廊裡回響。去下一個房間看看吧。";
    shakeTimer = 2.0; player2D.y = min(BASE_DUNGEON_MAP.length - 1.5, player2D.y + 1.1);
    phase = "DUNGEON_2D"; switchBGM("ambient", 0.6); playSFX("door_open", playCathedralDoorSFX);
    enqueueObtain({ id: "lily_branch", name: "鈴蘭枝條", desc: "鈴蘭夢魔消散後留下的銀白花枝，帶著微弱的誓言氣息。", type: "item", assetKey: "lily_branch" });
  }
}
function answerLilyQuiz(optionIdx) {
  if (quizState.wrongAnimActive || quizState.doomedDialogActive || quizState.defeatDialogActive) return;
  const q = quizState.questions[quizState.qIdx]; if (!q) return;
  const isCorrect = optionIdx === q.answer; quizState.answersLog.push(isCorrect);
  const isLast = quizState.qIdx >= quizState.questions.length - 1, allThreeWrong = isLast && quizState.answersLog.length === 3 && quizState.answersLog.every((v) => !v);
  if (isCorrect) { playClickTone(720, 0.14, "sine", 0.08); if (!isLast) { quizState.qIdx++; quizState.feedback = "回答正確！繼續下一題"; quizState.feedbackTimer = 1.1; } else { quizState.defeatDialogActive = true; quizState.defeatLineIdx = 0; playPrologueChimeSFX(); } }
  else if (allThreeWrong) triggerAllWrongSequence(); else if (!isLast) triggerSingleWrongAnim(); else { playClickTone(220, 0.25, "sawtooth", 0.06); quizState.defeatDialogActive = true; quizState.defeatLineIdx = 0; }
}
function drawFullscreenWrongAnim(dt) {
  quizState.wrongAnimTimer = max(0, quizState.wrongAnimTimer - dt);
  if (quizState.wrongAnimIsAll) { if (!allWrongMedia) showAllWrongMedia(); if (allWrongEndedByEvent || (!allWrongIsVideo && quizState.wrongAnimTimer <= 0)) finishWrongAnimation(); return; }
  const progress = 1 - quizState.wrongAnimTimer / quizState.wrongAnimDuration, zoom = lerp(1.12, 1.0, min(progress * 1.4, 1)), shake = map(quizState.wrongAnimTimer, 0, quizState.wrongAnimDuration, 0, 8);
  const img = playerProfile.gender === "male" ? (assets.male_wrong_anim || assets.female_wrong_anim) : (assets.female_wrong_anim || assets.male_wrong_anim);
  push(); translate(width * 0.5 + random(-shake, shake), height * 0.5 + random(-shake, shake)); scale(zoom); translate(-width * 0.5, -height * 0.5);
  if (img && img.width && img.height) { const s = max(width / img.width, height / img.height); image(img, (width - img.width * s) * 0.5, (height - img.height * s) * 0.5, img.width * s, img.height * s); } else background(36, 12, 24); pop();
  noStroke(); fill(12, 6, 18, 130); rect(0, height - 110, width, 110); fill(255, 232, 242); textAlign(CENTER, CENTER); textSize(24); text("答錯了……小心她的地雷！", width * 0.5, height - 62); textAlign(LEFT, BASELINE);
  drawBottomHint("點擊或按 Space 可略過動畫"); if (quizState.wrongAnimTimer <= 0) finishWrongAnimation();
}
function drawLilyQuiz(dt) {
  if (quizState.wrongAnimActive) { drawFullscreenWrongAnim(dt); return; }
  if (quizState.feedbackTimer > 0) quizState.feedbackTimer = max(0, quizState.feedbackTimer - dt);
  drawImageCover("lily_cathedral", color(16, 18, 28)); noStroke(); fill(8, 10, 18, 140); rect(0, 0, width, height);
  if (quizState.doomedDialogActive) { drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: "完蛋了！！三題全錯……！" }, "點擊或按 Space 播放全錯動畫"); return; }
  if (assets.lily_nightmare && assets.lily_nightmare.width && assets.lily_nightmare.height) { const h = min(height * 0.45, 360), w = h * (assets.lily_nightmare.width / assets.lily_nightmare.height); push(); blendMode(BLEND); image(assets.lily_nightmare, (width - w) * 0.5, 24, w, h); pop(); }
  const boxW = min(width - 80, 780), boxH = 275, boxX = (width - boxW) * 0.5, boxY = height - boxH - 64;
  fill(14, 15, 24, 234); rect(boxX, boxY, boxW, boxH, 16); stroke(224, 214, 244, 150); noFill(); rect(boxX, boxY, boxW, boxH, 16);
  if (quizState.defeatDialogActive) { noStroke(); fill(218, 198, 245); textSize(20); text("鈴蘭夢魔", boxX + 28, boxY + 42); fill(250, 248, 255); textSize(22); textLeading(34); text(quizState.defeatLines[quizState.defeatLineIdx], boxX + 28, boxY + 88, boxW - 56, 120); drawBottomHint("點擊或按 Space 繼續聆聽夢魔的遺言"); return; }
  const q = quizState.questions[quizState.qIdx]; if (!q) return;
  noStroke(); fill(246, 242, 255); textSize(21); text(`${q.q}（${quizState.qIdx + 1}/3）`, boxX + 28, boxY + 42);
  q.options.forEach((opt, idx) => { const oy = boxY + 76 + idx * 54, hovered = mouseX >= boxX + 28 && mouseX <= boxX + boxW - 28 && mouseY >= oy && mouseY <= oy + 44; fill(hovered ? color(68, 62, 92) : color(32, 34, 48)); rect(boxX + 28, oy, boxW - 56, 44, 8); fill(250, 248, 255); textSize(17); text(`${idx + 1}. ${opt}`, boxX + 44, oy + 28); });
  noStroke(); fill(220, 194, 238); textSize(14); text(q.hint || "提示：選擇最能表達理解、責任與真心的答案。", boxX + 28, boxY + boxH - 28);
  if (quizState.feedbackTimer > 0 && quizState.feedback) { fill(255, 210, 224); textSize(15); text(quizState.feedback, boxX + 28, boxY + boxH - 10); }
  drawBottomHint("點擊選項或按 1 / 2 / 3 作答（答錯不回第一題）");
}
function getBadEndCardRect() { const cardH = min(height - 130, 620), cardW = min(width - 80, cardH * 0.66); return { x: (width - cardW) * 0.5, y: (height - cardH) * 0.5 - 12, w: cardW, h: cardH }; }
function getReturnLobbyBtnRect() { const bw = 210, bh = 50; return { x: (width - bw) * 0.5, y: height - 92, w: bw, h: bh }; }
function handleBadEndCardClick() {
  if (badEndState.flipping) return;
  if (badEndState.stage === "FRONT") { badEndState.flipping = true; badEndState.flipProgress = 0; badEndState.flipTargetStage = "BACK"; playClickTone(440, 0.12, "triangle", 0.06); }
  else if (badEndState.stage === "BACK") { badEndState.stage = "LORE"; badEndState.loreTimer = 0; playClickTone(320, 0.16, "sine", 0.06); }
  else if (badEndState.stage === "LORE" && Math.floor(badEndState.loreTimer * badEndState.loreSpeed) >= badEndState.loreText.length) {
    const btn = getReturnLobbyBtnRect(); if (mouseX >= btn.x && mouseX <= btn.x + btn.w && mouseY >= btn.y && mouseY <= btn.y + btn.h) returnToTitleFromBadEnd();
  }
}
function returnToTitleFromBadEnd() {
  coinCount = 0; hudStarted = false; obtainQueue.length = 0; activeObtainPopup = null;
  inventory.length = 0; selectedBagItem = null; resetNunCrossQuest();
  noteInspectState.active = false; noteInspectState.step = "NOTE"; hideNoteInspectGifDom();
  questState.nightmareDefeated = false; questState.lilyDropped = false; questState.hasLilyBranch = false;
  questState.crossDropped = false; questState.hasCrossNecklace = false; questState.pathOpened = false;
  questState.prePickupDialogActive = false; questState.crossDialogActive = false; questState.altarDialogTriggered = false; questState.altarDialogActive = false;
  questState.lockedDialogActive = false; questState.priestPepDialogActive = false; questState.lastPriestPepIdx = -1;
  questState.nunDialogActive = false; questState.nunChoiceActive = false; questState.nunQuestAccepted = false; questState.hasCandelabra = false; questState.altarCandleLit = false; questState.nunBlessingDone = false; questState.nunFacingFront = false;
  quizState.wrongAnimActive = false; quizState.wrongAnimIsAll = false; quizState.doomedDialogActive = false; quizState.defeatDialogActive = false;
  badEndState.stage = "FRONT"; badEndState.flipping = false; badEndState.blackOverlayAlpha = 0; badEndState.loreTimer = 0;
  dungeonCellState.coffinStage = "CLOSED"; dungeonCellState.quizKind = null; dungeonCellState.qIdx = 0; dungeonCellState.quizAnswers = [];
  dungeonCellState.wrongAnimActive = false; dungeonCellState.wrongAnimIsAll = false; dungeonCellState.doomedDialogActive = false;
  hideGoodEndWakeMedia();
  goodEndState.stage = "WAKE"; goodEndState.wakeTimer = 0; goodEndState.reunionTimer = 0; goodEndState.loreTimer = 0;
  resetPlayer2D(BASE_DUNGEON_MAP); resetNun2DPosition(); fadeAlpha = 255; phase = "TITLE"; switchBGM("ambient", 0.8);
}
function drawBadEndCard(dt) {
  background(7, 7, 13);
  if (badEndState.flipping) { badEndState.flipProgress = min(1, badEndState.flipProgress + dt * 2.8); if (badEndState.flipProgress >= 1) { badEndState.stage = badEndState.flipTargetStage; badEndState.flipping = false; } }
  if (badEndState.stage === "LORE") { badEndState.blackOverlayAlpha = min(232, badEndState.blackOverlayAlpha + dt * 380); badEndState.loreTimer += dt; } else badEndState.blackOverlayAlpha = max(0, badEndState.blackOverlayAlpha - dt * 400);
  const r = getBadEndCardRect(); let scaleX = 1, showBack = badEndState.stage !== "FRONT";
  if (badEndState.flipping) { const angle = badEndState.flipProgress * PI; scaleX = max(0.04, abs(cos(angle))); showBack = badEndState.flipProgress >= 0.5 ? (badEndState.flipTargetStage !== "FRONT") : (badEndState.stage !== "FRONT"); }
  push(); translate(r.x + r.w * 0.5, r.y + r.h * 0.5); scale(scaleX, 1); translate(-r.w * 0.5, -r.h * 0.5);
  noStroke(); fill(18, 16, 28); rect(0, 0, r.w, r.h, 18);
  const img = showBack ? (assets.card_back || assets.bella_bad_end) : (assets.bella_bad_end || assets.bella_sleep);
  if (img && img.width && img.height) { push(); const ctx = drawingContext; ctx.save(); ctx.beginPath(); if (typeof ctx.roundRect === "function") ctx.roundRect(0, 0, r.w, r.h, 18); else ctx.rect(0, 0, r.w, r.h); ctx.clip(); const s = max(r.w / img.width, r.h / img.height); image(img, (r.w - img.width * s) * 0.5, (r.h - img.height * s) * 0.5, img.width * s, img.height * s); ctx.restore(); pop(); }
  if (!showBack) {
    noStroke(); fill(8, 7, 14, 175); rect(0, 0, r.w, 68, 18, 18, 0, 0); rect(0, r.h - 92, r.w, 92, 0, 0, 18, 18);
    const isFalseEnd = badEndState.variant === "FALSE";
    fill(235, 224, 248); textAlign(CENTER, CENTER); textSize(19); text(isFalseEnd ? "BAD END · 偽王醒來" : "BAD END · 沉眠之誓", r.w * 0.5, 35); fill(252, 246, 255); textSize(23); text(isFalseEnd ? "這不是你的公主" : "無人能喚醒的長眠", r.w * 0.5, r.h - 54); fill(205, 196, 224); textSize(13); text("點擊卡牌翻面", r.w * 0.5, r.h - 22); textAlign(LEFT, BASELINE);
  } else if (badEndState.stage === "BACK") {
    noStroke(); fill(10, 9, 18, 140); rect(0, r.h - 62, r.w, 62, 0, 0, 18, 18); fill(245, 238, 255); textAlign(CENTER, CENTER); textSize(16); text("再點擊一次，展開詛咒說明", r.w * 0.5, r.h - 31); textAlign(LEFT, BASELINE);
  }
  stroke(214, 198, 238, 185); strokeWeight(2); noFill(); rect(0, 0, r.w, r.h, 18); pop();
  if (badEndState.stage === "LORE") {
    noStroke(); fill(4, 4, 8, badEndState.blackOverlayAlpha); rect(0, 0, width, height);
    const boxW = min(width - 96, 680), boxH = 300, boxX = (width - boxW) * 0.5, boxY = (height - boxH) * 0.5 - 24;
    fill(12, 12, 20, 242); rect(boxX, boxY, boxW, boxH, 16); stroke(210, 194, 236, 150); noFill(); rect(boxX, boxY, boxW, boxH, 16);
    noStroke(); fill(226, 208, 248); textSize(boxW < 460 ? 15 : 19); text(badEndState.variant === "FALSE" ? "BAD END · 偽王醒來｜這不是你的公主" : "BAD END · 沉眠之誓｜無人能喚醒的長眠", boxX + 28, boxY + 42);
    const innerW = boxW - 56, bodySize = boxW < 460 ? 15 : 18, lineH = bodySize * 1.75;
    const charsToShow = min(badEndState.loreText.length, Math.floor(badEndState.loreTimer * badEndState.loreSpeed));
    const wrappedLines = wrapCJKText(badEndState.loreText.substring(0, charsToShow), innerW, bodySize);
    const maxLines = max(1, Math.floor((boxH - 108) / lineH));
    fill(248, 246, 255); textSize(bodySize); textAlign(LEFT, TOP);
    for (let i = 0; i < min(wrappedLines.length, maxLines); i++) text(wrappedLines[i], boxX + 28, boxY + 80 + i * lineH);
    textAlign(LEFT, BASELINE);
    if (charsToShow >= badEndState.loreText.length) {
      const btn = getReturnLobbyBtnRect(), hovered = mouseX >= btn.x && mouseX <= btn.x + btn.w && mouseY >= btn.y && mouseY <= btn.y + btn.h;
      fill(hovered ? color(238, 206, 236) : color(48, 46, 68)); rect(btn.x, btn.y, btn.w, btn.h, 12); stroke(236, 224, 250, 180); noFill(); rect(btn.x, btn.y, btn.w, btn.h, 12);
      noStroke(); fill(hovered ? color(18, 15, 24) : color(250, 246, 255)); textSize(19); textAlign(CENTER, CENTER); text("重返大廳", btn.x + btn.w * 0.5, btn.y + btn.h * 0.5); textAlign(LEFT, BASELINE);
    }
  }
  drawBottomHint(badEndState.stage === "FRONT" ? "點擊卡牌翻面" : badEndState.stage === "BACK" ? "再點擊一次，蓋上黑底顯示結局說明" : Math.floor(badEndState.loreTimer * badEndState.loreSpeed) >= badEndState.loreText.length ? "點擊「重返大廳」回到標題畫面" : "詛咒說明浮現中……");
}

function handleGoodEndCardClick() {
  if (goodEndState.stage === "WAKE") {
    goodEndState.stage = "REUNION";
    hideGoodEndWakeMedia();
  } else if (goodEndState.stage === "REUNION") {
    goodEndState.stage = "LORE";
  } else if (goodEndState.stage === "LORE" && mouseX >= (width - 210) * 0.5 && mouseX <= (width - 210) * 0.5 + 210 &&
      mouseY >= height - 92 && mouseY <= height - 42 && Math.floor(goodEndState.loreTimer * goodEndState.loreSpeed) >= goodEndState.loreText.length) {
    returnToTitleFromBadEnd();
  }
}

function showGoodEndWakeMedia() {
  if (goodEndWakeMedia) return;
  const src = `${encodeURI(ASSET_MAP.bella_wake_anim)}?t=${Date.now()}`;
  goodEndWakeMedia = createImg(src, "貝拉甦醒");
  goodEndWakeMedia.style("position", "fixed").style("inset", "0").style("width", "100vw").style("height", "100vh").style("object-fit", "cover").style("z-index", "80").style("pointer-events", "none").show();
}

function hideGoodEndWakeMedia() {
  if (!goodEndWakeMedia) return;
  try { goodEndWakeMedia.remove(); } catch (_) {}
  goodEndWakeMedia = null;
}

function drawGoodEndCard(dt) {
  background(24, 20, 32);
  drawImageCover("cathedral_bright", color(68, 58, 82));
  noStroke(); fill(8, 8, 14, 155); rect(0, 0, width, height);
  if (goodEndState.stage === "WAKE") {
    hideAllWrongMedia();
    showGoodEndWakeMedia();
    goodEndState.wakeTimer = max(0, goodEndState.wakeTimer - dt);
    drawBottomHint("貝拉甦醒中｜點擊或按 Space 略過動畫");
    if (goodEndState.wakeTimer <= 0) {
      hideGoodEndWakeMedia();
      goodEndState.stage = "REUNION";
    }
  } else if (goodEndState.stage === "REUNION") {
    hideGoodEndWakeMedia();
    const reunionKey = playerProfile.gender === "male" ? "reunion_male" : "reunion_female";
    const reunionImg = assets[reunionKey];
    if (reunionImg && reunionImg.width && reunionImg.height) {
      const scaleRatio = max(width / reunionImg.width, height / reunionImg.height);
      image(reunionImg, (width - reunionImg.width * scaleRatio) * 0.5, (height - reunionImg.height * scaleRatio) * 0.5,
        reunionImg.width * scaleRatio, reunionImg.height * scaleRatio);
    } else {
      fill(248, 240, 255); textAlign(CENTER, CENTER); textSize(28); text("百合花誓約的重逢", width * 0.5, height * 0.5); textAlign(LEFT, BASELINE);
    }
    goodEndState.reunionTimer += dt;
    drawBottomHint("點擊或按 Space 看結局說明");
  } else if (goodEndState.stage === "LORE") {
    hideGoodEndWakeMedia();
    goodEndState.loreTimer += dt;
    const boxW = min(width - 96, 720), boxH = 330, boxX = (width - boxW) * 0.5, boxY = (height - boxH) * 0.5 - 20;
    fill(12, 12, 20, 242); rect(boxX, boxY, boxW, boxH, 18);
    stroke(220, 206, 242, 170); noFill(); rect(boxX, boxY, boxW, boxH, 18);
    noStroke(); fill(238, 224, 252); textAlign(CENTER, TOP); textSize(boxW < 460 ? 18 : 24); text("GOOD END · 鈴蘭醒來", boxX + boxW * 0.5, boxY + 34);
    const chars = min(goodEndState.loreText.length, Math.floor(goodEndState.loreTimer * goodEndState.loreSpeed));
    const innerW = boxW - 56, bodySize = boxW < 460 ? 16 : 19;
    const lines = wrapCJKText(goodEndState.loreText.substring(0, chars), innerW, bodySize);
    fill(252, 248, 255); textAlign(LEFT, TOP); textSize(bodySize);
    lines.slice(0, 7).forEach((ln, i) => text(ln, boxX + 28, boxY + 92 + i * bodySize * 1.7));
    textAlign(LEFT, BASELINE);
    if (chars >= goodEndState.loreText.length) {
      const btn = getReturnLobbyBtnRect(), hovered = mouseX >= btn.x && mouseX <= btn.x + btn.w && mouseY >= btn.y && mouseY <= btn.y + btn.h;
      fill(hovered ? color(238, 206, 236) : color(48, 46, 68)); rect(btn.x, btn.y, btn.w, btn.h, 12);
      fill(250, 246, 255); textAlign(CENTER, CENTER); textSize(19); text("重返大廳", btn.x + btn.w * 0.5, btn.y + btn.h * 0.5); textAlign(LEFT, BASELINE);
    }
  }
  if (goodEndState.stage === "LORE") {
    drawBottomHint("結局說明中｜完成後可點擊「重返大廳」");
  }
}

function hasAnyBlockingDialog() {
  return Boolean(
    activeObtainPopup || activeModal || noteInspectState.active || nunCrossQuest.menuActive || nunCrossQuest.chapterIntroActive || nunCrossQuest.castleIntroActive ||
    castleState.dialogActive || castleState.portraitInspectActive || dungeonCellState.dialogActive || dungeonCellState.introActive || diningState.introDialogActive || diningState.dialogActive || diningState.epilogueDialogActive || princeRoomState.dialogActive || bellaRoomState.dialogActive ||
    questState.prePickupDialogActive || questState.crossDialogActive || questState.altarDialogActive ||
    questState.lockedDialogActive || questState.priestPepDialogActive || questState.nunDialogActive || questState.nunChoiceActive
  );
}

function updateNun2D(dt) {
  if (!questState.nunFacingFront) return;
  const pewPos = findTilePos("L", ROOM2_MAP), targetX = pewPos ? pewPos.x : 3.5, targetY = pewPos ? pewPos.y + 0.15 : 1.65;
  const dx = targetX - nun2D.x, dy = targetY - nun2D.y, dist = Math.hypot(dx, dy);
  if (dist > 0.08) { const step = min(dist, nun2D.speed * dt); nun2D.x += (dx / dist) * step; nun2D.y += (dy / dist) * step; nun2D.seatedOnLeftPew = false; }
  else { nun2D.x = targetX; nun2D.y = targetY; nun2D.seatedOnLeftPew = true; }
}

function updateDungeon2D(dt, mapData = getCurrentMap()) {
  if (phase === "NEXT_ROOM") updateNun2D(dt);
  if (hasAnyBlockingDialog()) { player2D.isMoving = false; return; }
  let dx = 0, dy = 0;
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) dx -= 1; if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) dx += 1;
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) dy -= 1; if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) dy += 1;
  player2D.isMoving = dx !== 0 || dy !== 0;
  if (!player2D.isMoving) return;
  player2D.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  const len = Math.hypot(dx, dy), vx = (dx / len) * player2D.speed * dt, vy = (dy / len) * player2D.speed * dt, pad = 0.28;
  const nextX = player2D.x + vx;
  if (!isTileBlocked(nextX - pad, player2D.y - pad, mapData) && !isTileBlocked(nextX + pad, player2D.y - pad, mapData) && !isTileBlocked(nextX - pad, player2D.y + pad, mapData) && !isTileBlocked(nextX + pad, player2D.y + pad, mapData)) player2D.x = nextX;
  const nextY = player2D.y + vy;
  if (!isTileBlocked(player2D.x - pad, nextY - pad, mapData) && !isTileBlocked(player2D.x + pad, nextY - pad, mapData) && !isTileBlocked(player2D.x - pad, nextY + pad, mapData) && !isTileBlocked(player2D.x + pad, nextY + pad, mapData)) player2D.y = nextY;
  player2D.walkAnim += dt * 9;

  if (phase === "DUNGEON_2D") {
    if (!questState.nightmareDefeated && !questState.altarDialogTriggered && isNearTile("A", 1.65, BASE_DUNGEON_MAP)) { questState.altarDialogTriggered = true; questState.altarDialogActive = true; questState.altarDialogIdx = 0; player2D.isMoving = false; playClickTone(540, 0.1, "sine", 0.05); return; }
    if (!questState.nightmareDefeated && isNearTile("M", 1.15, BASE_DUNGEON_MAP)) { startLilyQuiz(); return; }
  }
}

function createBlackStoneFloorTile() {
  const g = createGraphics(TILE_SIZE, TILE_SIZE); g.pixelDensity(1); g.background(28, 30, 40); g.randomSeed(20261225); g.noStroke();
  for (let i = 0; i < 95; i++) { const shade = g.random(36, 62); g.fill(shade, shade + 2, shade + 8, g.random(28, 70)); g.rect(g.random(TILE_SIZE), g.random(TILE_SIZE), g.random(1.5, 4.5), g.random(1.5, 4.5)); }
  g.stroke(14, 15, 22, 180); g.strokeWeight(2); g.line(0, 0, TILE_SIZE, 0); g.line(0, 0, 0, TILE_SIZE); return g;
}

function drawPlayer2DSprite(offsetX, offsetY) {
  const px = offsetX + player2D.x * TILE_SIZE, py = offsetY + player2D.y * TILE_SIZE;
  const gender = playerProfile.gender === "male" ? "male" : "female";
  const mappedFacing = PIXEL_DIR_REMAP[player2D.facing] || player2D.facing;
  const dirFrames = pixelFolderFrames[gender]?.[mappedFacing] || [];
  if (dirFrames.length > 0) {
    const frameImg = player2D.isMoving ? dirFrames[Math.floor(player2D.walkAnim) % dirFrames.length] : dirFrames[1];
    const h = TILE_SIZE * 1.24, w = h * (frameImg.width / frameImg.height);
    push(); drawingContext.imageSmoothingEnabled = false; image(frameImg, px - w * 0.5, py - h * 0.72, w, h); pop();
  } else { fill(240, 242, 250); ellipse(px, py, 32); }
}

function drawDungeon2D(dt) {
  updateDungeon2D(dt, BASE_DUNGEON_MAP);
  const rows = BASE_DUNGEON_MAP.length, cols = BASE_DUNGEON_MAP[0].length, offsetX = (width - cols * TILE_SIZE) * 0.5, offsetY = (height - rows * TILE_SIZE) * 0.5 - 12;
  background(12, 13, 18);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = offsetX + c * TILE_SIZE, ty = offsetY + r * TILE_SIZE;
      image(blackStoneFloorTile, tx, ty, TILE_SIZE, TILE_SIZE);
      if ((r + c) % 3 === 0) { noStroke(); fill(185, 175, 220, 12); rect(tx + 4, ty + 4, TILE_SIZE - 8, TILE_SIZE - 8, 6); }
      const ch = getMapChar(r, c, BASE_DUNGEON_MAP);
      if (ch === "#") { const pillarImg = assets.pillar_sprite || assets.pillar_sprite_alt; if (pillarImg && pillarImg.width && pillarImg.height) { const drawH = TILE_SIZE * 1.56, drawW = min(TILE_SIZE * 1.12, drawH * (pillarImg.width / pillarImg.height)); image(pillarImg, tx + (TILE_SIZE - drawW) * 0.5, ty + TILE_SIZE - drawH, drawW, drawH); } }
      else if (ch === "A") {
        const altarImg = assets.altar_sprite || assets.altar_sprite_alt;
        if (altarImg && altarImg.width && altarImg.height) { const drawH = TILE_SIZE * 1.62, drawW = drawH * (altarImg.width / altarImg.height); image(altarImg, tx + (TILE_SIZE - drawW) * 0.5, ty + TILE_SIZE - drawH - 4, drawW, drawH); }
        if (questState.altarCandleLit) {
          const lx = tx + TILE_SIZE * 0.5, ly = ty + TILE_SIZE * 0.35;
          if (assets.candelabra) { push(); drawingContext.imageSmoothingEnabled = false; image(assets.candelabra, lx - 18, ly - 18, 36, 36); pop(); }
          noStroke(); fill(255, 226, 150, 120 + sin(millis() * 0.01) * 35); ellipse(lx, ly - 12, 38, 38);
        }
      } else if (ch === "R") { if (assets.door_closed) image(assets.door_closed, tx + 2, ty - TILE_SIZE * 0.35, TILE_SIZE - 4, TILE_SIZE * 1.35); }
      else if (ch === "N") { const doorOpenImg = assets.door_open || assets.portal_open; if (doorOpenImg) image(doorOpenImg, tx + 2, ty - TILE_SIZE * 0.35, TILE_SIZE - 4, TILE_SIZE * 1.35); }
    }
  }
  const cPos = findTilePos("C", BASE_DUNGEON_MAP);
  if (cPos) {
    const cx = offsetX + cPos.x * TILE_SIZE, cy = offsetY + cPos.y * TILE_SIZE;
    if (!questState.nightmareDefeated && assets.priest_2d && assets.priest_2d.width && assets.priest_2d.height) { const h = TILE_SIZE * 1.32, w = h * (assets.priest_2d.width / assets.priest_2d.height); push(); drawingContext.imageSmoothingEnabled = false; image(assets.priest_2d, cx - w * 0.5, cy - h * 0.72, w, h); pop(); }
    else if (questState.crossDropped && !questState.hasCrossNecklace) { if (assets.cross_necklace) { push(); drawingContext.imageSmoothingEnabled = false; image(assets.cross_necklace, cx - 24, cy - 24, 48, 48); pop(); } }
  }
  if (!questState.nightmareDefeated) {
    const mPos = findTilePos("M", BASE_DUNGEON_MAP);
    if (mPos) { const mx = offsetX + mPos.x * TILE_SIZE, my = offsetY + mPos.y * TILE_SIZE; if (assets.lily_nightmare && assets.lily_nightmare.width && assets.lily_nightmare.height) { const h = TILE_SIZE * 1.85, w = h * (assets.lily_nightmare.width / assets.lily_nightmare.height); image(assets.lily_nightmare, mx - w * 0.5, my - h * 0.62, w, h); } }
  }
  drawPlayer2DSprite(offsetX, offsetY);
  if (questState.priestPepDialogActive) drawSpeakerAndGlassBox(dt, { speaker: "priest", label: "神父", text: questState.priestPepDialogText }, "點擊或按 Space 繼續");
  else if (questState.lockedDialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: questState.lockedDialogText }, "點擊或按 Space 繼續");
  else if (questState.altarDialogActive) drawSpeakerAndGlassBox(dt, questState.altarDialogLines[questState.altarDialogIdx], "點擊或按 Space 繼續");
  else if (questState.crossDialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: questState.crossDialogText }, "十字架項鍊已放入背包｜點擊或按 Space 繼續");
  else if (questState.prePickupDialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: questState.prePickupDialogText }, "按 Space 或點擊繼續");
  else if (questState.statusTimer > 0 && questState.statusMsg) { noStroke(); fill(18, 20, 30, 225); rect(width * 0.5 - 310, 24, 620, 44, 10); fill(245, 240, 255); textSize(16); textAlign(CENTER, CENTER); text(questState.statusMsg, width * 0.5, 46); textAlign(LEFT, BASELINE); }
  drawBottomHint(`WASD/方向鍵走動｜B 背包(${inventory.length})｜R 重設｜Esc 設定`);
}

function drawSpeechBubble(cx, cy, label) {
  const bob = sin(millis() * 0.006) * 3;
  push();
  textSize(14);
  const bw = max(62, textWidth(label) + 24), bh = 28, bx = cx - bw * 0.5, by = cy - 42 + bob;
  noStroke(); fill(248, 246, 255, 244); rect(bx, by, bw, bh, 11); triangle(cx - 6, by + bh, cx + 6, by + bh, cx, by + bh + 8);
  stroke(72, 66, 94, 180); noFill(); rect(bx, by, bw, bh, 11); noStroke(); fill(24, 22, 34); textAlign(CENTER, CENTER); text(label, cx, by + bh * 0.5 + 1);
  pop();
}
function drawPewLarge(img, tx, ty, mirror = false) {
  if (!img || !img.width || !img.height) return;
  const w = TILE_SIZE * 1.48, h = w * (img.height / img.width), clampedH = min(h, TILE_SIZE * 1.15), finalW = clampedH * (img.width / img.height);
  push(); blendMode(BLEND); drawingContext.imageSmoothingEnabled = false; translate(tx + TILE_SIZE * 0.5, ty + TILE_SIZE * 0.55); if (mirror) scale(-1, 1); image(img, -finalW * 0.5, -clampedH * 0.5, finalW, clampedH); pop();
}

function drawNextRoom(dt) {
  updateDungeon2D(dt, ROOM2_MAP);
  const rows = ROOM2_MAP.length, cols = ROOM2_MAP[0].length, offsetX = (width - cols * TILE_SIZE) * 0.5, offsetY = (height - rows * TILE_SIZE) * 0.5 - 12;
  background(12, 13, 18);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = offsetX + c * TILE_SIZE, ty = offsetY + r * TILE_SIZE;
      image(blackStoneFloorTile, tx, ty, TILE_SIZE, TILE_SIZE);
      const ch = getMapChar(r, c, ROOM2_MAP);
      const isSparsePillar = ROOM2_MAP[r][c] === "#" && (r === 0 || r === rows - 1) && (c === 0 || c === 2 || c === 8 || c === cols - 1);
      if (isSparsePillar) { const pillarImg = assets.pillar_sprite || assets.pillar_sprite_alt; if (pillarImg && pillarImg.width) { const drawH = TILE_SIZE * 1.48, drawW = min(TILE_SIZE * 1.05, drawH * (pillarImg.width / pillarImg.height)); image(pillarImg, tx + (TILE_SIZE - drawW) * 0.5, ty + TILE_SIZE - drawH, drawW, drawH); } }
      else if (ch === "O" && ROOM2_MAP[r][c] === "O") { const doorOpenImg = assets.door_open || assets.portal_open; if (doorOpenImg) image(doorOpenImg, tx, ty - TILE_SIZE * 0.25, TILE_SIZE, TILE_SIZE * 1.25); }
      else if (ROOM2_MAP[r][c] === "E") { const rightDoorImg = nunCrossQuest.rightDoorOpen ? (assets.door_open || assets.portal_open) : assets.door_closed; if (rightDoorImg) image(rightDoorImg, tx, ty - TILE_SIZE * 0.25, TILE_SIZE, TILE_SIZE * 1.25); }
      else if (ROOM2_MAP[r][c] === "D") { const bottomImg = nunCrossQuest.bottomDoorUnlocked ? (assets.door_open || assets.portal_open) : assets.door_closed; if (bottomImg) image(bottomImg, tx, ty - TILE_SIZE * 0.25, TILE_SIZE, TILE_SIZE * 1.25); }
      else if (ch === "L") drawPewLarge(assets.pew_front, tx, ty, true);
      else if (ch === "R") drawPewLarge(assets.pew_front, tx, ty, false);
      else if (ch === "b") drawPewLarge(assets.pew_back, tx, ty, false);
    }
  }
  if (nunCrossQuest.castlePortalSpawned) {
    const px = offsetX + 5.5 * TILE_SIZE, py = offsetY + 4.5 * TILE_SIZE, portalImg = assets.magic_circle || assets.portal_open;
    push(); translate(px, py); imageMode(CENTER); if (portalImg && portalImg.width) { rotate(millis() * 0.00018); image(portalImg, 0, 0, TILE_SIZE * 1.85, TILE_SIZE * 1.85); } pop();
  }
  const altarPos = findTilePos("P", ROOM2_MAP);
  if (altarPos) {
    const ax = offsetX + (altarPos.c - 1) * TILE_SIZE, ay = offsetY + (altarPos.r - 0.65) * TILE_SIZE, aw = TILE_SIZE * 3.0, ah = TILE_SIZE * 2.15;
    if (assets.temple_altar) { push(); drawingContext.imageSmoothingEnabled = false; image(assets.temple_altar, ax, ay, aw, ah); pop(); }
    if (assets.goddess_statue && assets.goddess_statue.width) { const gh = TILE_SIZE * 2.05, gw = gh * (assets.goddess_statue.width / assets.goddess_statue.height); push(); drawingContext.imageSmoothingEnabled = false; image(assets.goddess_statue, offsetX + altarPos.x * TILE_SIZE - gw * 0.5, ay - TILE_SIZE * 0.48, gw, gh); pop(); }
  }
  const nx = offsetX + nun2D.x * TILE_SIZE, ny = offsetY + nun2D.y * TILE_SIZE;
  const nunImg = questState.nunFacingFront ? (assets.nun_2d_front || assets.nun_2d_back || assets.priest_2d) : (assets.nun_2d_back || assets.nun_2d_front || assets.priest_2d);
  if (nunImg && nunImg.width) { const nh = TILE_SIZE * 1.32, nw = nh * (nunImg.width / nunImg.height); push(); drawingContext.imageSmoothingEnabled = false; image(nunImg, nx - nw * 0.5, ny - nh * 0.72, nw, nh); pop(); }
  if (!questState.nunBlessingDone) drawSpeechBubble(nx, ny - TILE_SIZE * 0.65, "嗚…");
  drawPlayer2DSprite(offsetX, offsetY);
  if (nunCrossQuest.menuActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: "要跟修女說什麼呢？" }, "點擊框內選項或按 1 / 2", ["這是神父的十字架嗎？", "隨便閒聊"], { useLilyBackdrop: true });
  else if (questState.nunChoiceActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: "（該怎麼做……）" }, "點擊框內選項或按 1 / 2", ["我能做些什麼嗎？", "離開探索其他地方"], { useLilyBackdrop: true });
  else if (questState.nunDialogActive) drawSpeakerAndGlassBox(dt, questState.nunDialogLines[questState.nunDialogIdx], "點擊或按 Space 繼續對話", null, { useLilyBackdrop: true });
  else if (questState.lockedDialogActive) drawSpeakerAndGlassBox(dt, { speaker: "player", label: null, text: questState.lockedDialogText }, "點擊或按 Space 繼續");
  else if (questState.statusTimer > 0 && questState.statusMsg) { noStroke(); fill(18, 20, 30, 225); rect(width * 0.5 - 310, 24, 620, 44, 10); fill(245, 240, 255); textSize(16); textAlign(CENTER, CENTER); text(questState.statusMsg, width * 0.5, 46); textAlign(LEFT, BASELINE); }
  drawBottomHint(`第二關：神殿廳堂｜靠近修女/女神像按 A｜B 背包(${inventory.length})`);
}

function getBagModalRect() {
  const mw = min(width - 64, 680), mh = min(height - 64, 520), mx = (width - mw) * 0.5, my = (height - mh) * 0.5;
  const listTop = my + 94, descH = 104, descY = my + mh - descH - 68, listH = max(120, descY - listTop - 12);
  return { mx, my, mw, mh, listX: mx + 24, listY: listTop, listW: mw - 48, listH, descX: mx + 24, descY, descW: mw - 48, descH };
}

function drawBagModal() {
  const { mx, my, mw, mh, listX, listY, listW, listH, descX, descY, descW, descH } = getBagModalRect();
  noStroke(); fill(14, 15, 24, 252); rect(mx, my, mw, mh, 18); stroke(226, 214, 246, 175); noFill(); rect(mx, my, mw, mh, 18);
  noStroke(); fill(248, 242, 255); textSize(24); text("背包", mx + 24, my + 44);
  textSize(14); fill(nunCrossQuest.awaitingBagCrossPick ? color(255, 224, 185) : color(196, 190, 214));
  text(nunCrossQuest.awaitingBagCrossPick ? "請點擊「十字架項鍊」拿給修女看" : `目前鈴幣：${coinCount}｜滾輪捲動項目｜按 B 或點「關閉」收起`, mx + 24, my + 72);
  fill(20, 21, 32, 245); rect(listX, listY, listW, listH, 12); stroke(95, 90, 120, 120); noFill(); rect(listX, listY, listW, listH, 12);
  const itemH = 74, gap = 10, totalContentH = inventory.length * (itemH + gap);
  bagScroll.maxOffset = max(0, totalContentH - listH); bagScroll.offset = constrain(bagScroll.offset, 0, bagScroll.maxOffset);
  let activeNoteRect = null;
  const ctx = drawingContext; ctx.save(); ctx.beginPath(); ctx.rect(listX + 2, listY + 2, listW - 4, listH - 4); ctx.clip();
  if (inventory.length === 0) { noStroke(); fill(215, 210, 228); textSize(17); text("目前背包裡還沒有道具。", listX + 20, listY + 38); }
  else {
    inventory.forEach((item, idx) => {
      const ix = listX + 10, iy = listY + 8 + idx * (itemH + gap) - bagScroll.offset, iw = listW - (bagScroll.maxOffset > 0 ? 28 : 20);
      if (iy + itemH < listY || iy > listY + listH) return;
      const isSelected = selectedBagItem && selectedBagItem.id === item.id, hovered = mouseX >= ix && mouseX <= ix + iw && mouseY >= iy && mouseY <= iy + itemH;
      noStroke(); fill(isSelected ? color(72, 64, 102, 248) : hovered ? color(44, 46, 66, 240) : color(30, 32, 46, 235)); rect(ix, iy, iw, itemH, 10);
      if (item.id === "mystery_note") activeNoteRect = { x: ix + 10, y: iy + 11, w: 52, h: 52 };
      else {
        const iconMap = { lily_branch: assets.lily_branch, cross_necklace: assets.cross_necklace, candelabra: assets.candelabra, cathedral_key: assets.cathedral_key_icon || assets.door_open, break_curse_pendant: assets.break_curse_pendant || assets.cross_necklace, angel_feather: assets.angel_feather, glass_shard: assets.glass_shard, dungeon_key: assets.dungeon_key_icon || assets.cathedral_key_icon, amulet: assets.amulet_icon || assets.break_curse_pendant, black_rabbit: assets.black_rabbit };
        const icon = iconMap[item.id];
        if (icon && icon.width) { drawingContext.imageSmoothingEnabled = false; image(icon, ix + 10, iy + 11, 52, 52); }
      }
      noStroke(); fill(252, 248, 255); textSize(17); text(item.name, ix + 74, iy + 29);
      fill(205, 200, 224); textSize(13); text(wrapCJKText(item.desc || "", iw - 88, 13).slice(0, 2).join("\n"), ix + 74, iy + 48);
    });
  }
  ctx.restore();
  if (bagScroll.maxOffset > 0) {
    const trackX = listX + listW - 12, trackY = listY + 8, trackH = listH - 16, thumbH = max(36, trackH * (listH / (totalContentH + listH))), thumbY = trackY + (trackH - thumbH) * (bagScroll.offset / bagScroll.maxOffset);
    noStroke(); fill(70, 72, 92, 160); rect(trackX, trackY, 6, trackH, 3); fill(225, 212, 245, 220); rect(trackX, thumbY, 6, thumbH, 3);
  }
  noStroke(); fill(22, 20, 34, 252); rect(descX, descY, descW, descH, 12); stroke(224, 206, 246, 170); noFill(); rect(descX, descY, descW, descH, 12);
  ctx.save(); ctx.beginPath(); ctx.rect(descX + 12, descY + 8, descW - 24, descH - 16); ctx.clip(); noStroke();
  if (selectedBagItem) {
    fill(244, 232, 255); textSize(16); text(selectedBagItem.name, descX + 16, descY + 30);
    fill(222, 218, 236); textSize(14);
    const fullText = selectedBagItem.noteContent ? `${selectedBagItem.desc}｜${selectedBagItem.noteContent}` : (selectedBagItem.desc || "");
    wrapCJKText(fullText, descW - 110, 14).slice(0, 3).forEach((ln, i) => text(ln, descX + 16, descY + 54 + i * 20));
    if (selectedBagItem.id === "mystery_note") activeNoteRect = { x: descX + descW - 78, y: descY + 18, w: 60, h: 60 };
  } else { fill(185, 180, 205); textSize(15); text("點擊上方任一物品查看完整說明。", descX + 16, descY + 42); }
  ctx.restore();
  syncNoteGifDom(activeNoteRect, activeNoteRect ? `note_${activeNoteRect.x}_${activeNoteRect.y}` : null);
  const btn = { x: mx + mw - 140, y: my + mh - 54, w: 116, h: 40 }, hovered = mouseX >= btn.x && mouseX <= btn.x + btn.w && mouseY >= btn.y && mouseY <= btn.y + btn.h;
  noStroke(); fill(hovered ? color(236, 204, 232) : color(52, 54, 74)); rect(btn.x, btn.y, btn.w, btn.h, 10);
  fill(hovered ? color(20, 16, 26) : color(248, 245, 255)); textSize(16); textAlign(CENTER, CENTER); text("關閉", btn.x + btn.w * 0.5, btn.y + btn.h * 0.5); textAlign(LEFT, BASELINE);
}

function mouseWheel(event) { if (activeModal === "BAG") { bagScroll.offset = constrain(bagScroll.offset + event.deltaY * 0.65, 0, bagScroll.maxOffset); return false; } }

function mousePressed() {
  unlockAudioOnGesture();
  if (activeObtainPopup) { advanceObtainPopup(); return; }
  if (nunCrossQuest.chapterIntroActive) { finishChapterOneTransition(false); return; }
  if (nunCrossQuest.castleIntroActive) { if (nunCrossQuest.castleIntroStage === "TITLE") { nunCrossQuest.castleIntroStage = "HALL"; nunCrossQuest.castleIntroTimer = 0; } else finishChapterTwoTransition(); return; }
  if (candleAnimActive) { candleAnimActive = false; hideCandleDomMedia(); setStatusMsg("聖壇上的燭火已亮起，像是替你記下了誓言。回神殿找修女吧。", 4.2); return; }
  if (castleState.portraitInspectActive) { castleState.portraitInspectActive = false; return; }
  if (noteInspectState.active) {
    const btn = getNoteInspectCloseBtnRect();
    if (mouseX >= btn.x && mouseX <= btn.x + btn.w && mouseY >= btn.y && mouseY <= btn.y + btn.h) { closeMysteryNoteInspectToBag(); return; }
    if (noteInspectState.step === "NOTE" || noteInspectState.step === "GLITCH") advanceNoteInspectStep(); return;
  }
  if (activeModal === "BAG") {
    const r = getBagModalRect(), itemH = 74, gap = 10;
    if (mouseX >= r.listX && mouseX <= r.listX + r.listW && mouseY >= r.listY && mouseY <= r.listY + r.listH) {
      for (let idx = 0; idx < inventory.length; idx++) {
        const iy = r.listY + 8 + idx * (itemH + gap) - bagScroll.offset;
        if (mouseY >= iy && mouseY <= iy + itemH) {
          const item = inventory[idx];
          if (item.id === "mystery_note") { openMysteryNoteInspect(item, false); return; }
          selectedBagItem = item; playClickTone(620, 0.08, "sine", 0.05);
          if (nunCrossQuest.awaitingBagCrossPick && item.id === "cross_necklace") {
            nunCrossQuest.awaitingBagCrossPick = false; activeModal = null; hideNoteGifDom(); syncDOMVisibility();
            questState.nunDialogLines = [{ speaker: "nun", label: "修女", text: "這是神父的……！沒想到你真的帶著它。" }, { speaker: "nun", label: "修女", text: "我把十字架還給你，拜託你找到神父——也許你在女神面前能聽見不同的聲音。" }];
            questState.nunDialogIdx = 0; questState.nunDialogActive = true; nunCrossQuest.returnedCrossDone = true; playPrologueChimeSFX();
          }
          return;
        }
      }
    }
    const btn = { x: r.mx + r.mw - 140, y: r.my + r.mh - 54, w: 116, h: 40 };
    if (mouseX >= btn.x && mouseX <= btn.x + btn.w && mouseY >= btn.y && mouseY <= btn.y + btn.h) { activeModal = null; selectedBagItem = null; nunCrossQuest.awaitingBagCrossPick = false; hideNoteGifDom(); syncDOMVisibility(); }
    return;
  }
  if (activeModal) return;
  if (phase === "TITLE") {
    const btnX = 68, btnW = 240, btnH = 54, gap = 18, startY = height * 0.52;
    if (mouseX >= btnX && mouseX <= btnX + btnW) {
      if (mouseY >= startY && mouseY <= startY + btnH) startWakeIntro();
      else if (mouseY >= startY + btnH + gap && mouseY <= startY + btnH * 2 + gap) { activeModal = "HELP"; syncDOMVisibility(); }
      else if (mouseY >= startY + (btnH + gap) * 2 && mouseY <= startY + btnH * 3 + gap * 2) { activeModal = "SETTINGS"; syncDOMVisibility(); }
    }
  } else if (phase === "PRIEST_DIALOG") advancePriestDialog();
  else if (phase === "INTRO_STORY") advanceIntroStory();
  else if (phase === "GAME_READY") advanceGameDialogue();
  else if (phase === "BAD_END_CARD") handleBadEndCardClick();
  else if (phase === "GOOD_END_CARD") handleGoodEndCardClick();
  else if (phase === "LILY_QUIZ") {
    if (quizState.wrongAnimActive) { finishWrongAnimation(); return; }
    if (quizState.doomedDialogActive) { confirmDoomedDialog(); return; }
    if (quizState.defeatDialogActive) { advanceDefeatDialog(); return; }
    const boxW = min(width - 80, 780), boxH = 275, boxX = (width - boxW) * 0.5, boxY = height - boxH - 64;
    for (let i = 0; i < 3; i++) { const oy = boxY + 76 + i * 54; if (mouseX >= boxX + 28 && mouseX <= boxX + boxW - 28 && mouseY >= oy && mouseY <= oy + 44) { answerLilyQuiz(i); break; } }
  } else if (phase === "DUNGEON_2D") {
    if (questState.priestPepDialogActive) { questState.priestPepDialogActive = false; return; }
    if (questState.lockedDialogActive) { questState.lockedDialogActive = false; return; }
    if (questState.altarDialogActive) { advanceAltarDialog(); return; }
    if (questState.crossDialogActive) { questState.crossDialogActive = false; return; }
    if (questState.prePickupDialogActive) { questState.prePickupDialogActive = false; return; }
    if (isNearTile("R", 1.85, BASE_DUNGEON_MAP)) { if (questState.pathOpened) enterNextRoom(); else showLockedDoorDialog("這扇門好像鎖死了……先去挑戰鈴蘭夢魔吧。"); }
  } else if (phase === "NEXT_ROOM") {
    if (nunCrossQuest.menuActive) { const rects = getChoiceRects(2); if (mouseX >= rects[0].x && mouseX <= rects[0].x + rects[0].w && mouseY >= rects[0].y && mouseY <= rects[0].y + rects[0].h) chooseNunCrossOrChat(0); else if (mouseX >= rects[1].x && mouseX <= rects[1].x + rects[1].w && mouseY >= rects[1].y && mouseY <= rects[1].y + rects[1].h) chooseNunCrossOrChat(1); return; }
    if (questState.nunChoiceActive) { const rects = getChoiceRects(2); if (mouseX >= rects[0].x && mouseX <= rects[0].x + rects[0].w && mouseY >= rects[0].y && mouseY <= rects[0].y + rects[0].h) chooseNunOption(0); else if (mouseX >= rects[1].x && mouseX <= rects[1].x + rects[1].w && mouseY >= rects[1].y && mouseY <= rects[1].y + rects[1].h) chooseNunOption(1); return; }
    if (questState.nunDialogActive) { advanceNunDialog(); return; }
    if (questState.lockedDialogActive) { questState.lockedDialogActive = false; return; }
    if (isNearTile("O", 1.85, ROOM2_MAP)) returnToFirstRoom();
  } else if (phase === "MIRROR_CORRIDOR") {
    if (mirrorState.cutsceneActive) { startMirrorQuizAfterCutscene(); return; }
    if (mirrorState.doomedDialogActive) { mirrorState.doomedDialogActive = false; showAllWrongMedia(); return; }
    if (mirrorState.wrongAnimActive) { finishMirrorWrongAnimation(); return; }
    if (mirrorState.angelRescueActive) { mirrorState.angelRescueActive = false; return; }
    if (mirrorState.eulogyActive) { advanceMirrorEulogy(); return; }
    if (mirrorState.dialogActive) { advanceMirrorDialog(); return; }
    if (mirrorState.quizActive) { const rects = getChoiceRects(3); for (let i = 0; i < rects.length; i++) { const r = rects[i]; if (mouseX >= r.x && mouseX <= r.x + r.w && mouseY >= r.y && mouseY <= r.y + r.h) { answerMirrorQuiz(i); return; } } }
  } else if (phase === "CASTLE_HALL") {
    if (castleState.dialogActive) { castleState.dialogActive = false; if (castleState.pendingKeyAfterDialog) { castleState.pendingKeyAfterDialog = false; enqueueObtain({ id: "dungeon_key", name: "地牢鑰匙", desc: "藏在皇后肖像後方的消耗品鑰匙，使用後會從背包消失。", type: "item", assetKey: "dungeon_key_icon" }); } return; }
    if (questState.lockedDialogActive) { questState.lockedDialogActive = false; return; }
  } else if (phase === "DUNGEON_CELL") {
    if (dungeonCellState.introActive) { dungeonCellState.introActive = false; return; }
    if (dungeonCellState.dialogActive) { dungeonCellState.dialogActive = false; return; }
    if (dungeonCellState.coffinStage === "DEMON_INTRO" || dungeonCellState.coffinStage === "DEMON_FEATHER_LAUGH" ||
        dungeonCellState.coffinStage === "DEMON_ANGRY" || dungeonCellState.coffinStage === "ANGEL_TALK" ||
        dungeonCellState.coffinStage === "DOOMED" || dungeonCellState.coffinStage === "WRONG_ANIM") { advanceCoffinStage(); return; }
    if (dungeonCellState.coffinStage === "INITIAL_CHOICE") {
      const rects = getChoiceRects(2);
      if (mouseX >= rects[0].x && mouseX <= rects[0].x + rects[0].w && mouseY >= rects[0].y && mouseY <= rects[0].y + rects[0].h) chooseCoffinInitial(0);
      else if (mouseX >= rects[1].x && mouseX <= rects[1].x + rects[1].w && mouseY >= rects[1].y && mouseY <= rects[1].y + rects[1].h) chooseCoffinInitial(1);
      return;
    }
    if (dungeonCellState.coffinStage === "DEMON_WISH") {
      const rects = getChoiceRects(2);
      if (mouseX >= rects[0].x && mouseX <= rects[0].x + rects[0].w && mouseY >= rects[0].y && mouseY <= rects[0].y + rects[0].h) chooseCoffinWish(0);
      else if (mouseX >= rects[1].x && mouseX <= rects[1].x + rects[1].w && mouseY >= rects[1].y && mouseY <= rects[1].y + rects[1].h) chooseCoffinWish(1);
      return;
    }
    if (dungeonCellState.coffinStage === "ANGEL_WISH") {
      const rects = getChoiceRects(2);
      if (mouseX >= rects[0].x && mouseX <= rects[0].x + rects[0].w && mouseY >= rects[0].y && mouseY <= rects[0].y + rects[0].h) chooseAngelWish(0);
      else if (mouseX >= rects[1].x && mouseX <= rects[1].x + rects[1].w && mouseY >= rects[1].y && mouseY <= rects[1].y + rects[1].h) chooseAngelWish(1);
      return;
    }
    if (dungeonCellState.coffinStage === "QUIZ") {
      const boxW = min(width - 80, 780), boxH = 275, boxX = (width - boxW) * 0.5, boxY = height - boxH - 64;
      for (let i = 0; i < 3; i++) {
        const oy = boxY + 76 + i * 54;
        if (mouseX >= boxX + 28 && mouseX <= boxX + boxW - 28 && mouseY >= oy && mouseY <= oy + 44) { answerCoffinQuiz(i); break; }
      }
      return;
    }
  } else if (phase === "DINING_ROOM") {
    if (diningState.introDialogActive) { diningState.introDialogActive = false; return; }
    if (diningState.dialogActive) { advanceDiningDialog(); return; }
    if (diningState.epilogueDialogActive) { diningState.epilogueDialogActive = false; enqueueObtain({ id: "prince_thanks_coins", name: "鈴幣", desc: "王子道謝時留下的微光鈴幣。", type: "coin", amount: 200, assetKey: "coin_icon" }); return; }
  } else if (phase === "PRINCE_ROOM") {
    if (princeRoomState.dialogActive) { princeRoomState.dialogActive = false; return; }
    const rows = PRINCE_ROOM_MAP.length, cols = PRINCE_ROOM_MAP[0].length, ox = (width - cols * TILE_SIZE) * 0.5, oy = (height - rows * TILE_SIZE) * 0.5 - 8;
    const bottomRect = getDoorArrowBadgeRect(ox + PRINCE_DOOR_POS.bottom.x * TILE_SIZE, oy + PRINCE_DOOR_POS.bottom.y * TILE_SIZE, "down", "貝拉公主的房間");
    const rightRect = getDoorArrowBadgeRect(ox + PRINCE_DOOR_POS.right.x * TILE_SIZE, oy + PRINCE_DOOR_POS.right.y * TILE_SIZE, "right", "餐廳");
    if (isPointInRect(mouseX, mouseY, bottomRect)) { enterBellaRoom(); return; }
    if (isPointInRect(mouseX, mouseY, rightRect)) { returnToDiningFromPrinceRoom(); return; }
  } else if (phase === "BELLA_ROOM") {
    if (bellaRoomState.dialogActive) { bellaRoomState.dialogActive = false; return; }
    const rows = BELLA_ROOM_MAP.length, cols = BELLA_ROOM_MAP[0].length, ox = (width - cols * TILE_SIZE) * 0.5, oy = (height - rows * TILE_SIZE) * 0.5 - 8;
    const bottomRect = getDoorArrowBadgeRect(ox + BELLA_DOOR_POS.bottom.x * TILE_SIZE, oy + BELLA_DOOR_POS.bottom.y * TILE_SIZE, "down", "王子的房間");
    if (isPointInRect(mouseX, mouseY, bottomRect)) {
      fadeAlpha = 255; phase = "PRINCE_ROOM";
      player2D.x = PRINCE_DOOR_POS.bottom.x; player2D.y = PRINCE_DOOR_POS.bottom.y - 0.9; player2D.facing = "up";
      playSFX("door_open", playCathedralDoorSFX); setStatusMsg("回到王子的房間。", 2.8); return;
    }
  }
}

function keyPressed() {
  unlockAudioOnGesture();
  if (activeObtainPopup && (key === " " || keyCode === ENTER)) { advanceObtainPopup(); return; }
  if (nunCrossQuest.chapterIntroActive && (key === " " || keyCode === ENTER)) { finishChapterOneTransition(false); return; }
  if (nunCrossQuest.castleIntroActive && (key === " " || keyCode === ENTER)) { if (nunCrossQuest.castleIntroStage === "TITLE") { nunCrossQuest.castleIntroStage = "HALL"; nunCrossQuest.castleIntroTimer = 0; } else finishChapterTwoTransition(); return; }
  if (candleAnimActive && (key === " " || keyCode === ENTER)) { candleAnimActive = false; hideCandleDomMedia(); setStatusMsg("聖壇上的燭火已亮起，像是替你記下了誓言。回神殿找修女吧。", 4.2); return; }
  if (castleState.portraitInspectActive) { if (key === "x" || key === "X" || key === " " || keyCode === ENTER || keyCode === ESCAPE) castleState.portraitInspectActive = false; return; }
  if (noteInspectState.active) {
    if (keyCode === ESCAPE) { closeMysteryNoteInspectToBag(); return; }
    if ((key === " " || keyCode === ENTER) && (noteInspectState.step === "NOTE" || noteInspectState.step === "GLITCH")) advanceNoteInspectStep();
    return;
  }
  if (key === "b" || key === "B") { if (isGamePlayPhase(phase)) { if (activeModal === "BAG") { activeModal = null; selectedBagItem = null; nunCrossQuest.awaitingBagCrossPick = false; hideNoteGifDom(); } else { bagScroll.offset = 0; activeModal = "BAG"; } syncDOMVisibility(); return; } }
  if (keyCode === ESCAPE && activeModal) { activeModal = null; selectedBagItem = null; nunCrossQuest.awaitingBagCrossPick = false; hideNoteGifDom(); syncDOMVisibility(); return; }
  if (activeModal || phase === "PROFILE_SETUP") return;

  if (phase === "WAKE_INTRO" && key === " ") introTimer = 4.9;
  else if (phase === "PRIEST_DIALOG" && (key === " " || keyCode === ENTER)) advancePriestDialog();
  else if (phase === "INTRO_STORY" && (key === " " || keyCode === ENTER)) advanceIntroStory();
  else if (phase === "GAME_READY" && (key === " " || keyCode === ENTER)) advanceGameDialogue();
  else if (phase === "BAD_END_CARD" && (key === " " || keyCode === ENTER)) handleBadEndCardClick();
  else if (phase === "GOOD_END_CARD" && (key === " " || keyCode === ENTER)) handleGoodEndCardClick();
  else if (phase === "LILY_QUIZ") {
    if (quizState.wrongAnimActive && (key === " " || keyCode === ENTER)) { finishWrongAnimation(); return; }
    if (quizState.doomedDialogActive && (key === " " || keyCode === ENTER)) { confirmDoomedDialog(); return; }
    if (quizState.defeatDialogActive && (key === " " || keyCode === ENTER)) advanceDefeatDialog();
    else if (key === "1") answerLilyQuiz(0); else if (key === "2") answerLilyQuiz(1); else if (key === "3") answerLilyQuiz(2);
  } else if (phase === "DUNGEON_2D") {
    if (questState.priestPepDialogActive && (key === " " || keyCode === ENTER)) { questState.priestPepDialogActive = false; return; }
    if (questState.lockedDialogActive && (key === " " || keyCode === ENTER)) { questState.lockedDialogActive = false; return; }
    if (questState.altarDialogActive && (key === " " || keyCode === ENTER)) { advanceAltarDialog(); return; }
    if (questState.crossDialogActive && (key === " " || keyCode === ENTER)) { questState.crossDialogActive = false; return; }
    if (questState.prePickupDialogActive && (key === " " || keyCode === ENTER)) { questState.prePickupDialogActive = false; return; }
    if (keyCode === ENTER && isNearTile("R", 1.85, BASE_DUNGEON_MAP)) { if (questState.pathOpened) enterNextRoom(); else showLockedDoorDialog("這扇門好像鎖死了……先去挑戰鈴蘭夢魔吧。"); return; }
    if (key === "a" || key === "A") {
      if (questState.hasCandelabra && !questState.altarCandleLit && isNearTile("A", 1.9, BASE_DUNGEON_MAP)) { placeCandelabraOnFirstAltar(); return; }
      if (!questState.nightmareDefeated && isNearTile("C", 1.85, BASE_DUNGEON_MAP)) { questState.priestPepDialogText = pickRandomPriestPepLine(); questState.priestPepDialogActive = true; playPriestEchoSFX(); return; }
      if (questState.crossDropped && !questState.hasCrossNecklace && isNearTile("C", 1.75, BASE_DUNGEON_MAP)) { questState.hasCrossNecklace = true; addInventoryItem({ id: "cross_necklace", name: "十字架項鍊", desc: "神父消失後留下的銀色十字架項鍊。" }); playSFX("pickup", () => playClickTone(640, 0.14, "sine", 0.06)); questState.crossDialogActive = true; return; }
    }
    if (key === "r" || key === "R") { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } else if (keyCode === ESCAPE) { activeModal = "SETTINGS"; syncDOMVisibility(); }
  } else if (phase === "NEXT_ROOM") {
    if (nunCrossQuest.menuActive) { if (key === "1") chooseNunCrossOrChat(0); else if (key === "2") chooseNunCrossOrChat(1); return; }
    if (questState.nunChoiceActive) { if (key === "1") chooseNunOption(0); else if (key === "2") chooseNunOption(1); return; }
    if (questState.nunDialogActive && (key === " " || keyCode === ENTER)) { advanceNunDialog(); return; }
    if (questState.lockedDialogActive && (key === " " || keyCode === ENTER)) { questState.lockedDialogActive = false; return; }
    if (key === "a" || key === "A") {
      if (isNearNun(1.95)) { startNunInteraction(); return; }
      if (isNearTile("P", 2.2, ROOM2_MAP)) { triggerGoddessStatueInteraction(); return; }
      if (!nunCrossQuest.bottomDoorUnlocked && isNearTile("D", 1.95, ROOM2_MAP)) { if (inventory.some((x) => x.id === "cathedral_key")) { removeInventoryItem("cathedral_key"); nunCrossQuest.bottomDoorUnlocked = true; playSFX("door_open", playCathedralDoorSFX); setStatusMsg("以教堂大門鑰匙解鎖了下方大門（鑰匙已消耗）。", 3.5); } else showLockedDoorDialog("下方大門鎖死了，似乎需要教堂大門鑰匙。"); return; }
    }
    if (keyCode === ENTER) {
      if (nunCrossQuest.castlePortalSpawned && Math.hypot(player2D.x - 5.5, player2D.y - 4.5) <= 1.9) { startChapterTwoTransition(); return; }
      if (isNearTile("O", 1.85, ROOM2_MAP)) { returnToFirstRoom(); return; }
      if (isNearTile("E", 2.0, ROOM2_MAP)) { if (nunCrossQuest.rightDoorOpen) startChapterOneTransition(); else showLockedDoorDialog("好像鎖死了……這扇門目前打不開。"); return; }
      if (isNearTile("D", 1.95, ROOM2_MAP)) { if (nunCrossQuest.bottomDoorUnlocked) setStatusMsg("下方大門已開啟。", 2.5); else if (inventory.some((x) => x.id === "cathedral_key")) { removeInventoryItem("cathedral_key"); nunCrossQuest.bottomDoorUnlocked = true; playSFX("door_open", playCathedralDoorSFX); setStatusMsg("以教堂大門鑰匙解鎖了下方大門（鑰匙已消耗）。", 3.5); } else showLockedDoorDialog("好像鎖死了……這扇門目前打不開。"); return; }
    }
    if (key === "r" || key === "R") { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } else if (keyCode === ESCAPE) { activeModal = "SETTINGS"; syncDOMVisibility(); }
  } else if (phase === "MIRROR_CORRIDOR") {
    if (mirrorState.cutsceneActive && (key === " " || keyCode === ENTER)) { startMirrorQuizAfterCutscene(); return; }
    if (mirrorState.doomedDialogActive && (key === " " || keyCode === ENTER)) { mirrorState.doomedDialogActive = false; showAllWrongMedia(); return; }
    if (mirrorState.wrongAnimActive && (key === " " || keyCode === ENTER)) { finishMirrorWrongAnimation(); return; }
    if (mirrorState.angelRescueActive && (key === " " || keyCode === ENTER)) { mirrorState.angelRescueActive = false; return; }
    if (mirrorState.eulogyActive && (key === " " || keyCode === ENTER)) { advanceMirrorEulogy(); return; }
    if (mirrorState.dialogActive && (key === " " || keyCode === ENTER)) { advanceMirrorDialog(); return; }
    if (mirrorState.quizActive) { if (key === "1") answerMirrorQuiz(0); else if (key === "2") answerMirrorQuiz(1); else if (key === "3") answerMirrorQuiz(2); return; }
    if (keyCode === ENTER && isNearTile("O", 2.0, MIRROR_CORRIDOR_MAP)) {
      if (mirrorState.shardFound && !mirrorState.angelLeftAfterShard) {
        mirrorState.angelLeftAfterShard = true;
        mirrorState.angelSpawned = false;
        if (!mirrorState.featherCollected) mirrorState.featherDropped = true;
      }
      enterNextRoom(); const ePos = findTilePos("E", ROOM2_MAP); if (ePos) { player2D.x = ePos.x - 1.1; player2D.y = ePos.y; player2D.facing = "left"; } setStatusMsg("從右側門回到神殿大廳。", 3.0); return;
    }
    if (key === "a" || key === "A") {
      if (mirrorState.angelSpawned && Math.hypot(player2D.x - mirrorState.angelX, player2D.y - mirrorState.angelY) <= 1.45) { handleMirrorAngelInteraction(); return; }
      if (!mirrorState.angelSpawned && mirrorState.featherDropped && !mirrorState.featherCollected && Math.hypot(player2D.x - mirrorState.angelX, player2D.y - mirrorState.angelY) <= 1.55) { pickupAngelFeather(); return; }
      const nearMirror = getNearbyMirrorNode(1.55);
      if (nearMirror) {
        if (!mirrorState.cleared) { openMirrorDialog([{ speaker: "player", label: null, text: "鏡面微微震動……先解決眼前的夢魔再說。" }]); return; }
        if (nearMirror.broken) { openMirrorDialog([{ speaker: "player", label: null, text: "這面鏡子已經碎掉了。" }]); return; }
        if (nearMirror.isTarget && !mirrorState.shardFound) { nearMirror.broken = true; mirrorState.shardFound = true; shakeTimer = 1.2; playClickTone(210, 0.35, "sawtooth", 0.08); enqueueObtain({ id: "glass_shard", name: "玻璃碎片", desc: "從異樣鏡面碎裂後取得的玻璃碎片，可拿去問天使或修女。", type: "item", assetKey: "glass_shard" }); return; }
        openMirrorDialog([{ speaker: "player", label: null, text: `摸了摸${nearMirror.rowHint}的鏡子……沒有特別的味道。` }]);
      }
    }
    if (key === "r" || key === "R") { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } else if (keyCode === ESCAPE) { activeModal = "SETTINGS"; syncDOMVisibility(); }
  } else if (phase === "CASTLE_HALL") {
    if (castleState.dialogActive && (key === " " || keyCode === ENTER)) { castleState.dialogActive = false; if (castleState.pendingKeyAfterDialog) { castleState.pendingKeyAfterDialog = false; enqueueObtain({ id: "dungeon_key", name: "地牢鑰匙", desc: "藏在皇后肖像後方的消耗品鑰匙，使用後會從背包消失。", type: "item", assetKey: "dungeon_key_icon" }); } return; }
    if (questState.lockedDialogActive && (key === " " || keyCode === ENTER)) { questState.lockedDialogActive = false; return; }
    if (key === "x" || key === "X") { if (isNearQueenPortrait()) { openPortraitInspect("queen"); return; } if (isNearKingPortrait()) { openPortraitInspect("king"); return; } }
    if (key === "a" || key === "A") { if (isNearQueenPortrait()) { handleCastleQueenExplore(); return; } if (isNearKingPortrait()) { handleCastleKingExplore(); return; } }
    if (keyCode === ENTER) {
      if (Math.hypot(player2D.x - 6.5, player2D.y - 6.95) <= 1.85) { fadeAlpha = 255; phase = "NEXT_ROOM"; questState.nunDialogActive = false; questState.nunChoiceActive = false; nunCrossQuest.menuActive = false; const pPos = findTilePos("P", ROOM2_MAP); player2D.x = pPos ? pPos.x : 5.5; player2D.y = pPos ? pPos.y + 1.85 : 3.4; player2D.facing = "down"; playSFX("door_open", playCathedralDoorSFX); setStatusMsg("透過傳送陣回到神殿廳堂。", 3.0); return; }
      if (Math.hypot(player2D.x - 12.2, player2D.y - 3.5) <= 2.0) { enterTreasureRoom(); return; }
      if (Math.hypot(player2D.x - 0.8, player2D.y - 3.5) <= 2.0) {
        if (castleState.leftDoorUnlocked) { enterDungeonCell(); return; }
        if (inventory.some((x) => x.id === "dungeon_key")) { removeInventoryItem("dungeon_key"); castleState.leftDoorUnlocked = true; playSFX("door_open", playCathedralDoorSFX); setStatusMsg("以地牢鑰匙解鎖了左側地牢大門（鑰匙已消耗），再按一次 Enter 進入。", 3.8); }
        else showLockedDoorDialog("左側大門鎖死了，似乎需要地牢鑰匙。");
        return;
      }
    }
    if (key === "r" || key === "R") { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } else if (keyCode === ESCAPE) { activeModal = "SETTINGS"; syncDOMVisibility(); }
  } else if (phase === "DUNGEON_CELL") {
    if (dungeonCellState.introActive && (key === " " || keyCode === ENTER)) { dungeonCellState.introActive = false; return; }
    if (dungeonCellState.dialogActive && (key === " " || keyCode === ENTER)) { dungeonCellState.dialogActive = false; return; }
    if (dungeonCellState.coffinStage === "DEMON_INTRO" || dungeonCellState.coffinStage === "DEMON_FEATHER_LAUGH" ||
        dungeonCellState.coffinStage === "DEMON_ANGRY" || dungeonCellState.coffinStage === "ANGEL_TALK" ||
        dungeonCellState.coffinStage === "DOOMED" || dungeonCellState.coffinStage === "WRONG_ANIM") {
      if (key === " " || keyCode === ENTER) advanceCoffinStage();
      return;
    }
    if (dungeonCellState.coffinStage === "INITIAL_CHOICE") {
      if (key === "1") chooseCoffinInitial(0); else if (key === "2") chooseCoffinInitial(1);
      return;
    }
    if (dungeonCellState.coffinStage === "DEMON_WISH") {
      if (key === "1") chooseCoffinWish(0); else if (key === "2") chooseCoffinWish(1);
      return;
    }
    if (dungeonCellState.coffinStage === "ANGEL_WISH") {
      if (key === "1") chooseAngelWish(0); else if (key === "2") chooseAngelWish(1);
      return;
    }
    if (dungeonCellState.coffinStage === "QUIZ") {
      if (key === "1") answerCoffinQuiz(0); else if (key === "2") answerCoffinQuiz(1); else if (key === "3") answerCoffinQuiz(2);
      return;
    }
    if (key === "a" || key === "A") { handleDungeonCellInteractA(); return; }
    if (keyCode === ENTER && Math.hypot(player2D.x - 9.5, player2D.y - 3.5) <= 2.2) {
      fadeAlpha = 255; phase = "CASTLE_HALL"; player2D.x = 1.6; player2D.y = 3.5; player2D.facing = "right";
      playSFX("door_open", playCathedralDoorSFX); setStatusMsg("回到城堡大廳。", 2.8); return;
    }
    if (key === "r" || key === "R") { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } else if (keyCode === ESCAPE) { activeModal = "SETTINGS"; syncDOMVisibility(); }
  } else if (phase === "TREASURE_ROOM") {
    if (key === "a" || key === "A") { if (Math.hypot(player2D.x - TREASURE_CHEST_POS.x, player2D.y - TREASURE_CHEST_POS.y) <= 2.2) { handleTreasureChestInteraction(); return; } }
    if (keyCode === ENTER) {
      if (Math.hypot(player2D.x - 0.5, player2D.y - 3.5) <= 2.2) { fadeAlpha = 255; phase = "CASTLE_HALL"; player2D.x = 11.4; player2D.y = 3.5; player2D.facing = "left"; playSFX("door_open", playCathedralDoorSFX); setStatusMsg("回到城堡大廳。", 2.8); return; }
      if (Math.hypot(player2D.x - TREASURE_TOP_DOOR_POS.x, player2D.y - TREASURE_TOP_DOOR_POS.y) <= 2.35) { enterDiningRoom(); return; }
      if (Math.hypot(player2D.x - TREASURE_BOTTOM_DOOR_POS.x, player2D.y - TREASURE_BOTTOM_DOOR_POS.y) <= 2.35) { finishChapterOneTransition(true); return; }
    }
    if (key === "r" || key === "R") { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } else if (keyCode === ESCAPE) { activeModal = "SETTINGS"; syncDOMVisibility(); }
  } else if (phase === "DINING_ROOM") {
    if (diningState.introDialogActive && (key === " " || keyCode === ENTER)) { diningState.introDialogActive = false; return; }
    if (diningState.dialogActive && (key === " " || keyCode === ENTER)) { advanceDiningDialog(); return; }
    if (diningState.epilogueDialogActive && (key === " " || keyCode === ENTER)) { diningState.epilogueDialogActive = false; enqueueObtain({ id: "prince_thanks_coins", name: "鈴幣", desc: "王子道謝時留下的微光鈴幣。", type: "coin", amount: 200, assetKey: "coin_icon" }); return; }
    if (key === "a" || key === "A") { handleDiningInteractA(); return; }
    if (keyCode === ENTER) {
      if (Math.hypot(player2D.x - DINING_POS.leftDoor.x, player2D.y - DINING_POS.leftDoor.y) <= 2.2) { enterPrinceRoom(); return; }
      if (Math.hypot(player2D.x - DINING_POS.bottomDoor.x, player2D.y - DINING_POS.bottomDoor.y) <= 2.3) { fadeAlpha = 255; phase = "TREASURE_ROOM"; player2D.x = TREASURE_TOP_DOOR_POS.x; player2D.y = TREASURE_TOP_DOOR_POS.y + 1.1; player2D.facing = "down"; playSFX("door_open", playCathedralDoorSFX); setStatusMsg("回到寶箱密室。", 2.8); return; }
    }
    if (key === "r" || key === "R") { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } else if (keyCode === ESCAPE) { activeModal = "SETTINGS"; syncDOMVisibility(); }
  } else if (phase === "PRINCE_ROOM") {
    if (princeRoomState.dialogActive && (key === " " || keyCode === ENTER)) { princeRoomState.dialogActive = false; return; }
    if (key === "a" || key === "A") { handlePrinceRoomInteractA(); return; }
    if (keyCode === ENTER) {
      if (Math.hypot(player2D.x - PRINCE_DOOR_POS.bottom.x, player2D.y - PRINCE_DOOR_POS.bottom.y) <= 2.0) { enterBellaRoom(); return; }
      if (Math.hypot(player2D.x - PRINCE_DOOR_POS.right.x, player2D.y - PRINCE_DOOR_POS.right.y) <= 2.0) { returnToDiningFromPrinceRoom(); return; }
    }
    if (key === "r" || key === "R") { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } else if (keyCode === ESCAPE) { activeModal = "SETTINGS"; syncDOMVisibility(); }
  } else if (phase === "BELLA_ROOM") {
    if (bellaRoomState.dialogActive && (key === " " || keyCode === ENTER)) { bellaRoomState.dialogActive = false; return; }
    if (key === "a" || key === "A") { handleBellaRoomInteractA(); return; }
    if (keyCode === ENTER && Math.hypot(player2D.x - BELLA_DOOR_POS.bottom.x, player2D.y - BELLA_DOOR_POS.bottom.y) <= 2.0) {
      fadeAlpha = 255; phase = "PRINCE_ROOM";
      player2D.x = PRINCE_DOOR_POS.bottom.x; player2D.y = PRINCE_DOOR_POS.bottom.y - 0.9; player2D.facing = "up";
      playSFX("door_open", playCathedralDoorSFX); setStatusMsg("回到王子的房間。", 2.8); return;
    }
    if (key === "r" || key === "R") { phase = "PROFILE_SETUP"; switchBGM("ambient"); syncDOMVisibility(); } else if (keyCode === ESCAPE) { activeModal = "SETTINGS"; syncDOMVisibility(); }
  }
}

function startWakeIntro() { playClickTone(520, 0.14, "sine", 0.08); introTimer = 0; phase = "WAKE_INTRO"; fadeAlpha = 255; switchBGM("ambient", 0.4); }

function drawHelpModal() {
  const { mx, my, mw, mh } = drawModalShell("遊戲說明", 560, 390);
  noStroke(); fill(232, 224, 242); textSize(17);
  [
    "1. 在標題畫面點「開始遊戲」觀看開場並與神父對話。",
    "2. 進入教堂後用 WASD / 方向鍵移動，靠近互動按 A / Enter。",
    "3. 第一關挑戰鈴蘭夢魔（三題隨機排序，答錯會有演出）。",
    "4. 過關後開門進入神殿，開啟鏡像迴廊、城堡大廳與王室房間。",
    "5. 隨時按 B 開啟背包（支援滾輪）；Esc 可開啟設定。",
  ].forEach((ln, i) => text(ln, mx + 36, my + 106 + i * 44));
}
function drawSettingsModal() {
  const { mx, my, mw } = drawModalShell("設定", 520, 360);
  noStroke(); fill(232, 224, 242); textSize(17);
  text(`背景音樂音量：${Math.round(audioSettings.bgmVolume * 100)}%`, mx + 42, my + 106);
  text(`音效音量：${Math.round(audioSettings.sfxVolume * 100)}%`, mx + 42, my + 178);
}
function drawModalShell(title, mw, mh) {
  noStroke(); fill(6, 7, 12, 175); rect(0, 0, width, height);
  const mx = (width - mw) * 0.5, my = (height - mh) * 0.5;
  fill(18, 19, 28, 242); rect(mx, my, mw, mh, 18); stroke(224, 212, 242, 160); noFill(); rect(mx, my, mw, mh, 18);
  noStroke(); fill(248, 240, 255); textSize(26); text(title, mx + 32, my + 54); return { mx, my, mw, mh };
}
function drawImageCover(key, fallbackCol) { const img = assets[key]; if (!img || !img.width || !img.height) { background(fallbackCol); return; } const s = max(width / img.width, height / img.height); image(img, (width - img.width * s) * 0.5, (height - img.height * s) * 0.5, img.width * s, img.height * s); }
function drawImageBoxImg(img, x, y, w, h, radius) { if (!img || !img.width || !img.height) return; const s = max(w / img.width, h / img.height), ctx = drawingContext; ctx.save(); ctx.beginPath(); if (typeof ctx.roundRect === "function") ctx.roundRect(x, y, w, h, radius); else ctx.rect(x, y, w, h); ctx.clip(); image(img, x + (w - img.width * s) * 0.5, y + (h - img.height * s) * 0.5, img.width * s, img.height * s); ctx.restore(); stroke(224, 212, 238, 140); noFill(); rect(x, y, w, h, radius); }
function drawBottomHint(msg) { noStroke(); fill(18, 19, 28, 185); rect(0, height - 42, width, 42); fill(222, 218, 236); textSize(14); textAlign(CENTER, CENTER); text(msg, width * 0.5, height - 21); textAlign(LEFT, BASELINE); }
function easeOutCubic(t) { return 1 - pow(1 - t, 3); }

function ensureAudioCtx() { if (!audioSettings.audioCtx && (window.AudioContext || window.webkitAudioContext)) audioSettings.audioCtx = new (window.AudioContext || window.webkitAudioContext)(); if (audioSettings.audioCtx && audioSettings.audioCtx.state === "suspended") audioSettings.audioCtx.resume().catch(() => {}); return audioSettings.audioCtx; }
function playClickTone(freq, dur, type, vol) { if (audioSettings.muted || audioSettings.sfxVolume <= 0) return; const ctx = ensureAudioCtx(); if (!ctx) return; const now = ctx.currentTime, osc = ctx.createOscillator(), gain = ctx.createGain(); osc.type = type; osc.frequency.setValueAtTime(freq, now); gain.gain.setValueAtTime(vol * audioSettings.sfxVolume, now); gain.gain.exponentialRampToValueAtTime(0.001, now + dur); osc.connect(gain); gain.connect(ctx.destination); osc.start(now); osc.stop(now + dur); }
function playCathedralDoorSFX() { playClickTone(110, 0.45, "triangle", 0.14); setTimeout(() => playClickTone(82, 0.65, "sine", 0.12), 180); }
function playPrologueChimeSFX() { [523.25, 659.25, 783.99].forEach((f, i) => setTimeout(() => playClickTone(f, 0.55, "sine", 0.06), i * 110)); }
function applyAudioVolumes() { ["ambient", "dialog"].forEach((k) => { const snd = audioSettings.tracks[k]; if (!snd || !audioSettings.loaded[k]) return; snd.setVolume(audioSettings.muted || audioSettings.currentTrack !== k ? 0 : audioSettings.bgmVolume); }); }
function switchBGM(targetKey, fadeSec = 0.8) { audioSettings.currentTrack = targetKey; ["ambient", "dialog"].forEach((k) => { const snd = audioSettings.tracks[k]; if (!snd || !audioSettings.loaded[k]) return; if (k === targetKey) { if (!snd.isPlaying()) try { snd.loop(); } catch (_) {} snd.setVolume(audioSettings.muted ? 0 : audioSettings.bgmVolume, fadeSec); } else { snd.setVolume(0, fadeSec); } }); }

function setupDOM() {
  nameInput = createInput(""); nameInput.attribute("placeholder", "例如：艾拉、諾亞..."); styleInput(nameInput);
  femaleBtn = createButton("女（女主視角）"); maleBtn = createButton("男（男主視角）");
  femaleBtn.mousePressed(() => { playerProfile.gender = "female"; styleGenderButtons(); playClickTone(640, 0.08, "sine", 0.05); });
  maleBtn.mousePressed(() => { playerProfile.gender = "male"; styleGenderButtons(); playClickTone(500, 0.08, "sine", 0.05); });
  confirmProfileBtn = createButton("確認身分，踏入教堂"); stylePrimaryDOMButton(confirmProfileBtn);
  confirmProfileBtn.mousePressed(() => { const trimmed = nameInput.value().trim(); if (!trimmed) { nameInput.style("border", "1.5px solid #e79ab6"); return; } playerProfile.name = trimmed; playClickTone(720, 0.14, "sine", 0.07); startIntroStory(); syncDOMVisibility(); });
  bgmSlider = createSlider(0, 100, audioSettings.bgmVolume * 100, 1); sfxSlider = createSlider(0, 100, audioSettings.sfxVolume * 100, 1);
  bgmSlider.input(() => { audioSettings.bgmVolume = bgmSlider.value() / 100; applyAudioVolumes(); });
  sfxSlider.input(() => { audioSettings.sfxVolume = sfxSlider.value() / 100; });
  muteBtn = createButton("靜音：關"); styleSecondaryDOMButton(muteBtn);
  muteBtn.mousePressed(() => { audioSettings.muted = !audioSettings.muted; muteBtn.html(audioSettings.muted ? "靜音：開" : "靜音：關"); applyAudioVolumes(); });
  replayIntroBtn = createButton("重看開場"); styleSecondaryDOMButton(replayIntroBtn);
  replayIntroBtn.mousePressed(() => { activeModal = null; syncDOMVisibility(); startWakeIntro(); });
  closeModalBtn = createButton("關閉"); stylePrimaryDOMButton(closeModalBtn);
  closeModalBtn.mousePressed(() => { activeModal = null; syncDOMVisibility(); });
  styleGenderButtons(); layoutDOM(); domReady = true;
}
function layoutDOM() {
  const r = getProfileCardRect(), centerX = r.formX + r.formW * 0.5, inputW = min(r.formW - 72, 340);
  nameInput.position(centerX - inputW * 0.5, r.cardY + 132); nameInput.size(inputW - 24, 42);
  const gBtnW = (inputW - 14) * 0.5;
  femaleBtn.position(centerX - inputW * 0.5, r.cardY + 204); femaleBtn.size(gBtnW, 44);
  maleBtn.position(centerX - inputW * 0.5 + gBtnW + 14, r.cardY + 204); maleBtn.size(gBtnW, 44);
  confirmProfileBtn.position(centerX - 130, r.cardY + 292); confirmProfileBtn.size(260, 48);
  const sx = (width - 520) * 0.5, sy = (height - 360) * 0.5;
  bgmSlider.position(sx + 42, sy + 124); bgmSlider.size(436); sfxSlider.position(sx + 42, sy + 196); sfxSlider.size(436);
  muteBtn.position(sx + 42, sy + 266); muteBtn.size(130, 42); replayIntroBtn.position(sx + 186, sy + 266); replayIntroBtn.size(130, 42);
  closeModalBtn.position((width - 140) * 0.5, activeModal === "HELP" ? (height + 390) * 0.5 - 62 : sy + 266); closeModalBtn.size(140, 42);
}
function syncDOMVisibility() {
  if (!domReady) return;
  const showProfile = phase === "PROFILE_SETUP" && !activeModal, showSettings = activeModal === "SETTINGS", showClose = activeModal === "HELP" || activeModal === "SETTINGS";
  [nameInput, femaleBtn, maleBtn, confirmProfileBtn].forEach((el) => (showProfile ? el.show() : el.hide()));
  [bgmSlider, sfxSlider, muteBtn, replayIntroBtn].forEach((el) => (showSettings ? el.show() : el.hide()));
  if (showClose) closeModalBtn.show(); else closeModalBtn.hide();
  layoutDOM();
}
function styleInput(el) { el.style("background", "rgba(26, 26, 38, 0.92)").style("color", "#f7f3ff").style("border", "1px solid rgba(220,206,238,0.45)").style("border-radius", "10px").style("padding", "0 12px").style("font-size", "16px"); }
function stylePrimaryDOMButton(el) { el.style("background", "linear-gradient(135deg, #e5c3de, #cbbbe8)").style("color", "#1a1522").style("border", "none").style("border-radius", "10px").style("font-size", "16px").style("font-weight", "600").style("cursor", "pointer"); }
function styleSecondaryDOMButton(el) { el.style("background", "rgba(40, 41, 58, 0.92)").style("color", "#f1ebf9").style("border", "1px solid rgba(215,204,234,0.4)").style("border-radius", "10px").style("font-size", "15px").style("cursor", "pointer"); }
function styleGenderButtons() {
  if (playerProfile.gender === "female") {
    femaleBtn.style("background", "rgba(232,190,224,0.92)").style("color", "#1b1420").style("border", "1px solid #fff").style("border-radius", "10px");
    maleBtn.style("background", "rgba(32,33,48,0.88)").style("color", "#dbd5e8").style("border", "1px solid rgba(215,204,234,0.3)").style("border-radius", "10px");
  } else {
    maleBtn.style("background", "rgba(182,208,242,0.92)").style("color", "#131926").style("border", "1px solid #fff").style("border-radius", "10px");
    femaleBtn.style("background", "rgba(32,33,48,0.88)").style("color", "#dbd5e8").style("border", "1px solid rgba(215,204,234,0.3)").style("border-radius", "10px");
  }
}