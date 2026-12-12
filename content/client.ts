import type { BackgroundName, DividerName, ElementName, TextureName } from "@/content/assets";
import type { PaletteKey, Tone } from "@/content/theme";

/**
 * NỘI DUNG CỦA KHÁCH — làm site mới thì sửa duy nhất file này (và theme.ts,
 * public/images, public/audio). Không cần mở components.
 *
 * ⚠️ Toàn bộ giá trị dưới đây là PLACEHOLDER. Trước khi gửi khách phải thay
 * hết: tên, ngày giờ, địa chỉ, link Maps, ảnh, nhạc, RSVP endpoint.
 *
 * Ngày giờ luôn viết dạng ISO kèm offset Việt Nam (+07:00) để lịch và đồng hồ
 * đếm ngược không lệch múi giờ.
 */

/* --------------------------------------------------------------- SECTIONS */

/** Mọi section có trong khung nền. */
export type SectionId =
  | "intro"
  | "hero"
  | "loveStory"
  | "gallery"
  | "weddingInfo"
  | "agenda"
  | "dresscode"
  | "rsvp"
  | "thankYou";

/**
 * Thứ tự hiển thị. Bỏ một section khỏi mảng này là nó không render nữa —
 * không cần xoá code. Đổi chỗ hai dòng là đổi thứ tự trên trang.
 *
 * `intro` là màn mở thiệp, luôn nằm ngoài luồng cuộn; để nó trong mảng thì
 * có cổng mở thiệp, bỏ ra thì trang mở thẳng vào hero.
 */
export const sections: SectionId[] = [
  "intro",
  "hero",
  "weddingInfo",
  "loveStory",
  "gallery",
  "agenda",
  "dresscode",
  "rsvp",
  "thankYou",
];

/* ----------------------------------------------------------- MẶT NHÌN */

/**
 * Một hoạ tiết rời đặt lên nền section.
 *
 * `at` là chuỗi utility Tailwind định vị + bề rộng, ví dụ
 * `"top-[6%] -left-[4%] w-[28%]"`. Dùng % thay vì rem để hoạ tiết co theo
 * section trên điện thoại; `hideOnMobile` cho những cái màn hẹp không còn chỗ.
 */
export type DecorPlacement = {
  name: ElementName;
  at: string;
  rotate?: number;
  /**
   * Chỉ đặt khi người dùng yêu cầu. Mặc định 1 — xem "Ba luật thiết kế" trong
   * CLAUDE.md: không làm mờ hoạ tiết cho chìm vào nền.
   */
  opacity?: number;
  /** Lắc lư nhẹ, cho thứ trông như đang treo hoặc rung rinh. */
  sway?: boolean;
  /** Trôi chậm hơn trang bao nhiêu % khi cuộn. */
  parallax?: number;
  hideOnMobile?: boolean;
  /**
   * Bề rộng hiển thị cho next/image chọn cỡ ảnh. Mặc định hợp với hoạ tiết
   * nhỏ; hoạ tiết trải ngang cả section (hàng chùa) thì đặt "100vw" kẻo mờ.
   */
  sizes?: string;
};

export type SectionDesign = {
  /** id trong HTML — cũng là cái dùng cho link neo `#...`. */
  anchor: string;
  /** Bảng màu, xem `tones` trong content/theme.ts. */
  tone: Tone;
  /**
   * Ảnh nền full-bleed. Nhận hai kiểu:
   *   • tên trong `assets.backgrounds` — ảnh của design system, ở brand/
   *   • đường dẫn bắt đầu bằng "/" — ảnh của chính cặp đôi, ở public/images
   * null = chỉ dùng màu nền của tông.
   */
  background?: BackgroundName | `/${string}` | null;
  /** Độ mờ của lớp phủ trên ảnh nền, 0–1. Cao hơn = chữ dễ đọc hơn. 0 = không phủ. */
  overlay?: number;
  /**
   * Ảnh nền đứng yên theo màn hình trong lúc chữ của section cuộn qua, mép
   * trên dưới tan vào màu nền tông — section này nối sang section kế tiếp
   * qua một dải đêm thay vì một đường cắt.
   */
  immersive?: boolean;
  /**
   * Cách trải ảnh nền. "cover" (mặc định) phủ kín section. "top": ảnh giữ
   * đúng tỉ lệ, rộng bằng màn hình, neo ở đầu section và trôi cùng nội dung,
   * đáy ảnh tan vào màu nền — dùng cho section dài mà bố cục cần chữ nằm
   * đúng chỗ trống của tranh (vd. dòng thời gian dưới chùm đèn).
   */
  backgroundFit?: "cover" | "top";
  /**
   * Màu trời ở MÉP TRÊN section, tên một màu trong `palette` (theme.ts).
   * Cả trang là một dải trời liền: mỗi section tô gradient từ màu của nó tới
   * màu của section kế tiếp, nên đường nối nào cũng trùng màu dù section cao
   * thấp khác nhau trên từng máy. Tranh nền của section tan mép vào dải này.
   * Bỏ trống = section tự tô màu phẳng của tông (kiểu cũ).
   */
  sky?: PaletteKey;
  /** Không có ảnh nền: trời chuyển dần từ màu tông xuống tím ấm ("down") hoặc ngược lại ("up"). */
  wash?: "down" | "up";
  /** Vân giấy lặp kín nền. */
  texture?: TextureName | null;
  /**
   * Section không tự vẽ nền (không màu tông, không ảnh): nền và hoạ tiết do
   * một wrapper chung bên ngoài vẽ — dùng cho hai section nằm trong `skyBridge`.
   */
  transparent?: boolean;
  /**
   * Cảnh động vẽ thay cho ảnh nền — hiện có "romanticSky": trời đèn và mây
   * watercolor trôi (bộ Romantic Lantern & Cloud, xem `romanticSky`).
   */
  scene?: "romanticSky";
  /** Dải ngăn cưỡi lên đường nối với section phía trên. */
  divider?: DividerName | null;
  decor?: DecorPlacement[];
};

