import type { BackgroundName, DividerName, ElementName, TextureName } from "@/content/assets";
import type { Tone } from "@/content/theme";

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
  "agenda",
  "dresscode",
  "rsvp",
  "thankYou",
  /* "gallery" — tạm ẩn: chưa có ảnh thật của cặp đôi */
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
  /** Không có ảnh nền: trời chuyển dần từ màu tông xuống tím ấm ("down") hoặc ngược lại ("up"). */
  wash?: "down" | "up";
  /** Vân giấy lặp kín nền. */
  texture?: TextureName | null;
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
  hero: { anchor: "hero", tone: "night", background: null },
  /*
    Từ đây trở xuống là một bầu trời đêm liền mạch: mỗi section có tranh nền
    riêng, đứng yên khi chữ cuộn qua, rồi tan qua dải đêm sang tranh kế tiếp.
    Đèn lớn → chuyện tình dưới trời đèn → trời mây → tím dần → bình minh tím ấm.
  */
  weddingInfo: {
    anchor: "wedding-info",
    tone: "night",
    background: "lantern-closeup",
    overlay: 0,
    immersive: true,
  },
  /* Section dài hơn một màn hình: tranh trôi cùng chữ thay vì đứng yên, để
     dòng thời gian luôn nằm dưới chùm đèn chứ không trôi đè lên chúng */
  loveStory: {
    anchor: "love-story",
    tone: "night",
    background: "sky-lanterns-violet",
    backgroundFit: "top",
    overlay: 0,
  },
  agenda: {
    anchor: "agenda",
    tone: "night",
    background: "sky-night-clouds",
    overlay: 0,
    immersive: true,
    decor: [{ name: "temple-line", at: "bottom-0 inset-x-0 w-full", sizes: "100vw" }],
  },
  dresscode: {
    anchor: "dresscode",
    tone: "night",
    wash: "down",
    decor: [
      { name: "lantern-glow", at: "top-[10%] right-[6%] w-[22%] max-w-[9rem]", sway: true, parallax: 30 },
    ],
  },
  rsvp: {
    anchor: "rsvp",
    tone: "night",
    wash: "up",
    decor: [{ name: "temple-line", at: "bottom-0 inset-x-0 w-full", sizes: "100vw" }],
  },
  thankYou: {
    anchor: "thank-you",
    tone: "night",
    background: "sky-lanterns-dusk",
    overlay: 0,
    immersive: true,
  },
  gallery: { anchor: "gallery", tone: "night" },
};

/* ------------------------------------------------------------------ COUPLE */

export const couple = {
  /** Tên hiển thị lớn ở hero và màn mở thiệp */
  groom: "Huy",
  bride: "Phương",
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
  startISO: "2026-12-20T17:00:00+07:00",
  /** Giờ tan tiệc — chỉ dùng cho link thêm vào lịch. */
  endISO: "2026-12-20T21:30:00+07:00",
  weekday: "Chủ Nhật",
  dateShort: "20.12.2026",
  timeLabel: "17:00",
  /** Ngày âm — gia đình tự đọc, không tính tự động. */
  lunar: "Tức ngày 02 tháng 11 năm Bính Ngọ",
};