/**
 * Mặt nhìn của từng section — tông màu, nền, hoạ tiết.
 *
 * Tách khỏi file section để đổi diện mạo là sửa nội dung chứ không sửa code.
 * Tên asset lấy từ `content/assets.ts`, file đó do `npm run assets` sinh ra
 * sau khi bạn thả file vào `brand/`. Gõ sai tên là TypeScript báo đỏ ngay.
 *
 * Khung nền để trống hết phần nền — site chạy bằng màu phẳng của theme.
 */
export const design: Record<SectionId, SectionDesign> = {
  /* Intro + hero là một cảnh đèn trời liên tục — nền do LanternSky vẽ, xem `lanternScene` */
  intro: { anchor: "intro", tone: "night", background: null },
  hero: { anchor: "hero", tone: "night", background: null, sky: "dusk" },
  /*
    Cả trang là MỘT dải trời, cắt ra cho từng section theo `sky` (màu ở mép
    trên): chạng vạng sau hero → đêm chàm → tím ấm ở RSVP → đêm → trời đèn
    của màn cuối. Tranh nền của từng section tan mép vào dải trời này, nên
    không còn đường cắt hay dải tối giữa hai section.
  */
  /* Ngày trọng đại + chuyện tình chung một bầu trời: hai tranh nền và bốn
     chiếc đèn bay xuyên đường nối do `skyBridge` vẽ, hai section chỉ còn chữ.
     Chiếc đèn lớn của ngày trọng đại vẫn là lớp riêng, xem `lanternFlight`. */
  weddingInfo: { anchor: "wedding-info", tone: "night", transparent: true, sky: "dusk" },
  loveStory: { anchor: "love-story", tone: "night", transparent: true, sky: "night" },
  /* Album: trời đèn tím đứng yên sau dải ảnh, phủ nhẹ để ảnh nổi lên trên tranh */
  gallery: {
    anchor: "gallery",
    tone: "night",
    background: "sky-lanterns-violet",
    overlay: 0.35,
    immersive: true,
    sky: "night",
  },
  agenda: {
    anchor: "agenda",
    tone: "night",
    background: "sky-night-clouds",
    overlay: 0,
    immersive: true,
    sky: "night",
  },
  dresscode: {
    anchor: "dresscode",
    tone: "night",
    sky: "night",
    decor: [
      { name: "lantern-glow", at: "top-[2%] right-[6%] w-[22%] max-w-[9rem]", sway: true, parallax: 30 },
    ],
  },
  rsvp: {
    anchor: "rsvp",
    tone: "night",
    sky: "plum",
    decor: [{ name: "temple-line", at: "bottom-0 inset-x-0 w-full", sizes: "100vw" }],
  },
  /* Màn cuối: trời đèn bay chậm, mây trôi — nền do `romanticSky` vẽ */
  thankYou: { anchor: "thank-you", tone: "night", scene: "romanticSky", sky: "night" },
};

/* ------------------------------------------------------------------ COUPLE */

export const couple = {
  /** Tên hiển thị lớn ở hero và màn mở thiệp */
  groom: "Quý Huy",
  bride: "Hà Phương",
  /** Tên đầy đủ, dùng trong phần thông tin lễ cưới */
  groomFull: "Họ Tên Đầy Đủ Chú Rể",
  brideFull: "Họ Tên Đầy Đủ Cô Dâu",
  /** Để "" thì không hiện */
  hashtag: "",
};

/** Bố mẹ hai bên — hiện ở section Thông tin lễ cưới */
export const families = [
  {
    side: "Nhà trai",
    people: [
      { role: "Ông", name: "Họ Tên Bố Chú Rể" },
      { role: "Bà", name: "Họ Tên Mẹ Chú Rể" },
    ],
    home: "Địa chỉ nhà trai",
  },
  {
    side: "Nhà gái",
    people: [
      { role: "Ông", name: "Họ Tên Bố Cô Dâu" },
      { role: "Bà", name: "Họ Tên Mẹ Cô Dâu" },
    ],
    home: "Địa chỉ nhà gái",
  },
];

/* -------------------------------------------------------------- NGÀY & GIỜ */

export const ceremony = {
  /** Giờ khai tiệc. Lịch, đồng hồ đếm ngược và link Google Calendar đều tính từ đây. */
  startISO: "2026-12-24T18:00:00+07:00",
  /** Giờ tan tiệc — chỉ dùng cho link thêm vào lịch. */
  endISO: "2026-12-24T21:30:00+07:00",
  weekday: "Thứ Năm",
  dateShort: "24.12.2026",
  timeLabel: "18:00",
  /** Ngày âm — gia đình tự đọc, không tính tự động. */
  lunar: "Tức ngày 16 tháng 11 năm Bính Ngọ",
};

export const venue = {
  name: "Phòng Khánh Tiết – Trung tâm Hội nghị Quốc gia",
  /** Dòng nhỏ dưới tên địa điểm. Để "" thì không hiện. */
  hall: "",
  address: "Cổng số 1, Đại lộ Thăng Long, Phường Từ Liêm, Thành phố Hà Nội",
  /** Link Maps của khách. Nên dùng link chia sẻ ghim sẵn, đừng để ?query= tự tìm. */
  mapUrl: "https://www.google.com/maps",
  mapLabel: "Xem bản đồ",
  note: "Kính mời quý khách tới sớm ít phút để kịp chụp hình cùng gia đình.",
};

/* ------------------------------------------------------------------ INTRO */

export const intro = {
  eyebrow: "Một đốm sáng, một khởi đầu",
  /** Nút mở thiệp. Chính cú chạm này bật nhạc — xem ExperienceProvider. */
  cta: "Thắp sáng bầu trời",
  /** Nút bỏ qua video chen giữa */
  skipVideo: "Bỏ qua",
  /** Hiện trên nút khi ảnh đèn còn đang tải */
  loading: "Đang chuẩn bị…",
  note: "Chạm để thắp sáng bầu trời",
};

export type VideoInterlude = {
  src: string;
  /** Bản 320px, làm nền nhoè quanh video khi điện thoại cầm dọc */
  ambient: string;
  poster: string;
  /** Mốc (ms) video hiện lên — 7800 là lúc đèn lớn vừa bay khỏi màn hình */
  at: number;
  /** Thời gian hiện / tan của video */
  fade: number;
};

/**
 * Video hai bạn thả đèn (public/videos/), chen giữa màn mở thiệp và hero.
 * Tới mốc `at` video hiện dần lên, timeline đứng yên; phát xong thì video tan
 * đi và cảnh chạy tiếp tới camera, vòm sáng, tên.
 *
 * TẠM CẤT, chưa dùng. Bật lại bằng `interlude: coupleVideoInterlude` trong
 * `lanternScene` bên dưới.
 */
export const coupleVideoInterlude: VideoInterlude = {
  src: "/videos/couple-lanterns.mp4",
  ambient: "/videos/couple-lanterns-ambient.mp4",
  poster: "/videos/couple-lanterns.jpg",
  at: 7800,
  fade: 1400,
};

/**
 * Chiếc đèn giấy lớn của "Ngày Trọng Đại" (gói design-kits/Lantern-Wedding-Motion).
 *
 * Khi section vào khung nhìn, đèn đứng giữa rồi trôi theo một đường cong nhẹ
 * sang trái và lên trên, nhường chỗ cho ngày giờ và địa điểm; xong thì lơ lửng.
 * Toạ độ tính theo phần của bề rộng (x) và chiều cao (y) section, neo vào TÂM
 * của cả canvas PNG đèn — số âm là có chủ ý: đèn nằm một phần ngoài mép trái.
 * `to` cũng là vị trí tĩnh khi tắt JS hoặc bật giảm chuyển động.
 *
 * Chữ trong section hiện theo `delay` của từng <Reveal>, tính từ lúc đèn bắt
 * đầu bay chứ không phải lúc cuộn tới.
 */
export const lanternFlight = {
  lantern: "lantern-paper",
  halo: "lantern-halo",
  /** Bề rộng đèn, theo phần bề rộng section. Giữ nguyên suốt đường bay. */
  width: 0.88,
  from: { x: 0.5, y: 0.45 },
  via: { x: 0.18, y: 0.24 },
  to: { x: -0.14, y: 0.12 },
  /**
   * Bắt đầu bay khi mép trên section chạm mốc này của khung nhìn (cú pháp
   * ScrollTrigger). "top 35%" = khách đã cuộn vào section gần 2/3 màn hình.
   */
  start: "top 35%",
  duration: 5200,
  /* Vào thật êm, trôi đều, dừng rất chậm — đèn thả trôi chứ không phóng đi */
  ease: "0.45,0,0.2,1",
  /** Nghiêng tối đa giữa đường bay (độ), hai đầu về 0 */
  tilt: 1.6,
  /** Chữ hiện: dịch lên bao nhiêu px, trong bao lâu */
  reveal: { distance: 14, duration: 1300 },
  /** Lơ lửng sau khi dừng: một chu kỳ lên-xuống */
  idle: { duration: 9000, lift: 5, tilt: 0.45 },
} satisfies {
  lantern: ElementName;
  halo: ElementName | null;
  [key: string]: unknown;
};

/**
 * Một bầu trời chung cho hai section liền nhau (gói design-kits/Lantern-CrossSection-Kit).
 *
 * Hai section được bọc trong một wrapper: tranh trên phủ quá đường nối một
 * dải `blend`, tranh dưới bắt đầu trước đường nối một dải `blend` và hiện dần
 * qua alpha mask — không còn vệt ngang giữa hai tranh. Bốn chiếc đèn nằm ở một
 * lớp chung bên ngoài cả hai section, trôi lên xuyên đường nối theo cuộn mà
 * không bị cắt. `blend` = clamp(88px, 32% bề rộng, 160px), ở globals.css.
 *
 * Toạ độ đèn (x, y) là tâm phần thân nhìn thấy, theo khung tranh dưới: x theo
 * bề rộng, y theo chiều cao tranh tính từ đường nối. `w` là bề rộng thân đèn.
 * `body` là khung thân đèn trong canvas PNG [trái, trên, phải, dưới] (px của
 * file gốc) — đổi file đèn thì đo lại.
 *
 * Cuộn: bắt đầu khi đường nối ở `scroll.start` khung nhìn, xong ở `scroll.end`
 * (số âm = đường nối đã lên quá mép trên). Khoảng này càng dài, đèn bay càng
 * chậm theo cuộn; `smoothing` (ms) càng lớn, đèn càng trôi lững thững theo sau.
 * Mỗi đèn trôi lên `travel` chiều cao tranh và dạt ngang `dx` bề rộng.
 * `amp`/`period`/`phase`: nhịp lơ lửng riêng (px, giây, rad).
 */