export const venue = {
  name: "Nhà hàng tiệc cưới The Garden",
  /** Dòng nhỏ dưới tên địa điểm */
  hall: "Lễ thành hôn & Tiệc cưới",
  address: "123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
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
 * Cảnh đèn trời Chiang Mai cho intro + hero (gói public/chiangmai-motion).
 * Thời gian tính bằng ms kể từ cú chạm "Thắp sáng bầu trời".
 */
export const lanternScene = {
  seed: 7611,
  lanternCount: 200,
  timeline: {
    /** Giấy đèn ấm dần, từ tối sang sáng */
    ignite: 2600,
    /** Màn đêm tan, chùa và các cụm đèn trời bắt đầu hiện */
    reveal: 1800,
    /** Đèn lớn bắt đầu bay lên */
    release: 2800,
    flightDuration: 5600,
    /** Camera tiến lại gần tháp */
    cameraStart: 6400,
    cameraDuration: 4600,
    /** Vòm sáng chạy theo hình bán nguyệt qua đỉnh tháp */
    arcStart: 9800,
    arcDuration: 2800,
    /** Tên cô dâu chú rể hiện trên tháp */
    hero: 12000,
    /** Màn mở thiệp gỡ hẳn, trang mở khoá cuộn */
    complete: 13600,
  },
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
  title: "Mọi thứ bắt đầu từ một điều ước",
  /**
   * Mỗi chương là một mốc trên dòng thời gian, xếp so le trái phải.
   * `icon` là tên hình vẽ nét trong brand/elements.
   */
  chapters: [
    {
      date: "19.10.2025",
      title: "Lời ngỏ",
      body: "Huy ngỏ lời yêu Phương – cô gái luôn mong một lần tận mắt thấy bầu trời Chiang Mai rực sáng trong đêm hội đèn trời.",
      icon: "bouquet-line",
    },
    {
      date: "05.11.2025",
      title: "Đêm đèn trời Chiang Mai",
      body: "Đúng sinh nhật Phương, giữa hàng nghìn chiếc đèn trời, hai người cùng viết điều ước: yêu nhau thật lâu, cùng đi qua thật nhiều năm tháng.",
      icon: "lanterns-line",
    },
    {
      date: "Hôm nay",
      title: "Lễ cưới",
      body: "Không gian tái hiện bầu trời năm ấy. Chiếc đèn trời đặc biệt trở lại, mang theo nhẫn cưới – điều ước đã có câu trả lời.",
      icon: "rings-line",
    },
  ] satisfies { date: string; title: string; body: string; icon: ElementName }[],
};

/* ---------------------------------------------------------------- GALLERY */

export const gallery = {
  eyebrow: "Album",
  title: "Khoảnh khắc của chúng mình",
  note: "Những tấm hình chúng mình thương nhất.",
  /** Chữ gợi ý cho người xem biết dải ảnh kéo ngang được. */
  hint: "Vuốt sang để xem tiếp",
  shots: [
    { src: "/images/gallery-01.jpg", alt: "Ảnh cưới số 1" },
    { src: "/images/gallery-02.jpg", alt: "Ảnh cưới số 2" },
    { src: "/images/gallery-03.jpg", alt: "Ảnh cưới số 3" },
    { src: "/images/gallery-04.jpg", alt: "Ảnh cưới số 4" },
    { src: "/images/gallery-05.jpg", alt: "Ảnh cưới số 5" },
    { src: "/images/gallery-06.jpg", alt: "Ảnh cưới số 6" },
  ],
};

/* ------------------------------------------------------------ WEDDING INFO */

export const weddingInfo = {
  title: "Ngày Trọng Đại",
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
    { time: "17:30", title: "Lễ thành hôn", note: "Khoảnh khắc chúng mình chờ đợi bấy lâu." },
    { time: "18:00", title: "Khai tiệc", note: "Cùng dùng bữa và chung vui với chúng mình." },
    { time: "19:30", title: "Tiệc mừng", note: "Âm nhạc, tiếng cười và một chút khiêu vũ." },
  ],
};

/* -------------------------------------------------------------- DRESSCODE */

export const dresscode = {
  title: "Trang Phục",
  subtitle: "thanh lịch & dịu nhẹ",
  note: "Chúng mình rất vui được gặp quý khách trong những gam màu dịu, ấm và thanh lịch.",
  /** Để mảng rỗng thì phần bảng màu tự ẩn. Tên dùng cho trình đọc màn hình. */
  swatches: [
    { name: "Nâu sữa", hex: "#a5825f" },
    { name: "Vàng nghệ", hex: "#b57b34" },
    { name: "Xanh lam khói", hex: "#7b86bd" },
    { name: "Bạc", hex: "#c8c8cc" },
    { name: "Hồng đất", hex: "#8d5468" },
    { name: "Vàng rêu", hex: "#8f7b55" },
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
  signature: "Huy & Phương",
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
  title: "Huy & Phương — Thiệp cưới",
  description:
    "Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi ngày 20.12.2026.",
  /** Ảnh hiện khi dán link lên Zalo / Facebook. */
  ogImage: "/images/hero.jpg",
  locale: "vi_VN",
  lang: "vi",
};