export type SkyBridgeLantern = {
  name: ElementName;
  x: number;
  y: number;
  w: number;
  travel: number;
  dx: number;
  amp: number;
  period: number;
  phase: number;
  blur: number;
  body: [number, number, number, number];
};

export const skyBridge = {
  upper: "weddingInfo",
  lower: "loveStory",
  upperBackground: "lantern-clouds",
  lowerBackground: "sky-wishes-clean",
  halo: "lantern-halo",
  scroll: { start: 0.88, end: -0.1, smoothing: 350 },
  /*
    Để trống: section dưới (loveStory) mở bằng cảnh ảnh tan có đèn riêng bay
    lên sau khi ảnh tan, nên đèn ở đường nối không trôi lên đè ảnh nữa.
    Bỏ `loveStory.photo` thì bật lại bốn đèn này:
      { name: "lantern-near", x: 0.73, y: 0.33, w: 0.24, travel: 0.34, dx: 0.14, amp: 5, period: 7.2, phase: 0, blur: 0.25, body: [216, 124, 1068, 1112] },
      { name: "lantern-mid", x: 0.36, y: 0.42, w: 0.12, travel: 0.41, dx: -0.13, amp: 4, period: 9.6, phase: 1.7, blur: 0.35, body: [449, 374, 862, 836] },
      { name: "lantern-far-a", x: 0.55, y: 0.52, w: 0.06, travel: 0.24, dx: 0.035, amp: 2, period: 12, phase: 3.6, blur: 0.55, body: [394, 331, 901, 873] },
      { name: "lantern-far-b", x: 0.75, y: 0.6, w: 0.08, travel: 0.31, dx: 0.06, amp: 3, period: 10.8, phase: 2.8, blur: 0.45, body: [452, 360, 885, 843] },
  */
  lanterns: [] as SkyBridgeLantern[],
} satisfies {
  upper: SectionId;
  lower: SectionId;
  upperBackground: BackgroundName;
  lowerBackground: BackgroundName;
  halo: ElementName | null;
  scroll: { start: number; end: number; smoothing: number };
  lanterns: SkyBridgeLantern[];
};

/**
 * Trời đèn của màn cuối (bộ Romantic Lantern & Cloud Kit). Đèn tự bay lên
 * theo thời gian, không theo cuộn; mây trôi nhấp nhô quanh chỗ của nó.
 *
 * Toạ độ là tâm phần THÂN, tính theo khung 941 × 1672 của tranh nền — khung
 * này cao đúng một màn hình. `w` là bề rộng thân / bề rộng khung. `speed` là
 * phần chiều cao khung đi được mỗi giây. `body` là [trái, trên, phải, dưới]
 * của thân trong canvas PNG — để bề rộng là của thân, không phải khoảng trong suốt.
 *
 * `opacity` ở đây là chiều sâu của chính bộ kit (đèn xa nhạt hơn đèn gần), do
 * người thiết kế bộ kit đặt — không phải làm mờ hoạ tiết.
 */
export const romanticSky = {
  background: "romantic-sky",
  halo: "lantern-halo",
  /**
   * Nhân tốc độ bay của mọi đèn (1 = đúng bộ kit). Chỉ đổi vận tốc bay lên,
   * không đổi nhịp chao — đèn vẫn giữ chênh lệch xa/gần với nhau.
   */
  speedScale: 1.6,
  /** Lặp ngoài khung: đèn ra khỏi -26% thì vào lại ở 126% */
  wrap: { top: -0.26, bottom: 1.26 },
  lanterns: [
    { id: "far-right", name: "romantic-lantern-far", x: 0.85, y: 0.51, w: 0.055, speed: 0.0018, sway: 1, period: 15, phase: 0.8, opacity: 0.38, blur: 0.6 },
    { id: "far-left", name: "romantic-lantern-far", x: 0.26, y: 0.55, w: 0.04, speed: 0.0016, sway: 1, period: 16, phase: 3.4, opacity: 0.3, blur: 0.7 },
    { id: "far-low-right", name: "romantic-lantern-far", x: 0.81, y: 0.72, w: 0.045, speed: 0.0017, sway: 1, period: 17, phase: 2.9, opacity: 0.35, blur: 0.65 },
    { id: "right-edge", name: "romantic-lantern-mid", x: 0.96, y: 0.27, w: 0.145, speed: 0.0046, sway: 2, period: 12, phase: 1.2, opacity: 0.83, blur: 0.4 },
    { id: "left-edge", name: "romantic-lantern-mid", x: 0.035, y: 0.415, w: 0.125, speed: 0.0042, sway: 2, period: 11.5, phase: 2.4, opacity: 0.82, blur: 0.4 },
    { id: "mid-center", name: "romantic-lantern-mid", x: 0.6, y: 0.59, w: 0.145, speed: 0.004, sway: 2.5, period: 13, phase: 1.8, opacity: 0.85, blur: 0.4 },
    { id: "low-left", name: "romantic-lantern-mid", x: 0.14, y: 0.67, w: 0.07, speed: 0.0032, sway: 1.5, period: 14, phase: 4.1, opacity: 0.66, blur: 0.5 },
    { id: "low-center", name: "romantic-lantern-mid", x: 0.36, y: 0.755, w: 0.065, speed: 0.003, sway: 1.5, period: 14.5, phase: 5.1, opacity: 0.78, blur: 0.45 },
    { id: "bottom-right", name: "romantic-lantern-mid", x: 0.69, y: 0.845, w: 0.065, speed: 0.0033, sway: 1.5, period: 15.5, phase: 2.1, opacity: 0.72, blur: 0.5 },
    { id: "hero", name: "romantic-lantern-hero", x: 0.51, y: 0.16, w: 0.29, speed: 0.0055, sway: 3, period: 10, phase: 0, opacity: 0.98, blur: 0.3 },
  ],
  clouds: [
    { id: "main-cloud", name: "romantic-cloud-main", x: 0.56, y: 0.21, w: 0.65, ax: 12, ay: 4, periodX: 26, periodY: 19, phase: 0, opacity: 0.38, blur: 0.45 },
    { id: "wisp-cloud", name: "romantic-cloud-wisp", x: 0.7, y: 0.29, w: 0.72, ax: 16, ay: 5, periodX: 34, periodY: 23, phase: 1.9, opacity: 0.3, blur: 0.8 },
  ],
  /** Khung thân trong canvas PNG, đo ở alpha > 32 (đèn) / > 8 (mây) */
  body: {
    "romantic-lantern-hero": [230, 126, 978, 1095],
    "romantic-lantern-mid": [299, 183, 1002, 1038],
    "romantic-lantern-far": [494, 420, 759, 726],
    "romantic-cloud-main": [66, 38, 1719, 855],
    "romantic-cloud-wisp": [49, 79, 2139, 646],
  },
} satisfies {
  background: BackgroundName;
  halo: ElementName | null;
  speedScale: number;
  wrap: { top: number; bottom: number };
  lanterns: {
    id: string;
    name: ElementName;
    x: number;
    y: number;
    w: number;
    speed: number;
    sway: number;
    period: number;
    phase: number;
    opacity: number;
    blur: number;
  }[];
  clouds: {
    id: string;
    name: ElementName;
    x: number;
    y: number;
    w: number;
    ax: number;
    ay: number;
    periodX: number;
    periodY: number;
    phase: number;
    opacity: number;
    blur: number;
  }[];
  body: Partial<Record<ElementName, [number, number, number, number]>>;
};

/**
 * Cảnh đèn trời Chiang Mai cho intro + hero (gói public/chiangmai-motion).
 * Thời gian tính bằng ms kể từ cú chạm "Thắp sáng bầu trời".
 */
export const lanternScene = {
  seed: 7611,
  lanternCount: 200,
  /**
   * Mốc (ms) tính từ cú chạm mở thiệp — cũng là lúc nhạc bắt đầu. Bài "I See
   * the Light" vào lời "All those days…" ở giây ~10,5, nên tên cô dâu chú rể
   * phải hiện đủ trước đó: hero 8400 + 0,15s trễ + 3 × 0,12s so le + 1,2s
   * hiện = ~10,1s. Đổi bài nhạc thì đo lại mốc vào lời rồi co giãn cả khối.
   */
  timeline: {
    /** Giấy đèn ấm dần, từ tối sang sáng */
    ignite: 1800,
    /** Màn đêm tan, chùa và các cụm đèn trời bắt đầu hiện */
    reveal: 1300,
    /** Đèn lớn bắt đầu bay lên */
    release: 2000,
    flightDuration: 3900,
    /** Camera tiến lại gần tháp */
    cameraStart: 4500,
    cameraDuration: 3200,
    /** Vòm sáng chạy theo hình bán nguyệt qua đỉnh tháp */
    arcStart: 6900,
    arcDuration: 2000,
    /** Tên cô dâu chú rể hiện trên tháp */
    hero: 8400,
    /** Màn mở thiệp gỡ hẳn, trang mở khoá cuộn */
    complete: 9600,
  },
  /**
   * Hiện đủ rồi thì trang tự cuộn xuống một chút — gợi ý cho khách biết bên
   * dưới còn thiệp. `at` (ms, tính từ cú chạm) trùng lúc vào lời; `distance`
   * là phần chiều cao màn hình. Khách đã tự cuộn thì không cuộn hộ.
   * Để `null` thì tắt.
   */
  scrollHint: { at: 10500, distance: 0.22 } as { at: number; distance: number } | null,
  /**
   * Video chen giữa màn mở thiệp và hero — xem `coupleVideoInterlude` ngay
   * dưới. Đang TẮT: null = không có video. Bật lại: `interlude: coupleVideoInterlude`.
   */
  interlude: null as VideoInterlude | null,
  camera: {
    /** Camera dừng khi đỉnh tháp nằm ở độ cao này (% màn hình từ trên xuống) */
    tipY: 0.62,
    /** Không zoom ít hơn mức này, kể cả trên desktop */
    minZoom: 1.15,
  },
  /** Đỉnh tháp trong ảnh temple-distant.png, toạ độ 0–1 */
  templeTip: { x: 0.539, y: 0.03 },
  arc: {
    /** Bán kính theo bề rộng / chiều cao màn hình, lấy số nhỏ hơn */
    radiusW: 0.42,
    radiusH: 0.32,
  },
  /** Tâm và độ toả của các cụm đèn, toạ độ 0–1 */
  clusters: [
    { x: 0.13, y: 0.14, sx: 0.17, sy: 0.13 },
    { x: 0.79, y: 0.21, sx: 0.16, sy: 0.18 },
    { x: 0.2, y: 0.73, sx: 0.2, sy: 0.14 },
    { x: 0.83, y: 0.72, sx: 0.16, sy: 0.15 },
    { x: 0.52, y: 0.87, sx: 0.25, sy: 0.06 },
  ],
  assets: {
    sky: "/chiangmai-motion/assets/sky-watercolor.jpg",
    temple: "/chiangmai-motion/assets/temple-distant.png",
    off: "/chiangmai-motion/assets/lantern-off.png",
    on: "/chiangmai-motion/assets/lantern-on.png",
    left: "/chiangmai-motion/assets/lantern-lean-left.png",
    right: "/chiangmai-motion/assets/lantern-lean-right.png",
  },
};

/* ------------------------------------------------------------------- HERO */

export const hero = {
  eyebrow: "Trân trọng kính mời",
  headline: "đến chung vui cùng gia đình chúng tôi",
  scrollHint: "Cuộn xuống",
};

/* -------------------------------------------------------------- LOVE STORY */

export const loveStory = {
  /** Tagline mở chuyện tình. Xuống dòng bằng \n. */
  title: "“TỪ MỘT ĐIỀU ƯỚC GỬI LÊN BẦU TRỜI\nĐẾN LỜI HẸN ƯỚC TRỌN ĐỜI”",
  /**
   * Cảnh mở chuyện tình, ghim kín màn hình trong lúc cuộn: ảnh hiện trước,
   * cuộn tiếp thì ảnh tan dần, đèn trời bay lên và tagline (`title`) hiện ra
   * đúng chỗ ảnh vừa tan — chữ không bao giờ nằm đè lên ảnh.
   * Bỏ `photo` là tiêu đề đứng một mình như cũ.
   *
   * `lanterns`: đèn bay lên trong cảnh. Toạ độ là phần của khung (một cột
   * giữa màn, rộng bằng khối chữ): `x` tâm ngang, `w` bề rộng, `from` → `to`
   * là mép trên của đèn lúc xuất phát (dưới màn hình, > 1) và lúc dừng.
   * `delay` (0–0.5) là lúc đèn cất cánh trên tiến trình cuộn của cảnh.
   */
  photo: {
    src: "/images/love-story.jpg",
    alt: "Huy hôn má Phương, Phương cầm giấy chứng nhận kết hôn, sau lưng là pháo hoa trên thành phố",
    focus: "50% 70%",
    lanterns: [
      { name: "lantern-near", x: 0.78, w: 0.46, from: 1.05, to: 0.02, delay: 0.14 },
      { name: "lantern-mid", x: 0.2, w: 0.34, from: 1.2, to: 0.1, delay: 0.22 },
      { name: "lantern-far-a", x: 0.5, w: 0.18, from: 1.35, to: 0.0, delay: 0.3 },
      { name: "lantern-far-b", x: 0.3, w: 0.2, from: 1.25, to: 0.7, delay: 0.38 },
      { name: "lantern-mid", x: 0.74, w: 0.26, from: 1.15, to: 0.66, delay: 0.44 },
    ],
  } as
    | {
        src: string;
        alt: string;
        focus?: string;
        lanterns?: { name: ElementName; x: number; w: number; from: number; to: number; delay: number }[];
      }
    | undefined,
  /**
   * Mỗi chương là một mốc trên dòng thời gian: ngày → tên mốc → đoạn kể.
   */
  /** Để mảng rỗng thì dòng thời gian tự ẩn — section chỉ còn cảnh ảnh và thước phim. */
  chapters: [] as { date: string; title: string; body: string }[],
  /**
   * Thước phim khép lại dòng thời gian. Cuộn qua mốc cuối thì video mở ra kín
   * màn hình và tự phát (tắt tiếng — nhạc nền vẫn chạy). Cuộn tiếp thì mép video
   * nhoè dần và tan xuống album.
   * `loop: true` là phát lặp mãi; file nên có giây cuối tan vào khung đầu để
   * chỗ nối không giật. Không `loop` thì phát một lần, chạm vào để xem lại, và
   * nếu có `tagline` thì khung hình cuối tối xuống cho dòng đó hiện lên.
   * Bỏ cả khối `film` là section quay về chỉ có dòng thời gian.
   *
   * File gốc quay điện thoại rất nặng — xuất lại bằng ffmpeg trước khi đặt vào:
   *   ffmpeg -i goc.MOV -an -vf scale=720:-2 -c:v libx264 -crf 25 \
   *     -pix_fmt yuv420p -movflags +faststart public/videos/couple-film.mp4
   */
  film: {
    src: "/videos/couple-film.mp4",
    poster: "/videos/couple-film.jpg",
    label: "Video Huy và Phương thả đèn trời ở Chiang Mai",
    loop: true,
  } as { src: string; poster: string; label: string; loop?: boolean; tagline?: string } | undefined,
};

/* ---------------------------------------------------------------- GALLERY */

export type GalleryShot = {
  src: string;
  alt: string;
  /**
   * Dáng khung trên dải ảnh. "portrait" (mặc định) là khung 2:3. Ảnh ngang
   * mà cắt vào khung dọc sẽ mất người thì đặt "square" — khung vuông cao bằng
   * khung dọc, nên dải ảnh vẫn thẳng hàng. Bấm vào ảnh luôn xem được bản đủ.
   */
  shape?: "portrait" | "square";
  /** Điểm giữ lại khi cắt ảnh vào khung (CSS object-position), vd "62% 50%". */
  focus?: string;
};

export const gallery = {
  eyebrow: "Album",
  title: "Khoảnh khắc của chúng mình",
  note: "Những tấm hình chúng mình thương nhất.",
  /** Chữ gợi ý cho người xem biết dải ảnh kéo ngang được và bấm vào để xem lớn. */
  hint: "Vuốt để xem tiếp · chạm để xem lớn",
  /** Nhãn của màn xem ảnh lớn — đọc cho trình đọc màn hình. */
  viewer: { label: "Xem ảnh", close: "Đóng", prev: "Ảnh trước", next: "Ảnh sau" },
  shots: [
    { src: "/images/gallery-01.jpg", alt: "Nụ hôn bên bó lan hồng trong ngày cưới" },
    { src: "/images/gallery-02.jpg", alt: "Hai bạn nắm tay bên bức tường trắng, Bangkok" },
    { src: "/images/gallery-03.jpg", alt: "Trước tháp Eiffel, Paris" },
    { src: "/images/gallery-04.jpg", alt: "Nụ hôn bên bức tường xanh" },
    { src: "/images/gallery-05.jpg", alt: "Cô dâu chú rể trong hành lang ánh đèn" },
    { src: "/images/gallery-06.jpg", alt: "Bờ biển Amalfi, Ý" },
    { src: "/images/gallery-07.jpg", alt: "Dạo phố người Hoa, Bangkok" },
    { src: "/images/gallery-08.jpg", alt: "Mặc hanbok trước cung điện, Seoul", shape: "square", focus: "48% 50%" },
    { src: "/images/gallery-09.jpg", alt: "Cô dâu chú rể trước cửa thang máy" },
    { src: "/images/gallery-10.jpg", alt: "Nụ hôn trong con hẻm nhỏ" },
    { src: "/images/gallery-11.jpg", alt: "Giấy đăng ký kết hôn dưới pháo hoa" },
    { src: "/images/gallery-12.jpg", alt: "Cô dâu chỉnh cà vạt cho chú rể", focus: "64% 50%" },
    { src: "/images/gallery-13.jpg", alt: "Trên sân thượng giữa lòng thành phố" },
    { src: "/images/gallery-14.jpg", alt: "Nâng ly bên chiếc hộp nhẫn" },
    { src: "/images/gallery-15.jpg", alt: "Nụ hôn ngày tốt nghiệp", shape: "square", focus: "52% 30%" },
    { src: "/images/gallery-16.jpg", alt: "Nắm tay qua đường dưới hàng cây nở trắng, Hàn Quốc" },
    { src: "/images/gallery-17.jpg", alt: "Nụ hôn bên bức tường áp phích xưa, Bangkok" },
    { src: "/images/gallery-18.jpg", alt: "Nắm tay trên bến cảng Amalfi, Ý", shape: "square", focus: "45% 50%" },
    { src: "/images/gallery-19.jpg", alt: "Trước quả địa cầu Universal Studios, Singapore", focus: "50% 85%" },
    { src: "/images/gallery-20.jpg", alt: "Cùng cười trên băng ghế gỗ", shape: "square", focus: "44% 50%" },
  ] satisfies GalleryShot[],
};

/* ------------------------------------------------------------ WEDDING INFO */

export const weddingInfo = {
  title: "Bữa tiệc ấm cúng mừng hạnh phúc",
  /** Đi sau giờ trên thiệp: "17:00 · Đón khách" */
  timeCaption: "Đón khách",
  venueLabel: "Địa điểm",
  calendarLabel: "Thêm vào lịch",
  /** Hiện khối bố mẹ hai bên (`families`). Bộ thiết kế hiện tại không có khối này. */
  showFamilies: false,
};

/* ----------------------------------------------------------------- AGENDA */

export const agenda = {
  title: "Chương Trình Tiệc Cưới",
  subtitle: "một ngày để nhớ mãi",
  items: [
    { time: "17:00", title: "Đón khách", note: "Cùng gặp gỡ, chào hỏi và lưu lại vài khoảnh khắc." },
    { time: "18:00", title: "Lễ thành hôn", note: "Khoảnh khắc chúng mình chờ đợi bấy lâu." },
    { time: "18:30", title: "Khai tiệc", note: "Cùng dùng bữa và chung vui với chúng mình." },
    { time: "19:30", title: "Tiệc mừng", note: "Âm nhạc, tiếng cười và một chút khiêu vũ." },
  ],
};

/* -------------------------------------------------------------- DRESSCODE */

export const dresscode = {
  title: "Trang Phục",
  subtitle: "thanh lịch & dịu nhẹ",
  note: "Chúng mình rất vui được gặp quý khách trong những gam màu dịu, ấm và thanh lịch.",
  /** Hình làm dáng cho từng ô màu (ảnh PNG nền trong, tô lại theo `hex`). */
  swatchShape: "/dresscode-swatch.png",
  /** Để mảng rỗng thì phần bảng màu tự ẩn. Tên hiện dưới từng ô màu. */
  swatches: [
    { name: "Nâu sữa", hex: "#b98f68" },
    { name: "Vàng nghệ", hex: "#dc9a2c" },
    { name: "Xanh lam khói", hex: "#6f86bd" },
    { name: "Bạc", hex: "#b5b3c0" },
    { name: "Hồng đất", hex: "#c4707f" },
    { name: "Vàng rêu", hex: "#a3a04a" },
    { name: "Trắng", hex: "#f4f1ea" },
    { name: "Đen", hex: "#1c1a1f" },
  ],
};

/* ------------------------------------------------------------------- RSVP */

/**
 * RSVP đi qua Glow RSVP Hub. KHÔNG tự tạo Google Sheet, KHÔNG dán Apps Script:
 * chạy skill `glow-rsvp` để nó tạo Sheet và điền ba giá trị dưới đây.
 *
 *   mode "general"      — một form mở, ai có link site cũng trả lời được
 *   mode "personalized" — mỗi khách một link `?to=<slug>`, site gọi tên khách
 *
 * `endpoint` để TRỐNG trong khung nền. Secret của hub không bao giờ nằm trong
 * repo — nó ở ~/.glow/rsvp.env.
 */
export const rsvp = {
  mode: "general" as "general" | "personalized",
  /** URL của Glow RSVP Hub — skill glow-rsvp điền vào. */
  endpoint: "https://script.google.com/macros/s/AKfycbxB9Oc65toi-UmEfTB_J6d3l8LQoNQvhpyY1IaIIKR2h8I59K1NxvCGTZckTqLaT5y_/exec",
  /** Slug của khách, trùng subdomain: huyphuong.gloweb.site → "huyphuong" */
  client: "huyphuong",

  title: "Quý khách sẽ đến chứ?",
  note: "Nhắn giúp chúng mình một tiếng để gia đình chuẩn bị chỗ ngồi chu đáo.",
  deadline: "Vui lòng phản hồi trước ngày 10 . 12 . 2026",

  /**
   * Bốn field, theo đúng thứ tự cột trong Sheet: name · attending · guests · message.
   * Đổi field thì chạy lại `glow-rsvp.sh fields` để Sheet có cột tương ứng.
   */
  fields: {
    name: { label: "Họ và tên khách", placeholder: "Nguyễn Văn A" },
    attending: {
      label: "Xác nhận tham gia",
      yes: "Có, tôi sẽ đến",
      no: "Rất tiếc, tôi xin vắng",
    },
    /** Tổng số người đến, tính cả khách — chỉ hỏi khi khách xác nhận đến. */
    guests: { label: "Số lượng tham dự", max: 5 },
    message: {
      label: "Lời nhắn cặp đôi",
      placeholder: "Chúc hai bạn trăm năm hạnh phúc…",
    },
  },

  submit: "Gửi phản hồi",
  sending: "Đang gửi…",
  successTitle: "Đã nhận được!",
  successNote: "Cảm ơn quý khách. Chúng mình sẽ giữ sẵn một chỗ thật đẹp.",
  errorNote: "Gửi chưa được, quý khách thử lại giúp chúng mình một lần nữa nhé.",
  /** Chào khách vào bằng link riêng — chỉ dùng khi mode "personalized". */
  greeting: "Thân mời",
};

/* --------------------------------------------------------------- THANK YOU */

export const thankYou = {
  title: "Cảm Ơn Quý Khách",
  lines: [
    "Cảm ơn quý khách đã cùng chúng mình lưu giữ khoảnh khắc đặc biệt này.",
    "Sự hiện diện của quý khách là món quà ý nghĩa hơn mọi lời nói.",
  ],
  signature: "Quý Huy & Hà Phương",
  /**
   * Ảnh khép lại trang, nằm dưới lời cảm ơn: đỉnh ảnh tan vào trời đèn phía
   * trên, đáy chạm cuối trang. Nên là ảnh dọc có khoảng trời ở nửa trên.
   * Bỏ `photo` là màn cuối chỉ còn chữ trên trời đèn.
   */
  photo: {
    src: "/images/thank-you.jpg",
    alt: "Huy và Phương ngước nhìn pháo hoa và đèn trời ở Chiang Mai",
    width: 900,
    height: 1600,
  } as { src: string; alt: string; width: number; height: number } | undefined,
};

/* ------------------------------------------------------------------ NHẠC */

/**
 * Nhạc nền. `src` để "" thì nút nhạc tự ẩn và trang vẫn chạy bình thường.
 * Nhạc chỉ bật từ chính cú chạm "Mở thiệp" — trình duyệt trên điện thoại
 * không cho phát nhạc ngoài một thao tác của người dùng.
 */
export const music = {
  src: "/audio/music.mp3",
  enabled: true,
  title: "I See the Light — Mandy Moore & Zachary Levi",
  volume: 0.55,
};

/* ------------------------------------------------------------------- META */

export const meta = {
  /** Domain thật của site — dùng để dựng link ảnh OG tuyệt đối. */
  siteUrl: "https://huyphuong.gloweb.site",
  title: "Quý Huy & Hà Phương — Thiệp cưới",
  description:
    "Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi ngày 24.12.2026.",
  /** Ảnh hiện khi dán link lên Zalo / Facebook — ngang 1200 × 630. */
  ogImage: "/images/og.jpg?v=2",
  ogImageAlt: "Quý Huy & Hà Phương",
  locale: "vi_VN",
  lang: "vi",
};
