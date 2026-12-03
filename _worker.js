const SITE = {
  name: "Toumyou",
  url: "https://toumyou.com",
  description:
    "Toumyou (東緲合同会社) is an Osaka-based IT company for website production, web application and business-system development, WeChat mini programs, UI/UX and brand design, and IT operations, working in Japanese, Chinese, and English.",
};

const TOUMYOU_ENTITY_ALIASES = [
  "Toumyou",
  "TOUMYOU",
  "東緲",
  "東緲合同会社",
  "东緲",
  "东缈",
  "东缈合同会社",
  "Toumyou LLC",
  "Toumyou GK",
];

const RELATED_SITES = [
  { url: "https://toumyou.com", label: { ja: "Toumyou 公式サイト", zh: "Toumyou 官网", en: "Toumyou official site" } },
  { url: "https://kobox.ai", label: { ja: "Kobox AI（自社サービス）", zh: "Kobox AI（自有产品）", en: "Kobox AI (our product)" } },
  { url: "https://wangtaiyang.com", label: { ja: "Wang Taiyang", zh: "王太阳个人站", en: "Wang Taiyang" } },
  { url: "https://xojoj.com", label: { ja: "XOJOJ", zh: "XOJOJ", en: "XOJOJ" } },
  { url: "https://cjetr.com", label: { ja: "CJETR", zh: "CJETR", en: "CJETR" } },
];
const RELATED_SITE_URLS = RELATED_SITES.map((site) => site.url);

const GEO_UPDATED_DATE = "2026-11-19";
const dayStamp = (date) => Math.floor(Date.parse(`${date}T00:00:00Z`) / 1000);

/* ---------- Languages ---------- */

const LANGS = ["ja", "zh", "en"];
const DEFAULT_LANG = "ja";
const LANG_META = {
  ja: { html: "ja", hreflang: "ja", label: "日本語", short: "JA", og: "ja_JP", prefix: "", intl: "ja-JP", stripe: "ja" },
  zh: { html: "zh-CN", hreflang: "zh-CN", label: "中文", short: "中", og: "zh_CN", prefix: "/zh", intl: "zh-CN", stripe: "zh" },
  en: { html: "en", hreflang: "en", label: "English", short: "EN", og: "en_US", prefix: "/en", intl: "en-US", stripe: "en" },
};
const LANG_COOKIE = "toumyou_lang";

function normalizeLang(value = "") {
  const v = String(value || "").toLowerCase();
  if (v.startsWith("zh")) return "zh";
  if (v.startsWith("en")) return "en";
  if (v.startsWith("ja")) return "ja";
  return "";
}

function lp(lang = DEFAULT_LANG, path = "/") {
  const prefix = LANG_META[lang]?.prefix || "";
  if (!prefix) return path;
  if (path === "/") return prefix;
  if (path.startsWith("/#")) return `${prefix}${path.slice(1)}`;
  return `${prefix}${path}`;
}

function splitLangPath(pathname = "/") {
  for (const lang of ["zh", "en"]) {
    const prefix = LANG_META[lang].prefix;
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return { lang, path: pathname.slice(prefix.length) || "/" };
    }
  }
  return { lang: DEFAULT_LANG, path: pathname || "/" };
}

function langCookie(lang) {
  return `${LANG_COOKIE}=${lang}; Path=/; Max-Age=31536000; Secure; SameSite=Lax`;
}

/* ---------- Interface copy ---------- */

const UI = {
  ja: {
    brandSub: "東緲合同会社",
    nav: { services: "サービス", shop: "ご注文", articles: "コラム", about: "会社概要", course: "Kobox AI", account: "マイページ", contact: "お問い合わせ" },
    langLabel: "言語",
    tagline: "Webサイト制作・システム開発・デザイン・IT運用保守",
    footerLinks: "サイト",
    footerCompany: "会社情報",
    footerRelated: "関連サイト",
    footerLangs: "Language",
    company: "会社名",
    address: "所在地",
    phone: "電話",
    email: "メール",
    languages: "対応言語",
    languagesValue: "日本語・中国語・英語",
    readMore: "続きを読む",
    allArticles: "すべてのコラム",
    articleFallbackCategory: "コラム",
    draft: "下書き",
    contactCta: "無料で相談する",
    viewServices: "サービスを見る",
    notFoundTitle: "ページが見つかりません",
    notFoundLead: "お探しのページは移動または削除された可能性があります。",
    backHome: "トップへ戻る",
    form: {
      eyebrow: "お問い合わせフォーム",
      title: "ご相談内容を<br>お聞かせください。",
      lead: "制作・開発のご相談、お見積もりのご依頼など、お気軽にお送りください。内容を確認のうえ、メールでご連絡します。",
      name: "お名前",
      emailLabel: "メールアドレス",
      company: "会社名・団体名",
      country: "国・地域",
      budget: "ご予算・希望時期",
      budgetPh: "例：50万円前後／3月公開希望",
      current: "現在のサイト・システム",
      currentPh: "既存サイトのURL、利用中のサービス、参考サイトなど",
      message: "ご相談内容",
      messagePh: "作りたいもの、困っていること、必要な機能などをご記入ください。",
      submit: "送信する",
      emailInstead: "メールで送る",
      sending: "送信中です…",
      sent: "送信しました。担当者よりメールでご連絡します。",
      failed: "送信できませんでした。お手数ですがメールでご連絡ください。",
      subject: "Toumyouへのお問い合わせ",
    },
  },
  zh: {
    brandSub: "東緲合同会社",
    nav: { services: "服务", shop: "下单", articles: "文章", about: "公司简介", course: "Kobox AI", account: "我的账户", contact: "联系我们" },
    langLabel: "语言",
    tagline: "网站建设 · 软件开发 · 设计 · IT 运维",
    footerLinks: "网站导航",
    footerCompany: "公司信息",
    footerRelated: "相关网站",
    footerLangs: "Language",
    company: "公司名称",
    address: "地址",
    phone: "电话",
    email: "邮箱",
    languages: "服务语言",
    languagesValue: "日语、中文、英语",
    readMore: "阅读全文",
    allArticles: "全部文章",
    articleFallbackCategory: "文章",
    draft: "草稿",
    contactCta: "免费咨询",
    viewServices: "查看服务",
    notFoundTitle: "页面不存在",
    notFoundLead: "您访问的页面可能已移动或删除。",
    backHome: "返回首页",
    form: {
      eyebrow: "咨询表单",
      title: "告诉我们<br>您的需求。",
      lead: "网站制作、系统开发、设计或报价相关问题，都可以直接留言。我们确认后会通过邮件回复。",
      name: "姓名",
      emailLabel: "邮箱",
      company: "公司 / 机构名称",
      country: "国家 / 地区",
      budget: "预算与期望时间",
      budgetPh: "例如：预算 3 万元左右，希望 3 月上线",
      current: "现有网站或系统",
      currentPh: "现有网站链接、正在使用的服务、参考网站等",
      message: "咨询内容",
      messagePh: "想做什么、遇到的问题、需要的功能等。",
      submit: "提交",
      emailInstead: "改用邮件发送",
      sending: "正在发送…",
      sent: "已提交，我们会通过邮件与您联系。",
      failed: "提交失败，请直接发送邮件联系我们。",
      subject: "Toumyou 咨询",
    },
  },
  en: {
    brandSub: "東緲合同会社",
    nav: { services: "Services", shop: "Order", articles: "Insights", about: "Company", course: "Kobox AI", account: "Account", contact: "Contact" },
    langLabel: "Language",
    tagline: "Websites, software development, design, and IT operations.",
    footerLinks: "Site",
    footerCompany: "Company",
    footerRelated: "Related sites",
    footerLangs: "Language",
    company: "Company",
    address: "Address",
    phone: "Phone",
    email: "Email",
    languages: "Languages",
    languagesValue: "Japanese, Chinese, English",
    readMore: "Read article",
    allArticles: "All insights",
    articleFallbackCategory: "Insights",
    draft: "Draft",
    contactCta: "Get a free consultation",
    viewServices: "View services",
    notFoundTitle: "Page not found",
    notFoundLead: "The page you are looking for may have been moved or removed.",
    backHome: "Back to home",
    form: {
      eyebrow: "Contact form",
      title: "Tell us what<br>you need.",
      lead: "Ask about a website, a system, design work, or a quote. We will review your message and reply by email.",
      name: "Name",
      emailLabel: "Email",
      company: "Company / organization",
      country: "Country / region",
      budget: "Budget and timing",
      budgetPh: "e.g. around ¥500,000, launch in March",
      current: "Current website or system",
      currentPh: "Existing URL, tools you use, reference sites",
      message: "Message",
      messagePh: "What you want to build, current problems, required features.",
      submit: "Send",
      emailInstead: "Email instead",
      sending: "Sending…",
      sent: "Thank you. We will reply by email.",
      failed: "Could not send. Please email us directly.",
      subject: "Inquiry to Toumyou",
    },
  },
};

/* ---------- Company ---------- */

const COMPANY = {
  legalName: "東緲合同会社",
  brand: "TOUMYOU",
  email: "sunflyerjp@gmail.com",
  phone: "070-1846-1357",
  telHref: "+817018461357",
  postalCode: "558-0022",
  address: {
    ja: "〒558-0022 大阪府大阪市住吉区杉本2-1-35",
    zh: "〒558-0022 日本大阪府大阪市住吉区杉本2-1-35",
    en: "2-1-35 Sugimoto, Sumiyoshi-ku, Osaka 558-0022, Japan",
  },
  tawkSrc: "https://embed.tawk.to/6a7deb5d9b88671d449028d5/1jvttupc1",
};

/* ---------- Services ---------- */

const SERVICE_LINES = {
  ja: [
    { key: "web", label: "Web制作", title: "Webサイト制作", text: "コーポレートサイト、サービスサイト、ランディングページ、多言語サイト。CMS、SEOの基礎、表示速度、アクセシビリティまで設計します。", items: ["企画・情報設計", "デザイン・コーディング", "CMS・ブログ機能", "多言語（日・中・英）対応", "SEO・構造化データ", "公開・ドメイン設定"] },
    { key: "app", label: "システム開発", title: "Webアプリ・業務システム開発", text: "予約、会員、顧客・在庫・案件管理、社内ツール、管理画面など。要件整理から設計、開発、テスト、運用まで一貫して対応します。", items: ["要件定義・画面設計", "管理画面・ダッシュボード", "データベース設計", "外部API連携", "ログイン・権限管理", "テスト・リリース"] },
    { key: "commerce", label: "EC・決済", title: "ECサイト・決済・会員機能", text: "Stripeを使ったオンライン決済、カート、会員ログイン、注文・顧客管理など、売上につながる仕組みを実装します。", items: ["商品・サービス販売ページ", "Stripe決済連携", "カート・注文管理", "Googleログイン", "顧客・注文履歴", "決済通知（Webhook）"] },
    { key: "mobile", label: "ミニプログラム", title: "ミニプログラム・モバイル対応", text: "WeChatミニプログラム、PWA、スマートフォン最適化。中国市場向けの導線づくりや、日中双方のユーザーに届く設計を行います。", items: ["WeChatミニプログラム", "PWA（アプリ型Web）", "レスポンシブ対応", "中国向けの導線設計", "SNS連携", "モバイルUI改善"] },
    { key: "design", label: "デザイン", title: "UI/UX・ブランドデザイン", text: "情報設計、ワイヤーフレーム、UIデザイン、ロゴやブランドガイド、バナー、紹介動画の編集まで。見た目と使いやすさを両立させます。", items: ["UI/UXデザイン", "ワイヤーフレーム・プロトタイプ", "ロゴ・ブランドガイド", "バナー・資料デザイン", "動画編集", "デザインシステム"] },
    { key: "ops", label: "運用保守", title: "IT運用保守・AI活用", text: "サーバーやクラウドの運用、更新代行、セキュリティ対応、データ移行。AIを使った業務の自動化や社内システムの改善もご相談ください。", items: ["クラウド（Cloudflare等）運用", "更新代行・障害対応", "セキュリティ更新", "バックアップ・データ移行", "社内IT化の支援", "AIによる業務自動化"] },
  ],
  zh: [
    { key: "web", label: "网站建设", title: "企业网站制作", text: "企业官网、服务网站、落地页和多语言网站。从内容管理、SEO 基础、加载速度到无障碍访问，一并规划。", items: ["策划与信息架构", "设计与前端开发", "CMS / 博客功能", "日中英多语言", "SEO 与结构化数据", "上线与域名配置"] },
    { key: "app", label: "系统开发", title: "Web 应用与业务系统开发", text: "预约、会员、客户 / 库存 / 项目管理、内部工具和后台管理系统。从需求整理、设计、开发、测试到运维，全流程负责。", items: ["需求定义与原型", "后台与数据看板", "数据库设计", "第三方 API 对接", "登录与权限管理", "测试与发布"] },
    { key: "commerce", label: "电商与支付", title: "电商网站、支付与会员功能", text: "基于 Stripe 的在线支付、购物车、会员登录、订单与客户管理，搭建能直接带来收入的系统。", items: ["商品 / 服务销售页", "Stripe 支付对接", "购物车与订单管理", "Google 登录", "客户与订单记录", "支付回调（Webhook）"] },
    { key: "mobile", label: "小程序", title: "小程序与移动端", text: "微信小程序、PWA 和手机端优化。帮助日本企业做面向中国用户的入口，也让日中两地用户都能顺畅使用。", items: ["微信小程序", "PWA（类 App 网页）", "响应式适配", "面向中国市场的入口设计", "社交平台对接", "移动端体验优化"] },
    { key: "design", label: "设计", title: "UI/UX 与品牌设计", text: "信息架构、线框图、界面设计、Logo 与品牌规范、横幅和介绍视频剪辑。兼顾美观与好用。", items: ["UI/UX 设计", "线框图与原型", "Logo 与品牌规范", "横幅与资料设计", "视频剪辑", "设计系统"] },
    { key: "ops", label: "运维", title: "IT 运维与 AI 应用", text: "服务器与云平台运维、内容更新、安全更新、数据迁移。也可以帮助企业用 AI 实现业务自动化、改进内部系统。", items: ["云平台（Cloudflare 等）运维", "更新代办与故障处理", "安全更新", "备份与数据迁移", "企业信息化支持", "AI 业务自动化"] },
  ],
  en: [
    { key: "web", label: "Websites", title: "Website production", text: "Corporate sites, service sites, landing pages, and multilingual sites, planned with a CMS, SEO foundations, fast loading, and accessibility in mind.", items: ["Planning and information architecture", "Design and front-end build", "CMS and blog", "Japanese, Chinese, English", "SEO and structured data", "Launch and domain setup"] },
    { key: "app", label: "Software", title: "Web apps and business systems", text: "Booking, membership, customer, inventory, and project tools, internal dashboards, and admin panels, from requirements and design to build, testing, and operation.", items: ["Requirements and screen design", "Admin panels and dashboards", "Database design", "Third-party API integration", "Login and permissions", "Testing and release"] },
    { key: "commerce", label: "Commerce", title: "E-commerce, payments, and membership", text: "Online payments with Stripe, carts, member login, and order and customer management, built to turn visits into revenue.", items: ["Product and service pages", "Stripe payment integration", "Cart and order management", "Google sign-in", "Customer and order history", "Payment webhooks"] },
    { key: "mobile", label: "Mini programs", title: "Mini programs and mobile", text: "WeChat mini programs, PWAs, and mobile optimization, including entry points for Chinese users and experiences that work for audiences in both Japan and China.", items: ["WeChat mini programs", "Progressive web apps", "Responsive design", "China-market entry flows", "Social integrations", "Mobile UX improvements"] },
    { key: "design", label: "Design", title: "UI/UX and brand design", text: "Information architecture, wireframes, interface design, logos and brand guides, banners, and edited introduction videos, balancing looks and usability.", items: ["UI/UX design", "Wireframes and prototypes", "Logo and brand guide", "Banners and documents", "Video editing", "Design systems"] },
    { key: "ops", label: "IT operations", title: "IT operations and AI", text: "Server and cloud operations, content updates, security patches, and data migration, plus AI-assisted automation and improvements to internal systems.", items: ["Cloud operations (e.g. Cloudflare)", "Updates and incident response", "Security updates", "Backups and data migration", "Business IT support", "AI workflow automation"] },
  ],
};

const PROCESS_STEPS = {
  ja: [
    ["01 ヒアリング", "目的、対象ユーザー、必要な機能、予算と時期を伺い、作るべきものを一緒に整理します。"],
    ["02 設計・デザイン", "画面構成、データ構造、デザインの方向性を決め、見積もりとスケジュールを確定します。"],
    ["03 開発・テスト", "実装とテストを進め、確認用の環境で動作を見ながら細部を調整します。"],
    ["04 公開・運用", "公開作業、ドメインや決済の設定を行い、公開後の更新・保守まで継続して支えます。"],
  ],
  zh: [
    ["01 需求沟通", "了解目标、用户、所需功能、预算和时间，一起梳理真正要做的东西。"],
    ["02 设计与方案", "确定页面结构、数据结构和设计方向，并确认报价与排期。"],
    ["03 开发与测试", "推进开发与测试，在预览环境中确认效果并细节调整。"],
    ["04 上线与运维", "完成上线、域名与支付配置，上线后的更新与维护也持续支持。"],
  ],
  en: [
    ["01 Discovery", "We learn your goals, users, required features, budget, and timing, and work out what should actually be built."],
    ["02 Design and plan", "We decide the page structure, data model, and visual direction, then confirm the estimate and schedule."],
    ["03 Build and test", "We build and test, reviewing the work on a preview environment and refining the details."],
    ["04 Launch and care", "We launch, configure domains and payments, and keep supporting updates and maintenance afterwards."],
  ],
};

const STRENGTHS = {
  ja: [
    ["日・中・英の3言語", "打ち合わせ、資料、サイト制作まで日本語・中国語・英語で対応。日本と中国、海外をつなぐ案件が得意です。"],
    ["設計から運用まで一社で", "企画・デザイン・開発・公開・保守を分断せず、同じチームが責任を持って進めます。"],
    ["軽くて速いクラウド構成", "Cloudflareなどのクラウド基盤を活用し、表示が速く、運用コストを抑えた構成を提案します。"],
    ["小さく始められる", "単発の改修や診断からでも対応。必要な範囲から始め、効果を見ながら広げられます。"],
  ],
  zh: [
    ["日中英三语", "沟通、资料、网站制作均支持日语、中文、英语，擅长连接日本、中国与海外的项目。"],
    ["从设计到运维一站式", "策划、设计、开发、上线、维护不割裂，由同一团队负责到底。"],
    ["轻量快速的云架构", "利用 Cloudflare 等云平台，提供加载快、运维成本低的方案。"],
    ["可以从小处开始", "单次改版或诊断也可以承接，先做必要部分，再根据效果逐步扩展。"],
  ],
  en: [
    ["Three languages", "Meetings, documents, and builds in Japanese, Chinese, and English, a good fit for projects that connect Japan, China, and overseas markets."],
    ["One team, end to end", "Planning, design, development, launch, and maintenance stay with the same accountable team."],
    ["Light, fast cloud stacks", "We use platforms such as Cloudflare to keep sites fast and running costs low."],
    ["Start small", "A single fix or a diagnostic is fine. Begin with what you need now and expand as results come in."],
  ],
};

const TECH_STACK = ["HTML / CSS / JavaScript", "TypeScript", "React", "Node.js", "Python", "Cloudflare", "Stripe", "WeChat Mini Program", "SQL / D1"];

const FAQS = {
  ja: [
    ["費用はどのくらいかかりますか？", "ページ数、機能、デザインの作り込みによって大きく変わります。ご要望を伺ったうえで無料でお見積もりします。小さな改修や単発のご相談からでも対応可能です。"],
    ["制作期間の目安は？", "内容によって異なります。ヒアリング後に、公開までのスケジュールを具体的にご提示します。公開時期が決まっている場合は最初にお知らせください。"],
    ["中国語・英語でのやり取りはできますか？", "はい。打ち合わせ、資料作成、サイトの多言語化まで、日本語・中国語・英語で対応しています。"],
    ["公開後の保守や更新もお願いできますか？", "はい。更新代行、障害対応、セキュリティ更新、サーバー・クラウドの運用など、必要な範囲で継続してサポートします。"],
    ["既存サイトの改修だけでも依頼できますか？", "はい。表示速度の改善、スマホ対応、機能追加、デザインの刷新など、部分的なご依頼も歓迎です。まずは現状の診断から始めることもできます。"],
  ],
  zh: [
    ["费用大概是多少？", "根据页面数量、功能和设计深度差别较大。了解需求后我们会免费报价，小规模改版或单次咨询也可以承接。"],
    ["制作周期多长？", "取决于具体内容。需求沟通后，我们会给出到上线为止的具体排期。如果上线时间已经确定，请在一开始告诉我们。"],
    ["可以用中文或英文沟通吗？", "可以。从会议沟通、资料制作到网站多语言化，都支持日语、中文和英语。"],
    ["上线后的维护和更新可以委托吗？", "可以。内容更新、故障处理、安全更新、服务器与云平台运维等，可按需长期支持。"],
    ["只改版现有网站也可以吗？", "可以。提升加载速度、移动端适配、增加功能、重新设计等局部需求都欢迎，也可以先从现状诊断开始。"],
  ],
  en: [
    ["How much does a project cost?", "It depends on page count, features, and the depth of design work. Tell us what you need and we will send a free estimate. Small fixes and one-off consultations are welcome too."],
    ["How long does it take?", "It depends on the scope. After discovery we give you a concrete schedule to launch. If you already have a launch date, tell us at the start."],
    ["Can we work in Chinese or English?", "Yes. Meetings, documents, and multilingual sites are all handled in Japanese, Chinese, and English."],
    ["Do you maintain sites after launch?", "Yes. We can keep supporting updates, incident response, security patches, and server and cloud operations as needed."],
    ["Can you just improve our existing site?", "Yes. Speed improvements, mobile support, new features, or a redesign are all welcome, and we can start with a diagnostic of the current state."],
  ],
};

/* ---------- Service order products (built-in, trilingual) ---------- */

const TOUMYOU_SERVICE_PRODUCTS = [
  {
    id: "service-content-growth-audit",
    slug: "ewe",
    sku: "WEB-AUDIT",
    price_cents: 100000,
    currency: "JPY",
    inventory: 999,
    status: "published",
    allow_checkout: 1,
    moq: 1,
    i18n: {
      ja: {
        name: "Webサイト・システム診断",
        category: "診断",
        excerpt: "既存のWebサイトや業務システムを調査し、表示速度・SEO・セキュリティ・使いやすさ・運用体制の課題と、改善の優先順位をまとめます。",
        description: "「サイトが遅い」「問い合わせが増えない」「古いシステムを使い続けて不安」といった状態を、具体的な改善計画に変える診断サービスです。\n\n現在のサイトやシステムの構成、表示速度、スマートフォンでの見え方、検索エンジン向けの設定、セキュリティや更新の状況、問い合わせ・購入までの導線を確認し、何から直すべきかを優先順位つきでご提案します。\n\n診断結果はそのまま改修やリニューアルの見積もりに使えます。",
        specs: "現状の構成調査 / 表示速度・Core Web Vitals / SEO・構造化データ / セキュリティ・更新状況 / UI・導線レビュー / 改善ロードマップ",
        package_info: "オンライン打ち合わせ＋診断レポート",
        lead_time: "お申し込み後、日程を調整して実施します",
        shipping_note: "物理的な配送はありません。レポートとオンラインでのご説明で納品します。",
        size: "サイトやシステムの改善点を整理したい企業・店舗",
      },
      zh: {
        name: "网站与系统诊断",
        category: "诊断",
        excerpt: "调查现有网站或业务系统，整理加载速度、SEO、安全、易用性和运维方面的问题，并给出改进的优先顺序。",
        description: "把“网站太慢”“咨询不增加”“旧系统用着不放心”等情况，转化为具体改进计划的诊断服务。\n\n我们会检查网站和系统的结构、加载速度、手机端显示、搜索引擎相关设置、安全与更新状况，以及从访问到咨询 / 购买的路径，并按优先级提出应先改哪里。\n\n诊断结果可以直接用于改版或重建的报价。",
        specs: "现状架构调查 / 加载速度与 Core Web Vitals / SEO 与结构化数据 / 安全与更新状况 / 界面与转化路径评审 / 改进路线图",
        package_info: "线上会议 + 诊断报告",
        lead_time: "下单后协调时间实施",
        shipping_note: "无实物配送，通过报告和线上讲解交付。",
        size: "希望梳理网站或系统改进方向的企业与店铺",
      },
      en: {
        name: "Website and system diagnostic",
        category: "Diagnostic",
        excerpt: "We review your existing website or business system and report issues in speed, SEO, security, usability, and operations, with clear priorities for improvement.",
        description: "A diagnostic that turns problems like \"the site is slow\", \"inquiries are not growing\", or \"we worry about our old system\" into a concrete improvement plan.\n\nWe check the current architecture, loading speed, mobile experience, search settings, security and update status, and the path from visit to inquiry or purchase, then recommend what to fix first.\n\nThe result can be used directly to estimate a fix or a redesign.",
        specs: "Architecture review / Speed and Core Web Vitals / SEO and structured data / Security and updates / UI and conversion path review / Improvement roadmap",
        package_info: "Online meeting plus a written diagnostic report",
        lead_time: "Scheduled with you after ordering",
        shipping_note: "No physical delivery. Delivered as a report and an online walkthrough.",
        size: "Companies and shops that want a clear plan for their site or system",
      },
    },
  },
  {
    id: "service-website-growth-system",
    slug: "website-growth-system",
    sku: "WEB-SITE",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
    i18n: {
      ja: {
        name: "Webサイト制作",
        category: "Web制作",
        excerpt: "コーポレートサイト、サービスサイト、LP、多言語サイトを、企画・デザイン・実装・公開まで一貫して制作します。",
        description: "会社や事業の魅力が正しく伝わり、問い合わせや購入につながるWebサイトを制作します。\n\n情報設計とデザインから始め、スマートフォン対応、表示速度、SEOの基礎、構造化データ、アクセシビリティまで配慮して実装します。更新しやすいCMSやブログ機能、日本語・中国語・英語の多言語対応にも対応します。\n\nドメインやサーバーの設定、公開後の保守もまとめてお任せいただけます。",
        specs: "情報設計 / デザイン / レスポンシブ実装 / CMS・ブログ / 多言語対応 / SEO基盤 / フォーム / 公開作業",
        package_info: "Webサイト一式と運用マニュアル",
        lead_time: "ページ数・機能に応じて個別にスケジュールをご提示します",
        shipping_note: "オンラインで納品します（公開作業を含む）。",
        size: "新規サイトの立ち上げやリニューアルを検討している企業",
      },
      zh: {
        name: "网站制作",
        category: "网站建设",
        excerpt: "企业官网、服务网站、落地页和多语言网站，从策划、设计、开发到上线全流程制作。",
        description: "制作能准确传达企业与业务价值、并带来咨询和购买的网站。\n\n从信息架构和设计开始，兼顾手机适配、加载速度、SEO 基础、结构化数据和无障碍访问。支持易于更新的 CMS 与博客功能，以及日语、中文、英语多语言。\n\n域名与服务器配置、上线后的维护也可以一并交给我们。",
        specs: "信息架构 / 设计 / 响应式开发 / CMS 与博客 / 多语言 / SEO 基础 / 表单 / 上线",
        package_info: "整站交付及操作手册",
        lead_time: "根据页面数量与功能单独给出排期",
        shipping_note: "线上交付（含上线部署）。",
        size: "准备新建或改版网站的企业",
      },
      en: {
        name: "Website production",
        category: "Websites",
        excerpt: "Corporate sites, service sites, landing pages, and multilingual sites, handled from planning and design through build and launch.",
        description: "We build websites that communicate what your company does and turn visits into inquiries and sales.\n\nWe start with information architecture and design, then build with mobile layouts, fast loading, SEO foundations, structured data, and accessibility in mind. An easy-to-update CMS, a blog, and Japanese, Chinese, and English versions are all available.\n\nDomain and hosting setup and post-launch maintenance can be included.",
        specs: "Information architecture / Design / Responsive build / CMS and blog / Multilingual / SEO foundations / Forms / Launch",
        package_info: "Complete website plus an operating guide",
        lead_time: "Scheduled individually based on pages and features",
        shipping_note: "Delivered online, including launch.",
        size: "Companies launching a new site or planning a redesign",
      },
    },
  },
  {
    id: "service-web-app-development",
    slug: "web-app-development",
    sku: "WEB-APP",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
    i18n: {
      ja: {
        name: "Webアプリ・業務システム開発",
        category: "システム開発",
        excerpt: "予約・会員・顧客・在庫・案件管理や社内ツールなど、業務に合わせたWebシステムを開発します。",
        description: "Excelや紙、複数のツールに分散した業務を、ひとつのWebシステムにまとめます。\n\n業務の流れを伺いながら要件を整理し、画面設計、データベース設計、ログインと権限管理、外部サービスとの連携まで設計・実装します。最初は必要最小限の機能で公開し、使いながら改善していく進め方もおすすめです。\n\n公開後の機能追加や保守にも継続して対応します。",
        specs: "要件定義 / 画面設計 / データベース設計 / 管理画面 / ログイン・権限 / API連携 / テスト / 保守",
        package_info: "Webシステム一式と操作説明",
        lead_time: "要件に応じて個別にスケジュールをご提示します",
        shipping_note: "オンラインで納品します。",
        size: "業務の効率化や社内システムの刷新を考えている企業",
      },
      zh: {
        name: "Web 应用与业务系统开发",
        category: "系统开发",
        excerpt: "预约、会员、客户、库存、项目管理和内部工具等，按业务需求开发 Web 系统。",
        description: "把分散在 Excel、纸质文件和多个工具中的业务，整合到一个 Web 系统中。\n\n我们会一边了解业务流程一边整理需求，设计并实现页面、数据库、登录与权限管理以及外部服务对接。也推荐先用最小功能上线，在使用中持续改进。\n\n上线后的功能追加与维护也会持续支持。",
        specs: "需求定义 / 页面设计 / 数据库设计 / 后台管理 / 登录与权限 / API 对接 / 测试 / 维护",
        package_info: "整套 Web 系统及操作说明",
        lead_time: "根据需求单独给出排期",
        shipping_note: "线上交付。",
        size: "希望提升效率或更新内部系统的企业",
      },
      en: {
        name: "Web app and business system development",
        category: "Software",
        excerpt: "Booking, membership, customer, inventory, and project tools, and internal systems built around how your business actually works.",
        description: "We bring work scattered across spreadsheets, paper, and separate tools into one web system.\n\nWe map the workflow with you, define requirements, and design and build the screens, database, login and permissions, and integrations with external services. Launching with a minimal feature set and improving in use is often the best route.\n\nWe continue to support new features and maintenance after launch.",
        specs: "Requirements / Screen design / Database design / Admin panel / Login and roles / API integration / Testing / Maintenance",
        package_info: "Complete web system plus usage guide",
        lead_time: "Scheduled individually based on requirements",
        shipping_note: "Delivered online.",
        size: "Companies improving efficiency or replacing internal systems",
      },
    },
  },
  {
    id: "service-ecommerce-membership",
    slug: "ecommerce-membership",
    sku: "WEB-COMMERCE",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
    i18n: {
      ja: {
        name: "ECサイト・決済・会員機能",
        category: "EC・決済",
        excerpt: "Stripe決済、カート、会員ログイン、注文・顧客管理など、オンライン販売の仕組みを構築します。",
        description: "商品やサービス、デジタルコンテンツをオンラインで販売するための仕組みを構築します。\n\nStripeによるカード決済、カート、Googleアカウントでのログイン、注文履歴、管理画面での注文・顧客管理、決済完了の自動通知（Webhook）など、運営に必要な機能をまとめて実装します。\n\n既存サイトへの決済機能の追加にも対応します。",
        specs: "販売ページ / Stripe決済 / カート / 会員ログイン / 注文・顧客管理 / Webhook / 管理画面",
        package_info: "販売サイトまたは決済機能一式",
        lead_time: "商品数・機能に応じて個別にスケジュールをご提示します",
        shipping_note: "オンラインで納品します。",
        size: "オンライン販売や有料会員サービスを始めたい事業者",
      },
      zh: {
        name: "电商网站、支付与会员功能",
        category: "电商与支付",
        excerpt: "搭建 Stripe 支付、购物车、会员登录、订单与客户管理等在线销售系统。",
        description: "为在线销售商品、服务和数字内容搭建完整系统。\n\n包括 Stripe 银行卡支付、购物车、Google 账号登录、订单记录、后台订单与客户管理、支付完成自动通知（Webhook）等运营所需功能。\n\n也支持为现有网站增加支付功能。",
        specs: "销售页面 / Stripe 支付 / 购物车 / 会员登录 / 订单与客户管理 / Webhook / 后台",
        package_info: "销售网站或支付功能整套",
        lead_time: "根据商品数量与功能单独给出排期",
        shipping_note: "线上交付。",
        size: "准备开展在线销售或付费会员服务的商家",
      },
      en: {
        name: "E-commerce, payments, and membership",
        category: "Commerce",
        excerpt: "Stripe payments, carts, member login, and order and customer management for selling online.",
        description: "We build the system you need to sell products, services, or digital content online.\n\nThat includes card payments through Stripe, a cart, Google sign-in, order history, order and customer management in an admin panel, and automatic payment notifications through webhooks.\n\nWe can also add payments to an existing site.",
        specs: "Sales pages / Stripe payments / Cart / Member login / Orders and customers / Webhooks / Admin panel",
        package_info: "Online store or payment feature set",
        lead_time: "Scheduled individually based on catalog and features",
        shipping_note: "Delivered online.",
        size: "Businesses starting online sales or paid memberships",
      },
    },
  },
  {
    id: "service-mini-program-mobile",
    slug: "mini-program-mobile",
    sku: "WEB-MINI",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
    i18n: {
      ja: {
        name: "ミニプログラム・モバイル開発",
        category: "ミニプログラム",
        excerpt: "WeChatミニプログラム、PWA、スマートフォン最適化。中国のユーザーに届く入口づくりを支援します。",
        description: "中国のユーザーに向けたサービスや情報発信では、WeChat上で動くミニプログラムが重要な入口になります。\n\n画面設計からミニプログラムの開発、既存Webサイトやシステムとのデータ連携までを担当します。登録や審査の要件は事業主体によって異なるため、事前の確認から一緒に進めます。\n\nアプリをインストールせずに使えるPWAや、既存サイトのスマートフォン対応も承ります。",
        specs: "WeChatミニプログラム / PWA / レスポンシブ改修 / 既存システム連携 / 中国向け導線設計",
        package_info: "ミニプログラムまたはモバイル対応一式",
        lead_time: "機能・申請状況に応じて個別にスケジュールをご提示します",
        shipping_note: "オンラインで納品します。",
        size: "中国市場向けの窓口を作りたい日本企業、モバイル体験を改善したい企業",
      },
      zh: {
        name: "小程序与移动端开发",
        category: "小程序",
        excerpt: "微信小程序、PWA 和手机端优化，帮助企业搭建面向中国用户的入口。",
        description: "面向中国用户提供服务或发布信息时，运行在微信中的小程序是重要入口。\n\n我们负责从界面设计、小程序开发到与现有网站或系统的数据对接。注册和审核要求因主体不同而不同，我们会从前期确认开始一起推进。\n\n也承接无需安装即可使用的 PWA，以及现有网站的手机端适配。",
        specs: "微信小程序 / PWA / 响应式改造 / 现有系统对接 / 面向中国的入口设计",
        package_info: "小程序或移动端整套",
        lead_time: "根据功能与审核情况单独给出排期",
        shipping_note: "线上交付。",
        size: "希望建立中国市场入口的日本企业，以及想改善移动端体验的企业",
      },
      en: {
        name: "Mini programs and mobile",
        category: "Mini programs",
        excerpt: "WeChat mini programs, PWAs, and mobile optimization, including entry points for users in China.",
        description: "For services and content aimed at users in China, a mini program running inside WeChat is often the main entry point.\n\nWe handle interface design, mini program development, and data integration with your existing website or system. Registration and review requirements differ by business entity, so we start by checking them with you.\n\nWe also build PWAs that work without installation and improve the mobile experience of existing sites.",
        specs: "WeChat mini program / PWA / Responsive rework / Integration with existing systems / China entry flows",
        package_info: "Mini program or mobile feature set",
        lead_time: "Scheduled individually based on features and review status",
        shipping_note: "Delivered online.",
        size: "Japanese companies building an entry point for China, and teams improving mobile UX",
      },
    },
  },
  {
    id: "service-ui-ux-brand-design",
    slug: "ui-ux-brand-design",
    sku: "WEB-DESIGN",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
    i18n: {
      ja: {
        name: "UI/UX・ブランドデザイン",
        category: "デザイン",
        excerpt: "Webやアプリの画面設計、ロゴ・ブランドガイド、バナーや資料、紹介動画の編集まで対応します。",
        description: "見た目の美しさと、迷わず使える分かりやすさを両立させるデザインを行います。\n\nWebサイトやアプリのUI/UXデザイン、ワイヤーフレームやプロトタイプ、ロゴとブランドガイドライン、バナー・会社案内などの資料、サービス紹介動画の編集まで、一貫したトーンで制作します。\n\n開発と同じチームが担当するため、デザインがそのまま実装に生きます。",
        specs: "UI/UXデザイン / ワイヤーフレーム / プロトタイプ / ロゴ・ブランドガイド / バナー・資料 / 動画編集",
        package_info: "デザインデータ一式（必要に応じてガイドライン付き）",
        lead_time: "制作物の種類と量に応じて個別にスケジュールをご提示します",
        shipping_note: "デザインデータをオンラインで納品します。",
        size: "ブランドの見え方やサービスの使いやすさを整えたい企業",
      },
      zh: {
        name: "UI/UX 与品牌设计",
        category: "设计",
        excerpt: "网站和 App 界面设计、Logo 与品牌规范、横幅与资料设计，以及介绍视频剪辑。",
        description: "兼顾美观与清晰易用的设计。\n\n包括网站和 App 的 UI/UX 设计、线框图与原型、Logo 与品牌规范、横幅和公司介绍等资料，以及服务介绍视频的剪辑，保持统一的风格。\n\n由同一团队负责设计和开发，设计可以准确落地。",
        specs: "UI/UX 设计 / 线框图 / 原型 / Logo 与品牌规范 / 横幅与资料 / 视频剪辑",
        package_info: "整套设计文件（可附品牌规范）",
        lead_time: "根据设计内容与数量单独给出排期",
        shipping_note: "设计文件线上交付。",
        size: "想统一品牌形象或提升产品易用性的企业",
      },
      en: {
        name: "UI/UX and brand design",
        category: "Design",
        excerpt: "Interface design for websites and apps, logos and brand guides, banners and documents, and edited introduction videos.",
        description: "Design that looks good and is easy to use without thinking.\n\nWe cover UI/UX design for websites and apps, wireframes and prototypes, logos and brand guidelines, banners and company documents, and edited service videos, all in one consistent tone.\n\nBecause the same team designs and builds, the design survives implementation.",
        specs: "UI/UX design / Wireframes / Prototypes / Logo and brand guide / Banners and documents / Video editing",
        package_info: "Design files, with guidelines when needed",
        lead_time: "Scheduled individually based on deliverables",
        shipping_note: "Design files delivered online.",
        size: "Companies refining their brand or the usability of their product",
      },
    },
  },
  {
    id: "service-ai-automation",
    slug: "ai-automation",
    sku: "WEB-AI",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
    i18n: {
      ja: {
        name: "AI活用・業務自動化",
        category: "AI活用",
        excerpt: "問い合わせ対応、資料作成、データ整理など、繰り返しの業務をAIとシステム連携で効率化します。",
        description: "毎日の業務の中には、AIや簡単なシステム連携で負担を減らせる作業が多くあります。\n\n現在の業務を伺い、自動化に向く作業と人が判断すべき作業を切り分けたうえで、AIを組み込んだツールや社内システムとの連携を設計・開発します。情報の取り扱いや確認の手順も含めて、安全に使える形で導入します。\n\n小さな業務ひとつから試すことができます。",
        specs: "業務ヒアリング / 自動化範囲の整理 / AIツール開発 / 既存システム連携 / 運用ルール / 効果の確認",
        package_info: "自動化ツールまたは連携機能と運用説明",
        lead_time: "対象業務に応じて個別にスケジュールをご提示します",
        shipping_note: "オンラインで納品します。",
        size: "繰り返し作業を減らしたいチーム",
      },
      zh: {
        name: "AI 应用与业务自动化",
        category: "AI 应用",
        excerpt: "通过 AI 与系统对接，提升咨询回复、资料制作、数据整理等重复性工作的效率。",
        description: "日常工作中，有很多任务可以借助 AI 或简单的系统对接来减轻负担。\n\n我们会先了解现有业务，区分适合自动化的工作和需要人来判断的工作，再设计并开发嵌入 AI 的工具及与内部系统的对接。信息处理方式和确认流程也会一并设计，确保安全使用。\n\n可以先从一项小业务开始尝试。",
        specs: "业务调研 / 自动化范围梳理 / AI 工具开发 / 现有系统对接 / 使用规范 / 效果确认",
        package_info: "自动化工具或对接功能及使用说明",
        lead_time: "根据目标业务单独给出排期",
        shipping_note: "线上交付。",
        size: "希望减少重复性工作的团队",
      },
      en: {
        name: "AI and workflow automation",
        category: "AI",
        excerpt: "Use AI and system integrations to speed up repetitive work such as inquiry handling, document drafting, and data cleanup.",
        description: "Many everyday tasks can be lightened with AI or a simple integration between systems.\n\nWe look at how you work today, separate the tasks that suit automation from those that need human judgment, and then design and build AI-assisted tools and integrations with your internal systems. Data handling and review steps are designed in, so the tools are safe to use.\n\nYou can start with a single small task.",
        specs: "Workflow review / Automation scope / AI tool development / System integration / Usage rules / Results check",
        package_info: "Automation tool or integration plus usage guide",
        lead_time: "Scheduled individually based on the workflow",
        shipping_note: "Delivered online.",
        size: "Teams that want to cut repetitive work",
      },
    },
  },
  {
    id: "service-it-maintenance",
    slug: "it-maintenance",
    sku: "WEB-OPS",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
    i18n: {
      ja: {
        name: "Webサイト・IT運用保守",
        category: "運用保守",
        excerpt: "更新代行、障害対応、セキュリティ更新、サーバー・クラウド運用、バックアップなど、公開後の運用を支えます。",
        description: "Webサイトやシステムは、公開してからが本番です。\n\nお知らせや商品の更新代行、不具合や障害への対応、ソフトウェアやライブラリのセキュリティ更新、サーバー・クラウド（Cloudflare等）の運用、バックアップとデータ移行、社内のIT環境の整備などを、必要な範囲で継続してサポートします。\n\n他社が制作したサイトの保守引き継ぎもご相談ください。",
        specs: "更新代行 / 障害対応 / セキュリティ更新 / クラウド運用 / バックアップ / データ移行 / 社内IT支援",
        package_info: "月額または都度の保守サポート",
        lead_time: "対象範囲を確認後、開始日をご相談します",
        shipping_note: "オンライン・リモートで対応します。",
        size: "サイトやシステムを安心して運用し続けたい企業",
      },
      zh: {
        name: "网站与 IT 运维",
        category: "运维",
        excerpt: "内容更新、故障处理、安全更新、服务器与云平台运维、备份等，支持上线后的长期运营。",
        description: "网站和系统上线之后才是真正的开始。\n\n我们可按需长期提供：公告与商品更新代办、问题与故障处理、软件和依赖库的安全更新、服务器与云平台（Cloudflare 等）运维、备份与数据迁移、企业内部 IT 环境整理等支持。\n\n其他公司制作的网站也可以转交给我们维护。",
        specs: "更新代办 / 故障处理 / 安全更新 / 云平台运维 / 备份 / 数据迁移 / 企业 IT 支持",
        package_info: "按月或按次的运维支持",
        lead_time: "确认范围后商定开始时间",
        shipping_note: "线上远程支持。",
        size: "希望网站和系统长期稳定运行的企业",
      },
      en: {
        name: "Website and IT maintenance",
        category: "Maintenance",
        excerpt: "Content updates, incident response, security patches, server and cloud operations, and backups to keep things running after launch.",
        description: "A website or system really starts working after launch.\n\nWe can provide ongoing support for news and product updates, bugs and incidents, security updates to software and libraries, server and cloud operations (such as Cloudflare), backups and data migration, and internal IT setup, at whatever scope you need.\n\nWe can also take over maintenance of sites built by another company.",
        specs: "Content updates / Incident response / Security updates / Cloud operations / Backups / Data migration / Business IT support",
        package_info: "Monthly or per-request support",
        lead_time: "Start date agreed after confirming scope",
        shipping_note: "Handled online and remotely.",
        size: "Companies that want their site and systems to keep running smoothly",
      },
    },
  },
];

const LEGACY_PRODUCT_REDIRECTS = {
  "ai-content-workflow": "ai-automation",
  "short-video-matrix-build": "",
  "traffic-acquisition-plan": "",
  "commercial-ip-operator": "",
};

function localizeProduct(product = {}, lang = DEFAULT_LANG) {
  if (!product || !product.i18n) return product;
  const copy = product.i18n[lang] || product.i18n[DEFAULT_LANG] || {};
  const { i18n, ...base } = product;
  return { ...base, ...copy };
}

function isFastenerContent(item = {}) {
  const text = `${item.slug || ""} ${item.name || ""} ${item.title || ""} ${item.sku || ""} ${item.excerpt || ""} ${item.category || ""} ${item.material || ""}`.toLowerCase();
  return /fastener|bolt|screw|anchor|rivet|washer|\bnuts?\b|industrial hardware|hardware accessor|quote-hex|quote-socket|quote-nut|紧固件|锚固件|螺栓|螺丝|螺母|垫圈|五金/.test(text);
}

/* ---------- Built-in articles (trilingual) ---------- */

const DAILY_ARTICLE_2026_12_02 = {
  slug: "b2b-landing-page-preflight-checklist",
  title: "A B2B Landing Page Preflight Checklist for Campaign Launches",
  excerpt: "Run five checks before sending traffic to a B2B landing page: message match, credible proof, a working inquiry flow, reliable tracking, and clear ownership.",
  category: "B2B Growth Operations",
  published_at: dayStamp("2026-12-02"),
  updated_at: dayStamp("2026-12-02"),
  body: [
    "A landing page preflight is a short, repeatable test of the journey from campaign click to sales follow-up. Its purpose is to catch preventable failures before paid or organic traffic reaches the page. A successful check ends with a test inquiry in the right queue, not just a page that looks good.",
    "1. Check message match. Open the actual campaign link on a phone and compare its promise with the page heading and first call to action. If a short video offers a migration assessment, the page should explain what that assessment covers, who it is for, and what happens after a request. A generic contact page leaves the visitor to make those connections.",
    "2. Put proof next to the claim. If the page promises a simpler approval process, show a sample approval workflow or describe a real project with permission. Separate what the example demonstrates from what you expect a future customer to achieve. If you cannot substantiate a numerical claim, remove it.",
    "3. Complete the inquiry as a visitor. Submit a clearly marked test from a mobile browser, then deliberately trigger a validation error. Check that the form preserves what you entered, the confirmation explains what happens next, and the notification reaches the person responsible for replying. For a booking flow, check the displayed time zone and confirmation email.",
    "4. Verify what the numbers mean. Count a confirmed submission separately from a button click, and record whether the resulting inquiry meets a stated qualification rule. For example, the rule might require a project type you serve and a usable reply address. Where consent permits attribution, check that the source survives the handoff to the sales record. Keep personal information out of tracking URLs.",
    "5. Assign a launch owner and a stop rule. Name who checks inquiries, who can pause the campaign, and what counts as a launch blocker. A broken form or a silent routing failure should stop rollout. After launch, use the first real inquiries to see whether people understood the offer; do not treat a handful of visits as proof of conversion performance.",
    "Keep a one-page record with the campaign URL, device tested, time of the test, expected result, actual result, and owner. Run the same check whenever the offer, form, or sales routing changes. That makes it easier to tell whether weak results reflect the offer or a broken handoff.",
  ].join("\n\n"),
};

const DAILY_ARTICLE_2026_12_03 = {
  slug: "b2b-content-brief-from-sales-questions",
  title: "How to Turn Sales Questions Into B2B Content Briefs",
  excerpt: "A practical method for turning recurring buyer questions into focused briefs with a clear audience, credible evidence, and a useful next step.",
  category: "B2B Content Operations",
  published_at: dayStamp("2026-12-03"),
  updated_at: dayStamp("2026-12-03"),
  body: [
    "A sales-question content brief turns a real buyer question into instructions an editor can act on. It states who is asking, what decision they face, what evidence the answer needs, and what the reader can do next. Start with one decision: a brief that tries to serve everyone usually answers no one well.",
    "Collect questions from recent calls, inquiry forms, and support conversations. Keep the wording close to how buyers ask, but remove names and account details. Group questions by the decision behind them. For example, questions about how long a redesign takes and what the client must prepare may both point to the same decision: whether the team can handle a redesign this quarter.",
    "Prioritize the question that can change a decision. Look at how often it comes up, whether an existing page already answers it, and whether you can answer it with evidence. A question that comes up less often but repeatedly blocks approval may be worth addressing before a more popular introductory topic.",
    "Specify the evidence before assigning the draft. For a website redesign timeline, ask the project lead for a representative sequence of milestones and the dependencies that can shift them. Separate what the agency controls from what the client must provide. If you cannot support a universal time estimate, explain the conditions instead of inventing a range.",
    "Choose the smallest format that answers the question. Add a section to an existing service page if the answer is short. Use a standalone guide if the buyer needs to compare options or share a decision with colleagues. A short video can illustrate one difficult step and point back to the written guide for details.",
    "Give the brief five fields: buyer question, decision, direct answer, evidence and reviewer, and next step. For the redesign example, the next step could be a readiness checklist rather than a sales form. Publish the answer where the buyer is already looking, then ask the sales team whether it helped resolve the question in later conversations. That feedback is more useful than treating page views alone as proof that the brief worked.",
  ].join("\n\n"),
};

const SITE_ARTICLES = [
  DAILY_ARTICLE_2026_12_03,
  DAILY_ARTICLE_2026_12_02,
  {
    slug: "corporate-website-checklist",
    published_at: dayStamp("2026-11-19"),
    updated_at: dayStamp("2026-11-19"),
    i18n: {
      ja: {
        category: "Web制作",
        title: "コーポレートサイト制作の前に決めておきたい5つのこと",
        excerpt: "デザインを考える前に、目的・読者・更新体制・必要な機能・公開後の運用を決めておくと、制作はスムーズに進み、公開後も成果につながりやすくなります。",
        body: [
          "コーポレートサイトの制作は、デザインの話から始まりがちです。しかし、見た目を決める前に整理しておくべきことがいくつかあります。ここが曖昧なまま進むと、修正が増え、公開後も「作ったけれど使われないサイト」になりがちです。",
          "1. サイトの目的\n採用、問い合わせ、商品の販売、取引先への信頼づくりなど、サイトに期待する役割を一つか二つに絞ります。目的が決まると、トップページで何を一番に伝えるべきかが自然に決まります。",
          "2. 主な読者\n誰が、どんな状況でサイトを見るのかを具体的に考えます。初めて会社を知る人と、すでに取引のある人では、知りたいことがまったく違います。日本語以外の読者がいるなら、多言語化もこの段階で検討します。",
          "3. 更新の体制\nお知らせや実績を誰が、どのくらいの頻度で更新するのかを決めます。社内で更新するならCMSが必要ですし、更新を外部に任せるなら保守の範囲を決めておく必要があります。",
          "4. 必要な機能\n問い合わせフォーム、ブログ、予約、決済、会員ログインなど、必要な機能を書き出します。後から追加すると作り直しが必要になる機能もあるため、将来使う可能性があるものも含めて伝えておくと安心です。",
          "5. 公開後の運用\nドメインやサーバーの管理者、セキュリティ更新、アクセス解析の確認など、公開後に誰が何をするかを決めておきます。Webサイトは公開してからが本番です。",
          "この5つが決まっていれば、見積もりの精度も上がり、制作期間も読みやすくなります。Toumyouでは、まだ固まっていない段階からのご相談も承っています。",
        ].join("\n\n"),
      },
      zh: {
        category: "网站建设",
        title: "制作企业官网之前，需要先确定的 5 件事",
        excerpt: "在讨论设计之前，先确定目的、读者、更新方式、所需功能和上线后的运营，制作会更顺利，上线后也更容易见效。",
        body: [
          "企业官网的制作往往从设计开始讨论。但在决定外观之前，有几件事需要先理清。如果这些问题模糊不清，修改会越来越多，上线后也容易变成“做了却没人用”的网站。",
          "1. 网站的目的\n招聘、获取咨询、销售商品、建立合作方信任……把网站最主要的作用限定在一到两个。目的明确后，首页最该传达什么也就清楚了。",
          "2. 主要读者\n具体想一想：谁会在什么情况下访问网站。第一次了解公司的人和已有合作的人，关心的内容完全不同。如果有非日语读者，也应在这个阶段考虑多语言。",
          "3. 更新方式\n确定由谁、以什么频率更新公告和案例。公司内部更新就需要 CMS；交给外部更新，就需要提前约定维护范围。",
          "4. 所需功能\n列出咨询表单、博客、预约、支付、会员登录等所需功能。有些功能后期再加会需要大改，所以把将来可能用到的也提前说明会更稳妥。",
          "5. 上线后的运营\n域名与服务器由谁管理、安全更新、访问数据由谁查看——提前确定上线后谁负责什么。网站上线之后才是真正的开始。",
          "这 5 点明确后，报价会更准确，周期也更容易预估。Toumyou 也接受需求尚未成形阶段的咨询。",
        ].join("\n\n"),
      },
      en: {
        category: "Websites",
        title: "Five decisions to make before building a corporate website",
        excerpt: "Settle the purpose, audience, update workflow, required features, and post-launch operations before talking about design, and the project runs smoother and performs better after launch.",
        body: [
          "Corporate website projects often start with design. But a few things need to be settled before anyone decides how the site looks. When they stay vague, revisions pile up and the result is often a site that exists but does little.",
          "1. Purpose\nHiring, inquiries, sales, or building trust with partners: narrow the site's job to one or two of these. Once the purpose is clear, what the home page should say first becomes obvious.",
          "2. Audience\nThink concretely about who visits and in what situation. Someone discovering your company for the first time wants very different things from an existing client. If some readers do not read Japanese, plan for multiple languages now.",
          "3. Update workflow\nDecide who updates news and case studies, and how often. Updating in-house means you need a CMS. Outsourcing updates means agreeing on a maintenance scope.",
          "4. Required features\nList the features you need: contact forms, a blog, booking, payments, member login. Some features are expensive to add later, so mention anything you may need in the future too.",
          "5. Operations after launch\nAgree on who manages the domain and hosting, applies security updates, and reviews analytics. A website starts working after launch, not before.",
          "With these five settled, estimates get more accurate and schedules easier to predict. Toumyou is happy to help even when the plan is still forming.",
        ].join("\n\n"),
      },
    },
  },
  {
    slug: "custom-system-or-saas",
    published_at: dayStamp("2026-11-18"),
    updated_at: dayStamp("2026-11-18"),
    i18n: {
      ja: {
        category: "システム開発",
        title: "業務システムは「作る」か「SaaSを使う」か：判断の4つの基準",
        excerpt: "既製のSaaSで足りるのか、自社専用のシステムを開発すべきか。業務の独自性、連携、費用の考え方、変化への対応の4点から整理します。",
        body: [
          "顧客管理、予約、在庫、請求など、業務をシステム化しようとすると、まず「既製のSaaSを使うか、自社用に開発するか」という選択に直面します。どちらが正解かは会社によって違いますが、判断の基準はある程度共通しています。",
          "1. 業務の独自性\n業務の流れが業界の一般的なやり方に近いなら、SaaSで十分なことが多いです。逆に、自社ならではの手順や判断が競争力の源泉になっている場合、SaaSに業務を合わせることで強みが失われることがあります。",
          "2. 他のシステムとの連携\n会計、EC、問い合わせ管理など、既存のツールとどれだけデータをやり取りする必要があるかを確認します。SaaSが必要な連携に対応していない場合、手作業での転記が残り、システム化の効果が薄れます。",
          "3. 費用の考え方\nSaaSは初期費用が小さく始めやすい一方、利用人数や機能に応じて費用が続きます。開発は初期費用がかかりますが、使い方に合わせて育てられます。数年単位での総額と、得られる効率化の両方で比べることが大切です。",
          "4. 変化への対応\n事業の変化に合わせて機能を変えたいとき、SaaSでは提供元の対応を待つしかありません。自社開発なら必要なときに改修できますが、そのための保守体制が必要です。",
          "実際には、標準的な部分はSaaSを使い、独自の部分だけを開発してつなぐ「組み合わせ」が最も合理的なケースも多くあります。Toumyouでは、まず業務を整理し、作るべき範囲を一緒に見極めるところから支援しています。",
        ].join("\n\n"),
      },
      zh: {
        category: "系统开发",
        title: "业务系统是“自建”还是“用 SaaS”：4 个判断标准",
        excerpt: "现成的 SaaS 够用吗？还是应该开发专用系统？从业务独特性、系统对接、成本思路和应对变化四个方面来梳理。",
        body: [
          "当企业想把客户管理、预约、库存、开票等业务系统化时，首先会面临一个选择：用现成的 SaaS，还是为自己开发。哪种更合适因企业而异，但判断标准大体相通。",
          "1. 业务的独特性\n如果业务流程接近行业通用做法，SaaS 通常就够用了。反之，如果公司独有的流程和判断正是竞争力所在，让业务去迁就 SaaS 可能会削弱优势。",
          "2. 与其他系统的对接\n确认需要与会计、电商、咨询管理等现有工具交换多少数据。如果 SaaS 不支持所需的对接，就会留下手工搬运数据的环节，系统化的效果也会打折扣。",
          "3. 成本思路\nSaaS 初期费用低、容易上手，但费用会随人数和功能持续产生。自建初期投入较大，但可以随使用方式不断完善。应以数年为单位，同时比较总成本和带来的效率提升。",
          "4. 应对变化\n当业务变化需要调整功能时，用 SaaS 只能等待服务商更新；自建则可以在需要时改进，但需要相应的维护体系。",
          "实际上，很多情况下最合理的是“组合”：标准部分用 SaaS，只开发独有部分并对接起来。Toumyou 会先帮助梳理业务，再一起判断需要开发的范围。",
        ].join("\n\n"),
      },
      en: {
        category: "Software",
        title: "Build a custom system or use SaaS? Four questions to decide",
        excerpt: "Is an off-the-shelf SaaS enough, or do you need your own system? Look at how unique the workflow is, integrations, how costs accumulate, and how often things change.",
        body: [
          "When a company wants to systematize customer management, booking, inventory, or invoicing, the first decision is usually whether to use an existing SaaS or build something of its own. The right answer differs by company, but the questions are largely the same.",
          "1. How unique is the workflow?\nIf the process is close to how the industry normally works, a SaaS is often enough. If your own steps and judgment are what make you competitive, bending the work to fit a SaaS can erase that advantage.",
          "2. What needs to connect?\nCheck how much data must flow between the new system and existing tools such as accounting, e-commerce, or inquiry management. If the SaaS cannot make those connections, manual copying remains and the benefit shrinks.",
          "3. How do costs accumulate?\nSaaS is cheap to start, but fees continue with users and features. A custom build costs more up front but can grow with how you work. Compare the total over several years against the efficiency each option delivers.",
          "4. How often will things change?\nWhen the business changes, a SaaS user waits for the vendor. A custom system can be changed when needed, but requires a maintenance arrangement.",
          "In practice the most sensible answer is often a combination: SaaS for the standard parts, custom development only for what is unique, connected together. Toumyou starts by mapping the workflow with you and deciding what is actually worth building.",
        ].join("\n\n"),
      },
    },
  },
  {
    slug: "multilingual-website-japan-china",
    published_at: dayStamp("2026-11-17"),
    updated_at: dayStamp("2026-11-17"),
    i18n: {
      ja: {
        category: "多言語サイト",
        title: "日本語・中国語・英語の多言語サイトを作るときの注意点",
        excerpt: "多言語サイトは翻訳を載せるだけでは機能しません。URL設計、言語の切り替え、検索エンジンへの伝え方、文字組み、更新の体制まで考える必要があります。",
        body: [
          "海外のお客様や取引先に向けて、サイトを多言語化する企業が増えています。ただ、日本語のページを翻訳して並べるだけでは、検索で見つけてもらえなかったり、読みにくかったりと、期待した効果が出ないことがあります。",
          "URLの設計\n言語ごとに「/zh」「/en」のように分かれたURLを用意すると、検索エンジンがそれぞれのページを正しく認識できます。同じURLで表示言語だけを切り替える方式は、検索結果に特定の言語しか出ない原因になりがちです。",
          "検索エンジンへの伝え方\n各ページに、同じ内容の他の言語版がどこにあるかを示すhreflangという設定を入れます。これにより、中国語で検索した人には中国語のページが表示されやすくなります。",
          "言語の切り替え\n画面の右上など、決まった位置に言語の切り替えを置き、今見ているページの別言語版へ直接移動できるようにします。トップページに戻されると、読者は迷ってしまいます。",
          "文字組みとデザイン\n日本語・中国語は英語に比べて文字が詰まって見えやすく、同じ行間や字間では読みにくくなります。言語ごとにフォントや行間を調整するだけで、印象は大きく変わります。また、簡体字と繁体字のどちらを使うかも、読者に合わせて決めておきます。",
          "更新の体制\n日本語だけ更新されて他言語が古いまま、という状態はよく起こります。どのページを何語で持つか、更新時に誰が翻訳を確認するかを最初に決めておきましょう。",
          "Toumyouは日本語・中国語・英語で制作に対応しており、言語ごとの表現の違いまで踏まえた多言語サイトを設計しています。",
        ].join("\n\n"),
      },
      zh: {
        category: "多语言网站",
        title: "制作日语、中文、英语多语言网站的注意事项",
        excerpt: "多语言网站不是放上译文就能发挥作用。还需要考虑 URL 设计、语言切换、如何告诉搜索引擎、排版以及更新机制。",
        body: [
          "越来越多企业为了面向海外客户和合作伙伴，把网站做成多语言。但如果只是把日语页面翻译后并列放置，常常会出现搜索不到、阅读体验差等问题，达不到预期效果。",
          "URL 设计\n为每种语言准备独立的 URL（例如 /zh、/en），搜索引擎就能正确识别各个页面。如果同一个 URL 只切换显示语言，搜索结果往往只会出现其中一种语言。",
          "告诉搜索引擎\n在每个页面中加入 hreflang 设置，说明相同内容的其他语言版本在哪里。这样用中文搜索的人更容易看到中文页面。",
          "语言切换\n把语言切换放在固定位置（例如右上角），并且能直接跳到当前页面的其他语言版本。如果每次都被送回首页，读者会迷路。",
          "排版与设计\n日文和中文比英文更容易显得拥挤，用同样的行距和字距会影响阅读。按语言调整字体和行距，效果会明显改善。另外，使用简体还是繁体，也要根据目标读者事先确定。",
          "更新机制\n常见情况是只有日语页面在更新，其他语言一直是旧内容。最好一开始就确定哪些页面要做哪些语言，以及更新时由谁确认翻译。",
          "Toumyou 支持日语、中文、英语制作，会结合各语言表达习惯的差异来设计多语言网站。",
        ].join("\n\n"),
      },
      en: {
        category: "Multilingual sites",
        title: "What to get right when building a Japanese, Chinese, and English website",
        excerpt: "A multilingual site does not work just because the translations are online. URL structure, language switching, signals to search engines, typography, and update workflow all matter.",
        body: [
          "More companies are translating their websites for overseas customers and partners. But placing translated copies of Japanese pages side by side often leads to pages nobody finds through search or that are hard to read.",
          "URL structure\nGiving each language its own URL path, such as /zh and /en, lets search engines index every version. Serving several languages from one URL usually means only one language appears in search results.",
          "Signals to search engines\nEach page should declare where its other language versions live using hreflang. That makes it more likely that someone searching in Chinese lands on the Chinese page.",
          "Language switching\nPut the switcher in a consistent place, such as the top-right corner, and link straight to the same page in the other language. Sending readers back to the home page loses them.",
          "Typography and design\nJapanese and Chinese text can look dense with line height and letter spacing tuned for English. Adjusting fonts and spacing per language makes a large difference. Decide early whether Chinese readers need simplified or traditional characters.",
          "Update workflow\nIt is common for the Japanese pages to be updated while the other languages fall behind. Decide up front which pages exist in which languages and who checks translations when content changes.",
          "Toumyou works in Japanese, Chinese, and English, and designs multilingual sites with the differences between those languages in mind.",
        ].join("\n\n"),
      },
    },
  },
  {
    slug: "website-speed-basics",
    published_at: dayStamp("2026-11-16"),
    updated_at: dayStamp("2026-11-16"),
    i18n: {
      ja: {
        category: "パフォーマンス",
        title: "表示が遅いサイトで最初に確認したいこと",
        excerpt: "サイトの表示速度は、読者の離脱や検索での評価に影響します。画像、読み込むスクリプト、サーバーとキャッシュ、フォントの4点から確認します。",
        body: [
          "ページがなかなか表示されないと、読者は内容を見る前に離れてしまいます。また、Googleは表示速度や操作への反応の良さをCore Web Vitalsという指標で測っており、ページの体験の評価に用いています。表示速度の改善は、見た目の変更よりも地味ですが、確実に効く施策です。",
          "画像\n最も多い原因は画像です。表示サイズより大きな画像をそのまま載せていないか、WebPやAVIFなどの軽い形式を使っているか、画面外の画像を後から読み込む設定（遅延読み込み）になっているかを確認します。",
          "読み込むスクリプト\nアクセス解析、チャット、広告、SNSの埋め込みなど、外部のスクリプトが増えるほど表示は遅くなります。本当に必要なものだけに絞り、読み込みのタイミングを後ろにずらすことを検討します。",
          "サーバーとキャッシュ\nページの生成に時間がかかっていないか、CDNやキャッシュを活用できているかを確認します。Cloudflareのような配信基盤を使うと、読者に近い場所から配信でき、表示までの時間を短くできます。",
          "フォント\nWebフォントは見た目を整えますが、特に日本語・中国語のフォントはファイルが大きくなりがちです。必要な太さだけに絞る、端末に入っているフォントを優先するなどの工夫が有効です。",
          "まずはGoogleのPageSpeed Insightsなどで現状を測り、影響の大きいものから順に直していくのがおすすめです。Toumyouの「Webサイト・システム診断」では、こうした速度面の課題も含めて改善の優先順位を整理しています。",
        ].join("\n\n"),
      },
      zh: {
        category: "性能",
        title: "网站加载慢，首先应该检查什么",
        excerpt: "加载速度会影响用户流失和搜索评价。可以从图片、加载的脚本、服务器与缓存、字体四个方面检查。",
        body: [
          "页面迟迟打不开，读者在看到内容之前就会离开。Google 也用 Core Web Vitals 指标衡量加载速度和交互响应，并用于评价页面体验。提升速度不如改设计显眼，却是确实有效的措施。",
          "图片\n最常见的原因是图片。检查是否直接上传了比显示尺寸大得多的图片、是否使用了 WebP、AVIF 等轻量格式、屏幕外的图片是否设置了延迟加载。",
          "加载的脚本\n访问统计、在线客服、广告、社交媒体嵌入等外部脚本越多，加载就越慢。只保留真正需要的，并考虑推迟加载时机。",
          "服务器与缓存\n检查页面生成是否耗时、是否用好了 CDN 和缓存。使用 Cloudflare 这类分发平台，可以从离用户更近的节点提供内容，缩短加载时间。",
          "字体\nWeb 字体能让外观更统一，但日文和中文字体文件往往较大。只保留需要的字重、优先使用设备自带字体等做法都很有效。",
          "建议先用 Google PageSpeed Insights 等工具测量现状，再从影响最大的问题开始逐一改进。Toumyou 的“网站与系统诊断”也会把这类速度问题纳入改进优先级的梳理。",
        ].join("\n\n"),
      },
      en: {
        category: "Performance",
        title: "What to check first when your website is slow",
        excerpt: "Loading speed affects whether visitors stay and how search engines rate the page. Start with images, scripts, hosting and caching, and fonts.",
        body: [
          "When a page takes too long to appear, visitors leave before they see anything. Google also measures loading and responsiveness with its Core Web Vitals and uses them when evaluating page experience. Speed work is less visible than a redesign, but it reliably pays off.",
          "Images\nImages are the most common culprit. Check whether images are much larger than their displayed size, whether you use lighter formats such as WebP or AVIF, and whether off-screen images load lazily.",
          "Scripts\nEvery analytics tag, chat widget, ad, and social embed slows the page down. Keep only what you really need and consider loading the rest later.",
          "Hosting and caching\nCheck whether pages take long to generate and whether you use a CDN and caching. A delivery platform such as Cloudflare serves content from locations close to your visitors and shortens the wait.",
          "Fonts\nWeb fonts make a site look consistent, but Japanese and Chinese font files tend to be large. Loading only the weights you use, or preferring fonts already on the device, helps a lot.",
          "Measure first with a tool such as Google PageSpeed Insights, then fix the issues with the biggest impact. Toumyou's website and system diagnostic includes this kind of speed review when setting improvement priorities.",
        ].join("\n\n"),
      },
    },
  },
  {
    slug: "wechat-mini-program-basics",
    published_at: dayStamp("2026-11-15"),
    updated_at: dayStamp("2026-11-15"),
    i18n: {
      ja: {
        category: "ミニプログラム",
        title: "日本企業がWeChatミニプログラムを検討するときの基礎知識",
        excerpt: "中国のユーザーに向けた入口として注目されるWeChatミニプログラム。Webサイトやアプリとの違い、向いている用途、始める前に確認したいことをまとめます。",
        body: [
          "WeChatミニプログラムは、メッセージアプリWeChatの中で動く小さなアプリです。ユーザーはアプリストアからインストールすることなく、WeChatの中から検索やQRコード、共有されたリンクを通じてすぐに使い始められます。",
          "Webサイトやアプリとの違い\n中国のユーザーにとって、WeChatは日常的に使う生活の基盤です。日本のWebサイトにアクセスしてもらうよりも、WeChatの中で完結する体験のほうが利用のハードルが低い場合があります。一方で、ミニプログラムの機能や見た目はWeChatのルールの範囲内に限られます。",
          "向いている用途\n店舗やサービスの案内、予約、会員証、クーポン、商品の紹介や問い合わせなど、短い時間で用件が済む用途に向いています。訪日旅行者向けの案内や、中国の取引先向けの情報提供にも活用できます。",
          "始める前に確認したいこと\nミニプログラムの登録や審査、決済機能の利用には、運営する事業主体に応じた要件があります。日本法人として運営するのか、中国側のパートナーと連携するのかによって進め方が変わるため、早い段階で確認が必要です。また、中国国内での通信やデータの扱いについても考慮します。",
          "既存の仕組みとの連携\n日本のWebサイトや予約・会員システムとデータを連携させれば、情報を二重に管理する手間を減らせます。ミニプログラムを単独で作るのではなく、全体の仕組みの中に位置づけることが大切です。",
          "Toumyouでは、日本語・中国語の両方で要件を整理し、ミニプログラムの設計・開発から既存システムとの連携まで支援しています。",
        ].join("\n\n"),
      },
      zh: {
        category: "小程序",
        title: "日本企业考虑微信小程序时需要了解的基础知识",
        excerpt: "微信小程序是面向中国用户的重要入口。本文整理它与网站和 App 的区别、适合的用途，以及开始之前需要确认的事项。",
        body: [
          "微信小程序是运行在微信里的轻量应用。用户无需从应用商店安装，就能通过搜索、二维码或分享链接在微信中直接使用。",
          "与网站和 App 的区别\n对中国用户来说，微信是日常生活的基础设施。相比让他们访问日本网站，在微信内完成的体验往往门槛更低。另一方面，小程序的功能和外观需要遵循微信的规则。",
          "适合的用途\n门店与服务介绍、预约、会员卡、优惠券、商品介绍和咨询等，能在短时间内完成的场景都很适合。也可以用于面向访日游客的指南，或向中国合作伙伴提供信息。",
          "开始前需要确认的事项\n小程序的注册、审核以及支付功能的使用，会根据运营主体有不同要求。是以日本法人运营，还是与中国方面的合作伙伴合作，推进方式会不同，需要尽早确认。同时也要考虑在中国境内的网络访问和数据处理。",
          "与现有系统对接\n如果与日本的网站、预约或会员系统打通数据，就能减少重复管理的工作。重要的是不要孤立地做一个小程序，而是把它放进整体系统中考虑。",
          "Toumyou 可以用日语和中文梳理需求，支持从小程序设计、开发到与现有系统对接的全过程。",
        ].join("\n\n"),
      },
      en: {
        category: "Mini programs",
        title: "WeChat mini programs: the basics for Japanese companies",
        excerpt: "Mini programs are a key entry point for users in China. Here is how they differ from websites and apps, what they suit, and what to check before you start.",
        body: [
          "A WeChat mini program is a small app that runs inside the WeChat messaging app. Users do not install anything from an app store; they open it inside WeChat through search, a QR code, or a shared link.",
          "How it differs from a website or app\nFor users in China, WeChat is everyday infrastructure. An experience that stays inside WeChat can be easier to use than visiting a Japanese website. On the other hand, what a mini program can do and how it looks must follow WeChat's rules.",
          "What it suits\nStore and service information, booking, membership cards, coupons, product introductions, and inquiries: tasks finished in a short visit. Mini programs also work for guides aimed at visitors to Japan and for information shared with partners in China.",
          "What to check first\nRegistration, review, and access to payment features come with requirements that depend on the operating entity. Whether a Japanese company runs it directly or works with a partner in China changes the process, so check early. Network access and data handling inside China also need consideration.",
          "Connecting to what you already have\nLinking the mini program with your Japanese website or booking and membership systems avoids managing the same information twice. Treat the mini program as part of the whole system, not a standalone project.",
          "Toumyou clarifies requirements in both Japanese and Chinese and supports mini program design, development, and integration with existing systems.",
        ].join("\n\n"),
      },
    },
  },
  {
    slug: "website-maintenance-checklist",
    published_at: dayStamp("2026-11-14"),
    updated_at: dayStamp("2026-11-14"),
    i18n: {
      ja: {
        category: "運用保守",
        title: "公開後が本番：Webサイト保守で押さえておきたいこと",
        excerpt: "Webサイトは公開したら終わりではありません。更新、セキュリティ、バックアップ、ドメインと証明書、数字の確認という5つの観点で、保守の範囲を決めておきましょう。",
        body: [
          "Webサイトの制作費には目が向きやすい一方で、公開後の保守は後回しにされがちです。しかし、情報が古いままのサイトや、セキュリティ更新が止まったサイトは、信頼を損ねる原因になります。",
          "内容の更新\nお知らせ、商品、料金、スタッフ情報など、変わりやすい情報を誰が更新するのかを決めます。社内で更新できる仕組みを用意するか、更新代行を依頼するかを選びます。",
          "セキュリティ更新\nCMSやプラグイン、プログラムが使っているライブラリには、定期的に修正版が公開されます。更新を放置すると、既知の弱点を突かれる危険が高まります。",
          "バックアップ\nデータが消えたり、改ざんされたりしたときに元に戻せるよう、定期的なバックアップと、実際に復元できるかの確認を行います。",
          "ドメインと証明書\nドメインの更新切れやSSL証明書の期限切れで、サイトが突然表示されなくなることがあります。契約者と更新日を把握しておくことが大切です。",
          "数字の確認\nアクセス数や問い合わせ数、よく見られているページを定期的に確認すると、次に改善すべき箇所が見えてきます。",
          "Toumyouでは、他社が制作したサイトも含めて保守を引き継ぎ、必要な範囲で継続的にサポートしています。",
        ].join("\n\n"),
      },
      zh: {
        category: "运维",
        title: "上线才是开始：网站维护需要关注的事项",
        excerpt: "网站不是上线就结束了。建议从内容更新、安全更新、备份、域名与证书、数据查看五个方面确定维护范围。",
        body: [
          "人们往往关注网站的制作费用，而上线后的维护却常被推后。但信息陈旧、安全更新停滞的网站，会损害企业信誉。",
          "内容更新\n确定公告、商品、价格、人员信息等易变内容由谁更新。可以选择搭建内部可更新的机制，或委托代为更新。",
          "安全更新\nCMS、插件以及程序使用的依赖库会定期发布修复版本。如果长期不更新，被已知漏洞攻击的风险就会上升。",
          "备份\n为了在数据丢失或被篡改时能够恢复，需要定期备份，并确认实际能否成功恢复。",
          "域名与证书\n域名到期或 SSL 证书过期，都可能导致网站突然无法访问。务必掌握注册人和续费日期。",
          "数据查看\n定期查看访问量、咨询量和热门页面，就能看出下一步应该改进哪里。",
          "Toumyou 也可以接手其他公司制作的网站，按需提供长期维护支持。",
        ].join("\n\n"),
      },
      en: {
        category: "Maintenance",
        title: "Launch is the beginning: what website maintenance should cover",
        excerpt: "A website is not finished at launch. Agree on a maintenance scope covering content updates, security, backups, domains and certificates, and reviewing the numbers.",
        body: [
          "Build costs get attention, but maintenance after launch is often postponed. Yet a site with outdated information or stalled security updates erodes trust.",
          "Content updates\nDecide who updates information that changes often, such as news, products, prices, and staff. Either give your team a way to update it or arrange for someone to do it for you.",
          "Security updates\nCMSs, plugins, and the libraries your code depends on receive regular fixes. Leaving them unpatched raises the risk of attacks on known weaknesses.",
          "Backups\nTake regular backups so data can be restored after loss or tampering, and test that restoring actually works.",
          "Domains and certificates\nAn expired domain or SSL certificate can take a site offline without warning. Know who holds the contracts and when they renew.",
          "Reviewing the numbers\nChecking visits, inquiries, and the most viewed pages regularly shows what to improve next.",
          "Toumyou can take over maintenance of sites built by other companies and support them on an ongoing basis.",
        ].join("\n\n"),
      },
    },
  },
];

const LEGACY_ARTICLE_SLUGS = new Set(["ai-assisted-editorial-calendar", "ai-assisted-editorial-operations-for-b2b-growth", "ai-content-workflow", "ai-content-workflow-quality-control", "ai-content-workflow-with-human-judgment", "ai-education-growth-loop-for-language-products", "b2b-content-ops-need-decision-led-workflows", "b2b-seo-answer-assets", "brand-narrative-for-ai-search-visibility", "citation-ready-content-for-ai-discovery", "content-analytics-that-change-decisions", "content-attribution-for-ai-search-and-sales", "content-growth-operating-system", "content-matrix-turns-expertise-into-demand", "content-observability-for-multi-channel-growth", "content-refresh-systems-for-ai-discovery", "founder-led-content-without-random-posting", "landing-page-message-match", "media-library-governance-for-growth-teams", "media-operations-cost-structure", "modular-content-architecture-for-b2b-growth", "owned-media-ai-discovery-loop", "owned-media-operating-rhythm-for-ai-search", "private-domain-follow-up-system", "service-pages-as-demand-capture-systems", "short-video-matrix-for-b2b-brands", "short-video-production", "short-video-production-for-commercial-ip", "short-video-retention-design-for-service-brands", "website-as-growth-infrastructure", "website-growth-infrastructure"]);

function localizeArticle(article = {}, lang = DEFAULT_LANG) {
  if (!article.i18n) return article;
  const copy = article.i18n[lang] || article.i18n[DEFAULT_LANG];
  return { slug: article.slug, published_at: article.published_at, updated_at: article.updated_at, status: "published", ...copy };
}

/* ---------- Tenant (single site; kept for admin compatibility) ---------- */

const TENANTS = {
  toumyou: {
    key: "toumyou",
    lang: "en",
    name: "Toumyou",
    legalName: COMPANY.legalName,
    brand: COMPANY.brand,
    url: SITE.url,
    email: COMPANY.email,
    phone: COMPANY.phone,
    telHref: COMPANY.telHref,
    postalCode: COMPANY.postalCode,
    addressHtml: COMPANY.address.ja,
    footer: UI.en.tagline,
    showDigital: true,
    tawkSrc: COMPANY.tawkSrc,
  },
};

function tenantFromRequest() {
  return TENANTS.toumyou;
}

const encoder = new TextEncoder();

function html(body, init = {}) {
  const cache = init.cache || "no-store, no-cache, must-revalidate";
  const cacheControl = cache.includes("no-transform") ? cache : `${cache}, no-transform`;
  return new Response(body, {
    status: init.status || 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": cacheControl,
      "cdn-cache-control": "no-store",
      "cloudflare-cdn-cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
      "x-frame-options": "SAMEORIGIN",
      ...init.headers,
    },
  });
}

function json(data, init = {}) {
  return new Response(JSON.stringify(data), {
    status: init.status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...init.headers,
    },
  });
}

function redirect(location, status = 302, headers = {}) {
  const h = new Headers(headers);
  h.set("location", location);
  return new Response(null, { status, headers: h });
}

function isPreviewHost(hostname = "") {
  return hostname.endsWith(".toumyou-studio.pages.dev") || hostname === "localhost" || hostname === "127.0.0.1";
}

function canonicalRedirect(url, tenant = TENANTS.toumyou) {
  if (isPreviewHost(url.hostname)) return null;
  const target = new URL(url.toString());
  const canonical = new URL(tenant.url);
  let changed = false;

  if (target.protocol !== "https:") {
    target.protocol = "https:";
    changed = true;
  }
  if (target.hostname !== canonical.hostname) {
    target.hostname = canonical.hostname;
    changed = true;
  }
  if (target.pathname === "/index.html" || target.pathname === "/index.htm") {
    target.pathname = "/";
    target.search = "";
    changed = true;
  }
  if (target.hostname === canonical.hostname && target.pathname.startsWith("/post/")) {
    target.pathname = "/articles";
    target.search = "";
    changed = true;
  }
  if (!changed) return null;
  return redirect(target.toString(), 301);
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function truncate(value = "", max = 1200) {
  const text = String(value || "").trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function supportPageUrl(request, value = "") {
  const tenant = request?.url ? tenantFromRequest(request) : TENANTS.toumyou;
  const fallback = request?.headers ? request.headers.get("referer") || tenant.url : tenant.url;
  try {
    const url = new URL(String(value || fallback || tenant.url), tenant.url);
    if (url.protocol !== "https:" && url.protocol !== "http:") return tenant.url;
    return url.toString();
  } catch {
    return fallback || tenant.url;
  }
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function cookieValue(request, name) {
  const cookie = request.headers.get("cookie") || "";
  const part = cookie.split(";").map((x) => x.trim()).find((x) => x.startsWith(`${name}=`));
  return part ? decodeURIComponent(part.slice(name.length + 1)) : "";
}

async function hmac(secret, value) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function isAuthed(request, env) {
  const token = cookieValue(request, "toumyou_admin");
  if (!token || !env.ADMIN_SESSION_SECRET) return false;
  const [stamp, sig] = token.split(".");
  if (!stamp || !sig) return false;
  if (!Number.isFinite(Number(stamp)) || Date.now() - Number(stamp) > 1000 * 60 * 60 * 24 * 7) return false;
  return timingSafeEqualHex(await hmac(env.ADMIN_SESSION_SECRET, stamp), sig);
}

async function issueSession(env) {
  const stamp = String(Date.now());
  return `${stamp}.${await hmac(env.ADMIN_SESSION_SECRET, stamp)}`;
}

function randomToken(bytes = 24) {
  const array = new Uint8Array(bytes);
  crypto.getRandomValues(array);
  return [...array].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function customerSecret(env) {
  return env.CUSTOMER_SESSION_SECRET || env.ADMIN_SESSION_SECRET || "";
}

async function issueCustomerSession(env, customerId) {
  const stamp = String(Date.now());
  const value = `${customerId}.${stamp}`;
  return `${value}.${await hmac(customerSecret(env), value)}`;
}

async function currentCustomer(request, env) {
  const token = cookieValue(request, "toumyou_customer");
  const secret = customerSecret(env);
  if (!token || !secret || !env.DB) return null;
  const [customerId, stamp, sig] = token.split(".");
  if (!customerId || !stamp || !sig) return null;
  if (Date.now() - Number(stamp) > 1000 * 60 * 60 * 24 * 30) return null;
  if (!timingSafeEqualHex(await hmac(secret, `${customerId}.${stamp}`), sig)) return null;
  await ensureCommerce(env);
  return await env.DB.prepare("SELECT id,email,name,picture,created_at,updated_at FROM customers WHERE id=?").bind(customerId).first();
}

function customerCookie(token) {
  return `toumyou_customer=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`;
}

async function listPublished(env) {
  const db = env.DB;
  if (!db) return [];
  await ensureContent(env);
  const result = await db
    .prepare("SELECT slug,title,excerpt,category,cover_image,seo_title,seo_description,published_at,updated_at FROM posts WHERE lower(trim(status))='published' ORDER BY published_at DESC, updated_at DESC")
    .all();
  return result.results || [];
}

async function listAll(env) {
  await ensureContent(env);
  const result = await env.DB
    .prepare("SELECT id,slug,title,excerpt,body,category,status,cover_image,seo_title,seo_description,published_at,created_at,updated_at FROM posts ORDER BY updated_at DESC")
    .all();
  return result.results || [];
}

async function getPost(env, slug) {
  await ensureContent(env);
  return await env.DB
    .prepare("SELECT slug,title,excerpt,body,category,status,cover_image,seo_title,seo_description,published_at,updated_at FROM posts WHERE slug=?")
    .bind(slug)
    .first();
}

let contentSchemaReady = null;
async function ensureContent(env) {
  if (!env.DB) return;
  if (!contentSchemaReady) contentSchemaReady = setupContentSchema(env).catch((error) => { contentSchemaReady = null; throw error; });
  return contentSchemaReady;
}

async function setupContentSchema(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    excerpt TEXT,
    body TEXT,
    category TEXT,
    status TEXT DEFAULT 'draft',
    cover_image TEXT,
    seo_title TEXT,
    seo_description TEXT,
    published_at INTEGER,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare("ALTER TABLE posts ADD COLUMN cover_image TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE posts ADD COLUMN seo_title TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE posts ADD COLUMN seo_description TEXT").run().catch(() => {});
}

let commerceSchemaReady = null;
async function ensureCommerce(env) {
  if (!env.DB) return;
  if (!commerceSchemaReady) commerceSchemaReady = setupCommerceSchema(env).catch((error) => { commerceSchemaReady = null; throw error; });
  return commerceSchemaReady;
}

async function setupCommerceSchema(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    sku TEXT,
    excerpt TEXT,
    description TEXT,
    category TEXT,
    material TEXT,
    size TEXT,
    image_url TEXT,
    image_urls TEXT,
    specs TEXT,
    package_info TEXT,
    lead_time TEXT,
    shipping_note TEXT,
    moq INTEGER DEFAULT 1,
    weight_grams INTEGER DEFAULT 0,
    price_cents INTEGER DEFAULT 0,
    currency TEXT DEFAULT 'JPY',
    inventory INTEGER DEFAULT 0,
    status TEXT DEFAULT 'draft',
    allow_checkout INTEGER DEFAULT 0,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare("ALTER TABLE products ADD COLUMN image_urls TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN specs TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN package_info TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN lead_time TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN shipping_note TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN moq INTEGER DEFAULT 1").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN weight_grams INTEGER DEFAULT 0").run().catch(() => {});
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    stripe_session_id TEXT UNIQUE,
    product_id TEXT,
    product_slug TEXT,
    product_name TEXT,
    sku TEXT,
    quantity INTEGER DEFAULT 1,
    amount_total INTEGER DEFAULT 0,
    currency TEXT DEFAULT 'JPY',
    payment_status TEXT DEFAULT 'pending',
    fulfillment_status TEXT DEFAULT 'new',
    customer_email TEXT,
    customer_name TEXT,
    customer_phone TEXT,
    shipping_name TEXT,
    shipping_address TEXT,
    shipping_country TEXT,
    stripe_payment_intent TEXT,
    customer_id TEXT,
    raw_event TEXT,
    notes TEXT,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare("ALTER TABLE orders ADD COLUMN customer_id TEXT").run().catch(() => {});
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY,
    product_id TEXT,
    product_slug TEXT,
    product_name TEXT,
    name TEXT,
    email TEXT,
    company TEXT,
    country TEXT,
    quantity TEXT,
    specs TEXT,
    message TEXT,
    status TEXT DEFAULT 'new',
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS support_messages (
    id TEXT PRIMARY KEY,
    conversation_id TEXT,
    sender TEXT DEFAULT 'customer',
    page_url TEXT,
    name TEXT,
    email TEXT,
    company TEXT,
    message TEXT,
    status TEXT DEFAULT 'new',
    forwarded_discord INTEGER DEFAULT 0,
    forwarded_telegram INTEGER DEFAULT 0,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare("ALTER TABLE support_messages ADD COLUMN conversation_id TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE support_messages ADD COLUMN sender TEXT DEFAULT 'customer'").run().catch(() => {});
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS customers (
    id TEXT PRIMARY KEY,
    google_sub TEXT UNIQUE,
    email TEXT UNIQUE,
    name TEXT,
    picture TEXT,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS cart_items (
    id TEXT PRIMARY KEY,
    customer_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    quantity INTEGER DEFAULT 1,
    created_at INTEGER,
    updated_at INTEGER,
    UNIQUE(customer_id, product_id)
  )`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT,
    updated_at INTEGER
  )`).run();
}

function normalizeProduct(p = {}, id = crypto.randomUUID()) {
  const name = String(p.name || "Untitled product").trim();
  const slug = slugify(p.slug || name || id);
  const priceCents = Math.max(0, Number.parseInt(p.price_cents ?? p.priceCents ?? 0, 10) || 0);
  const inventory = Math.max(0, Number.parseInt(p.inventory ?? 0, 10) || 0);
  const moq = Math.max(1, Number.parseInt(p.moq ?? 1, 10) || 1);
  const weightGrams = Math.max(0, Number.parseInt(p.weight_grams ?? p.weightGrams ?? 0, 10) || 0);
  return {
    id,
    slug,
    name,
    sku: String(p.sku || "").trim(),
    excerpt: String(p.excerpt || "").trim(),
    description: String(p.description || "").trim(),
    category: String(p.category || "Service").trim(),
    material: String(p.material || "").trim(),
    size: String(p.size || "").trim(),
    image_url: String(p.image_url || p.imageUrl || "").trim(),
    image_urls: String(p.image_urls || p.imageUrls || "").trim(),
    specs: String(p.specs || "").trim(),
    package_info: String(p.package_info || p.packageInfo || "").trim(),
    lead_time: String(p.lead_time || p.leadTime || "").trim(),
    shipping_note: String(p.shipping_note || p.shippingNote || "").trim(),
    moq,
    weight_grams: weightGrams,
    price_cents: priceCents,
    currency: String(p.currency || "JPY").trim().toUpperCase().slice(0, 3) || "JPY",
    inventory,
    status: p.status === "published" ? "published" : "draft",
    allow_checkout: p.allow_checkout || p.allowCheckout ? 1 : 0,
  };
}

const ZERO_DECIMAL_CURRENCIES = new Set([
  "BIF", "CLP", "DJF", "GNF", "JPY", "KMF", "KRW", "MGA", "PYG", "RWF", "UGX", "VND", "VUV", "XAF", "XOF", "XPF",
]);

function currencyScale(currency = "USD") {
  return ZERO_DECIMAL_CURRENCIES.has(String(currency || "USD").toUpperCase()) ? 1 : 100;
}

function minorToDisplay(amount = 0, currency = "USD") {
  return (Number(amount) || 0) / currencyScale(currency);
}

function parsePublishDate(value, fallback = null) {
  const text = String(value || "").trim();
  if (!text) return fallback;
  const stamp = Date.parse(`${text}T00:00:00Z`);
  return Number.isFinite(stamp) ? Math.floor(stamp / 1000) : fallback;
}

function money(amount = 0, currency = "USD") {
  const value = minorToDisplay(amount, currency);
  try {
    return new Intl.NumberFormat("en", { style: "currency", currency: currency || "USD" }).format(value);
  } catch {
    return `${currency || "USD"} ${value.toFixed(currencyScale(currency) === 1 ? 0 : 2)}`;
  }
}

function productImages(product = {}) {
  const urls = [
    product.image_url,
    ...String(product.image_urls || "")
      .split(/\r?\n|,/)
      .map((x) => x.trim()),
  ].filter(Boolean);
  return [...new Set(urls)].slice(0, 12);
}

async function listProducts(env, { admin = false } = {}) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const sql = admin
    ? "SELECT * FROM products ORDER BY updated_at DESC"
    : "SELECT * FROM products WHERE lower(trim(status))='published' ORDER BY updated_at DESC";
  const result = await env.DB.prepare(sql).all();
  return result.results || [];
}

async function getProduct(env, slugOrId) {
  await ensureCommerce(env);
  if (!env.DB) return null;
  return await env.DB.prepare("SELECT * FROM products WHERE slug=? OR id=?").bind(slugOrId, slugOrId).first();
}

async function upsertProductSnapshot(env, product = {}) {
  if (!env.DB || !product?.id) return;
  await ensureCommerce(env);
  const p = normalizeProduct(product, product.id);
  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare("INSERT INTO products (id,slug,name,sku,excerpt,description,category,material,size,image_url,image_urls,specs,package_info,lead_time,shipping_note,moq,weight_grams,price_cents,currency,inventory,status,allow_checkout,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET slug=excluded.slug,name=excluded.name,sku=excluded.sku,excerpt=excluded.excerpt,description=excluded.description,category=excluded.category,material=excluded.material,size=excluded.size,image_url=excluded.image_url,image_urls=excluded.image_urls,specs=excluded.specs,package_info=excluded.package_info,lead_time=excluded.lead_time,shipping_note=excluded.shipping_note,moq=excluded.moq,weight_grams=excluded.weight_grams,price_cents=excluded.price_cents,currency=excluded.currency,inventory=excluded.inventory,status=excluded.status,allow_checkout=excluded.allow_checkout,updated_at=excluded.updated_at")
    .bind(p.id, p.slug, p.name, p.sku, p.excerpt, p.description, p.category, p.material, p.size, p.image_url, p.image_urls, p.specs, p.package_info, p.lead_time, p.shipping_note, p.moq, p.weight_grams, p.price_cents, p.currency, p.inventory, p.status, p.allow_checkout, now, now).run();
}

async function listOrders(env) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const result = await env.DB.prepare("SELECT * FROM orders ORDER BY created_at DESC, updated_at DESC").all();
  return result.results || [];
}

async function listCustomers(env) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const result = await env.DB.prepare(`SELECT customers.*, COUNT(orders.id) AS order_count, COALESCE(SUM(CASE WHEN lower(orders.payment_status)='paid' THEN orders.amount_total ELSE 0 END),0) AS paid_total
    FROM customers LEFT JOIN orders ON orders.customer_id=customers.id OR lower(orders.customer_email)=lower(customers.email)
    GROUP BY customers.id ORDER BY customers.updated_at DESC`).all();
  return result.results || [];
}

async function getSiteSettings(env, tenant = TENANTS.toumyou) {
  await ensureCommerce(env);
  const defaults = {
    cms_mode: "lightweight_d1_r2",
    cms_notes: tenant.lang === "zh-CN"
      ? "当前生产后台使用 Cloudflare D1 管理文章、商品、订单、客户与设置，使用 R2 管理图片媒体库。Payload 已暂缓，避免 Workers 免费版体积限制影响部署。"
      : "Production CMS uses Cloudflare D1 for articles, products, orders, customers, and settings, with R2 as the media library. Payload is deferred to avoid Workers Free bundle-size limits.",
    b2b_shipping_default: "Services are delivered online. Schedule and delivery details are confirmed per order.",
  };
  const result = await env.DB.prepare("SELECT key,value FROM site_settings").all().catch(() => ({ results: [] }));
  for (const row of result.results || []) defaults[row.key] = row.value || "";
  return defaults;
}

async function saveSiteSettings(env, values = {}) {
  await ensureCommerce(env);
  const allowed = ["cms_notes", "b2b_shipping_default"];
  const now = Math.floor(Date.now() / 1000);
  for (const key of allowed) {
    if (!(key in values)) continue;
    await env.DB.prepare("INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at")
      .bind(key, String(values[key] ?? "").slice(0, 2000), now).run();
  }
  return getSiteSettings(env);
}

async function listInquiries(env) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const result = await env.DB.prepare("SELECT * FROM inquiries ORDER BY created_at DESC").all();
  return result.results || [];
}

async function listSupportMessages(env) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const result = await env.DB.prepare("SELECT *, COALESCE(conversation_id,id) AS thread_id FROM support_messages ORDER BY created_at ASC").all();
  const threads = new Map();
  for (const row of result.results || []) {
    const id = row.thread_id || row.id;
    if (!threads.has(id)) {
      threads.set(id, {
        id,
        page_url: row.page_url || SITE.url,
        name: row.name || "",
        email: row.email || "",
        company: row.company || "",
        status: row.status || "open",
        forwarded_discord: 0,
        forwarded_telegram: 0,
        created_at: row.created_at,
        updated_at: row.updated_at,
        messages: [],
      });
    }
    const thread = threads.get(id);
    thread.page_url = row.page_url || thread.page_url;
    thread.name = row.name || thread.name;
    thread.email = row.email || thread.email;
    thread.company = row.company || thread.company;
    thread.status = row.status || thread.status;
    thread.forwarded_discord = Math.max(Number(thread.forwarded_discord || 0), Number(row.forwarded_discord || 0));
    thread.forwarded_telegram = Math.max(Number(thread.forwarded_telegram || 0), Number(row.forwarded_telegram || 0));
    thread.created_at = Math.min(Number(thread.created_at || row.created_at || 0), Number(row.created_at || thread.created_at || 0));
    thread.updated_at = Math.max(Number(thread.updated_at || 0), Number(row.updated_at || row.created_at || 0));
    thread.messages.push({
      id: row.id,
      sender: row.sender || "customer",
      message: row.message || "",
      created_at: row.created_at,
    });
  }
  return [...threads.values()].sort((a, b) => Number(b.updated_at || 0) - Number(a.updated_at || 0));
}

async function getSupportConversation(env, conversationId) {
  await ensureCommerce(env);
  if (!env.DB || !conversationId) return null;
  const result = await env.DB.prepare("SELECT *, COALESCE(conversation_id,id) AS thread_id FROM support_messages WHERE conversation_id=? OR id=? ORDER BY created_at ASC")
    .bind(conversationId, conversationId).all();
  const rows = result.results || [];
  if (!rows.length) return null;
  const first = rows[0];
  const last = rows[rows.length - 1];
  return {
    id: conversationId,
    page_url: last.page_url || first.page_url || SITE.url,
    name: last.name || first.name || "",
    email: last.email || first.email || "",
    company: last.company || first.company || "",
    status: last.status || "open",
    created_at: first.created_at,
    updated_at: last.updated_at || last.created_at,
    messages: rows.map((row) => ({
      id: row.id,
      sender: row.sender || "customer",
      message: row.message || "",
      created_at: row.created_at,
    })),
  };
}

function supportText(payload = {}) {
  return [
    "New Toumyou message",
    payload.conversation_id ? `Conversation: ${payload.conversation_id}` : "",
    `Page: ${payload.page_url || SITE.url}`,
    `Name: ${payload.name || "Not provided"}`,
    `Email: ${payload.email || "Not provided"}`,
    payload.company ? `Company: ${payload.company}` : "",
    `Reply in support desk: ${SITE.url}/admin/support`,
    "Discord is notification only. Use the support desk to reply to the customer page.",
    "",
    truncate(payload.message || "", 1800),
  ].filter((line) => line !== "").join("\n");
}

async function forwardSupportMessage(env, payload = {}) {
  const result = { discord: false };
  const text = supportText(payload);
  if (env.DISCORD_WEBHOOK_URL) {
    const res = await fetch(env.DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "Toumyou Support",
        content: truncate(text, 1900),
        allowed_mentions: { parse: [] },
      }),
    }).catch(() => null);
    result.discord = Boolean(res && res.ok);
  }
  return result;
}

async function upsertCustomer(env, profile = {}) {
  await ensureCommerce(env);
  const now = Math.floor(Date.now() / 1000);
  const sub = String(profile.sub || "").trim();
  const email = String(profile.email || "").trim().toLowerCase();
  const name = String(profile.name || email || "Customer").trim();
  const picture = String(profile.picture || "").trim();
  if (!sub || !email) throw new Error("Google profile missing sub or email");
  const existing = await env.DB.prepare("SELECT * FROM customers WHERE google_sub=? OR email=?").bind(sub, email).first();
  if (existing) {
    await env.DB.prepare("UPDATE customers SET google_sub=?,email=?,name=?,picture=?,updated_at=? WHERE id=?")
      .bind(sub, email, name, picture, now, existing.id).run();
    return await env.DB.prepare("SELECT * FROM customers WHERE id=?").bind(existing.id).first();
  }
  const id = crypto.randomUUID();
  await env.DB.prepare("INSERT INTO customers (id,google_sub,email,name,picture,created_at,updated_at) VALUES (?,?,?,?,?,?,?)")
    .bind(id, sub, email, name, picture, now, now).run();
  return await env.DB.prepare("SELECT * FROM customers WHERE id=?").bind(id).first();
}

async function listCart(env, customerId) {
  await ensureCommerce(env);
  const result = await env.DB.prepare(`SELECT cart_items.id AS cart_id,cart_items.quantity,products.*
    FROM cart_items JOIN products ON products.id=cart_items.product_id
    WHERE cart_items.customer_id=?
    ORDER BY cart_items.updated_at DESC`).bind(customerId).all();
  return result.results || [];
}

async function listCustomerOrders(env, customer) {
  await ensureCommerce(env);
  if (!customer) return [];
  const result = await env.DB.prepare("SELECT * FROM orders WHERE customer_id=? OR lower(customer_email)=? ORDER BY created_at DESC, updated_at DESC")
    .bind(customer.id, String(customer.email || "").toLowerCase()).all();
  return result.results || [];
}

function formatAddress(address = {}) {
  if (!address || typeof address !== "object") return "";
  return [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.postal_code,
    address.country,
  ].filter(Boolean).join(", ");
}

function safeJson(value) {
  try {
    return JSON.stringify(value || {});
  } catch {
    return "{}";
  }
}

function mediaContentType(key = "") {
  const lower = String(key).toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  if (lower.endsWith(".svg")) return "image/svg+xml";
  return "application/octet-stream";
}

function safeFileName(name = "image") {
  const ext = (String(name).match(/\.[a-z0-9]{2,8}$/i)?.[0] || "").toLowerCase();
  const base = String(name).replace(/\.[a-z0-9]{2,8}$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "image";
  return `${base}${ext}`;
}

async function mediaFile(request, env, key) {
  const bucket = env.PRODUCT_MEDIA;
  if (!bucket) return new Response("Media bucket is not configured", { status: 503 });
  const object = await bucket.get(key);
  if (!object) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata?.(headers);
  if (!headers.has("content-type")) headers.set("content-type", mediaContentType(key));
  headers.set("x-content-type-options", "nosniff");
  if (String(headers.get("content-type") || "").includes("svg") || key.toLowerCase().endsWith(".svg")) headers.set("content-security-policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox");
  headers.set("etag", object.httpEtag || object.etag || "");
  headers.set("cache-control", "public, max-age=31536000, immutable");
  return new Response(object.body, { headers });
}

async function uploadMedia(request, env) {
  const bucket = env.PRODUCT_MEDIA;
  if (!bucket) return json({ error: "R2 bucket binding PRODUCT_MEDIA is not configured yet" }, { status: 503 });
  const form = await request.formData();
  const files = [...form.getAll("files"), form.get("file")].filter((file) => file && typeof file === "object" && file.name);
  if (!files.length) return json({ error: "No image file received" }, { status: 400 });
  const uploaded = [];
  const now = new Date();
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  for (const file of files.slice(0, 12)) {
    const type = String(file.type || "");
    if (!type.startsWith("image/")) return json({ error: "Only image files are supported" }, { status: 400 });
    if (file.size > 8 * 1024 * 1024) return json({ error: "Each image must be smaller than 8 MB" }, { status: 400 });
    const key = `products/${yyyy}/${mm}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
    await bucket.put(key, file.stream(), {
      httpMetadata: { contentType: type || mediaContentType(file.name) },
      customMetadata: { originalName: String(file.name).slice(0, 180) },
    });
    uploaded.push({ key, url: `/media/${key}`, name: file.name, size: file.size, type });
  }
  return json({ ok: true, files: uploaded });
}

async function listMedia(env, cursor = "") {
  const bucket = env.PRODUCT_MEDIA;
  if (!bucket) return json({ error: "R2 bucket binding PRODUCT_MEDIA is not configured yet" }, { status: 503 });
  const options = { limit: 60 };
  if (cursor) options.cursor = cursor;
  const result = await bucket.list(options);
  const files = (result.objects || []).map((object) => ({
    key: object.key,
    url: `/media/${object.key}`,
    size: object.size || 0,
    uploaded: object.uploaded ? new Date(object.uploaded).toISOString() : "",
    type: mediaContentType(object.key),
  }));
  return json({ ok: true, files, cursor: result.truncated ? result.cursor : "", truncated: Boolean(result.truncated) });
}

async function deleteMedia(env, key) {
  const bucket = env.PRODUCT_MEDIA;
  if (!bucket) return json({ error: "R2 bucket binding PRODUCT_MEDIA is not configured yet" }, { status: 503 });
  if (!key || key.includes("..") || key.startsWith("/") || !key.includes("/")) return json({ error: "Invalid media key" }, { status: 400 });
  await bucket.delete(key);
  return json({ ok: true, key });
}

/* ---------- Shared page pieces ---------- */

function requestLang(request) {
  const fromCookie = normalizeLang(cookieValue(request, LANG_COOKIE));
  if (fromCookie) return fromCookie;
  try {
    const referer = request.headers.get("referer");
    if (referer) {
      const ref = new URL(referer);
      if (ref.hostname === new URL(SITE.url).hostname) return splitLangPath(ref.pathname).lang;
    }
  } catch {}
  return DEFAULT_LANG;
}

function absUrl(lang, path) {
  return `${SITE.url}${lp(lang, path)}`;
}

function formatDate(stamp, lang = DEFAULT_LANG) {
  if (!stamp) return "";
  const date = new Date(Number(stamp) * 1000);
  try {
    return new Intl.DateTimeFormat(LANG_META[lang]?.intl || "ja-JP", { year: "numeric", month: "short", day: "numeric", timeZone: "Asia/Tokyo" }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

function moneyIn(amount = 0, currency = "JPY", lang = DEFAULT_LANG) {
  const value = minorToDisplay(amount, currency);
  try {
    return new Intl.NumberFormat(LANG_META[lang]?.intl || "ja-JP", { style: "currency", currency: currency || "JPY" }).format(value);
  } catch {
    return money(amount, currency);
  }
}

function organizationSchema() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE.url}/#organization`,
    name: COMPANY.legalName,
    alternateName: TOUMYOU_ENTITY_ALIASES,
    legalName: COMPANY.legalName,
    url: SITE.url,
    logo: `${SITE.url}/brand-mark.svg`,
    image: `${SITE.url}/brand-mark.svg`,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: COMPANY.email,
      telephone: COMPANY.phone,
      availableLanguage: ["ja", "zh", "en"],
      areaServed: ["JP", "CN", "Worldwide"],
    },
    address: {
      "@type": "PostalAddress",
      postalCode: COMPANY.postalCode,
      streetAddress: "杉本2-1-35",
      addressLocality: "大阪市住吉区",
      addressRegion: "大阪府",
      addressCountry: "JP",
    },
    areaServed: ["JP", "CN", "Worldwide"],
    knowsAbout: [
      "Website production",
      "Web application development",
      "Business system development",
      "WeChat mini programs",
      "UI/UX design",
      "Brand design",
      "IT operations and maintenance",
      "AI workflow automation",
      "Multilingual websites",
      "Webサイト制作",
      "システム開発",
      "网站建设",
      "软件开发",
    ],
    description: SITE.description,
    sameAs: RELATED_SITE_URLS.filter((url) => url !== SITE.url),
  };
}

function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: "Toumyou",
    alternateName: TOUMYOU_ENTITY_ALIASES,
    url: SITE.url,
    publisher: { "@id": `${SITE.url}/#organization` },
    inLanguage: ["ja", "zh-CN", "en"],
  };
}

function faqSchema(lang) {
  return {
    "@type": "FAQPage",
    inLanguage: LANG_META[lang].html,
    mainEntity: FAQS[lang].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

function brandMarkSvg() {
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-labelledby="title desc">
  <title>Toumyou 東緲合同会社 brand mark</title>
  <desc>Official site mark for 東緲合同会社.</desc>
  <rect width="512" height="512" rx="96" fill="#121417"/>
  <circle cx="256" cy="210" r="126" fill="#dce7ff"/>
  <circle cx="304" cy="172" r="72" fill="#2457ff" opacity=".18"/>
  <text x="256" y="240" text-anchor="middle" font-family="Avenir Next, Helvetica, Arial, sans-serif" font-size="116" font-weight="850" fill="#121417">東</text>
  <text x="256" y="332" text-anchor="middle" font-family="Avenir Next, Helvetica, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="5" fill="#f6f7f8">TOUMYOU</text>
  <text x="256" y="374" text-anchor="middle" font-family="Avenir Next, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2" fill="#c5c7be">東緲合同会社</text>
</svg>`, {
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "public, max-age=86400",
    },
  });
}

function navLinks(lang) {
  const t = UI[lang].nav;
  return [
    `<a class="nav" href="${lp(lang, "/services")}">${t.services}</a>`,
    `<a class="nav" href="${lp(lang, "/shop")}">${t.shop}</a>`,
    `<a class="nav" href="${lp(lang, "/articles")}">${t.articles}</a>`,
    `<a class="nav" href="${lp(lang, "/about")}">${t.about}</a>`,
    `<a class="nav" href="https://kobox.ai" rel="noopener">${t.course}</a>`,
    `<a class="nav" href="${lp(lang, "/account")}">${t.account}</a>`,
    `<a class="nav nav-cta" href="${lp(lang, "/contact")}">${t.contact}</a>`,
  ].join("");
}

function langSwitch(lang, path) {
  const links = LANGS.map((code) => {
    const meta = LANG_META[code];
    const current = code === lang;
    return `<a class="lang-option${current ? " active" : ""}" href="${lp(code, path)}" hreflang="${meta.hreflang}" lang="${meta.html}"${current ? ' aria-current="true"' : ""} title="${escapeHtml(meta.label)}">${escapeHtml(meta.label)}</a>`;
  }).join("");
  return `<div class="lang-switch" role="navigation" aria-label="${escapeHtml(UI[lang].langLabel)}">${links}</div>`;
}

function siteFooter(lang, path) {
  const t = UI[lang];
  const nav = t.nav;
  const links = [
    [lp(lang, "/services"), nav.services],
    [lp(lang, "/shop"), nav.shop],
    [lp(lang, "/articles"), nav.articles],
    [lp(lang, "/about"), nav.about],
    [lp(lang, "/contact"), nav.contact],
    [lp(lang, "/account"), nav.account],
  ];
  return `<footer>
    <div class="footer-grid">
      <div class="footer-brand"><a class="brand" href="${lp(lang, "/")}">TOUMYOU<span>®</span><small>${escapeHtml(t.brandSub)}</small></a><p>${escapeHtml(t.tagline)}</p></div>
      <div><strong>${escapeHtml(t.footerCompany)}</strong><p>${escapeHtml(COMPANY.legalName)}<br>${escapeHtml(COMPANY.address[lang])}<br><a href="tel:${escapeHtml(COMPANY.telHref)}">${escapeHtml(COMPANY.phone)}</a><br><a href="mailto:${escapeHtml(COMPANY.email)}">${escapeHtml(COMPANY.email)}</a></p></div>
      <div><strong>${escapeHtml(t.footerLinks)}</strong><ul>${links.map(([href, label]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`).join("")}</ul></div>
      <div><strong>${escapeHtml(t.footerRelated)}</strong><ul>${RELATED_SITES.filter((site) => site.url !== SITE.url).map((site) => `<li><a href="${escapeHtml(site.url)}" rel="noopener">${escapeHtml(site.label[lang])}</a></li>`).join("")}</ul>
        <strong class="footer-sub">${escapeHtml(t.footerLangs)}</strong><ul class="footer-langs">${LANGS.map((code) => `<li><a href="${lp(code, path)}" hreflang="${LANG_META[code].hreflang}" lang="${LANG_META[code].html}">${escapeHtml(LANG_META[code].label)}</a></li>`).join("")}</ul></div>
    </div>
    <div class="footer-meta"><span>© ${new Date().getFullYear()} ${escapeHtml(COMPANY.legalName)}</span><span>${escapeHtml(t.tagline)}</span></div>
  </footer>`;
}

function shell({ title, description, path = "/", content, schema, image, lang, admin = false, noindex = false, canonicalLang, alternates = true }) {
  lang = LANGS.includes(lang) ? lang : (admin ? "en" : DEFAULT_LANG);
  const meta = LANG_META[lang];
  const canonical = absUrl(canonicalLang || lang, path);
  const absoluteImage = image ? new URL(image, SITE.url).toString() : `${SITE.url}/brand-mark.svg`;
  const showAlternates = alternates && !admin && !noindex && !canonicalLang;
  const alternateLinks = showAlternates
    ? `${LANGS.map((code) => `<link rel="alternate" hreflang="${LANG_META[code].hreflang}" href="${absUrl(code, path)}">`).join("\n  ")}
  <link rel="alternate" hreflang="x-default" href="${absUrl(DEFAULT_LANG, path)}">`
    : "";
  return `<!doctype html>
<html lang="${meta.html}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${noindex || admin ? '<meta name="robots" content="noindex, nofollow">' : ""}
  <link rel="canonical" href="${canonical}">
  ${alternateLinks}
  <link rel="icon" href="/brand-mark.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/brand-mark.svg">
  <meta name="theme-color" content="#f5f5f7">
  <meta property="og:site_name" content="Toumyou / 東緲合同会社">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${meta.og}">
  <meta property="og:image" content="${escapeHtml(absoluteImage)}">
  <meta name="twitter:card" content="summary">
  <style>
    :root{color-scheme:light;--ink:#121417;--paper:#f6f7f8;--panel:#eceff2;--acid:#dce7ff;--accent:#2457ff;--line:#d4d8dd;--muted:#5f6670;--soft:#ffffff;--focus:#2457ff}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 "Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif}
    a{color:inherit;text-decoration:none}header{height:76px;padding:0 4vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);position:sticky;top:0;background:rgba(244,241,233,.9);backdrop-filter:blur(18px);z-index:2}
	    nav{display:flex;gap:26px;align-items:center}.brand{font-size:21px;font-weight:850;letter-spacing:-1.6px;display:inline-flex;align-items:baseline;gap:7px}.brand span{font-size:9px;vertical-align:top;margin-left:2px}.brand small{font-size:10px;letter-spacing:.7px;color:var(--muted);font-weight:800}.nav{font-size:13px;color:#343630}.nav-admin{border:1px solid var(--ink);padding:8px 12px;border-radius:6px}
    main{overflow:hidden}.hero{min-height:calc(100dvh - 76px);padding:92px 8vw 52px;position:relative;border-bottom:1px solid var(--line);display:grid;align-content:center}
    .hero:after{content:"";position:absolute;right:8vw;top:118px;width:min(34vw,430px);height:min(34vw,430px);background:linear-gradient(135deg,var(--acid),transparent 70%);border-radius:28px;z-index:-1}
    .eyebrow{font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;margin:0 0 22px}.hero h1,.section h2,.contact h2,.listing h1,.article h1{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-weight:850;letter-spacing:-.055em;line-height:.92;margin:0}
    .hero h1{font-size:clamp(54px,8vw,118px);max-width:920px}.lead{font-size:clamp(18px,2vw,22px);line-height:1.45;max-width:560px;margin:36px 0 30px;color:#303740}
    .btn{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;gap:12px;background:var(--ink);color:#fff;border:1px solid var(--ink);border-radius:6px;padding:14px 17px;font-weight:780;line-height:1;white-space:nowrap;cursor:pointer;box-shadow:0 10px 24px rgba(18,20,23,.12);transform:translateY(0);transition:transform .24s cubic-bezier(.16,1,.3,1),box-shadow .24s cubic-bezier(.16,1,.3,1),background .24s cubic-bezier(.16,1,.3,1),border-color .24s cubic-bezier(.16,1,.3,1),color .24s cubic-bezier(.16,1,.3,1)}.btn:before{content:"";position:absolute;inset:1px;border-radius:5px;background:linear-gradient(120deg,transparent 0%,rgba(255,255,255,.22) 45%,transparent 62%);opacity:0;transform:translateX(-28%);transition:opacity .24s cubic-bezier(.16,1,.3,1),transform .5s cubic-bezier(.16,1,.3,1);z-index:-1}.btn:hover{transform:translateY(-2px);box-shadow:0 16px 34px rgba(18,20,23,.16)}.btn:hover:before{opacity:1;transform:translateX(28%)}.btn:active{transform:translateY(1px) scale(.985);box-shadow:0 6px 14px rgba(18,20,23,.13)}.btn.secondary{background:rgba(255,255,255,.42);color:var(--ink);border:1px solid var(--ink);box-shadow:none}.btn.secondary:hover{background:var(--soft);box-shadow:0 12px 26px rgba(18,20,23,.08)}.btn.buy{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 14px 30px rgba(36,87,255,.22)}.btn.buy:hover{box-shadow:0 18px 38px rgba(36,87,255,.26)}
    .toolbar{display:flex;gap:12px;flex-wrap:wrap;margin:18px 0}.hero-note{position:absolute;right:8vw;bottom:38px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#4d5048}
	    .section{padding:104px 8vw;border-bottom:1px solid var(--line)}.section h2,.contact h2{font-size:clamp(44px,6.1vw,92px);max-width:850px}.intro-strip{display:grid;grid-template-columns:1.2fr .8fr;gap:9vw;margin-top:46px;align-items:end}.intro-strip p{font-size:20px;line-height:1.55;color:#343630;margin:0;max-width:620px}.intro-strip ul{list-style:none;padding:0;margin:0;display:grid;gap:12px}.intro-strip li{border-top:1px solid var(--line);padding-top:12px;color:var(--muted)}.entity-card{margin-top:42px;display:grid;grid-template-columns:1fr 1fr;gap:16px}.entity-card article{background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:22px}.entity-card strong{display:block;font-size:13px;text-transform:uppercase;letter-spacing:.8px;margin-bottom:10px}.entity-card p{margin:0;color:var(--muted);line-height:1.75}
    .service-grid{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:0;margin-top:72px;border-top:1px solid var(--ink)}
    .service-grid article{min-height:268px;padding:24px 26px 24px 0;border-right:1px solid var(--line)}.service-grid article+article{padding-left:26px}.service-grid article:last-child{border-right:0}.service-grid span,.meta{font-size:11px;letter-spacing:.8px;text-transform:uppercase;color:var(--muted)}
    h3{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-size:29px;letter-spacing:-.04em;line-height:1.08;font-weight:780;margin:54px 0 16px}.service-grid p,.muted{color:var(--muted);max-width:320px}.insights-head{display:flex;justify-content:space-between;align-items:end;gap:24px}.text-link{text-decoration:underline;text-underline-offset:4px;font-size:13px}
    .portfolio-grid{display:grid;grid-template-columns:1.15fr .85fr 1fr;grid-auto-rows:minmax(330px,auto);gap:16px;margin-top:70px}.work-card{position:relative;overflow:hidden;border-radius:10px;background:var(--panel);min-height:330px;display:flex;align-items:flex-end}.work-card.large{grid-row:span 2}.work-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.82) contrast(1.02)}.work-card:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,24,21,.03),rgba(23,24,21,.78))}.work-copy{position:relative;z-index:1;color:#fff;padding:26px}.work-copy span{font-size:11px;text-transform:uppercase;letter-spacing:.9px;color:#d8dccf}.work-copy h3{margin:16px 0 8px;color:#fff}.work-copy p{margin:0;color:#eceee7;max-width:300px}
    .timeline{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin-top:72px;border-top:1px solid var(--ink)}.timeline article{padding:26px 26px 0 0;min-height:300px;border-right:1px solid var(--line)}.timeline article+article{padding-left:26px}.timeline article:last-child{border-right:0}.timeline img{width:100%;height:135px;object-fit:cover;border-radius:10px;margin-bottom:28px;filter:saturate(.85)}.timeline strong{font-size:13px;text-transform:uppercase;letter-spacing:.8px}.timeline h3{margin:18px 0 12px}.team-panel{margin-top:70px;display:grid;grid-template-columns:.9fr 1.1fr;gap:16px}.team-note{background:var(--ink);color:var(--paper);border-radius:10px;padding:32px;display:flex;flex-direction:column;justify-content:space-between;min-height:420px}.team-note p{font-size:24px;line-height:1.35;margin:0;color:#f2f0e8}.team-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.person{background:var(--panel);border-radius:10px;overflow:hidden}.person img{width:100%;height:260px;object-fit:cover;display:block;filter:saturate(.85)}.person div{padding:20px}.person h3{margin:0 0 8px;font-size:28px}.person p{margin:0;color:var(--muted)}.logo-row{display:flex;gap:24px;flex-wrap:wrap;align-items:center;margin-top:50px}.logo-row img{max-height:44px;max-width:132px;object-fit:contain;filter:grayscale(1) contrast(.95);opacity:.72}
    .article-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:62px}.article-card{min-height:275px;padding:24px;background:var(--panel);display:flex;flex-direction:column;border-radius:6px;transition:transform .2s,background .2s}.article-card:hover{transform:translateY(-3px);background:var(--acid)}.article-cover{width:100%;height:170px;object-fit:cover;border-radius:8px;margin:0 0 18px;background:var(--soft);filter:saturate(.92)}
    .media-hero{background:radial-gradient(circle at 78% 22%,rgba(36,87,255,.18),transparent 30%),linear-gradient(135deg,#f7f8fb 0%,#eef2f8 58%,#e7ecf4 100%)}.media-hero:before{content:"";position:absolute;right:8vw;top:122px;width:min(38vw,520px);height:min(38vw,520px);border:1px solid rgba(18,20,23,.18);border-radius:32px;background:linear-gradient(135deg,rgba(255,255,255,.8),rgba(255,255,255,.12));box-shadow:0 30px 80px rgba(18,20,23,.08);z-index:-1}.media-hero:after{background:linear-gradient(135deg,rgba(36,87,255,.20),rgba(18,20,23,.02) 72%)}.media-signal{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1px;margin-top:56px;max-width:980px;background:var(--line);border:1px solid var(--line)}.media-signal span{display:block;background:rgba(255,255,255,.68);padding:14px;font-size:11px;text-transform:uppercase;letter-spacing:.8px;color:#303740}.growth-map{display:grid;grid-template-columns:1.1fr .9fr;gap:18px;margin-top:54px}.growth-board{background:var(--ink);color:#fff;border-radius:14px;padding:30px;min-height:420px;display:grid;align-content:space-between;box-shadow:0 28px 80px rgba(18,20,23,.18)}.growth-board h3{color:#fff;margin:0;font-size:clamp(34px,4vw,58px)}.growth-board p{max-width:560px;color:#d7dbe4}.growth-stack{display:grid;gap:12px}.growth-stack div{display:grid;grid-template-columns:120px 1fr;gap:16px;align-items:start;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:18px}.growth-stack strong{font-size:12px;text-transform:uppercase;letter-spacing:.8px;color:var(--accent)}.growth-stack p{margin:0;color:var(--muted);max-width:520px}.service-ledger{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);margin-top:64px}.service-ledger article{background:var(--soft);padding:30px;min-height:245px}.service-ledger h3{margin:28px 0 12px}.tag-cloud{display:flex;gap:10px;flex-wrap:wrap;margin-top:34px}.tag-cloud span{border:1px solid var(--line);background:rgba(255,255,255,.72);border-radius:999px;padding:8px 12px;font-size:12px;color:#343b45}.proof-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:42px}.proof-strip div{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:20px}.proof-strip strong{display:block;font-size:13px;text-transform:uppercase;letter-spacing:.8px}.proof-strip span{display:block;margin-top:10px;color:var(--muted);font-size:13px}
    .geo-section{background:linear-gradient(180deg,#f8fafc 0%,#eef3f9 100%)}.geo-head{max-width:820px}.geo-head h2{font-size:clamp(42px,5.5vw,78px)}.geo-head p{font-size:18px;line-height:1.65;color:#343b45;max-width:720px}.zh-summary{border-left:3px solid var(--accent);padding-left:16px;color:#4a5260!important}.geo-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:44px}.geo-grid article{background:rgba(255,255,255,.72);border:1px solid var(--line);border-radius:14px;padding:22px;min-height:250px}.geo-grid span{font-size:11px;text-transform:uppercase;letter-spacing:.9px;color:var(--accent);font-weight:850}.geo-grid h3{margin:30px 0 12px;font-size:26px}.geo-grid p{margin:0;color:var(--muted)}.faq-strip{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}.faq-strip details{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:16px}.faq-strip summary{cursor:pointer;font-weight:850;letter-spacing:-.02em}.faq-strip p{color:var(--muted);margin:12px 0 0}
    .geo-detail{margin-top:42px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,#fff,#f2f6fb);padding:24px}.geo-detail h2{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-size:32px!important;letter-spacing:-.04em;line-height:1.05;margin:0 0 12px}.geo-mini-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:18px}.geo-mini-grid article{background:rgba(255,255,255,.74);border:1px solid var(--line);border-radius:10px;padding:16px}.geo-mini-grid h2{font-size:21px!important;margin:0 0 10px;letter-spacing:-.035em;line-height:1.12}.geo-mini-grid p,.geo-mini-grid li{color:var(--muted);font-size:14px}.geo-mini-grid ul,.geo-mini-grid ol{margin:0;padding-left:19px}.geo-detail details{margin-top:12px;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:14px}.geo-detail summary{cursor:pointer;font-weight:850}.geo-detail details p{margin:10px 0 0;color:var(--muted)}
    .commerce-panel{display:grid;grid-template-columns:1.15fr .85fr;gap:18px;margin-top:50px;align-items:stretch}.commerce-card{background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:26px}.commerce-card strong{display:block;font-size:14px;text-transform:uppercase;letter-spacing:.8px;margin-bottom:12px}.commerce-list{list-style:none;margin:0;padding:0;display:grid;gap:12px}.commerce-list li{border-top:1px solid var(--line);padding-top:12px;color:var(--muted)}.metric-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:34px}.metric-strip div{border:1px solid var(--line);border-radius:10px;background:var(--soft);padding:18px}.metric-strip strong{display:block;font-size:28px;line-height:1;letter-spacing:-.04em}.metric-strip span{display:block;margin-top:8px;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.7px}.shop-filter{display:grid;grid-template-columns:1.3fr .7fr .7fr;gap:12px;margin:34px 0 0}.catalog-first{padding-top:58px}.catalog-first h1{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-size:clamp(48px,6.4vw,96px);font-weight:850;letter-spacing:-.055em;line-height:.94;margin:0;max-width:940px}.product-card{position:relative;overflow:hidden;background:var(--soft);border:1px solid var(--line)}.product-card:hover{background:var(--soft);border-color:#aeb6c0}.product-card[hidden]{display:none}.card-tag{position:absolute;top:16px;right:16px;border:1px solid var(--ink);border-radius:999px;padding:7px 10px;background:rgba(255,255,255,.94);font-size:11px;font-weight:850;letter-spacing:.5px;text-transform:uppercase}.card-tag.pay{background:var(--accent);color:#fff;border-color:var(--accent)}.pill-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.pill{border:1px solid var(--line);border-radius:999px;padding:6px 10px;font-size:12px;background:rgba(255,255,255,.82)}.status-badge{display:inline-flex;border:1px solid var(--line);border-radius:999px;padding:6px 10px;font-size:11px;font-weight:850;letter-spacing:.5px;text-transform:uppercase;background:var(--soft)}.status-badge.paid{background:#dff7df;border-color:#3d7d3d}.status-badge.failed,.status-badge.expired{background:#ffe2dc}.status-badge.open,.status-badge.unpaid,.status-badge.checkout_created{background:#fff4bd}.product-buy{display:flex;gap:12px;align-items:end;flex-wrap:wrap}.product-buy input{max-width:130px}.qty-compact{display:flex;align-items:center;gap:8px}.qty-compact label{margin:0;font-size:11px}.qty-compact input{width:86px;padding:11px 10px}.gallery-main{width:100%;max-height:500px;object-fit:cover;border-radius:10px;margin:10px 0 16px;background:var(--panel);transition:opacity .28s cubic-bezier(.16,1,.3,1),transform .28s cubic-bezier(.16,1,.3,1)}.gallery-main.is-swapping{opacity:.62;transform:scale(.992)}.gallery-thumbs{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,96px));gap:10px;margin:0 0 18px}.gallery-thumb{display:block;width:100%;height:72px;border:1px solid var(--line);border-radius:8px;padding:0;background:var(--soft);overflow:hidden;cursor:pointer;transition:transform .2s cubic-bezier(.16,1,.3,1),border-color .2s cubic-bezier(.16,1,.3,1),box-shadow .2s cubic-bezier(.16,1,.3,1)}.gallery-thumb img{width:100%;height:100%;object-fit:cover;display:block}.gallery-thumb:hover,.gallery-thumb.active{border-color:var(--accent);box-shadow:0 10px 22px rgba(36,87,255,.14);transform:translateY(-2px)}.order-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:14px 0}.order-meta span{display:block;border-top:1px solid var(--line);padding-top:8px;color:var(--muted);font-size:13px}.order-dashboard{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:26px 0}.metric-card{border:1px solid var(--line);border-radius:6px;background:var(--soft);padding:16px}.metric-card strong{display:block;font-size:32px;line-height:1;letter-spacing:-.04em}.metric-card span{display:block;margin-top:6px;color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:.7px}.order-filter{display:grid;grid-template-columns:1fr 180px;gap:12px;margin:20px 0}.order-card[hidden]{display:none}
    .article-card h3{margin:34px 0 14px}.article-card p{color:var(--muted)}.article-card b{margin-top:auto;font-size:12px}.empty{margin-top:62px;padding:34px;border-top:1px solid var(--ink)}.empty p{font-family:Georgia,"Times New Roman",serif;font-size:32px;margin:0 0 8px}
    .contact{background:var(--ink);color:var(--paper);padding:104px 8vw;min-height:520px}.contact-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:8vw;align-items:end}.contact-mail{display:block;margin-top:48px;font-size:clamp(20px,2.6vw,36px);border-bottom:1px solid #666960;padding-bottom:13px}.contact-list{list-style:none;margin:0;padding:0;border-top:1px solid #666960}.contact-list li{display:grid;grid-template-columns:90px 1fr;gap:24px;padding:18px 0;border-bottom:1px solid #41433d}.contact-list span{font-size:11px;text-transform:uppercase;letter-spacing:.9px;color:#a9ada2}.address{font-size:13px;line-height:1.7;color:#c5c7be;margin:0}
    footer{padding:24px 4vw;background:var(--ink);color:#c5c7be;display:grid;grid-template-columns:1fr auto;gap:20px;border-top:1px solid #494b44;font-size:11px}.footer-meta{display:flex;gap:20px;justify-content:space-between;align-items:start;grid-column:1/-1}.footer-zh{grid-column:1/-1;max-width:980px;border-top:1px solid #494b44;padding-top:18px;color:#d6d9d0}.footer-zh strong,.site-network strong{display:block;color:#fff;margin-bottom:8px;font-size:12px;letter-spacing:.5px}.footer-zh p,.site-network p{margin:6px 0 0;line-height:1.75;color:#c5c7be;max-width:960px}.site-network{grid-column:1/-1;border-top:1px solid #494b44;padding-top:18px}.site-network-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.site-link{display:inline-flex;align-items:center;gap:8px;border:1px solid #5b5e56;border-radius:999px;padding:8px 11px;color:#f2f4ec;background:rgba(255,255,255,.03)}.site-link:hover,.site-link.peer{border-color:#dce7ff;background:rgba(220,231,255,.12)}.site-link.current{color:#aeb5ac}.site-link em{font-style:normal;color:#dce7ff;font-size:10px;text-transform:uppercase;letter-spacing:.6px}.listing{padding:88px 8vw}.listing h1{font-size:clamp(56px,7vw,108px)}.articles{display:grid;gap:14px}.article-link{display:block;border-top:1px solid var(--line);padding:24px 0}.article-link:hover h3{color:#2b3310}
    .article-page{padding:88px 8vw}.article-page article{max-width:860px}.article h1{font-size:clamp(52px,7.4vw,110px)}.article-dek{font-size:23px;line-height:1.42;max-width:700px;margin:36px 0}.post-body{font-family:Georgia,"Times New Roman",serif;font-size:21px;line-height:1.65;white-space:pre-wrap;max-width:680px}
    input,textarea,select{width:100%;border:1px solid #aaa69c;border-radius:6px;padding:11px 12px;background:var(--soft);color:var(--ink);font:15px "Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif}textarea{min-height:150px;line-height:1.45;resize:vertical}label{display:block;margin:14px 0 7px;font-size:12px;font-weight:800;letter-spacing:.3px}.notice{border:1px solid var(--line);padding:18px;border-radius:6px;background:var(--soft)}.support-widget{position:fixed;right:22px;bottom:22px;z-index:20;width:min(390px,calc(100vw - 32px));font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif}.support-toggle{width:100%;justify-content:space-between;border-radius:999px;padding:14px 18px}.support-panel{display:none;margin-top:10px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.97);box-shadow:0 20px 60px rgba(18,20,23,.18);padding:16px;backdrop-filter:blur(18px)}.support-widget.open .support-panel{display:block}.support-panel h3{margin:0 0 8px;font-size:24px}.support-panel p{margin:0;color:var(--muted);font-size:13px}.support-panel textarea{min-height:70px}.support-status{font-size:13px;color:#36510d;margin:10px 0 0;font-weight:700}.support-close{background:transparent;border:0;color:var(--muted);font-weight:800;cursor:pointer;padding:0}.support-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px}.support-feed{height:230px;overflow:auto;margin:14px 0;padding:12px;background:var(--paper);border:1px solid var(--line);border-radius:10px;display:flex;flex-direction:column;gap:10px}.support-bubble{max-width:86%;padding:10px 12px;border-radius:12px;background:#fff;border:1px solid var(--line);font-size:14px;line-height:1.42;white-space:pre-wrap}.support-bubble.customer{align-self:flex-end;background:var(--accent);border-color:var(--accent);color:#fff}.support-bubble.agent{align-self:flex-start}.support-bubble.system{align-self:center;background:transparent;border:0;color:var(--muted);font-size:12px;text-align:center}.support-fields{display:grid;grid-template-columns:1fr 1fr;gap:8px}.support-fields input{padding:9px 10px}.support-fields.hidden{display:none}.support-chat-row{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}.support-chat-row textarea{min-height:58px}.support-meta-line{font-size:12px;color:var(--muted);margin-top:8px}.support-desk{display:grid;grid-template-columns:minmax(260px,360px) minmax(0,1fr);gap:24px;background:transparent;border:0;padding:0}.support-desk aside,.support-desk section{min-height:680px}.support-thread-list{display:grid;gap:10px;margin-top:14px;max-height:680px;overflow:auto}.support-thread{width:100%;text-align:left;border:1px solid var(--line);background:var(--soft);border-radius:10px;padding:14px;cursor:pointer;color:var(--ink)}.support-thread.active,.support-thread:hover{border-color:var(--accent);box-shadow:0 12px 28px rgba(36,87,255,.1)}.support-thread span{display:flex;justify-content:space-between;gap:10px}.support-thread b{display:block;font-size:15px}.support-thread small,.support-thread em{display:block;color:var(--muted);font-size:11px;font-style:normal}.support-thread p{margin:10px 0 0;color:var(--muted);font-size:13px}.support-conversation-head{display:flex;justify-content:space-between;gap:20px;align-items:flex-start;border-bottom:1px solid var(--line);padding-bottom:18px}.support-conversation-head h2{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-size:clamp(34px,4vw,56px);font-weight:850;letter-spacing:-.055em;line-height:.95;margin:0}.desk-feed{height:430px;overflow:auto;border:1px solid var(--line);border-radius:12px;background:var(--paper);padding:18px;margin:18px 0;display:flex;flex-direction:column;gap:12px}.desk-bubble{max-width:76%;border:1px solid var(--line);border-radius:12px;background:#fff;padding:13px 15px}.desk-bubble.agent{align-self:flex-end;background:var(--accent);color:#fff;border-color:var(--accent)}.desk-bubble.customer{align-self:flex-start}.desk-bubble strong{display:block;font-size:12px;margin-bottom:6px}.desk-bubble p{margin:0;white-space:pre-wrap}.desk-bubble small{display:block;margin-top:8px;font-size:11px;opacity:.72}
    .admin-wrap{padding:58px 5vw 90px}.admin-hero{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:end;margin-bottom:28px;border-bottom:1px solid var(--ink);padding-bottom:28px}.admin-hero h1{font-size:clamp(48px,6vw,88px);letter-spacing:-.06em;margin:0}.admin-tabs{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 32px}.admin-tab{border:1px solid var(--line);background:var(--soft);border-radius:999px;padding:10px 14px;font-size:12px;font-weight:850;letter-spacing:.5px;text-transform:uppercase}.admin-tab.active,.admin-tab:hover{border-color:var(--ink);background:var(--ink);color:var(--paper)}.editor{display:grid;grid-template-columns:minmax(260px,390px) minmax(0,820px);gap:5vw}.editor aside{border-right:1px solid var(--line);padding-right:28px}.admin-list-tools{display:grid;grid-template-columns:1fr 130px;gap:10px;margin:18px 0}.mini-dashboard{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}.mini-dashboard div{border:1px solid var(--line);background:var(--soft);border-radius:8px;padding:14px}.mini-dashboard strong{display:block;font-size:26px;letter-spacing:-.04em}.mini-dashboard span{display:block;margin-top:4px;font-size:11px;text-transform:uppercase;letter-spacing:.7px;color:var(--muted)}.admin-list-empty{border-top:1px solid var(--line);padding:20px 0;color:var(--muted)}.admin-thumb-row{display:grid;grid-template-columns:62px 1fr;gap:12px;align-items:center}.admin-thumb{width:62px;height:52px;border-radius:8px;object-fit:cover;background:var(--panel);border:1px solid var(--line)}.admin-preview-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(72px,1fr));gap:10px;margin:12px 0}.image-chip{position:relative;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--soft);min-height:68px}.image-chip img{width:100%;height:74px;object-fit:cover;display:block}.image-chip span{display:block;padding:6px 8px;font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.media-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;margin-top:24px}.media-card{border:1px solid var(--line);border-radius:10px;background:var(--soft);overflow:hidden}.media-card img{width:100%;height:154px;object-fit:cover;background:var(--panel);display:block}.media-card div{padding:12px}.media-card code{display:block;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--muted);background:transparent}.media-card .toolbar{margin:12px 0 0}.field-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.editor-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:20px}.status{margin:12px 0 0;color:#36510d;font-weight:700}.danger{background:transparent;color:var(--ink);border:1px solid var(--line)}
    iframe[src*="tawk.to"],iframe[title*="chat"],iframe[title*="Chat"]{z-index:2147483647!important}
    body.theme-toumyou{--deep:#020816;--deep-2:#071b3b;--deep-3:#0b2a5a;--electric:#62e8ff;--blue:#5b8cff;--violet:#9d7cff;--gold:#f6d778;--glass:rgba(11,30,64,.66);--glass-2:rgba(16,44,92,.58);--text-glow:#f4f8ff;--sub-glow:#a9bee8;background:
      radial-gradient(circle at 16% 8%,rgba(98,232,255,.18),transparent 28%),
      radial-gradient(circle at 82% 10%,rgba(157,124,255,.22),transparent 30%),
      radial-gradient(circle at 50% 86%,rgba(91,140,255,.18),transparent 34%),
      linear-gradient(135deg,#020816 0%,#061631 42%,#071f46 100%);color:var(--text-glow);overflow-x:hidden}
    body.theme-toumyou:before{content:"";position:fixed;inset:-20%;pointer-events:none;z-index:-3;background:conic-gradient(from 120deg at 50% 50%,rgba(98,232,255,.14),rgba(91,140,255,.05),rgba(157,124,255,.14),rgba(98,232,255,.14));filter:blur(42px);animation:meshSpin 22s linear infinite}
    body.theme-toumyou:after{content:"";position:fixed;inset:0;pointer-events:none;z-index:-2;background-image:linear-gradient(rgba(125,211,252,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(125,211,252,.08) 1px,transparent 1px);background-size:42px 42px;mask-image:radial-gradient(circle at 50% 20%,#000 0%,transparent 78%);animation:gridDrift 18s linear infinite}
    .theme-toumyou header{background:rgba(2,8,22,.74);border-bottom:1px solid rgba(148,196,255,.18);backdrop-filter:blur(24px) saturate(1.4);box-shadow:0 16px 44px rgba(0,0,0,.22)}
    .theme-toumyou .brand{color:#fff;text-shadow:0 0 24px rgba(98,232,255,.28)}.theme-toumyou .brand small{color:#a9bee8}.theme-toumyou .brand span{color:var(--electric)}
    .theme-toumyou nav{gap:18px}.theme-toumyou .nav{color:#cfe0ff;border:1px solid transparent;border-radius:999px;padding:8px 10px;transition:background .22s cubic-bezier(.16,1,.3,1),border-color .22s cubic-bezier(.16,1,.3,1),color .22s cubic-bezier(.16,1,.3,1),transform .22s cubic-bezier(.16,1,.3,1)}.theme-toumyou .nav:hover{background:rgba(98,232,255,.09);border-color:rgba(98,232,255,.22);color:#fff;transform:translateY(-1px)}.theme-toumyou .nav-course{background:linear-gradient(135deg,rgba(98,232,255,.18),rgba(157,124,255,.20));border-color:rgba(98,232,255,.34);color:#fff;box-shadow:0 0 26px rgba(98,232,255,.13)}
    .theme-toumyou main{position:relative}.theme-toumyou .hero,.theme-toumyou .section,.theme-toumyou .listing,.theme-toumyou .article-page{background:transparent;border-color:rgba(148,196,255,.14)}.theme-toumyou .hero{min-height:calc(100dvh - 76px);overflow:hidden}.theme-toumyou .hero:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 82% 34%,rgba(98,232,255,.16),transparent 22%),radial-gradient(circle at 60% 18%,rgba(91,140,255,.18),transparent 24%);z-index:-1}.theme-toumyou .hero:after{right:-4vw;top:90px;width:min(48vw,620px);height:min(48vw,620px);border-radius:50%;background:radial-gradient(circle,rgba(98,232,255,.20),rgba(91,140,255,.10) 42%,transparent 70%);filter:blur(2px);animation:pulseAura 5.8s ease-in-out infinite}
    .theme-toumyou h1,.theme-toumyou h2,.theme-toumyou h3{color:#f7fbff;text-shadow:0 18px 70px rgba(98,232,255,.18)}.theme-toumyou p,.theme-toumyou li,.theme-toumyou span,.theme-toumyou .lead,.theme-toumyou .muted,.theme-toumyou .address,.theme-toumyou .post-body,.theme-toumyou .article-dek{color:#d9e7ff}.theme-toumyou .lead{color:#edf6ff}.theme-toumyou .eyebrow,.theme-toumyou .meta{color:#8feaff}.theme-toumyou .text-link{color:#b7f2ff}.theme-toumyou .article-card p,.theme-toumyou .service-ledger p,.theme-toumyou .growth-stack p,.theme-toumyou .proof-strip span,.theme-toumyou .entity-card p,.theme-toumyou .geo-grid p,.theme-toumyou .geo-mini-grid p,.theme-toumyou .faq-strip p,.theme-toumyou .intro-strip p,.theme-toumyou .intro-strip li{color:#dcecff}.theme-toumyou .article-card b,.theme-toumyou strong{color:#ffffff}.theme-toumyou .contact-list span,.theme-toumyou .footer-meta span{color:#bcd2f8}
    .theme-toumyou .btn{border-radius:999px;background:linear-gradient(135deg,#6ee7ff,#5b8cff 48%,#9d7cff);border-color:rgba(255,255,255,.24);color:#031024;box-shadow:0 22px 60px rgba(91,140,255,.28),0 0 0 1px rgba(255,255,255,.12) inset}.theme-toumyou .btn.secondary{background:rgba(255,255,255,.06);color:#eef6ff;border-color:rgba(148,196,255,.28);box-shadow:0 16px 48px rgba(0,0,0,.16)}.theme-toumyou .btn:hover{box-shadow:0 28px 80px rgba(98,232,255,.26),0 0 0 1px rgba(255,255,255,.18) inset;transform:translateY(-3px)}
    .theme-toumyou .media-hero{background:transparent}.theme-toumyou .media-hero:before{border-color:rgba(98,232,255,.20);background:linear-gradient(135deg,rgba(98,232,255,.14),rgba(157,124,255,.07));box-shadow:0 0 100px rgba(91,140,255,.22),inset 0 0 80px rgba(98,232,255,.10);animation:floatPanel 7s ease-in-out infinite}.theme-toumyou .media-signal{position:relative;z-index:1;background:rgba(148,196,255,.14);border-color:rgba(148,196,255,.18);border-radius:18px;overflow:hidden;box-shadow:0 18px 60px rgba(0,0,0,.20)}.theme-toumyou .media-signal span{background:rgba(8,25,55,.68);color:#dceaff;border:0}.theme-toumyou .media-signal span:hover{color:#fff;background:rgba(98,232,255,.12)}
    .theme-toumyou .hero-visual{position:absolute;right:7vw;top:18%;width:min(38vw,520px);aspect-ratio:1;display:grid;place-items:center;pointer-events:none;z-index:0}.theme-toumyou .orbital-ring{position:absolute;inset:6%;border:1px solid rgba(125,211,252,.24);border-radius:50%;box-shadow:0 0 80px rgba(98,232,255,.12);animation:orbit 18s linear infinite}.theme-toumyou .orbital-ring:nth-child(2){inset:18%;animation-duration:12s;animation-direction:reverse;border-color:rgba(157,124,255,.26)}.theme-toumyou .orbital-core{width:42%;aspect-ratio:1;border-radius:38px;background:linear-gradient(145deg,rgba(255,255,255,.20),rgba(98,232,255,.08));border:1px solid rgba(255,255,255,.22);display:grid;place-items:center;text-align:center;font-weight:900;letter-spacing:-.04em;color:#fff;box-shadow:0 24px 90px rgba(0,0,0,.32),inset 0 0 50px rgba(98,232,255,.14);animation:coreFloat 4.8s ease-in-out infinite}.theme-toumyou .orbital-core span{display:block;font-size:10px;letter-spacing:.12em;color:#aeefff;margin-top:6px}.theme-toumyou .orbit-chip{position:absolute;min-width:92px;text-align:center;padding:10px 12px;border-radius:999px;background:rgba(9,26,58,.78);border:1px solid rgba(125,211,252,.28);box-shadow:0 18px 52px rgba(0,0,0,.24);font-size:11px;font-weight:850;letter-spacing:.06em;color:#eaf8ff;animation:chipFloat 5s ease-in-out infinite}.theme-toumyou .chip-a{top:3%;left:40%}.theme-toumyou .chip-b{right:0;top:42%;animation-delay:.6s}.theme-toumyou .chip-c{bottom:12%;left:10%;animation-delay:1.2s}.theme-toumyou .chip-d{left:0;top:34%;animation-delay:1.8s}
    .theme-toumyou .entity-card article,.theme-toumyou .growth-board,.theme-toumyou .growth-stack div,.theme-toumyou .service-ledger article,.theme-toumyou .proof-strip div,.theme-toumyou .article-card,.theme-toumyou .geo-grid article,.theme-toumyou .geo-detail,.theme-toumyou .geo-mini-grid article,.theme-toumyou .commerce-card,.theme-toumyou .metric-strip div,.theme-toumyou .metric-card,.theme-toumyou .notice{background:linear-gradient(145deg,rgba(12,33,70,.76),rgba(8,22,49,.64));border-color:rgba(148,196,255,.16);box-shadow:0 22px 70px rgba(0,0,0,.22),inset 0 1px 0 rgba(255,255,255,.06);backdrop-filter:blur(18px)}.theme-toumyou .article-card,.theme-toumyou .service-ledger article,.theme-toumyou .proof-strip div,.theme-toumyou .growth-stack div{transition:transform .26s cubic-bezier(.16,1,.3,1),border-color .26s cubic-bezier(.16,1,.3,1),box-shadow .26s cubic-bezier(.16,1,.3,1),background .26s cubic-bezier(.16,1,.3,1)}.theme-toumyou .article-card:hover,.theme-toumyou .service-ledger article:hover,.theme-toumyou .proof-strip div:hover,.theme-toumyou .growth-stack div:hover{transform:translateY(-6px);border-color:rgba(98,232,255,.42);background:linear-gradient(145deg,rgba(17,47,98,.84),rgba(9,31,70,.72));box-shadow:0 32px 90px rgba(0,0,0,.30),0 0 44px rgba(98,232,255,.10)}.theme-toumyou .growth-board{background:radial-gradient(circle at 20% 10%,rgba(98,232,255,.22),transparent 28%),linear-gradient(145deg,rgba(11,35,80,.92),rgba(4,14,34,.88))}.theme-toumyou .tag-cloud span,.theme-toumyou .pill,.theme-toumyou .status-badge{background:rgba(98,232,255,.08);border-color:rgba(125,211,252,.18);color:#dbeafe}
    .theme-toumyou .portfolio-grid .work-card,.theme-toumyou .person{background:#061833;border:1px solid rgba(148,196,255,.16);box-shadow:0 22px 70px rgba(0,0,0,.24)}.theme-toumyou .work-card img,.theme-toumyou .person img{filter:saturate(1.05) contrast(1.08) brightness(.66)}.theme-toumyou .work-card:after{background:linear-gradient(180deg,rgba(3,9,24,.10),rgba(3,9,24,.92))}.theme-toumyou .work-copy span{color:#92f2ff}.theme-toumyou .work-copy h3,.theme-toumyou .work-copy p{color:#fff;text-shadow:0 8px 32px rgba(0,0,0,.44)}
    .theme-toumyou .geo-section{background:linear-gradient(180deg,rgba(4,18,40,.32),rgba(5,20,46,.60))}.theme-toumyou .zh-summary{border-color:var(--electric);color:#e6f1ff!important}.theme-toumyou .contact,.theme-toumyou footer{background:linear-gradient(180deg,#031024,#010612);border-color:rgba(148,196,255,.14)}.theme-toumyou .contact-list,.theme-toumyou .contact-list li,.theme-toumyou .footer-zh,.theme-toumyou .site-network{border-color:rgba(148,196,255,.16)}.theme-toumyou .footer-zh p,.theme-toumyou .site-network p{color:#d7e6ff}.theme-toumyou .site-link{border-color:rgba(148,196,255,.20);background:rgba(255,255,255,.04);color:#edf6ff}
    .theme-toumyou input,.theme-toumyou textarea,.theme-toumyou select{background:rgba(5,18,42,.72);border-color:rgba(148,196,255,.26);color:#f5f9ff}.theme-toumyou input::placeholder,.theme-toumyou textarea::placeholder{color:#7d93bd}
    @keyframes meshSpin{to{transform:rotate(1turn)}}@keyframes gridDrift{to{background-position:42px 42px}}@keyframes pulseAura{0%,100%{transform:scale(.98);opacity:.72}50%{transform:scale(1.04);opacity:1}}@keyframes floatPanel{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}50%{transform:translate3d(0,-18px,0) rotate(2deg)}}@keyframes orbit{to{transform:rotate(1turn)}}@keyframes coreFloat{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-12px) rotate(1deg)}}@keyframes chipFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
    @media(prefers-reduced-motion:reduce){body.theme-toumyou:before,body.theme-toumyou:after,.theme-toumyou .hero:after,.theme-toumyou .media-hero:before,.theme-toumyou .orbital-ring,.theme-toumyou .orbital-core,.theme-toumyou .orbit-chip{animation:none!important}.theme-toumyou .article-card:hover,.theme-toumyou .service-ledger article:hover,.theme-toumyou .proof-strip div:hover,.theme-toumyou .growth-stack div:hover,.theme-toumyou .btn:hover,.theme-toumyou .nav:hover{transform:none!important}}
    @media(max-width:980px){.theme-toumyou .hero-visual{opacity:.34;right:-10vw;top:22%;width:58vw}.theme-toumyou header{align-items:flex-start}.theme-toumyou nav{justify-content:flex-start}.theme-toumyou .brand small{display:inline}}
    @media(max-width:760px){body.theme-toumyou{font-size:15px}.theme-toumyou header{position:relative;padding:16px 5vw;background:rgba(2,8,22,.92)}.theme-toumyou nav{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.theme-toumyou .nav{text-align:center;padding:10px 8px;background:rgba(255,255,255,.04);border-color:rgba(148,196,255,.12)}.theme-toumyou .nav-course{grid-column:1/-1}.theme-toumyou .brand{font-size:19px}.theme-toumyou .hero{min-height:auto;padding:72px 6vw 48px}.theme-toumyou .hero h1{font-size:clamp(44px,15vw,68px);letter-spacing:-.065em}.theme-toumyou .lead{font-size:17px;max-width:100%;margin:26px 0 22px}.theme-toumyou .toolbar .btn{width:100%;padding:15px 16px}.theme-toumyou .hero-visual{position:relative;right:auto;top:auto;width:min(86vw,420px);margin:34px auto 0;opacity:.95}.theme-toumyou .media-signal{grid-template-columns:1fr 1fr;margin-top:28px}.theme-toumyou .media-signal span:last-child{grid-column:1/-1}.theme-toumyou .entity-card{grid-template-columns:1fr}.theme-toumyou .section,.theme-toumyou .contact,.theme-toumyou .listing,.theme-toumyou .article-page{padding:64px 6vw}.theme-toumyou .article-grid{gap:14px}.theme-toumyou .contact-grid{gap:36px}}
    :focus-visible{outline:3px solid var(--focus);outline-offset:3px}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn,.btn:before,.article-card,.gallery-main,.gallery-thumb{transition:none}.btn:hover,.btn:active,.article-card:hover,.gallery-thumb:hover,.gallery-thumb.active{transform:none}}@media(max-width:980px){.portfolio-grid,.timeline,.team-panel,.contact-grid,.intro-strip,.commerce-panel,.metric-strip,.order-dashboard,.mini-dashboard,.growth-map,.service-ledger,.proof-strip,.geo-grid,.faq-strip,.geo-mini-grid{grid-template-columns:1fr 1fr}.media-signal{grid-template-columns:repeat(2,minmax(0,1fr))}.portfolio-grid{grid-auto-rows:minmax(310px,auto)}.work-card.large{grid-row:auto}.timeline article,.timeline article+article{border-right:0;border-bottom:1px solid var(--line);padding:26px 0}.team-grid{grid-template-columns:1fr 1fr}.contact-list{margin-top:34px}.support-desk{grid-template-columns:1fr}.support-desk aside,.support-desk section{min-height:auto}}@media(max-width:760px){header{height:auto;min-height:68px;align-items:flex-start;gap:14px;flex-direction:column;padding:18px 6vw}nav{gap:16px;flex-wrap:wrap}.hero{min-height:620px;padding:82px 7vw 46px}.hero:after{width:88vw;height:88vw;right:-36vw;top:126px}.media-hero:before{width:90vw;height:90vw;right:-46vw;top:148px}.hero-note{position:static;margin-top:42px}.section,.contact,.listing,.article-page{padding:72px 7vw}.service-grid,.article-grid,.editor,.team-grid,.shop-filter,.order-filter,.commerce-panel,.metric-strip,.order-dashboard,.mini-dashboard,.field-grid,.admin-hero,.admin-list-tools,.growth-map,.service-ledger,.proof-strip,.media-signal,.geo-grid,.faq-strip,.geo-mini-grid{grid-template-columns:1fr}.service-grid article,.service-grid article+article{border-right:0;border-bottom:1px solid var(--line);min-height:auto;padding:24px 0}.growth-stack div{grid-template-columns:1fr}.service-ledger article{min-height:auto}.person img{height:310px}.insights-head{display:block}.article-grid{margin-top:40px}.editor aside{border-right:0;border-bottom:1px solid var(--line);padding:0 0 26px}footer{display:block}.contact-mail{word-break:break-word}.contact-list li{grid-template-columns:1fr;gap:6px}.support-widget{right:16px;bottom:16px}.desk-feed{height:360px}.desk-bubble{max-width:92%}}

    /* Toumyou 2026: restrained Apple-inspired visual system. Structure and behavior stay unchanged. */
    body.theme-toumyou{--ink:#1d1d1f;--paper:#f5f5f7;--panel:#ffffff;--acid:#e8f2ff;--accent:#0071e3;--line:rgba(29,29,31,.12);--muted:#6e6e73;--soft:#ffffff;--focus:#0071e3;--deep:#1d1d1f;--electric:#0071e3;background:#f5f5f7;color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","Helvetica Neue",Arial,sans-serif;letter-spacing:-.01em}
    body.theme-toumyou:before,body.theme-toumyou:after{content:none;display:none;animation:none}
    .theme-toumyou header{height:64px;padding:0 max(4vw,calc((100vw - 1280px)/2));background:rgba(255,255,255,.82);border-bottom:1px solid rgba(29,29,31,.10);box-shadow:none;backdrop-filter:saturate(180%) blur(22px);-webkit-backdrop-filter:saturate(180%) blur(22px)}
    .theme-toumyou .brand{color:#1d1d1f;text-shadow:none;font-size:20px;font-weight:700;letter-spacing:-.045em}.theme-toumyou .brand small{color:#86868b;font-weight:600}.theme-toumyou .brand span{color:#0071e3}.theme-toumyou nav{gap:22px}.theme-toumyou .nav{color:#424245;border:0;border-radius:999px;padding:7px 0;font-size:12px;font-weight:500;transition:color .2s ease,opacity .2s ease}.theme-toumyou .nav:hover{color:#0071e3;background:transparent;border-color:transparent;transform:none}.theme-toumyou .nav-course{padding:7px 13px;background:#0071e3;border:0;color:#fff;box-shadow:none}.theme-toumyou .nav-course:hover{background:#0077ed;color:#fff}
    .theme-toumyou main{background:#f5f5f7}.theme-toumyou .hero,.theme-toumyou .section,.theme-toumyou .listing,.theme-toumyou .article-page{padding-left:max(6vw,calc((100vw - 1240px)/2));padding-right:max(6vw,calc((100vw - 1240px)/2));background:#f5f5f7;border-color:var(--line)}
    .theme-toumyou .hero{min-height:calc(92dvh - 64px);background:radial-gradient(circle at 78% 28%,rgba(0,113,227,.11),transparent 32%),linear-gradient(180deg,#fff 0%,#f5f5f7 88%);overflow:hidden}.theme-toumyou .hero:before{background:none}.theme-toumyou .hero:after{right:6vw;top:16%;width:min(37vw,520px);height:min(37vw,520px);border-radius:50%;background:radial-gradient(circle at 36% 32%,#fff 0%,#eaf4ff 34%,#d8eaff 64%,rgba(0,113,227,.08) 100%);filter:none;box-shadow:0 40px 120px rgba(0,113,227,.12);animation:none}
    .theme-toumyou .media-hero{background:radial-gradient(circle at 78% 24%,rgba(0,113,227,.10),transparent 30%),linear-gradient(180deg,#fff 0%,#f5f5f7 100%)}.theme-toumyou .media-hero:before{border:0;background:rgba(255,255,255,.62);box-shadow:0 32px 100px rgba(0,0,0,.06);backdrop-filter:blur(30px);animation:none}
    .theme-toumyou h1,.theme-toumyou h2,.theme-toumyou h3{color:#1d1d1f;text-shadow:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif}.theme-toumyou .hero h1,.theme-toumyou .catalog-first h1{font-weight:700;letter-spacing:-.06em;line-height:.94}.theme-toumyou .section h2,.theme-toumyou .contact h2,.theme-toumyou .listing h1,.theme-toumyou .article h1{font-weight:700;letter-spacing:-.055em}.theme-toumyou h3{font-weight:650}
    .theme-toumyou p,.theme-toumyou li,.theme-toumyou span,.theme-toumyou .lead,.theme-toumyou .muted,.theme-toumyou .address,.theme-toumyou .post-body,.theme-toumyou .article-dek{color:#6e6e73}.theme-toumyou .lead{color:#424245}.theme-toumyou .eyebrow,.theme-toumyou .meta{color:#6e6e73;font-weight:650}.theme-toumyou .text-link{color:#06c;text-decoration:none}.theme-toumyou .text-link:hover{text-decoration:underline}.theme-toumyou .article-card p,.theme-toumyou .service-ledger p,.theme-toumyou .growth-stack p,.theme-toumyou .proof-strip span,.theme-toumyou .entity-card p,.theme-toumyou .geo-grid p,.theme-toumyou .geo-mini-grid p,.theme-toumyou .faq-strip p,.theme-toumyou .intro-strip p,.theme-toumyou .intro-strip li{color:#6e6e73}.theme-toumyou .article-card b,.theme-toumyou strong{color:#1d1d1f}
    .theme-toumyou .btn{min-height:44px;padding:13px 20px;border-radius:999px;background:#0071e3;border-color:#0071e3;color:#fff;font-weight:600;box-shadow:none;transition:background .2s ease,transform .2s ease,box-shadow .2s ease}.theme-toumyou .btn:before{display:none}.theme-toumyou .btn:hover{background:#0077ed;box-shadow:0 10px 28px rgba(0,113,227,.18);transform:translateY(-1px)}.theme-toumyou .btn:active{transform:scale(.98)}.theme-toumyou .btn.secondary{background:#fff;color:#1d1d1f;border-color:rgba(29,29,31,.16);box-shadow:none}.theme-toumyou .btn.secondary:hover{background:#f8f8fa;border-color:rgba(29,29,31,.25);box-shadow:none}.theme-toumyou .btn.buy{background:#0071e3;border-color:#0071e3;color:#fff;box-shadow:none}
    .theme-toumyou .entity-card article,.theme-toumyou .growth-board,.theme-toumyou .growth-stack div,.theme-toumyou .service-ledger article,.theme-toumyou .proof-strip div,.theme-toumyou .article-card,.theme-toumyou .geo-grid article,.theme-toumyou .geo-detail,.theme-toumyou .geo-mini-grid article,.theme-toumyou .commerce-card,.theme-toumyou .metric-strip div,.theme-toumyou .metric-card,.theme-toumyou .notice,.theme-toumyou .faq-strip details{background:#fff;border:1px solid rgba(29,29,31,.10);border-radius:24px;box-shadow:0 2px 8px rgba(0,0,0,.025),0 18px 54px rgba(0,0,0,.045);backdrop-filter:none}.theme-toumyou .article-card,.theme-toumyou .service-ledger article,.theme-toumyou .proof-strip div,.theme-toumyou .growth-stack div{transition:transform .28s cubic-bezier(.16,1,.3,1),box-shadow .28s ease,border-color .28s ease}.theme-toumyou .article-card:hover,.theme-toumyou .service-ledger article:hover,.theme-toumyou .proof-strip div:hover,.theme-toumyou .growth-stack div:hover{transform:translateY(-3px);border-color:rgba(29,29,31,.14);background:#fff;box-shadow:0 24px 64px rgba(0,0,0,.08)}
    .theme-toumyou .article-grid{gap:20px}.theme-toumyou .article-card{padding:28px;min-height:310px}.theme-toumyou .product-card{overflow:hidden}.theme-toumyou .product-card img{border-radius:18px!important;height:220px!important}.theme-toumyou .card-tag{background:rgba(255,255,255,.9);border-color:rgba(29,29,31,.12);color:#1d1d1f;backdrop-filter:blur(12px)}.theme-toumyou .card-tag.pay{background:#0071e3;border-color:#0071e3;color:#fff}.theme-toumyou .pill,.theme-toumyou .status-badge,.theme-toumyou .tag-cloud span{background:#f5f5f7;border-color:rgba(29,29,31,.10);color:#424245}
    .theme-toumyou .growth-board{background:#1d1d1f;border-color:#1d1d1f}.theme-toumyou .growth-board h3,.theme-toumyou .growth-board strong{color:#fff}.theme-toumyou .growth-board p,.theme-toumyou .growth-board span{color:#d2d2d7}.theme-toumyou .media-signal{background:transparent;border:0;border-radius:0;box-shadow:none;gap:10px}.theme-toumyou .media-signal span{background:rgba(255,255,255,.78);border:1px solid rgba(29,29,31,.08);border-radius:999px;color:#6e6e73;text-align:center;backdrop-filter:blur(16px)}
    .theme-toumyou .hero-visual{opacity:.92}.theme-toumyou .orbital-ring{border-color:rgba(0,113,227,.15);box-shadow:none;animation:none}.theme-toumyou .orbital-ring:nth-child(2){border-color:rgba(29,29,31,.10);animation:none}.theme-toumyou .orbital-core{background:rgba(255,255,255,.84);border-color:rgba(29,29,31,.10);color:#1d1d1f;box-shadow:0 24px 70px rgba(0,0,0,.08);animation:none}.theme-toumyou .orbital-core span{color:#0071e3}.theme-toumyou .orbit-chip{background:rgba(255,255,255,.84);border-color:rgba(29,29,31,.10);color:#424245;box-shadow:0 12px 38px rgba(0,0,0,.07);animation:none;backdrop-filter:blur(16px)}
    .theme-toumyou .geo-section{background:#fff}.theme-toumyou .zh-summary{border-color:#0071e3;color:#424245!important}.theme-toumyou .portfolio-grid .work-card,.theme-toumyou .person{background:#fff;border:1px solid rgba(29,29,31,.10);border-radius:24px;box-shadow:0 18px 54px rgba(0,0,0,.06)}.theme-toumyou .work-card img,.theme-toumyou .person img{filter:saturate(.92) contrast(1.02)}.theme-toumyou .work-card:after{background:linear-gradient(180deg,transparent 25%,rgba(0,0,0,.74))}
    .theme-toumyou input,.theme-toumyou textarea,.theme-toumyou select{min-height:46px;background:#fff;border:1px solid rgba(29,29,31,.18);border-radius:12px;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;box-shadow:0 1px 2px rgba(0,0,0,.02)}.theme-toumyou input::placeholder,.theme-toumyou textarea::placeholder{color:#86868b}.theme-toumyou input:focus,.theme-toumyou textarea:focus,.theme-toumyou select:focus{border-color:#0071e3;outline:3px solid rgba(0,113,227,.18)}
    .theme-toumyou .contact{background:#1d1d1f;color:#f5f5f7}.theme-toumyou .contact h2,.theme-toumyou .contact strong{color:#f5f5f7}.theme-toumyou .contact p,.theme-toumyou .contact li,.theme-toumyou .contact span,.theme-toumyou .contact .address{color:#d2d2d7}.theme-toumyou .contact .eyebrow{color:#86868b}.theme-toumyou .contact-list,.theme-toumyou .contact-list li{border-color:#424245}.theme-toumyou .contact-mail{color:#fff;border-color:#424245}
    .theme-toumyou footer{background:#f5f5f7;color:#6e6e73;border-color:rgba(29,29,31,.10)}.theme-toumyou .footer-meta span,.theme-toumyou .footer-zh p,.theme-toumyou .site-network p{color:#6e6e73}.theme-toumyou .footer-zh,.theme-toumyou .site-network{border-color:rgba(29,29,31,.10)}.theme-toumyou .footer-zh strong,.theme-toumyou .site-network strong{color:#1d1d1f}.theme-toumyou .site-link{background:#fff;border-color:rgba(29,29,31,.10);color:#424245}.theme-toumyou .site-link:hover,.theme-toumyou .site-link.peer{background:#fff;border-color:rgba(0,113,227,.35);color:#0071e3}.theme-toumyou .site-link em{color:#0071e3}
    .theme-toumyou .support-thread,.theme-toumyou .desk-feed,.theme-toumyou .media-card,.theme-toumyou .mini-dashboard div{background:#fff;border-color:rgba(29,29,31,.10);box-shadow:none}.theme-toumyou .desk-bubble.customer{background:#fff;color:#1d1d1f}.theme-toumyou .desk-bubble.agent{background:#0071e3;border-color:#0071e3;color:#fff}.theme-toumyou .desk-bubble.agent *{color:#fff}.theme-toumyou .admin-tab{background:#fff;border-color:rgba(29,29,31,.12);color:#424245}.theme-toumyou .admin-tab.active,.theme-toumyou .admin-tab:hover{background:#1d1d1f;color:#fff;border-color:#1d1d1f}
    @media(max-width:980px){.theme-toumyou header{padding-left:4vw;padding-right:4vw}.theme-toumyou .hero-visual{opacity:.38}.theme-toumyou .hero:after{opacity:.62}.theme-toumyou nav{gap:14px}}
    @media(max-width:760px){body.theme-toumyou{font-size:15px}.theme-toumyou header{position:sticky;top:0;height:auto;min-height:0;padding:14px 5vw;background:rgba(255,255,255,.92);gap:12px}.theme-toumyou nav{width:100%;display:flex;gap:8px;overflow-x:auto;flex-wrap:nowrap;padding-bottom:2px;scrollbar-width:none}.theme-toumyou nav::-webkit-scrollbar{display:none}.theme-toumyou .nav{flex:0 0 auto;padding:8px 12px;background:#f5f5f7;border:1px solid rgba(29,29,31,.08);color:#424245}.theme-toumyou .nav-course{grid-column:auto;background:#0071e3;color:#fff}.theme-toumyou .hero{padding:72px 6vw 54px;min-height:auto}.theme-toumyou .hero h1,.theme-toumyou .catalog-first h1{font-size:clamp(42px,13vw,64px);line-height:.98}.theme-toumyou .hero:after{width:78vw;height:78vw;right:-38vw;top:24%}.theme-toumyou .media-hero:before{display:none}.theme-toumyou .hero-visual{position:relative;right:auto;top:auto;width:min(82vw,380px);margin:34px auto 0;opacity:.9}.theme-toumyou .media-signal{grid-template-columns:1fr 1fr;gap:8px}.theme-toumyou .media-signal span:last-child{grid-column:1/-1}.theme-toumyou .intro-strip{grid-template-columns:1fr;gap:28px;margin-top:34px;align-items:start}.theme-toumyou .intro-strip p{font-size:18px}.theme-toumyou .section,.theme-toumyou .contact,.theme-toumyou .listing,.theme-toumyou .article-page{padding:64px 6vw}.theme-toumyou .article-card{padding:22px;border-radius:20px}.theme-toumyou .toolbar .btn{width:100%}.theme-toumyou .product-buy{width:100%}.theme-toumyou .product-buy .btn{flex:1}.theme-toumyou .qty-compact{width:100%;justify-content:space-between}.theme-toumyou .contact-grid{gap:36px}}
    /* 2026-11 multilingual layer: language switcher, CJK typography, IT-service components. */
    .skip-link{position:absolute;left:12px;top:-60px;z-index:10;background:#1d1d1f;color:#fff;padding:10px 14px;border-radius:10px;font-size:13px}.skip-link:focus{top:10px}
    .theme-toumyou header{display:flex;align-items:center;gap:20px}.theme-toumyou header nav{margin-left:auto}
    .lang-switch{display:inline-flex;align-items:center;gap:2px;padding:3px;border:1px solid rgba(29,29,31,.12);border-radius:999px;background:rgba(255,255,255,.7);flex:0 0 auto}
    .lang-option{font-size:12px;font-weight:600;line-height:1;padding:7px 10px;border-radius:999px;color:#424245;white-space:nowrap;transition:background .2s ease,color .2s ease}
    .lang-option:hover{color:#0071e3}.lang-option.active{background:#1d1d1f;color:#fff}.lang-option.active:hover{color:#fff}
    .theme-toumyou .nav-cta{background:#0071e3;color:#fff!important;padding:7px 14px!important;border-radius:999px}.theme-toumyou .nav-cta:hover{background:#0077ed}
    body.lang-ja{font-family:-apple-system,BlinkMacSystemFont,"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic UI","Yu Gothic",Meiryo,"Helvetica Neue",Arial,sans-serif;letter-spacing:.01em}
    body.lang-zh{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei","Helvetica Neue",Arial,sans-serif;letter-spacing:.01em}
    .lang-ja h1,.lang-ja h2,.lang-ja h3,.lang-zh h1,.lang-zh h2,.lang-zh h3{font-family:inherit!important;letter-spacing:-.01em!important;line-height:1.22!important;font-feature-settings:"palt"}
    .lang-ja .hero h1,.lang-zh .hero h1,.lang-ja .catalog-first h1,.lang-zh .catalog-first h1{font-size:clamp(38px,5.6vw,80px)!important;line-height:1.16!important}
    .lang-ja .section h2,.lang-zh .section h2,.lang-ja .contact h2,.lang-zh .contact h2,.lang-ja .listing h1,.lang-zh .listing h1,.lang-ja .article h1,.lang-zh .article h1{font-size:clamp(30px,4.2vw,60px)!important}
    .lang-ja h3,.lang-zh h3{font-size:23px}
    .lang-en .hero h1{font-size:clamp(44px,5.6vw,84px)!important;max-width:760px}.lang-en .compact-hero h1,.lang-en .catalog-first h1{font-size:clamp(44px,5.6vw,84px)!important}
    .lang-ja .lead,.lang-zh .lead,.lang-ja .intro-strip p,.lang-zh .intro-strip p{line-height:1.85}
    .lang-ja .post-body,.lang-zh .post-body{font-family:inherit;font-size:18px;line-height:1.95}
    .lang-ja .eyebrow,.lang-zh .eyebrow,.lang-ja .meta,.lang-zh .meta{letter-spacing:.06em}
    .compact-hero{min-height:auto!important;padding-top:96px!important;padding-bottom:72px!important}.compact-hero:after,.compact-hero:before{display:none!important}
    .service-ledger{grid-template-columns:repeat(3,minmax(0,1fr))!important}.service-ledger .text-link{display:inline-block;margin-top:auto;padding-top:18px}
    .theme-toumyou .service-ledger{gap:20px!important;background:transparent!important;border:0!important;box-shadow:none!important}.theme-toumyou .service-ledger article{display:flex;flex-direction:column;background:#fff!important;border:1px solid rgba(29,29,31,.08)!important;border-radius:22px!important;box-shadow:none!important;padding:32px!important;min-height:0!important}.theme-toumyou .service-ledger article:hover{transform:none!important;border-color:rgba(0,113,227,.35)!important;box-shadow:0 1px 2px rgba(0,0,0,.04)!important}.theme-toumyou .service-ledger article:before,.theme-toumyou .service-ledger article:after{display:none!important}
    .service-details{display:grid;gap:18px}.service-detail{display:grid;grid-template-columns:1.25fr .75fr;gap:40px;background:#fff;border:1px solid rgba(29,29,31,.10);border-radius:24px;padding:36px;scroll-margin-top:90px}
    .service-detail h2{font-size:clamp(28px,3.4vw,46px)!important;margin:12px 0 16px}.service-detail p{max-width:640px;line-height:1.8}.service-detail strong{display:block;font-size:13px;margin-bottom:10px;color:#1d1d1f}.service-detail ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}.service-detail li{border-top:1px solid rgba(29,29,31,.10);padding-top:8px;color:#424245}
    .stack-label{display:block;margin:22px 0 10px;font-size:12px;letter-spacing:.06em}
    .theme-toumyou .growth-board .stack-label{color:#fff}.theme-toumyou .growth-board .tag-cloud span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28);color:#fff;font-weight:600}
    .company-table{margin:28px 0 0;border-top:1px solid #1d1d1f;max-width:980px}.company-table div{display:grid;grid-template-columns:200px 1fr;gap:24px;padding:18px 0;border-bottom:1px solid rgba(29,29,31,.12)}.company-table dt{font-weight:650;color:#1d1d1f}.company-table dd{margin:0;color:#424245;line-height:1.8}.company-table a{color:#06c}
    .product-specs{margin-top:34px}
    .form-card{max-width:860px;margin-top:28px}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}.quote-form .status{min-height:1.5em;margin-top:12px;color:#1d1d1f}.quote-form textarea{min-height:120px}
    .inquiry-section .lead{max-width:680px}
    .price{font-size:18px;font-weight:650;color:#1d1d1f!important;margin:6px 0 16px}.product-thumb{width:100%;height:190px;object-fit:cover;border-radius:16px;margin-bottom:18px}
    .price-box{margin:28px 0}.price-box .toolbar{margin-bottom:0}.product-buy{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}.product-buy label{margin-top:0}.product-buy input[type=number]{width:96px}.inline-form{display:flex;gap:8px;align-items:center}.inline-form input{width:84px}
    .article-cta{margin-top:48px}.article-cta strong{display:block;font-size:17px;margin-bottom:6px;color:#1d1d1f}.related-articles{margin-top:72px}.related-articles h2{font-size:clamp(26px,3vw,40px)!important}
    .entity-card article p+p{margin-top:12px}
    .theme-toumyou footer{display:block;padding:56px max(6vw,calc((100vw - 1240px)/2)) 28px;font-size:13px}
    .footer-grid{display:grid;grid-template-columns:1.3fr 1.2fr .8fr 1fr;gap:36px;padding-bottom:36px;border-bottom:1px solid rgba(29,29,31,.10)}
    .footer-grid strong{display:block;color:#1d1d1f;font-size:12px;letter-spacing:.06em;margin-bottom:12px}.footer-grid p{margin:0;line-height:1.85;color:#6e6e73}.footer-grid ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}.footer-grid a{color:#424245}.footer-grid a:hover{color:#0071e3}.footer-brand .brand{margin-bottom:12px;color:#1d1d1f}.footer-sub{margin-top:20px}.footer-langs{display:flex!important;gap:12px!important;flex-wrap:wrap}
    .theme-toumyou .footer-meta{display:flex;justify-content:space-between;gap:20px;padding-top:20px;color:#86868b;font-size:12px}
    @media(max-width:1180px){.theme-toumyou nav{gap:14px}.theme-toumyou .nav{font-size:11.5px}}
    @media(max-width:980px){.service-ledger{grid-template-columns:1fr 1fr!important}.footer-grid{grid-template-columns:1fr 1fr}.service-detail{grid-template-columns:1fr;gap:22px;padding:28px}}
    @media(max-width:860px){.theme-toumyou header{flex-wrap:wrap;height:auto;padding-top:12px;padding-bottom:12px;row-gap:10px}.theme-toumyou header nav{order:3;width:100%;margin-left:0;display:flex;gap:8px;overflow-x:auto;flex-wrap:nowrap;scrollbar-width:none}.theme-toumyou header nav::-webkit-scrollbar{display:none}.theme-toumyou .nav{flex:0 0 auto}.lang-switch{margin-left:auto;order:2}}
    @media(max-width:760px){.theme-toumyou header{flex-direction:row;align-items:center}.service-ledger{grid-template-columns:1fr!important}.form-grid{grid-template-columns:1fr}.company-table div{grid-template-columns:1fr;gap:4px}.footer-grid{grid-template-columns:1fr}.theme-toumyou .footer-meta{flex-direction:column}.lang-option{padding:7px 8px}.theme-toumyou .brand small{display:none}.product-buy .btn{flex:1}}
    .hp{position:absolute!important;left:-10000px!important;width:1px;height:1px;overflow:hidden}
  </style>
  ${schema ? `<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>` : ""}
</head>
<body class="theme-toumyou lang-${lang}">
  <a class="skip-link" href="#main">${lang === "ja" ? "本文へスキップ" : lang === "zh" ? "跳到正文" : "Skip to content"}</a>
  <header>
    <a class="brand" href="${admin ? "/admin" : lp(lang, "/")}">TOUMYOU<span>®</span><small>${escapeHtml(UI[lang].brandSub)}</small></a>
    <nav aria-label="Main">${navLinks(lang)}</nav>
    ${admin ? "" : langSwitch(lang, path)}
  </header>
  <div id="main">${content}</div>
  ${admin ? "" : `<script>
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    (function() {
      var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
      s1.async=true;
      s1.src='${escapeHtml(COMPANY.tawkSrc)}';
      s1.charset='UTF-8';
      s1.setAttribute('crossorigin','*');
      s0.parentNode.insertBefore(s1,s0);
    })();
  </script>`}
  ${siteFooter(lang, path)}
</body>
</html>`;
}

function page(lang, opts) {
  const response = html(shell({ ...opts, lang }), { status: opts.status || 200 });
  response.headers.append("set-cookie", langCookie(lang));
  return response;
}

function notFoundPage(lang = DEFAULT_LANG) {
  const t = UI[lang];
  return page(lang, {
    title: `${t.notFoundTitle} | Toumyou`,
    description: t.notFoundLead,
    path: "/404",
    noindex: true,
    alternates: false,
    status: 404,
    content: `<main class="listing"><h1>${escapeHtml(t.notFoundTitle)}</h1><p class="lead">${escapeHtml(t.notFoundLead)}</p><div class="toolbar"><a class="btn" href="${lp(lang, "/")}">${escapeHtml(t.backHome)}</a><a class="btn secondary" href="${lp(lang, "/contact")}">${escapeHtml(t.nav.contact)}</a></div></main>`,
  });
}

function inquiryForm(lang, { productId = "", productName = "", id = "inquiry" } = {}) {
  const f = UI[lang].form;
  const subject = productName ? `${f.subject}: ${productName}` : f.subject;
  return `<section class="section inquiry-section" id="${escapeHtml(id)}">
    <p class="eyebrow">${escapeHtml(f.eyebrow)}</p>
    <h2>${f.title}</h2>
    <p class="lead">${escapeHtml(f.lead)}</p>
    <div class="notice form-card"><form class="quote-form" data-quote-form>
      <input type="hidden" name="product_id" value="${escapeHtml(productId)}">
      <input type="hidden" name="lang" value="${lang}">
      <div class="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
      <div class="form-grid">
        <div><label for="${id}-name">${escapeHtml(f.name)}</label><input id="${id}-name" name="name" autocomplete="name" required></div>
        <div><label for="${id}-email">${escapeHtml(f.emailLabel)}</label><input id="${id}-email" name="email" type="email" autocomplete="email" required></div>
        <div><label for="${id}-company">${escapeHtml(f.company)}</label><input id="${id}-company" name="company" autocomplete="organization"></div>
        <div><label for="${id}-country">${escapeHtml(f.country)}</label><input id="${id}-country" name="country" autocomplete="country-name"></div>
      </div>
      <label for="${id}-budget">${escapeHtml(f.budget)}</label><input id="${id}-budget" name="quantity" placeholder="${escapeHtml(f.budgetPh)}">
      <label for="${id}-current">${escapeHtml(f.current)}</label><textarea id="${id}-current" name="specs" placeholder="${escapeHtml(f.currentPh)}"></textarea>
      <label for="${id}-message">${escapeHtml(f.message)}</label><textarea id="${id}-message" name="message" required placeholder="${escapeHtml(f.messagePh)}"></textarea>
      <div class="toolbar"><button class="btn" type="submit">${escapeHtml(f.submit)}</button><a class="btn secondary" href="mailto:${escapeHtml(COMPANY.email)}?subject=${encodeURIComponent(subject)}">${escapeHtml(f.emailInstead)}</a></div>
      <p class="status" role="status" aria-live="polite" data-quote-status></p>
    </form></div>
    <script>
      document.querySelectorAll('[data-quote-form]').forEach((form) => {
        if (form.dataset.bound) return;
        form.dataset.bound = '1';
        form.addEventListener('submit', async (event) => {
          event.preventDefault();
          const status = form.querySelector('[data-quote-status]');
          const button = form.querySelector('button[type=submit]');
          status.textContent = ${JSON.stringify(f.sending)};
          button.disabled = true;
          try {
            const payload = Object.fromEntries(new FormData(form).entries());
            payload.page_url = location.href;
            const res = await fetch('/api/quote', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
            status.textContent = res.ok ? ${JSON.stringify(f.sent)} : ${JSON.stringify(f.failed)};
            if (res.ok) form.reset();
          } catch (error) {
            status.textContent = ${JSON.stringify(f.failed)};
          } finally {
            button.disabled = false;
          }
        });
      });
    </script>
  </section>`;
}

function contactBlock(lang, { eyebrow, heading } = {}) {
  const t = UI[lang];
  const copy = {
    ja: { eyebrow: "お問い合わせ", heading: "まずは気軽に<br>ご相談ください。" },
    zh: { eyebrow: "联系我们", heading: "欢迎随时<br>与我们沟通。" },
    en: { eyebrow: "Contact", heading: "Start with a<br>simple conversation." },
  }[lang];
  return `<section id="contact" class="contact">
    <div class="contact-grid">
      <div><p class="eyebrow">${escapeHtml(eyebrow || copy.eyebrow)}</p><h2>${heading || copy.heading}</h2><a href="mailto:${escapeHtml(COMPANY.email)}?subject=${encodeURIComponent(t.form.subject)}" class="contact-mail">${escapeHtml(COMPANY.email)}</a></div>
      <ul class="contact-list">
        <li><span>${escapeHtml(t.company)}</span><p class="address">${escapeHtml(COMPANY.legalName)}</p></li>
        <li><span>${escapeHtml(t.address)}</span><p class="address">${escapeHtml(COMPANY.address[lang])}</p></li>
        <li><span>${escapeHtml(t.phone)}</span><p class="address"><a href="tel:${escapeHtml(COMPANY.telHref)}">${escapeHtml(COMPANY.phone)}</a></p></li>
        <li><span>${escapeHtml(t.languages)}</span><p class="address">${escapeHtml(t.languagesValue)}</p></li>
      </ul>
    </div>
  </section>`;
}

function faqBlock(lang) {
  const title = { ja: "よくあるご質問", zh: "常见问题", en: "Frequently asked questions" }[lang];
  return `<section class="section" id="faq">
    <p class="eyebrow">FAQ</p>
    <h2>${escapeHtml(title)}</h2>
    <div class="faq-strip">${FAQS[lang].map(([q, a], index) => `<details${index === 0 ? " open" : ""}><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join("")}</div>
  </section>`;
}

function processBlock(lang) {
  const copy = {
    ja: { eyebrow: "進め方", title: "相談から公開、<br>その先の運用まで。", board: "ご相談から公開まで", boardText: "要件が固まっていなくても大丈夫です。目的と課題を伺いながら、必要な範囲と優先順位を一緒に決めていきます。", stack: "主な技術" },
    zh: { eyebrow: "合作流程", title: "从咨询到上线，<br>再到长期运维。", board: "从咨询到上线", boardText: "需求还没完全确定也没关系。我们会在了解目标和问题的过程中，一起确定范围和优先级。", stack: "主要技术" },
    en: { eyebrow: "How we work", title: "From first call<br>to launch and beyond.", board: "From inquiry to launch", boardText: "You do not need finished requirements. We work out the scope and priorities with you while learning your goals and problems.", stack: "Main technologies" },
  }[lang];
  return `<section class="section" id="process">
    <p class="eyebrow">${escapeHtml(copy.eyebrow)}</p>
    <h2>${copy.title}</h2>
    <div class="growth-map">
      <div class="growth-board">
        <h3>${escapeHtml(copy.board)}</h3>
        <p>${escapeHtml(copy.boardText)}</p>
        <strong class="stack-label">${escapeHtml(copy.stack)}</strong>
        <div class="tag-cloud">${TECH_STACK.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
      </div>
      <div class="growth-stack">${PROCESS_STEPS[lang].map(([title, text]) => `<div><strong>${escapeHtml(title)}</strong><p>${escapeHtml(text)}</p></div>`).join("")}</div>
    </div>
  </section>`;
}

/* ---------- Articles ---------- */

function articleCard(post, lang) {
  const t = UI[lang];
  const date = post.published_at ? formatDate(post.published_at, lang) : t.draft;
  const cover = post.cover_image ? `<img class="article-cover" src="${escapeHtml(post.cover_image)}" alt="" loading="lazy">` : "";
  return `<a class="article-card" href="${lp(lang, `/articles/${encodeURIComponent(post.slug)}`)}">${cover}<div class="meta">${escapeHtml(post.category || t.articleFallbackCategory)} / ${escapeHtml(date)}</div><h3>${escapeHtml(post.title)}</h3><p>${escapeHtml(post.excerpt || "")}</p><b>${escapeHtml(t.readMore)}</b></a>`;
}

async function publicArticles(env, lang = DEFAULT_LANG) {
  const builtIn = SITE_ARTICLES.map((item) => localizeArticle(item, lang));
  const builtInSlugs = new Set(SITE_ARTICLES.map((item) => item.slug));
  const stored = await listPublished(env).catch(() => []);
  const extra = stored
    .filter((post) => !builtInSlugs.has(post.slug) && !LEGACY_ARTICLE_SLUGS.has(post.slug) && !isFastenerContent(post))
    .map((post) => ({ ...post, fromCms: true }));
  return [...builtIn, ...extra].sort((a, b) => Number(b.published_at || 0) - Number(a.published_at || 0));
}

async function articlesPage(env, lang) {
  const posts = await publicArticles(env, lang);
  const copy = {
    ja: { title: "コラム | Toumyou 東緲合同会社", h1: "Web・システム・<br>デザインのコラム。", lead: "Webサイト制作、システム開発、多言語化、デザイン、運用保守について、実務で役立つ考え方をまとめています。", description: "東緲合同会社（Toumyou）のコラム。Webサイト制作、システム開発、多言語サイト、デザイン、IT運用保守についての実践的な情報。", empty: "コラムを準備中です。" },
    zh: { title: "文章 | Toumyou 東緲合同会社", h1: "关于网站、系统<br>与设计的文章。", lead: "整理网站建设、系统开发、多语言、设计和运维方面的实用经验。", description: "東緲合同会社（Toumyou）文章：网站建设、系统开发、多语言网站、设计与 IT 运维的实用信息。", empty: "文章正在准备中。" },
    en: { title: "Insights | Toumyou", h1: "Notes on web,<br>software, and design.", lead: "Practical thinking on website production, software development, multilingual sites, design, and maintenance.", description: "Insights from Toumyou (東緲合同会社) on website production, software development, multilingual sites, design, and IT operations.", empty: "Articles are on the way." },
  }[lang];
  return page(lang, {
    title: copy.title,
    description: copy.description,
    path: "/articles",
    content: `<main class="listing"><h1>${copy.h1}</h1><p class="lead">${escapeHtml(copy.lead)}</p><div class="article-grid">${posts.map((post) => articleCard(post, lang)).join("") || `<div class="empty"><p>${escapeHtml(copy.empty)}</p></div>`}</div></main>`,
    schema: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: copy.title,
      url: absUrl(lang, "/articles"),
      inLanguage: LANG_META[lang].html,
      description: copy.description,
      isPartOf: { "@id": `${SITE.url}/#website` },
      hasPart: posts.slice(0, 30).map((post) => ({ "@type": "Article", headline: post.title, url: absUrl(lang, `/articles/${post.slug}`) })),
    },
  });
}

async function articlePage(env, slug, lang) {
  const builtIn = SITE_ARTICLES.find((item) => item.slug === slug);
  if (!builtIn && LEGACY_ARTICLE_SLUGS.has(slug)) return redirect(absUrl(lang, "/articles"), 301);
  const post = builtIn ? localizeArticle(builtIn, lang) : await getPost(env, slug).catch(() => null);
  if (!post || (!builtIn && String(post.status || "").toLowerCase().trim() !== "published")) return notFoundPage(lang);
  if (!builtIn && isFastenerContent(post)) return redirect(absUrl(lang, "/articles"), 301);
  const t = UI[lang];
  const pageTitle = post.seo_title || `${post.title} | Toumyou`;
  const pageDescription = post.seo_description || post.excerpt || "";
  const cover = post.cover_image ? `<img class="gallery-main" src="${escapeHtml(post.cover_image)}" alt="" loading="eager">` : "";
  const related = SITE_ARTICLES.filter((item) => item.slug !== slug).slice(0, 3).map((item) => articleCard(localizeArticle(item, lang), lang)).join("");
  const relatedTitle = { ja: "ほかのコラム", zh: "更多文章", en: "More insights" }[lang];
  const cta = {
    ja: ["ご相談はお気軽に", "記事の内容について、また制作・開発のご相談はお問い合わせフォームからどうぞ。"],
    zh: ["欢迎咨询", "关于文章内容或网站、系统制作的问题，欢迎通过咨询表单联系我们。"],
    en: ["Questions are welcome", "Ask about this article or a project of your own through the contact form."],
  }[lang];
  return page(lang, {
    title: pageTitle,
    description: pageDescription,
    path: `/articles/${post.slug}`,
    canonicalLang: builtIn ? undefined : DEFAULT_LANG,
    image: post.cover_image || undefined,
    content: `<main class="article-page article"><article>
      <div class="meta">${escapeHtml(post.category || t.articleFallbackCategory)} / ${escapeHtml(formatDate(post.published_at, lang))}</div>
      <h1>${escapeHtml(post.title)}</h1>
      <p class="article-dek">${escapeHtml(post.excerpt || "")}</p>
      ${cover}
      <div class="post-body">${escapeHtml(post.body || "")}</div>
      <div class="notice article-cta"><strong>${escapeHtml(cta[0])}</strong><p>${escapeHtml(cta[1])}</p><div class="toolbar"><a class="btn" href="${lp(lang, "/contact")}">${escapeHtml(t.nav.contact)}</a><a class="btn secondary" href="${lp(lang, "/services")}">${escapeHtml(t.viewServices)}</a></div></div>
    </article>
    ${related ? `<section class="related-articles"><h2>${escapeHtml(relatedTitle)}</h2><div class="article-grid">${related}</div></section>` : ""}
    <div class="toolbar"><a class="btn secondary" href="${lp(lang, "/articles")}">${escapeHtml(t.allArticles)}</a></div></main>`,
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: pageDescription,
      inLanguage: builtIn ? LANG_META[lang].html : undefined,
      image: post.cover_image || undefined,
      datePublished: post.published_at ? new Date(post.published_at * 1000).toISOString() : undefined,
      dateModified: post.updated_at ? new Date(post.updated_at * 1000).toISOString() : undefined,
      author: { "@id": `${SITE.url}/#organization` },
      publisher: { "@id": `${SITE.url}/#organization` },
      isPartOf: { "@id": `${SITE.url}/#website` },
      mainEntityOfPage: absUrl(builtIn ? lang : DEFAULT_LANG, `/articles/${post.slug}`),
    },
  });
}

/* ---------- Home, services, company, contact ---------- */

async function homePage(env, lang) {
  const t = UI[lang];
  const posts = (await publicArticles(env, lang)).slice(0, 3);
  const copy = {
    ja: {
      title: "Toumyou 東緲合同会社 | Webサイト制作・システム開発・デザイン（大阪）",
      description: "大阪の東緲合同会社（Toumyou）は、Webサイト制作、Webアプリ・業務システム開発、WeChatミニプログラム、UI/UX・ブランドデザイン、IT運用保守を日本語・中国語・英語で提供するIT企業です。",
      eyebrow: "東緲合同会社 公式サイト",
      h1: "伝わるWeb。<br>動くシステム。<br>使えるデザイン。",
      lead: "東緲合同会社（Toumyou）は大阪を拠点に、Webサイト制作、Webアプリ・業務システム開発、ミニプログラム、UI/UX・ブランドデザイン、IT運用保守までを一貫して手がけるIT企業です。日本語・中国語・英語で、日本と中国、海外をつなぐプロジェクトに対応します。",
      servicesEyebrow: "サービス",
      servicesTitle: "企画から開発、<br>運用までひとつのチームで。",
      more: "詳しく見る",
      strengthsEyebrow: "選ばれる理由",
      strengthsTitle: "Toumyouの<br>強み。",
      productsEyebrow: "自社サービス",
      productsTitle: "自分たちでも<br>作り、運営しています。",
      productTitle: "Kobox AI — AI語学学習",
      productText: "英語と日本語を、AIとの会話で実践的に学べる学習アプリです。自社で企画・開発・運営しており、お客様に提案する技術や運用の方法を自社のサービスでも実践しています。",
      productLink: "kobox.ai を見る",
      articlesTitle: "コラム",
    },
    zh: {
      title: "Toumyou 東緲合同会社 | 网站建设 · 软件开发 · 设计（日本大阪）",
      description: "位于日本大阪的東緲合同会社（Toumyou），提供网站建设、Web 应用与业务系统开发、微信小程序、UI/UX 与品牌设计以及 IT 运维服务，支持日语、中文、英语。",
      eyebrow: "東緲合同会社 官方网站",
      h1: "好用的网站，<br>可靠的系统，<br>清晰的设计。",
      lead: "東緲合同会社（Toumyou）立足日本大阪，提供从网站建设、Web 应用与业务系统开发、小程序、UI/UX 与品牌设计到 IT 运维的一站式服务。支持日语、中文、英语，擅长连接日本、中国与海外的项目。",
      servicesEyebrow: "服务",
      servicesTitle: "从策划、开发<br>到运维，一个团队完成。",
      more: "了解详情",
      strengthsEyebrow: "我们的优势",
      strengthsTitle: "为什么选择<br>Toumyou。",
      productsEyebrow: "自有产品",
      productsTitle: "我们自己也在<br>开发和运营产品。",
      productTitle: "Kobox AI — AI 语言学习",
      productText: "通过与 AI 对话来实践学习英语和日语的应用。由我们自主策划、开发和运营，我们向客户推荐的技术和运营方法，也在自己的产品中实践。",
      productLink: "访问 kobox.ai",
      articlesTitle: "文章",
    },
    en: {
      title: "Toumyou (東緲合同会社) | Websites, Software Development, and Design in Osaka",
      description: "Toumyou (東緲合同会社) is an Osaka-based IT company providing website production, web app and business system development, WeChat mini programs, UI/UX and brand design, and IT operations in Japanese, Chinese, and English.",
      eyebrow: "Official site of 東緲合同会社",
      h1: "Websites that work.<br>Software that ships.<br>Design that's clear.",
      lead: "Toumyou (東緲合同会社) is an IT company in Osaka that handles website production, web apps and business systems, mini programs, UI/UX and brand design, and IT operations end to end. We work in Japanese, Chinese, and English on projects that connect Japan, China, and overseas markets.",
      servicesEyebrow: "Services",
      servicesTitle: "Planning, building,<br>and running, one team.",
      more: "Learn more",
      strengthsEyebrow: "Why Toumyou",
      strengthsTitle: "What we<br>do well.",
      productsEyebrow: "Our products",
      productsTitle: "We build and run<br>our own products too.",
      productTitle: "Kobox AI — AI language learning",
      productText: "An app for practicing English and Japanese through conversations with AI. We plan, build, and operate it ourselves, and use the same technology and operating methods we recommend to clients.",
      productLink: "Visit kobox.ai",
      articlesTitle: "Insights",
    },
  }[lang];
  const chips = { ja: ["Web", "App", "Design", "Cloud"], zh: ["Web", "App", "Design", "Cloud"], en: ["Web", "App", "Design", "Cloud"] }[lang];
  const content = `<main>
    <section class="hero media-hero">
      <p class="eyebrow">${escapeHtml(copy.eyebrow)}</p>
      <h1>${copy.h1}</h1>
      <p class="lead">${escapeHtml(copy.lead)}</p>
      <div class="toolbar"><a class="btn" href="${lp(lang, "/contact")}">${escapeHtml(t.contactCta)}</a><a class="btn secondary" href="${lp(lang, "/services")}">${escapeHtml(t.viewServices)}</a></div>
      <div class="hero-visual" aria-hidden="true">
        <div class="orbital-ring"></div>
        <div class="orbital-ring"></div>
        <div class="orbital-core">東緲<span>WEB × SOFTWARE</span></div>
        <i class="orbit-chip chip-a">${chips[0]}</i>
        <i class="orbit-chip chip-b">${chips[1]}</i>
        <i class="orbit-chip chip-c">${chips[2]}</i>
        <i class="orbit-chip chip-d">${chips[3]}</i>
      </div>
      <div class="media-signal">${SERVICE_LINES[lang].slice(0, 5).map((item) => `<span>${escapeHtml(item.label)}</span>`).join("")}</div>
    </section>
    <section id="services" class="section">
      <p class="eyebrow">${escapeHtml(copy.servicesEyebrow)}</p>
      <h2>${copy.servicesTitle}</h2>
      <div class="service-ledger">${SERVICE_LINES[lang].map((item) => `<article><span class="meta">${escapeHtml(item.label)}</span><h3>${escapeHtml(item.title)}</h3><p class="muted">${escapeHtml(item.text)}</p><a class="text-link" href="${lp(lang, `/services#${item.key}`)}">${escapeHtml(copy.more)}</a></article>`).join("")}</div>
    </section>
    ${processBlock(lang)}
    <section class="section" id="strengths">
      <p class="eyebrow">${escapeHtml(copy.strengthsEyebrow)}</p>
      <h2>${copy.strengthsTitle}</h2>
      <div class="proof-strip">${STRENGTHS[lang].map(([title, text]) => `<div><strong>${escapeHtml(title)}</strong><span>${escapeHtml(text)}</span></div>`).join("")}</div>
    </section>
    <section class="section" id="products">
      <p class="eyebrow">${escapeHtml(copy.productsEyebrow)}</p>
      <h2>${copy.productsTitle}</h2>
      <div class="entity-card"><article><strong>${escapeHtml(copy.productTitle)}</strong><p>${escapeHtml(copy.productText)}</p><p><a class="text-link" href="https://kobox.ai" rel="noopener">${escapeHtml(copy.productLink)}</a></p></article></div>
    </section>
    ${posts.length ? `<section class="section" id="insights">
      <div class="insights-head"><div><p class="eyebrow">${escapeHtml(copy.articlesTitle)}</p><h2>${escapeHtml(copy.articlesTitle)}</h2></div><a class="text-link" href="${lp(lang, "/articles")}">${escapeHtml(t.allArticles)}</a></div>
      <div class="article-grid">${posts.map((post) => articleCard(post, lang)).join("")}</div>
    </section>` : ""}
    ${faqBlock(lang)}
    ${inquiryForm(lang, { id: "inquiry" })}
    ${contactBlock(lang)}
  </main>`;
  return page(lang, {
    title: copy.title,
    description: copy.description,
    path: "/",
    content,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        { "@type": "WebPage", "@id": `${absUrl(lang, "/")}#webpage`, name: copy.title, url: absUrl(lang, "/"), inLanguage: LANG_META[lang].html, description: copy.description, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${SITE.url}/#organization` } },
        faqSchema(lang),
      ],
    },
  });
}

function servicesPage(lang) {
  const t = UI[lang];
  const copy = {
    ja: {
      title: "サービス | Webサイト制作・システム開発・デザイン | Toumyou",
      description: "東緲合同会社（Toumyou）のサービス一覧。Webサイト制作、Webアプリ・業務システム開発、EC・決済、ミニプログラム、UI/UX・ブランドデザイン、IT運用保守・AI活用。",
      eyebrow: "サービス",
      h1: "作るところから、<br>使い続けるところまで。",
      lead: "Webサイト、業務システム、ミニプログラム、デザイン、運用保守。必要なものを必要な範囲で、ひとつのチームが責任を持って担当します。",
      introTitle: "こんなご相談に<br>対応しています。",
      intro: "「何を作ればいいか分からない」という段階からでも大丈夫です。目的と現状を伺い、Webサイトで解決すべきこと、システムで解決すべきこと、運用で解決すべきことを切り分けてご提案します。",
      cases: ["会社やサービスのWebサイトを新しく作りたい・リニューアルしたい", "Excelや紙で管理している業務をシステムにしたい", "オンラインで販売したい、決済や会員機能を追加したい", "中国のユーザー向けにミニプログラムや中国語サイトを用意したい", "サイトが遅い、古い、更新できない状態を改善したい"],
      deliverables: "主な内容",
      order: "ご注文・お見積もり",
    },
    zh: {
      title: "服务 | 网站建设 · 软件开发 · 设计 | Toumyou",
      description: "東緲合同会社（Toumyou）服务：网站建设、Web 应用与业务系统开发、电商与支付、小程序、UI/UX 与品牌设计、IT 运维与 AI 应用。",
      eyebrow: "服务",
      h1: "从开发，<br>到长期使用。",
      lead: "网站、业务系统、小程序、设计和运维。按需提供，由一个团队负责到底。",
      introTitle: "我们可以帮您<br>解决这些问题。",
      intro: "即使还不清楚“应该做什么”也没关系。我们会了解目标和现状，区分哪些应该通过网站解决、哪些通过系统解决、哪些通过运维解决，再给出方案。",
      cases: ["想新建或改版公司 / 服务网站", "想把用 Excel 或纸质管理的业务系统化", "想在线销售，或增加支付与会员功能", "想为中国用户准备小程序或中文网站", "网站太慢、太旧、无法更新，想要改善"],
      deliverables: "主要内容",
      order: "下单与报价",
    },
    en: {
      title: "Services | Websites, Software, and Design | Toumyou",
      description: "Toumyou (東緲合同会社) services: website production, web apps and business systems, e-commerce and payments, mini programs, UI/UX and brand design, IT operations and AI automation.",
      eyebrow: "Services",
      h1: "From building it<br>to keeping it running.",
      lead: "Websites, business systems, mini programs, design, and maintenance, provided at the scope you need by one accountable team.",
      introTitle: "Problems we<br>help with.",
      intro: "It is fine to start without knowing exactly what to build. We learn your goals and current situation, separate what a website should solve from what a system or better operations should solve, and propose a plan.",
      cases: ["Launch or redesign a company or service website", "Move work managed in spreadsheets or on paper into a system", "Sell online, or add payments and memberships", "Prepare a mini program or Chinese site for users in China", "Fix a site that is slow, outdated, or hard to update"],
      deliverables: "What's included",
      order: "Order or request a quote",
    },
  }[lang];
  const productFor = { web: "website-growth-system", app: "web-app-development", commerce: "ecommerce-membership", mobile: "mini-program-mobile", design: "ui-ux-brand-design", ops: "it-maintenance" };
  const content = `<main>
    <section class="hero media-hero compact-hero">
      <p class="eyebrow">${escapeHtml(copy.eyebrow)}</p>
      <h1>${copy.h1}</h1>
      <p class="lead">${escapeHtml(copy.lead)}</p>
      <div class="toolbar"><a class="btn" href="${lp(lang, "/contact")}">${escapeHtml(t.contactCta)}</a><a class="btn secondary" href="${lp(lang, "/shop")}">${escapeHtml(copy.order)}</a></div>
    </section>
    <section class="section">
      <h2>${copy.introTitle}</h2>
      <div class="intro-strip"><p>${escapeHtml(copy.intro)}</p><ul>${copy.cases.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>
    </section>
    <section class="section service-details">
      ${SERVICE_LINES[lang].map((item, index) => `<article class="service-detail" id="${item.key}">
        <div><span class="meta">${String(index + 1).padStart(2, "0")} / ${escapeHtml(item.label)}</span><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.text)}</p><a class="text-link" href="${lp(lang, `/shop/products/${productFor[item.key]}`)}">${escapeHtml(copy.order)}</a></div>
        <div><strong>${escapeHtml(copy.deliverables)}</strong><ul>${item.items.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul></div>
      </article>`).join("")}
    </section>
    ${processBlock(lang)}
    ${faqBlock(lang)}
    ${inquiryForm(lang, { id: "services-inquiry" })}
    ${contactBlock(lang)}
  </main>`;
  return page(lang, {
    title: copy.title,
    description: copy.description,
    path: "/services",
    content,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        ...SERVICE_LINES[lang].map((item) => ({ "@type": "Service", name: item.title, description: item.text, serviceType: item.label, provider: { "@id": `${SITE.url}/#organization` }, areaServed: ["JP", "CN", "Worldwide"], url: `${absUrl(lang, "/services")}#${item.key}` })),
        faqSchema(lang),
      ],
    },
  });
}

function aboutPage(lang) {
  const t = UI[lang];
  const copy = {
    ja: {
      title: "会社概要 | 東緲合同会社（Toumyou）",
      description: "東緲合同会社（Toumyou）の会社概要。大阪市住吉区を拠点に、Webサイト制作、システム開発、デザイン、IT運用保守を日本語・中国語・英語で提供しています。",
      eyebrow: "会社概要",
      h1: "東緲合同会社について。",
      lead: "東緲合同会社（Toumyou）は、大阪を拠点とするIT企業です。Webサイトやシステムの企画・デザイン・開発・運用を、日本語・中国語・英語で提供しています。",
      philosophyTitle: "伝わる。動く。<br>続けられる。",
      philosophy: "Webサイトやシステムは、作ることがゴールではありません。伝えたいことがきちんと伝わること、毎日の業務の中で確実に動くこと、そして無理なく使い続けられること。私たちはこの3つを大切に、企画から運用までを一つのチームで担っています。",
      points: ["必要なものを、必要な分だけ作ります。", "専門用語に頼らず、分かる言葉で説明します。", "公開後も相談できるパートナーであり続けます。"],
      profile: "会社情報",
      rows: [
        ["会社名", "東緲合同会社（Toumyou）"],
        ["所在地", COMPANY.address.ja],
        ["電話番号", COMPANY.phone],
        ["メール", COMPANY.email],
        ["事業内容", "Webサイトの企画・制作／Webアプリケーション・業務システムの開発／WeChatミニプログラム等のモバイル開発／UI/UX・ブランドデザイン、動画編集／ITシステムの運用保守／AIを活用した業務改善"],
        ["対応言語", t.languagesValue],
        ["Webサイト", "https://toumyou.com"],
      ],
    },
    zh: {
      title: "公司简介 | 東緲合同会社（Toumyou）",
      description: "東緲合同会社（Toumyou）公司简介。位于日本大阪市住吉区，以日语、中文、英语提供网站建设、系统开发、设计和 IT 运维服务。",
      eyebrow: "公司简介",
      h1: "关于東緲合同会社。",
      lead: "東緲合同会社（Toumyou）是一家位于日本大阪的 IT 公司，以日语、中文、英语提供网站与系统的策划、设计、开发和运维服务。",
      philosophyTitle: "传达清楚，<br>稳定运行，长期好用。",
      philosophy: "网站和系统的目标不是“做出来”。要把想说的准确传达出去，在日常业务中稳定运行，并且能够轻松地长期使用。我们重视这三点，由一个团队负责从策划到运维的全部工作。",
      points: ["只做真正需要的部分。", "不堆砌术语，用易懂的话解释。", "上线后依然是可以随时商量的伙伴。"],
      profile: "公司信息",
      rows: [
        ["公司名称", "東緲合同会社（Toumyou）"],
        ["地址", COMPANY.address.zh],
        ["电话", COMPANY.phone],
        ["邮箱", COMPANY.email],
        ["业务范围", "网站策划与制作／Web 应用与业务系统开发／微信小程序等移动端开发／UI/UX 与品牌设计、视频剪辑／IT 系统运维／基于 AI 的业务改进"],
        ["服务语言", t.languagesValue],
        ["网站", "https://toumyou.com"],
      ],
    },
    en: {
      title: "Company | 東緲合同会社 (Toumyou)",
      description: "Company profile of 東緲合同会社 (Toumyou), an IT company in Sumiyoshi-ku, Osaka, providing website production, software development, design, and IT operations in Japanese, Chinese, and English.",
      eyebrow: "Company",
      h1: "About Toumyou.",
      lead: "東緲合同会社 (Toumyou) is an IT company based in Osaka. We plan, design, build, and operate websites and systems in Japanese, Chinese, and English.",
      philosophyTitle: "Clear. Reliable.<br>Easy to keep using.",
      philosophy: "A website or system is not finished when it is built. It has to communicate clearly, work reliably in everyday business, and stay easy to keep using. We care about all three, and one team handles everything from planning to operations.",
      points: ["We build what you need, and no more.", "We explain things in plain language, not jargon.", "We stay a partner you can call after launch."],
      profile: "Company profile",
      rows: [
        ["Company", "東緲合同会社 (Toumyou)"],
        ["Address", COMPANY.address.en],
        ["Phone", COMPANY.phone],
        ["Email", COMPANY.email],
        ["Business", "Website planning and production / Web application and business system development / Mobile development including WeChat mini programs / UI/UX and brand design, video editing / IT system operations and maintenance / AI-assisted business improvement"],
        ["Languages", t.languagesValue],
        ["Website", "https://toumyou.com"],
      ],
    },
  }[lang];
  const content = `<main>
    <section class="hero media-hero compact-hero">
      <p class="eyebrow">${escapeHtml(copy.eyebrow)}</p>
      <h1>${escapeHtml(copy.h1)}</h1>
      <p class="lead">${escapeHtml(copy.lead)}</p>
      <div class="toolbar"><a class="btn" href="${lp(lang, "/contact")}">${escapeHtml(t.nav.contact)}</a><a class="btn secondary" href="${lp(lang, "/services")}">${escapeHtml(t.viewServices)}</a></div>
    </section>
    <section class="section">
      <h2>${copy.philosophyTitle}</h2>
      <div class="intro-strip"><p>${escapeHtml(copy.philosophy)}</p><ul>${copy.points.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>
    </section>
    <section class="section" id="profile">
      <p class="eyebrow">${escapeHtml(copy.profile)}</p>
      <dl class="company-table">${copy.rows.map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${k === "メール" || k === "邮箱" || k === "Email" ? `<a href="mailto:${escapeHtml(v)}">${escapeHtml(v)}</a>` : (k === "電話番号" || k === "电话" || k === "Phone") ? `<a href="tel:${escapeHtml(COMPANY.telHref)}">${escapeHtml(v)}</a>` : v.startsWith("https://") ? `<a href="${escapeHtml(v)}">${escapeHtml(v)}</a>` : escapeHtml(v)}</dd></div>`).join("")}</dl>
    </section>
    ${contactBlock(lang)}
  </main>`;
  return page(lang, {
    title: copy.title,
    description: copy.description,
    path: "/about",
    content,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        { "@type": "AboutPage", "@id": `${absUrl(lang, "/about")}#webpage`, name: copy.title, url: absUrl(lang, "/about"), inLanguage: LANG_META[lang].html, description: copy.description, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${SITE.url}/#organization` } },
      ],
    },
  });
}

function contactPage(lang) {
  const t = UI[lang];
  const copy = {
    ja: { title: "お問い合わせ | Toumyou 東緲合同会社", description: "東緲合同会社（Toumyou）へのお問い合わせ。Webサイト制作、システム開発、デザイン、保守のご相談やお見積もりはこちらから。", h1: "お問い合わせ。", lead: "制作・開発のご相談、お見積もりのご依頼、ちょっとした質問まで、お気軽にどうぞ。日本語・中国語・英語で対応します。" },
    zh: { title: "联系我们 | Toumyou 東緲合同会社", description: "联系東緲合同会社（Toumyou）。网站建设、系统开发、设计、运维咨询与报价。", h1: "联系我们。", lead: "项目咨询、报价或简单的问题都欢迎联系。支持日语、中文、英语。" },
    en: { title: "Contact | Toumyou", description: "Contact Toumyou (東緲合同会社) about website production, software development, design, maintenance, or a quote.", h1: "Contact us.", lead: "Project inquiries, quote requests, or a quick question are all welcome, in Japanese, Chinese, or English." },
  }[lang];
  return page(lang, {
    title: copy.title,
    description: copy.description,
    path: "/contact",
    content: `<main>
      <section class="hero media-hero compact-hero"><p class="eyebrow">${escapeHtml(t.nav.contact)}</p><h1>${escapeHtml(copy.h1)}</h1><p class="lead">${escapeHtml(copy.lead)}</p></section>
      ${inquiryForm(lang, { id: "contact-form" })}
      ${contactBlock(lang)}
    </main>`,
    schema: { "@context": "https://schema.org", "@graph": [organizationSchema(), { "@type": "ContactPage", name: copy.title, url: absUrl(lang, "/contact"), inLanguage: LANG_META[lang].html, about: { "@id": `${SITE.url}/#organization` } }] },
  });
}

/* ---------- Shop ---------- */

const SHOP_COPY = {
  ja: {
    title: "ご注文・お見積もり | Toumyou 東緲合同会社",
    description: "東緲合同会社（Toumyou）のサービス注文ページ。Webサイト・システム診断はオンラインで購入でき、制作・開発・デザイン・保守はお見積もりから始められます。",
    eyebrow: "ご注文・お見積もり",
    h1: "必要なサービスを<br>選んでください。",
    intro: "診断サービスはこのページからオンラインでお申し込み・お支払いができます。制作・開発・デザイン・保守は、内容を伺ってからお見積もりします。",
    points: ["まずは診断から始めて、改善の優先順位を決めることもできます。", "各ページで、内容・納品方法・進め方をご確認いただけます。", "お支払いはStripeの安全な決済画面で行います。"],
    search: "サービス名や内容で検索…",
    allCategories: "すべてのカテゴリ",
    allTypes: "すべての注文方法",
    buyable: "オンラインで購入可",
    quote: "お見積もり",
    count: (shown, total) => `${total}件中 ${shown}件を表示`,
    readyTag: "購入できます",
    quoteTag: "お見積もり",
    details: "詳細を見る",
    addToCart: "カートに入れる",
    buyNow: "今すぐ購入",
    qty: "数量",
    requestQuote: "見積もりを依頼",
    customQuote: "お見積もり",
    howTitle: "ご注文の流れ。",
    how: [
      ["範囲の確認", "ご依頼の内容と目的を確認し、必要な作業の範囲を明確にしてから進めます。", "お見積もりのサービスは、フォームまたはメールでご相談ください。"],
      ["納品方法", "納品はすべてオンラインです。サイトやシステムの公開、データやレポートでお渡しします。", "物理的な配送はありません。"],
      ["お支払い", "オンライン購入はStripeの決済画面で行います。", "お見積もりのサービスは、合意した内容に応じてご請求します。"],
    ],
    empty: "現在公開中のサービスはありません。",
  },
  zh: {
    title: "下单与报价 | Toumyou 東緲合同会社",
    description: "東緲合同会社（Toumyou）服务下单页面。网站与系统诊断可在线购买，制作、开发、设计与运维可先报价。",
    eyebrow: "下单与报价",
    h1: "选择您需要的<br>服务。",
    intro: "诊断服务可以在本页在线下单并支付。制作、开发、设计与运维会在了解需求后报价。",
    points: ["也可以先做诊断，再确定改进的优先顺序。", "每个服务页面都说明了内容、交付方式和流程。", "支付通过 Stripe 的安全支付页面完成。"],
    search: "按服务名称或内容搜索…",
    allCategories: "全部分类",
    allTypes: "全部下单方式",
    buyable: "可在线购买",
    quote: "需要报价",
    count: (shown, total) => `共 ${total} 项，显示 ${shown} 项`,
    readyTag: "可购买",
    quoteTag: "报价",
    details: "查看详情",
    addToCart: "加入购物车",
    buyNow: "立即购买",
    qty: "数量",
    requestQuote: "申请报价",
    customQuote: "需要报价",
    howTitle: "下单流程。",
    how: [
      ["确认范围", "先确认需求和目标，明确需要做的范围后再开始。", "需要报价的服务，请通过表单或邮件咨询。"],
      ["交付方式", "全部线上交付：网站或系统上线、数据或报告交付。", "没有实物配送。"],
      ["支付", "在线购买通过 Stripe 支付页面完成。", "需要报价的服务，按约定内容另行请款。"],
    ],
    empty: "目前没有公开的服务。",
  },
  en: {
    title: "Order and quotes | Toumyou",
    description: "Order services from Toumyou (東緲合同会社). The website and system diagnostic can be bought online; production, development, design, and maintenance start with a quote.",
    eyebrow: "Order and quotes",
    h1: "Choose the service<br>you need.",
    intro: "The diagnostic can be ordered and paid for online here. Production, development, design, and maintenance are quoted after we understand what you need.",
    points: ["You can start with a diagnostic and decide priorities from there.", "Each service page explains what is included, how it is delivered, and how we work.", "Payments go through Stripe's secure checkout."],
    search: "Search services…",
    allCategories: "All categories",
    allTypes: "All order types",
    buyable: "Buy online",
    quote: "Quote first",
    count: (shown, total) => `${shown} of ${total} services shown`,
    readyTag: "Buy online",
    quoteTag: "Quote",
    details: "Details",
    addToCart: "Add to cart",
    buyNow: "Buy now",
    qty: "Qty",
    requestQuote: "Request a quote",
    customQuote: "Quote on request",
    howTitle: "How ordering works.",
    how: [
      ["Scope first", "We confirm what you need and why, and agree the scope before work starts.", "For quoted services, contact us through the form or by email."],
      ["Delivery", "Everything is delivered online: launched sites and systems, files, or reports.", "There is no physical shipping."],
      ["Payment", "Online orders are paid through Stripe Checkout.", "Quoted services are invoiced according to the agreed scope."],
    ],
    empty: "No services are published right now.",
  },
};

function publicProduct(product = {}, lang = DEFAULT_LANG) {
  if (!product) return product;
  const service = TOUMYOU_SERVICE_PRODUCTS.find((item) => item.slug === product.slug || item.id === product.id);
  const isLegacyTest =
    String(product.slug || "").toLowerCase() === "ewe" ||
    String(product.name || "").toLowerCase() === "test001" ||
    String(product.sku || "").toLowerCase() === "00001";
  const match = service || (isLegacyTest ? TOUMYOU_SERVICE_PRODUCTS[0] : null);
  if (!match) return product;
  const local = localizeProduct(match, lang);
  return { ...product, ...local, id: product.id || match.id, slug: match.slug, image_url: "", image_urls: "", weight_grams: 0 };
}

async function shopProducts(env, lang) {
  const builtIn = TOUMYOU_SERVICE_PRODUCTS.map((item) => localizeProduct(item, lang));
  const builtInKeys = new Set(TOUMYOU_SERVICE_PRODUCTS.flatMap((item) => [item.slug, item.id]));
  const stored = await listProducts(env).catch(() => []);
  const extra = stored.filter((item) => !builtInKeys.has(item.slug) && !builtInKeys.has(item.id) && !isFastenerContent(item) && String(item.name || "").toLowerCase() !== "test001");
  return [...builtIn, ...extra];
}

function canCheckoutProduct(product, env) {
  return Boolean(product.allow_checkout && Number(product.price_cents) > 0 && (env.STRIPE_SECRET_KEY || env.STRIPE_RESTRICTED_KEY));
}

function productCard(product, env, lang) {
  const c = SHOP_COPY[lang];
  const canCheckout = canCheckoutProduct(product, env);
  const price = Number(product.price_cents) > 0 ? moneyIn(product.price_cents, product.currency, lang) : c.customQuote;
  const minQty = Math.max(1, Number.parseInt(product.moq || 1, 10) || 1);
  const searchText = [product.name, product.sku, product.slug, product.category, product.excerpt, product.description, product.specs].filter(Boolean).join(" ").toLowerCase();
  const images = productImages(product);
  const image = images[0] ? `<img src="${escapeHtml(images[0])}" alt="" loading="lazy" class="product-thumb">` : "";
  const detailHref = lp(lang, `/shop/products/${encodeURIComponent(product.slug)}`);
  return `<article class="article-card product-card" data-product-card data-search="${escapeHtml(searchText)}" data-category="${escapeHtml(product.category || "")}" data-availability="${canCheckout ? "stock" : "quote"}">
    <span class="card-tag ${canCheckout ? "pay" : ""}">${escapeHtml(canCheckout ? c.readyTag : c.quoteTag)}</span>
    ${image}
    <div class="meta">${escapeHtml(product.category || "")}</div>
    <h3>${escapeHtml(product.name)}</h3>
    <p>${escapeHtml(product.excerpt || product.description || "")}</p>
    <p class="price">${escapeHtml(price)}</p>
    <div class="toolbar" style="margin-top:auto">
      <a class="btn secondary" href="${detailHref}">${escapeHtml(c.details)}</a>
      ${canCheckout
        ? `<form class="product-buy" method="post" action="/api/cart/add"><input type="hidden" name="product_id" value="${escapeHtml(product.slug || product.id)}"><input type="hidden" name="quantity" value="${escapeHtml(minQty)}"><button class="btn" type="submit">${escapeHtml(c.addToCart)}</button></form>`
        : `<a class="btn" href="${detailHref}#quote">${escapeHtml(c.requestQuote)}</a>`}
    </div>
  </article>`;
}

async function shopPage(env, lang) {
  const c = SHOP_COPY[lang];
  const t = UI[lang];
  const products = await shopProducts(env, lang);
  const categories = [...new Set(products.map((p) => String(p.category || "").trim()).filter(Boolean))];
  const content = `<main>
    <section id="catalog" class="section catalog-first">
      <p class="eyebrow">${escapeHtml(c.eyebrow)}</p>
      <h1>${c.h1}</h1>
      <div class="intro-strip"><p>${escapeHtml(c.intro)}</p><ul>${c.points.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>
      ${products.length ? `<div class="shop-filter">
        <input id="shopSearch" type="search" placeholder="${escapeHtml(c.search)}" aria-label="${escapeHtml(c.search)}">
        <select id="shopCategory" aria-label="${escapeHtml(c.allCategories)}"><option value="">${escapeHtml(c.allCategories)}</option>${categories.map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join("")}</select>
        <select id="shopAvailability" aria-label="${escapeHtml(c.allTypes)}"><option value="">${escapeHtml(c.allTypes)}</option><option value="stock">${escapeHtml(c.buyable)}</option><option value="quote">${escapeHtml(c.quote)}</option></select>
      </div>
      <p id="shopCount" class="muted" style="max-width:none;margin-top:12px">${escapeHtml(c.count(products.length, products.length))}</p>` : ""}
      <div class="article-grid">${products.map((p) => productCard(p, env, lang)).join("") || `<div class="notice">${escapeHtml(c.empty)}</div>`}</div>
      ${products.length ? `<script>
        (() => {
          const search = document.getElementById('shopSearch');
          const category = document.getElementById('shopCategory');
          const availability = document.getElementById('shopAvailability');
          const count = document.getElementById('shopCount');
          const cards = [...document.querySelectorAll('[data-product-card]')];
          const format = ${lang === "ja" ? "(s, t) => t + '件中 ' + s + '件を表示'" : lang === "zh" ? "(s, t) => '共 ' + t + ' 项，显示 ' + s + ' 项'" : "(s, t) => s + ' of ' + t + ' services shown'"};
          function applyFilter() {
            const q = (search?.value || '').trim().toLowerCase();
            const cat = category?.value || '';
            const a = availability?.value || '';
            let shown = 0;
            cards.forEach((card) => {
              const stock = card.dataset.availability === 'stock';
              const ok = (!q || (card.dataset.search || '').includes(q)) && (!cat || card.dataset.category === cat) && (!a || (a === 'stock' ? stock : !stock));
              card.hidden = !ok;
              if (ok) shown += 1;
            });
            if (count) count.textContent = format(shown, cards.length);
          }
          [search, category, availability].forEach((el) => el && el.addEventListener('input', applyFilter));
        })();
      </script>` : ""}
    </section>
    <section class="section">
      <h2>${escapeHtml(c.howTitle)}</h2>
      <div class="service-grid">${c.how.map(([label, title, text]) => `<article><span>${escapeHtml(label)}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></article>`).join("")}</div>
    </section>
    ${inquiryForm(lang, { id: "shop-inquiry" })}
    ${contactBlock(lang)}
  </main>`;
  return page(lang, {
    title: c.title,
    description: c.description,
    path: "/shop",
    content,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "CollectionPage", name: c.title, url: absUrl(lang, "/shop"), inLanguage: LANG_META[lang].html, description: c.description, isPartOf: { "@id": `${SITE.url}/#website` } },
        { "@type": "OfferCatalog", name: c.eyebrow, itemListElement: products.map((item) => ({ "@type": "Offer", url: absUrl(lang, `/shop/products/${item.slug}`), price: Number(item.price_cents) > 0 ? String(minorToDisplay(item.price_cents, item.currency)) : undefined, priceCurrency: Number(item.price_cents) > 0 ? item.currency : undefined, itemOffered: { "@type": "Service", name: item.name, description: item.excerpt, provider: { "@id": `${SITE.url}/#organization` } } })) },
        organizationSchema(),
      ],
    },
  });
}

async function productPage(env, slug, lang) {
  if (slug in LEGACY_PRODUCT_REDIRECTS) {
    const target = LEGACY_PRODUCT_REDIRECTS[slug];
    return redirect(absUrl(lang, target ? `/shop/products/${target}` : "/shop"), 301);
  }
  const c = SHOP_COPY[lang];
  const t = UI[lang];
  const builtIn = TOUMYOU_SERVICE_PRODUCTS.find((item) => item.slug === slug);
  let product = await getProduct(env, slug).catch(() => null);
  if (product && !builtIn && (isFastenerContent(product) || String(product.status || "").toLowerCase().trim() !== "published")) product = null;
  if (!product && builtIn) product = builtIn;
  if (!product) return notFoundPage(lang);
  product = publicProduct(product, lang);
  if (!builtIn && product.i18n) product = localizeProduct(product, lang);
  const canCheckout = canCheckoutProduct(product, env);
  const images = productImages(product);
  const minQty = Math.max(1, Number.parseInt(product.moq || 1, 10) || 1);
  const maxQty = Number(product.inventory) > 0 ? Math.max(minQty, Math.min(999, Number.parseInt(product.inventory, 10) || 999)) : 999;
  const labels = {
    ja: { price: "料金", type: "カテゴリ", scope: "主な内容", format: "納品形態", timeline: "スケジュール", bestFor: "こんな方に", delivery: "納品", back: "サービス一覧へ", quoteTitle: "このサービスについて相談する" },
    zh: { price: "价格", type: "分类", scope: "主要内容", format: "交付形式", timeline: "排期", bestFor: "适合", delivery: "交付", back: "返回服务列表", quoteTitle: "咨询这项服务" },
    en: { price: "Price", type: "Category", scope: "Scope", format: "Deliverable", timeline: "Timeline", bestFor: "Best for", delivery: "Delivery", back: "All services", quoteTitle: "Ask about this service" },
  }[lang];
  const rows = [
    [labels.type, product.category],
    [labels.scope, product.specs],
    [labels.format, product.package_info],
    [labels.timeline, product.lead_time],
    [labels.bestFor, product.size],
  ].filter(([, v]) => v);
  const gallery = images.length
    ? `<div class="product-gallery" data-gallery>
        <img class="gallery-main" data-main src="${escapeHtml(images[0])}" alt="${escapeHtml(product.name)}">
        ${images.length > 1 ? `<div class="gallery-thumbs">${images.map((src, index) => `<button class="gallery-thumb ${index === 0 ? "active" : ""}" type="button" data-img="${escapeHtml(src)}" aria-label="${index + 1}"><img src="${escapeHtml(src)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      </div>
      <script>
        document.querySelectorAll('[data-gallery]').forEach((g) => {
          const main = g.querySelector('[data-main]');
          g.querySelectorAll('[data-img]').forEach((button) => button.addEventListener('click', () => {
            g.querySelectorAll('[data-img]').forEach((b) => b.classList.remove('active'));
            button.classList.add('active');
            main.src = button.dataset.img;
          }));
        });
      </script>`
    : "";
  const buy = canCheckout
    ? `<form class="product-buy" method="post" action="/api/cart/add"><input type="hidden" name="product_id" value="${escapeHtml(product.slug || product.id)}"><div><label for="qty">${escapeHtml(c.qty)}</label><input id="qty" name="quantity" type="number" min="${escapeHtml(minQty)}" max="${escapeHtml(maxQty)}" value="${escapeHtml(minQty)}"></div><button class="btn" type="submit">${escapeHtml(c.addToCart)}</button><button class="btn secondary" type="submit" formaction="/api/checkout">${escapeHtml(c.buyNow)}</button></form>`
    : `<a class="btn" href="#quote">${escapeHtml(c.requestQuote)}</a>`;
  const content = `<main class="article-page article"><article>
    <div class="meta">${escapeHtml(product.category || "")}</div>
    <h1>${escapeHtml(product.name)}</h1>
    <p class="article-dek">${escapeHtml(product.excerpt || "")}</p>
    ${gallery}
    <div class="notice price-box"><p><strong>${escapeHtml(labels.price)}:</strong> ${escapeHtml(Number(product.price_cents) > 0 ? moneyIn(product.price_cents, product.currency, lang) : c.customQuote)}</p>${product.shipping_note ? `<p><strong>${escapeHtml(labels.delivery)}:</strong> ${escapeHtml(product.shipping_note)}</p>` : ""}<div class="toolbar">${buy}</div></div>
    <div class="post-body">${escapeHtml(product.description || "")}</div>
    ${rows.length ? `<dl class="company-table product-specs">${rows.map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join("")}</dl>` : ""}
  </article>
  <div class="toolbar"><a class="btn secondary" href="${lp(lang, "/shop")}">${escapeHtml(labels.back)}</a><a class="btn secondary" href="${lp(lang, "/services")}">${escapeHtml(t.viewServices)}</a></div>
  ${inquiryForm(lang, { productId: product.slug || product.id, productName: product.name, id: "quote" }).replace(escapeHtml(UI[lang].form.eyebrow), escapeHtml(labels.quoteTitle))}
  </main>`;
  return page(lang, {
    title: `${product.name} | Toumyou`,
    description: product.excerpt || product.description || c.description,
    path: `/shop/products/${product.slug}`,
    canonicalLang: builtIn ? undefined : DEFAULT_LANG,
    image: images[0] || undefined,
    content,
    schema: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: product.name,
      description: product.excerpt || product.description,
      serviceType: product.category,
      provider: { "@id": `${SITE.url}/#organization` },
      areaServed: ["JP", "CN", "Worldwide"],
      image: images.length ? images : undefined,
      offers: Number(product.price_cents) > 0 ? {
        "@type": "Offer",
        price: String(minorToDisplay(product.price_cents, product.currency)),
        priceCurrency: product.currency,
        availability: "https://schema.org/InStock",
        url: absUrl(builtIn ? lang : DEFAULT_LANG, `/shop/products/${product.slug}`),
      } : undefined,
    },
  });
}

/* ---------- Customer pages ---------- */

const ACCOUNT_COPY = {
  ja: {
    loginTitle: "ログイン | Toumyou",
    loginDesc: "Googleアカウントでログインして、カートやご注文履歴を確認できます。",
    loginH1: "ログイン。",
    loginLead: "Googleアカウントでログインすると、カートの保存、ご注文とお支払い状況の確認ができます。",
    google: "Googleでログイン",
    notConfigured: "Googleログインは現在準備中です。",
    notConfiguredText: "お手数ですが、ご注文やご相談はお問い合わせフォームからお送りください。",
    failedTitle: "ログインできませんでした。",
    failedText: "ログインの有効期限が切れた可能性があります。もう一度お試しください。",
    retry: "もう一度ログイン",
    accountTitle: "マイページ | Toumyou",
    accountH1: "マイページ。",
    openCart: "カートを開く",
    continueShop: "サービスを見る",
    logout: "ログアウト",
    orders: "ご注文とお支払い",
    ordersTitle: "ご注文履歴。",
    noOrders: "まだご注文はありません。",
    quantity: "数量",
    created: "注文日",
    orderRef: "注文番号",
    status: { paid: "支払い完了", checkout_created: "支払い手続き中", pending: "未払い", expired: "期限切れ", failed: "失敗", unpaid: "未払い" },
    cartTitle: "カート | Toumyou",
    cartH1: "カート。",
    items: (n) => `${n}点`,
    subtotal: "小計",
    cartNote: "お支払いはStripeの安全な決済画面で行います。",
    checkout: "購入手続きへ",
    update: "更新",
    remove: "削除",
    myAccount: "マイページ",
    emptyCart: "カートは空です。",
    successTitle: "ご注文ありがとうございます | Toumyou",
    successH1: "ご注文を<br>受け付けました。",
    successLead: "お支払い手続きが送信されました。決済方法によっては、確認まで少し時間がかかる場合があります。決済の確認後、ご注文の状態が更新されます。",
    next: "このあとの流れ",
    steps: ["Stripeから決済完了の通知が届きます。", "ご注文内容を確認し、メールでご連絡します。", "日程や進め方を調整し、作業を開始します。"],
    reference: "決済番号",
    backShop: "サービス一覧へ",
    contact: "お問い合わせ",
    checkoutOff: "オンライン決済は現在準備中です。",
    checkoutOffText: "お手数ですが、お問い合わせフォームまたはメールでご連絡ください。",
  },
  zh: {
    loginTitle: "登录 | Toumyou",
    loginDesc: "使用 Google 账号登录，查看购物车和订单记录。",
    loginH1: "登录。",
    loginLead: "使用 Google 账号登录后，可以保存购物车，查看订单和支付状态。",
    google: "使用 Google 登录",
    notConfigured: "Google 登录正在准备中。",
    notConfiguredText: "下单或咨询请先通过咨询表单联系我们。",
    failedTitle: "登录失败。",
    failedText: "登录状态可能已过期，请重新尝试。",
    retry: "重新登录",
    accountTitle: "我的账户 | Toumyou",
    accountH1: "我的账户。",
    openCart: "打开购物车",
    continueShop: "查看服务",
    logout: "退出登录",
    orders: "订单与支付",
    ordersTitle: "订单记录。",
    noOrders: "暂无订单。",
    quantity: "数量",
    created: "下单时间",
    orderRef: "订单号",
    status: { paid: "已支付", checkout_created: "支付处理中", pending: "未支付", expired: "已过期", failed: "失败", unpaid: "未支付" },
    cartTitle: "购物车 | Toumyou",
    cartH1: "购物车。",
    items: (n) => `${n} 项`,
    subtotal: "小计",
    cartNote: "支付通过 Stripe 的安全支付页面完成。",
    checkout: "去结算",
    update: "更新",
    remove: "移除",
    myAccount: "我的账户",
    emptyCart: "购物车是空的。",
    successTitle: "感谢下单 | Toumyou",
    successH1: "订单<br>已提交。",
    successLead: "支付流程已提交。部分支付方式可能需要一些时间确认，确认后订单状态会自动更新。",
    next: "接下来",
    steps: ["Stripe 发送支付完成通知。", "我们确认订单内容，并通过邮件联系您。", "协调时间与流程后开始工作。"],
    reference: "支付编号",
    backShop: "返回服务列表",
    contact: "联系我们",
    checkoutOff: "在线支付正在准备中。",
    checkoutOffText: "请通过咨询表单或邮件联系我们。",
  },
  en: {
    loginTitle: "Sign in | Toumyou",
    loginDesc: "Sign in with Google to see your cart and order history.",
    loginH1: "Sign in.",
    loginLead: "Sign in with your Google account to keep a cart and check your orders and payment status.",
    google: "Continue with Google",
    notConfigured: "Google sign-in is being set up.",
    notConfiguredText: "Please use the contact form to order or ask a question for now.",
    failedTitle: "Sign-in failed.",
    failedText: "The sign-in session may have expired. Please try again.",
    retry: "Try again",
    accountTitle: "My account | Toumyou",
    accountH1: "My account.",
    openCart: "Open cart",
    continueShop: "Browse services",
    logout: "Sign out",
    orders: "Orders and payments",
    ordersTitle: "Your orders.",
    noOrders: "No orders yet.",
    quantity: "Quantity",
    created: "Ordered",
    orderRef: "Order ID",
    status: { paid: "Paid", checkout_created: "Payment in progress", pending: "Unpaid", expired: "Expired", failed: "Failed", unpaid: "Unpaid" },
    cartTitle: "Cart | Toumyou",
    cartH1: "Cart.",
    items: (n) => `${n} item${n === 1 ? "" : "s"}`,
    subtotal: "Subtotal",
    cartNote: "Payment is completed on Stripe's secure checkout page.",
    checkout: "Checkout",
    update: "Update",
    remove: "Remove",
    myAccount: "My account",
    emptyCart: "Your cart is empty.",
    successTitle: "Thank you for your order | Toumyou",
    successH1: "Order<br>received.",
    successLead: "Your payment was submitted. Some payment methods take a little longer to confirm; the order status updates once payment is confirmed.",
    next: "What happens next",
    steps: ["Stripe confirms the payment.", "We review your order and contact you by email.", "We agree the schedule and start work."],
    reference: "Payment reference",
    backShop: "All services",
    contact: "Contact",
    checkoutOff: "Online payment is not available yet.",
    checkoutOffText: "Please contact us through the form or by email.",
  },
};

function loginPage(request, env, lang, nextPath) {
  const a = ACCOUNT_COPY[lang];
  const configured = Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
  const requested = nextPath || new URL(request.url).searchParams.get("next") || lp(lang, "/account");
  const next = String(requested).startsWith("/") && !String(requested).startsWith("//") ? requested : lp(lang, "/account");
  return page(lang, {
    title: a.loginTitle,
    description: a.loginDesc,
    path: "/login",
    noindex: true,
    content: `<main class="listing"><h1>${escapeHtml(a.loginH1)}</h1><p class="lead">${escapeHtml(a.loginLead)}</p>
      <div class="notice">${configured
        ? `<a class="btn" href="/api/auth/google/start?next=${encodeURIComponent(next)}">${escapeHtml(a.google)}</a>`
        : `<p><strong>${escapeHtml(a.notConfigured)}</strong></p><p>${escapeHtml(a.notConfiguredText)}</p><a class="btn" href="${lp(lang, "/contact")}">${escapeHtml(UI[lang].nav.contact)}</a>`}</div>
    </main>`,
  });
}

function loginFailedPage(lang) {
  const a = ACCOUNT_COPY[lang];
  return page(lang, {
    title: a.loginTitle,
    description: a.failedText,
    path: "/login",
    noindex: true,
    status: 400,
    content: `<main class="listing"><h1>${escapeHtml(a.failedTitle)}</h1><p class="lead">${escapeHtml(a.failedText)}</p><a class="btn" href="${lp(lang, "/login")}">${escapeHtml(a.retry)}</a></main>`,
  });
}

function orderStatusLabel(status, lang) {
  return ACCOUNT_COPY[lang].status[String(status || "pending")] || String(status || "pending");
}

async function accountPage(request, env, lang) {
  const a = ACCOUNT_COPY[lang];
  const customer = await currentCustomer(request, env);
  if (!customer) return loginPage(request, env, lang, lp(lang, "/account"));
  const orders = await listCustomerOrders(env, customer);
  const cards = orders.map((order) => {
    const name = order.product_slug && order.product_slug !== "cart" ? (publicProduct({ slug: order.product_slug, name: order.product_name, sku: order.sku }, lang).name || order.product_name) : order.product_name;
    return `<article class="article-card">
      <div class="meta">${escapeHtml(orderStatusLabel(order.payment_status, lang))}</div>
      <h3>${escapeHtml(name || "Toumyou")}</h3>
      <p>${escapeHtml(moneyIn(order.amount_total, order.currency, lang))}</p>
      <p class="muted">${escapeHtml(a.quantity)} ${escapeHtml(order.quantity || 1)}<br>${escapeHtml(a.created)} ${escapeHtml(formatDate(order.created_at, lang))}<br>${escapeHtml(a.orderRef)} ${escapeHtml(String(order.id || "").slice(0, 8))}</p>
    </article>`;
  }).join("");
  return page(lang, {
    title: a.accountTitle,
    description: a.accountTitle,
    path: "/account",
    noindex: true,
    content: `<main class="listing"><h1>${escapeHtml(a.accountH1)}</h1><p class="lead">${escapeHtml(customer.name || customer.email)}<br>${escapeHtml(customer.email || "")}</p>
      <div class="toolbar"><a class="btn" href="${lp(lang, "/cart")}">${escapeHtml(a.openCart)}</a><a class="btn secondary" href="${lp(lang, "/shop")}">${escapeHtml(a.continueShop)}</a><a class="btn secondary" href="/api/auth/logout">${escapeHtml(a.logout)}</a></div>
      <section class="section" style="padding:40px 0 0"><p class="eyebrow">${escapeHtml(a.orders)}</p><h2>${escapeHtml(a.ordersTitle)}</h2><div class="article-grid">${cards || `<div class="notice">${escapeHtml(a.noOrders)}</div>`}</div></section>
    </main>`,
  });
}

async function cartPage(request, env, lang) {
  const a = ACCOUNT_COPY[lang];
  const customer = await currentCustomer(request, env);
  if (!customer) return loginPage(request, env, lang, lp(lang, "/cart"));
  const items = (await listCart(env, customer.id)).map((item) => ({ ...publicProduct(item, lang), cart_id: item.cart_id, quantity: item.quantity }));
  const subtotal = items.reduce((sum, item) => sum + Number(item.price_cents || 0) * Number(item.quantity || 1), 0);
  const currency = items[0]?.currency || "JPY";
  const cards = items.map((item) => `<article class="article-card">
    <div class="meta">${escapeHtml(item.category || "")}</div>
    <h3>${escapeHtml(item.name)}</h3>
    <p>${escapeHtml(moneyIn(item.price_cents, item.currency, lang))} × ${escapeHtml(item.quantity || 1)}</p>
    <div class="toolbar">
      <form method="post" action="/api/cart/update" class="inline-form"><input type="hidden" name="cart_id" value="${escapeHtml(item.cart_id)}"><input name="quantity" type="number" min="1" max="999" value="${escapeHtml(item.quantity || 1)}" aria-label="${escapeHtml(SHOP_COPY[lang].qty)}"><button class="btn secondary" type="submit">${escapeHtml(a.update)}</button></form>
      <form method="post" action="/api/cart/remove"><input type="hidden" name="cart_id" value="${escapeHtml(item.cart_id)}"><button class="btn secondary" type="submit">${escapeHtml(a.remove)}</button></form>
    </div>
  </article>`).join("");
  return page(lang, {
    title: a.cartTitle,
    description: a.cartTitle,
    path: "/cart",
    noindex: true,
    content: `<main class="listing"><h1>${escapeHtml(a.cartH1)}</h1><p class="lead">${escapeHtml(a.items(items.length))} / ${escapeHtml(a.subtotal)} ${escapeHtml(moneyIn(subtotal, currency, lang))}<br>${escapeHtml(a.cartNote)}</p>
      <div class="toolbar">${items.length ? `<form method="post" action="/api/checkout/cart"><button class="btn buy" type="submit">${escapeHtml(a.checkout)}</button></form>` : ""}<a class="btn secondary" href="${lp(lang, "/shop")}">${escapeHtml(a.continueShop)}</a><a class="btn secondary" href="${lp(lang, "/account")}">${escapeHtml(a.myAccount)}</a></div>
      <div class="article-grid">${cards || `<div class="notice">${escapeHtml(a.emptyCart)}</div>`}</div>
    </main>`,
  });
}

function checkoutSuccessPage(lang) {
  const a = ACCOUNT_COPY[lang];
  return page(lang, {
    title: a.successTitle,
    description: a.successLead,
    path: "/shop/success",
    noindex: true,
    content: `<main class="listing"><h1>${a.successH1}</h1><p class="lead">${escapeHtml(a.successLead)}</p>
      <div class="notice"><p><strong>${escapeHtml(a.next)}</strong></p>${a.steps.map((step, index) => `<p>${index + 1}. ${escapeHtml(step)}</p>`).join("")}<p id="sessionNote" class="muted"></p></div>
      <div class="toolbar"><a class="btn" href="${lp(lang, "/account")}">${escapeHtml(a.myAccount)}</a><a class="btn secondary" href="${lp(lang, "/shop")}">${escapeHtml(a.backShop)}</a><a class="btn secondary" href="${lp(lang, "/contact")}">${escapeHtml(a.contact)}</a></div>
      <script>
        const sid = new URL(location.href).searchParams.get('session_id');
        if (sid) document.getElementById('sessionNote').textContent = ${JSON.stringify(a.reference)} + ': ' + sid.slice(-12);
      </script>
    </main>`,
  });
}

function checkoutUnavailablePage(lang) {
  const a = ACCOUNT_COPY[lang];
  return page(lang, {
    title: `${a.checkoutOff} | Toumyou`,
    description: a.checkoutOffText,
    path: "/shop",
    noindex: true,
    status: 503,
    content: `<main class="listing"><h1>${escapeHtml(a.checkoutOff)}</h1><p class="lead">${escapeHtml(a.checkoutOffText)}</p><div class="toolbar"><a class="btn" href="${lp(lang, "/contact")}">${escapeHtml(a.contact)}</a><a class="btn secondary" href="mailto:${escapeHtml(COMPANY.email)}">${escapeHtml(COMPANY.email)}</a></div></main>`,
  });
}

async function checkoutProductFromId(env, lang, productId) {
  if (!productId) return null;
  const builtIn = TOUMYOU_SERVICE_PRODUCTS.find((item) => item.id === productId || item.slug === productId);
  const stored = await getProduct(env, productId).catch(() => null) || (builtIn ? await getProduct(env, builtIn.slug).catch(() => null) : null);
  if (stored && !builtIn && isFastenerContent(stored)) return null;
  const product = stored || builtIn;
  return product ? publicProduct(product.i18n ? localizeProduct(product, lang) : product, lang) : null;
}

function adminHeader(tenant = TENANTS.toumyou, active = "articles") {
  const zh = tenant.lang === "zh-CN";
  const labels = zh
    ? { articles: "文章", products: "商品", orders: "订单", customers: "客户", media: "媒体库", settings: "设置", support: "客服", shop: "查看商城" }
    : { articles: "Articles", products: "Products", orders: "Orders", customers: "Customers", media: "Media", settings: "Settings", support: "Support", shop: "Open shop" };
  const tab = (key, href) => `<a class="admin-tab ${active === key ? "active" : ""}" href="${href}">${labels[key]}</a>`;
  return `<div class="admin-hero"><div><p class="eyebrow">${zh ? "运营后台" : "Operations console"}</p><h1>${zh ? "内容与商品管理。" : "Content and commerce."}</h1><p class="lead">${zh ? "统一管理文章、商品、订单与客户咨询，让前台内容保持实时、清楚、可信。" : "Manage articles, products, orders, and customer conversations from one cleaner workspace."}</p></div><a class="btn secondary" href="/shop" target="_blank">${labels.shop}</a></div>
    <nav class="admin-tabs" aria-label="Admin sections">${tab("products", "/admin/products")}${tab("articles", "/admin")}${tab("orders", "/admin/orders")}${tab("customers", "/admin/customers")}${tab("media", "/admin/media")}${tab("settings", "/admin/settings")}${tab("support", "/admin/support")}</nav>`;
}

function adminPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const content = `<main class="admin-wrap">${adminHeader(tenant, "articles")}
    <div id="app" class="notice">Loading...</div>
    <script>
      const app = document.getElementById('app');
      const esc = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      const copy = ${JSON.stringify(zh ? {
        password: "后台密码",
        login: "登录",
        newArticle: "新建文章",
        search: "搜索标题、分类、slug...",
        all: "全部状态",
        published: "已发布",
        draft: "草稿",
        title: "标题",
        slug: "Slug",
        excerpt: "摘要",
        body: "正文",
        category: "分类",
        publishDate: "发布时间",
        coverImage: "封面图 URL",
        uploadCover: "上传文章封面",
        uploadButton: "上传封面",
        uploadHint: "建议使用横图，保存后会显示在文章卡片和详情页。",
        seoTitle: "SEO 标题",
        seoDescription: "SEO 描述",
        status: "状态",
        save: "保存文章",
        delete: "删除",
        openHome: "查看首页",
        openArticles: "查看文章",
        products: "商品",
        orders: "订单",
        support: "客服",
        empty: "没有匹配的文章。",
        deleteConfirm: "确定删除这篇文章？"
      } : {
        password: "Password",
        login: "Log in",
        newArticle: "New article",
        search: "Search title, category, slug...",
        all: "All status",
        published: "Published",
        draft: "Draft",
        title: "Title",
        slug: "Slug",
        excerpt: "Excerpt",
        body: "Body",
        category: "Category",
        publishDate: "Publish date",
        coverImage: "Cover image URL",
        uploadCover: "Upload article cover",
        uploadButton: "Upload cover",
        uploadHint: "Use a landscape image. It appears on article cards and article pages after saving.",
        seoTitle: "SEO title",
        seoDescription: "SEO description",
        status: "Status",
        save: "Save article",
        delete: "Delete",
        openHome: "Open home",
        openArticles: "Open insights",
        products: "Products",
        orders: "Orders",
        support: "Support",
        empty: "No matching articles.",
        deleteConfirm: "Delete this article?"
      })};
      async function api(url, options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options}); if(!r.ok) throw new Error(await r.text()); return r.json();}
      function login(){app.className='notice';app.innerHTML='<label>'+copy.password+'</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">'+copy.login+'</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function coverPreview(p={}){return p.cover_image?'<div class="admin-preview-grid"><div class="image-chip"><img src="'+esc(p.cover_image)+'" alt=""><span>Cover</span></div></div>':''}
      function postDate(p={}){return p.published_at?new Date(Number(p.published_at)*1000).toISOString().slice(0,10):''}
      function form(p={}){const currentStatus=p.status||'published';return coverPreview(p)+'<div class="field-grid"><div><label>'+copy.title+'</label><input id="title" value="'+esc(p.title||'')+'"></div><div><label>'+copy.slug+'</label><input id="slug" value="'+esc(p.slug||'')+'"></div></div><label>'+copy.excerpt+'</label><textarea id="excerpt">'+esc(p.excerpt||'')+'</textarea><label>'+copy.body+'</label><textarea id="body" style="min-height:320px">'+esc(p.body||'')+'</textarea><div class="field-grid"><div><label>'+copy.category+'</label><input id="category" value="'+esc(p.category||'Insights')+'"></div><div><label>'+copy.status+'</label><select id="status"><option value="published" '+(currentStatus==='published'?'selected':'')+'>published</option><option value="draft" '+(currentStatus==='draft'?'selected':'')+'>draft</option></select></div></div><label>'+copy.publishDate+'</label><input id="published_at" type="date" value="'+esc(postDate(p))+'"><label>'+copy.coverImage+'</label><input id="cover_image" value="'+esc(p.cover_image||'')+'"><label>'+copy.uploadCover+'</label><input id="cover_file" type="file" accept="image/*"><div class="toolbar"><button class="btn secondary" id="upload_cover" type="button">'+copy.uploadButton+'</button><span id="upload_status" class="muted">'+copy.uploadHint+'</span></div><div class="field-grid"><div><label>'+copy.seoTitle+'</label><input id="seo_title" value="'+esc(p.seo_title||'')+'" placeholder="'+esc(p.title||'')+'"></div><div><label>'+copy.seoDescription+'</label><textarea id="seo_description" style="min-height:92px">'+esc(p.seo_description||'')+'</textarea></div></div><div class="editor-actions"><button class="btn" id="save">'+copy.save+'</button>'+(p.id?'<button class="btn danger" id="delete">'+copy.delete+'</button>':'')+'<a class="btn secondary" href="/" target="_blank">'+copy.openHome+'</a><a class="btn secondary" href="/articles" target="_blank">'+copy.openArticles+'</a></div><p id="saved" class="status"></p>'}
      function stats(posts){const published=posts.filter(p=>String(p.status).toLowerCase()==='published').length;const draft=posts.filter(p=>String(p.status).toLowerCase()==='draft').length;return '<div class="mini-dashboard"><div><strong>'+posts.length+'</strong><span>Total</span></div><div><strong>'+published+'</strong><span>'+copy.published+'</span></div><div><strong>'+draft+'</strong><span>'+copy.draft+'</span></div></div>'}
      function listItem(p){const thumb=p.cover_image?'<img class="admin-thumb" src="'+esc(p.cover_image)+'" alt="">':'<div class="admin-thumb"></div>';return '<a class="article-link" data-id="'+esc(p.id)+'" data-status="'+esc(String(p.status||'').toLowerCase())+'" data-search="'+esc([p.title,p.slug,p.category,p.excerpt,p.seo_title,p.seo_description].filter(Boolean).join(' ').toLowerCase())+'"><div class="admin-thumb-row">'+thumb+'<div><div class="meta"><span class="status-badge '+esc(String(p.status||'draft').toLowerCase())+'">'+esc(p.status||'draft')+'</span> / '+esc(p.category||'Insights')+'</div><h3>'+esc(p.title||'Untitled article')+'</h3><p>'+esc(p.slug||'no-slug')+'</p></div></div></a>'}
      function wireFilter(){const q=document.getElementById('adminSearch');const f=document.getElementById('adminStatus');const empty=document.getElementById('adminEmpty');const items=[...document.querySelectorAll('[data-id]')];function apply(){const text=(q?.value||'').trim().toLowerCase();const status=f?.value||'';let shown=0;items.forEach(item=>{const ok=(!text||(item.dataset.search||'').includes(text))&&(!status||item.dataset.status===status);item.hidden=!ok;if(ok)shown++});if(empty)empty.hidden=shown>0}q&&q.addEventListener('input',apply);f&&f.addEventListener('input',apply);apply()}
      async function load(){try{const s=await api('/api/admin/session'); if(!s.authenticated)return login(); const posts=await api('/api/admin/posts'); app.className='editor'; app.innerHTML='<aside><button class="btn" id="new">'+copy.newArticle+'</button>'+stats(posts)+'<div class="admin-list-tools"><input id="adminSearch" type="search" placeholder="'+copy.search+'"><select id="adminStatus"><option value="">'+copy.all+'</option><option value="published">'+copy.published+'</option><option value="draft">'+copy.draft+'</option></select></div><div class="articles">'+posts.map(listItem).join('')+'<div id="adminEmpty" class="admin-list-empty" hidden>'+copy.empty+'</div></div></aside><section id="edit">'+form()+'</section>'; const edit=document.getElementById('edit'); document.getElementById('new').onclick=()=>{edit.innerHTML=form(); wireSave()}; document.querySelectorAll('[data-id]').forEach(a=>a.onclick=()=>{const p=posts.find(x=>x.id===a.dataset.id); edit.innerHTML=form(p); wireSave(p.id)}); wireFilter(); wireSave()}catch(e){app.className='notice';app.textContent=e.message}}
      async function uploadCover(){const input=document.getElementById('cover_file');const status=document.getElementById('upload_status');if(!input?.files?.length){status.textContent='Choose an image first.';return}const form=new FormData();form.append('files',input.files[0]);status.textContent='Uploading...';const r=await fetch('/api/admin/upload',{method:'POST',body:form});const data=await r.json().catch(()=>({}));if(!r.ok){status.textContent=data.error||'Upload failed';return}const url=data.files?.[0]?.url;if(!url){status.textContent='No image URL returned.';return}document.getElementById('cover_image').value=url;status.textContent='Uploaded. Save article to publish the cover.'}
      function wireSave(id){const uploader=document.getElementById('upload_cover');if(uploader)uploader.onclick=uploadCover;document.getElementById('save').onclick=async()=>{const payload={title:document.getElementById('title').value,slug:document.getElementById('slug').value,excerpt:document.getElementById('excerpt').value,body:document.getElementById('body').value,category:document.getElementById('category').value,status:document.getElementById('status').value,published_at:document.getElementById('published_at').value,cover_image:document.getElementById('cover_image').value,seo_title:document.getElementById('seo_title').value,seo_description:document.getElementById('seo_description').value}; const result=await api(id?'/api/admin/posts/'+id:'/api/admin/posts',{method:id?'PUT':'POST',body:JSON.stringify(payload)}); const slug=result.slug||payload.slug; document.getElementById('saved').innerHTML='Saved. <a class="text-link" target="_blank" href="/articles/'+encodeURIComponent(slug)+'?fresh='+Date.now()+'">Open article</a> or <a class="text-link" target="_blank" href="/?fresh='+Date.now()+'">check home</a>.'; if(!id)setTimeout(load,700)}; const del=document.getElementById('delete'); if(del)del.onclick=async()=>{if(!confirm(copy.deleteConfirm))return; await api('/api/admin/posts/'+id,{method:'DELETE'}); load()}}
      load();
    </script></main>`;
  return html(shell({ admin: true, title: `${tenant.lang === "zh-CN" ? "后台" : "Admin"} | ${tenant.name}`, description: `${tenant.name} admin.`, path: "/admin", content, tenant }), { cache: "no-store" });
}

function adminProductsPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const content = `<main class="admin-wrap">${adminHeader(tenant, "products")}
    <div id="app" class="notice">Loading...</div>
    <script>
      const app = document.getElementById('app');
      const esc = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      const copy = ${JSON.stringify(zh ? {
        password: "后台密码",
        login: "登录",
        newProduct: "新建商品",
        search: "搜索商品、SKU、分类、材质...",
        all: "全部状态",
        published: "已发布",
        draft: "草稿",
        name: "商品名称",
        slug: "Slug",
        sku: "SKU",
        excerpt: "短摘要",
        description: "详细描述",
        category: "分类",
        material: "材质",
        size: "规格尺寸",
        specs: "详细规格",
        packageInfo: "包装说明",
        leadTime: "交期",
        shippingNote: "运输/关税说明",
        moq: "起订量",
        weight: "单件重量（克）",
        mainImage: "主图 URL",
        gallery: "轮播图 URL",
        upload: "上传商品图片",
        uploadButton: "上传图片",
        uploadHint: "图片会保存到 Cloudflare R2。",
        price: "价格",
        currency: "币种",
        inventory: "库存",
        status: "状态",
        checkout: "开启 Stripe 购买",
        save: "保存商品",
        delete: "删除",
        openShop: "查看商城",
        orders: "订单",
        support: "客服",
        articles: "文章",
        empty: "没有匹配的商品。",
        deleteConfirm: "确定删除这个商品？",
        noImage: "暂无图片",
        checkoutOn: "可购买",
        checkoutOff: "询价"
      } : {
        password: "Password",
        login: "Log in",
        newProduct: "New product",
        search: "Search product, SKU, category, material...",
        all: "All status",
        published: "Published",
        draft: "Draft",
        name: "Name",
        slug: "Slug",
        sku: "SKU",
        excerpt: "Short excerpt",
        description: "Description",
        category: "Category",
        material: "Material",
        size: "Size",
        specs: "Detailed specifications",
        packageInfo: "Packaging",
        leadTime: "Lead time",
        shippingNote: "Shipping / duties note",
        moq: "MOQ",
        weight: "Weight grams / unit",
        mainImage: "Main image URL",
        gallery: "Gallery image URLs",
        upload: "Upload product images",
        uploadButton: "Upload images",
        uploadHint: "Images are stored in Cloudflare R2.",
        price: "Price",
        currency: "Currency",
        inventory: "Inventory",
        status: "Status",
        checkout: "Enable Stripe Buy for this product",
        save: "Save product",
        delete: "Delete",
        openShop: "Open shop",
        orders: "Orders",
        support: "Support",
        articles: "Articles",
        empty: "No matching products.",
        deleteConfirm: "Delete this product?",
        noImage: "No image",
        checkoutOn: "Buy enabled",
        checkoutOff: "Quote"
      })};
      async function api(url, options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options}); if(!r.ok) throw new Error(await r.text()); return r.json();}
      function login(){app.className='notice';app.innerHTML='<label>'+copy.password+'</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">'+copy.login+'</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      const zeroDecimalCurrencies = new Set(['BIF','CLP','DJF','GNF','JPY','KMF','KRW','MGA','PYG','RWF','UGX','VND','VUV','XAF','XOF','XPF']);
      function currencyScale(currency){return zeroDecimalCurrencies.has(String(currency||'USD').toUpperCase())?1:100}
      function amountFromPrice(v,currency){const n=Number(String(v||'').replace(/[^0-9.]/g,'')); return Math.round((Number.isFinite(n)?n:0)*currencyScale(currency))}
      function priceFromAmount(v,currency){const scale=currencyScale(currency); return ((Number(v)||0)/scale).toFixed(scale===1?0:2)}
      function imageList(p={}){return [p.image_url,...String(p.image_urls||'').split(/\\n|,/)].map(x=>String(x||'').trim()).filter(Boolean)}
      function imagePreview(p={}){const imgs=imageList(p).slice(0,6);return imgs.length?'<div class="admin-preview-grid">'+imgs.map((src,i)=>'<div class="image-chip"><img src="'+esc(src)+'" alt=""><span>'+(i===0?'Main':'Gallery '+i)+'</span></div>').join('')+'</div>':'<div class="notice">'+copy.noImage+'</div>'}
      function form(p={}){const status=p.status||'draft'; const checkout=Number(p.allow_checkout||0)===1; const currency=p.currency||'JPY'; return imagePreview(p)+'<div class="field-grid"><div><label>'+copy.name+'</label><input id="name" value="'+esc(p.name||'')+'"></div><div><label>'+copy.slug+'</label><input id="slug" value="'+esc(p.slug||'')+'"></div></div><div class="field-grid"><div><label>'+copy.sku+'</label><input id="sku" value="'+esc(p.sku||'')+'"></div><div><label>'+copy.category+'</label><input id="category" value="'+esc(p.category||'Service')+'"></div></div><label>'+copy.excerpt+'</label><textarea id="excerpt">'+esc(p.excerpt||'')+'</textarea><label>'+copy.description+'</label><textarea id="description">'+esc(p.description||'')+'</textarea><div class="field-grid"><div><label>'+copy.material+'</label><input id="material" value="'+esc(p.material||'')+'"></div><div><label>'+copy.size+'</label><input id="size" value="'+esc(p.size||'')+'"></div></div><label>'+copy.specs+'</label><textarea id="specs" placeholder="Standards, finish, thread pitch, packaging, drawing notes...">'+esc(p.specs||'')+'</textarea><div class="field-grid"><div><label>'+copy.packageInfo+'</label><input id="package_info" value="'+esc(p.package_info||'')+'"></div><div><label>'+copy.leadTime+'</label><input id="lead_time" value="'+esc(p.lead_time||'')+'"></div></div><label>'+copy.shippingNote+'</label><textarea id="shipping_note" style="min-height:92px">'+esc(p.shipping_note||'')+'</textarea><div class="field-grid"><div><label>'+copy.moq+'</label><input id="moq" type="number" min="1" value="'+esc(p.moq||1)+'"></div><div><label>'+copy.weight+'</label><input id="weight_grams" type="number" min="0" value="'+esc(p.weight_grams||0)+'"></div></div><label>'+copy.mainImage+'</label><input id="image_url" value="'+esc(p.image_url||'')+'"><label>'+copy.gallery+'</label><textarea id="image_urls" placeholder="One image URL per line. Upload images below or paste CDN URLs here.">'+esc(p.image_urls||'')+'</textarea><label>'+copy.upload+'</label><input id="image_files" type="file" accept="image/*" multiple><div class="toolbar"><button class="btn secondary" id="upload_images" type="button">'+copy.uploadButton+'</button><span id="upload_status" class="muted">'+copy.uploadHint+'</span></div><div class="field-grid"><div><label>'+copy.price+'</label><input id="price" inputmode="decimal" value="'+esc(priceFromAmount(p.price_cents,currency))+'"></div><div><label>'+copy.currency+'</label><input id="currency" value="'+esc(currency)+'"></div></div><div class="field-grid"><div><label>'+copy.inventory+'</label><input id="inventory" type="number" min="0" value="'+esc(p.inventory||0)+'"></div><div><label>'+copy.status+'</label><select id="status"><option value="draft" '+(status==='draft'?'selected':'')+'>draft</option><option value="published" '+(status==='published'?'selected':'')+'>published</option></select></div></div><label><input id="allow_checkout" type="checkbox" style="width:auto" '+(checkout?'checked':'')+'> '+copy.checkout+'</label><div class="editor-actions"><button class="btn" id="save">'+copy.save+'</button>'+(p.id?'<button class="btn danger" id="delete">'+copy.delete+'</button>':'')+'<a class="btn secondary" href="/shop" target="_blank">'+copy.openShop+'</a><a class="btn secondary" href="/admin/orders">'+copy.orders+'</a></div><p id="saved" class="status"></p>'}
      function stats(products){const published=products.filter(p=>String(p.status).toLowerCase()==='published').length;const buy=products.filter(p=>Number(p.allow_checkout||0)===1).length;const low=products.filter(p=>Number(p.inventory||0)>0&&Number(p.inventory||0)<=5).length;return '<div class="mini-dashboard"><div><strong>'+products.length+'</strong><span>Total</span></div><div><strong>'+published+'</strong><span>'+copy.published+'</span></div><div><strong>'+buy+'</strong><span>'+copy.checkoutOn+'</span></div><div><strong>'+low+'</strong><span>Low stock</span></div></div>'}
      function listItem(p){const imgs=imageList(p);const thumb=imgs[0]?'<img class="admin-thumb" src="'+esc(imgs[0])+'" alt="">':'<div class="admin-thumb"></div>';return '<a class="article-link" data-id="'+esc(p.id)+'" data-status="'+esc(String(p.status||'').toLowerCase())+'" data-search="'+esc([p.name,p.slug,p.sku,p.category,p.material,p.size].filter(Boolean).join(' ').toLowerCase())+'"><div class="admin-thumb-row">'+thumb+'<div><div class="meta"><span class="status-badge '+esc(String(p.status||'draft').toLowerCase())+'">'+esc(p.status||'draft')+'</span> / '+(Number(p.allow_checkout||0)===1?copy.checkoutOn:copy.checkoutOff)+'</div><h3>'+esc(p.name||'Untitled product')+'</h3><p>'+esc(p.sku||p.slug||'No SKU')+' · '+esc(priceFromAmount(p.price_cents,p.currency))+' '+esc(p.currency||'JPY')+' · Stock '+esc(p.inventory||0)+'</p></div></div></a>'}
      function wireFilter(){const q=document.getElementById('adminSearch');const f=document.getElementById('adminStatus');const empty=document.getElementById('adminEmpty');const items=[...document.querySelectorAll('[data-id]')];function apply(){const text=(q?.value||'').trim().toLowerCase();const status=f?.value||'';let shown=0;items.forEach(item=>{const ok=(!text||(item.dataset.search||'').includes(text))&&(!status||item.dataset.status===status);item.hidden=!ok;if(ok)shown++});if(empty)empty.hidden=shown>0}q&&q.addEventListener('input',apply);f&&f.addEventListener('input',apply);apply()}
      async function load(){try{const s=await api('/api/admin/session'); if(!s.authenticated)return login(); const products=await api('/api/admin/products'); app.className='editor'; app.innerHTML='<aside><button class="btn" id="new">'+copy.newProduct+'</button>'+stats(products)+'<div class="admin-list-tools"><input id="adminSearch" type="search" placeholder="'+copy.search+'"><select id="adminStatus"><option value="">'+copy.all+'</option><option value="published">'+copy.published+'</option><option value="draft">'+copy.draft+'</option></select></div><div class="articles">'+products.map(listItem).join('')+'<div id="adminEmpty" class="admin-list-empty" hidden>'+copy.empty+'</div></div></aside><section id="edit">'+form()+'</section>'; const edit=document.getElementById('edit'); document.getElementById('new').onclick=()=>{edit.innerHTML=form(); wireSave()}; document.querySelectorAll('[data-id]').forEach(a=>a.onclick=()=>{const p=products.find(x=>x.id===a.dataset.id); edit.innerHTML=form(p); wireSave(p.id)}); wireFilter(); wireSave()}catch(e){app.className='notice';app.textContent=e.message}}
      async function uploadImages(){const input=document.getElementById('image_files'); const status=document.getElementById('upload_status'); if(!input?.files?.length){status.textContent='Choose one or more image files first.';return} const form=new FormData(); [...input.files].forEach(file=>form.append('files',file)); status.textContent='Uploading...'; const r=await fetch('/api/admin/upload',{method:'POST',body:form}); const data=await r.json().catch(()=>({})); if(!r.ok){status.textContent=data.error||'Upload failed';return} const urls=(data.files||[]).map(f=>f.url).filter(Boolean); if(!urls.length){status.textContent='No image URL returned.';return} const main=document.getElementById('image_url'); const gallery=document.getElementById('image_urls'); if(!main.value)main.value=urls[0]; const existing=gallery.value.trim(); gallery.value=[existing,...urls.slice(main.value===urls[0]?1:0)].filter(Boolean).join('\\n'); status.textContent='Uploaded '+urls.length+' image(s). Save product to publish them.'}
      function payload(){const currency=document.getElementById('currency').value; return {name:document.getElementById('name').value,slug:document.getElementById('slug').value,sku:document.getElementById('sku').value,excerpt:document.getElementById('excerpt').value,description:document.getElementById('description').value,category:document.getElementById('category').value,material:document.getElementById('material').value,size:document.getElementById('size').value,specs:document.getElementById('specs').value,package_info:document.getElementById('package_info').value,lead_time:document.getElementById('lead_time').value,shipping_note:document.getElementById('shipping_note').value,moq:Number(document.getElementById('moq').value||1),weight_grams:Number(document.getElementById('weight_grams').value||0),image_url:document.getElementById('image_url').value,image_urls:document.getElementById('image_urls').value,price_cents:amountFromPrice(document.getElementById('price').value,currency),currency,inventory:Number(document.getElementById('inventory').value||0),status:document.getElementById('status').value,allow_checkout:document.getElementById('allow_checkout').checked?1:0}}
      function wireSave(id){const uploader=document.getElementById('upload_images'); if(uploader)uploader.onclick=uploadImages; document.getElementById('save').onclick=async()=>{const p=payload(); const result=await api(id?'/api/admin/products/'+id:'/api/admin/products',{method:id?'PUT':'POST',body:JSON.stringify(p)}); const slug=result.slug||p.slug; document.getElementById('saved').innerHTML='Saved. <a class="text-link" target="_blank" href="/shop/products/'+encodeURIComponent(slug)+'?fresh='+Date.now()+'">Open product</a> or <a class="text-link" target="_blank" href="/shop?fresh='+Date.now()+'">check shop</a>.'; if(!id)setTimeout(load,700)}; const del=document.getElementById('delete'); if(del)del.onclick=async()=>{if(!confirm(copy.deleteConfirm))return; await api('/api/admin/products/'+id,{method:'DELETE'}); load()}}
      load();
    </script></main>`;
  return html(shell({ admin: true, title: `${tenant.lang === "zh-CN" ? "产品后台" : "Product Admin"} | ${tenant.name}`, description: `${tenant.name} product admin.`, path: "/admin/products", content, tenant }), { cache: "no-store" });
}

function adminMediaPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const copy = zh
    ? {
      loading: "正在加载媒体库...",
      password: "后台密码",
      login: "登录",
      upload: "上传图片到媒体库",
      choose: "选择图片",
      uploadButton: "上传",
      search: "搜索文件名或路径...",
      empty: "媒体库为空。上传文章封面或商品图片后会显示在这里。",
      copy: "复制 URL",
      open: "打开",
      delete: "删除",
      more: "加载更多",
      copied: "已复制",
      confirm: "确定删除这张图片？如果文章或商品正在使用它，前台图片会失效。",
    }
    : {
      loading: "Loading media library...",
      password: "Password",
      login: "Log in",
      upload: "Upload images to media library",
      choose: "Choose images",
      uploadButton: "Upload",
      search: "Search file name or path...",
      empty: "No media yet. Article covers and product images will appear here after upload.",
      copy: "Copy URL",
      open: "Open",
      delete: "Delete",
      more: "Load more",
      copied: "Copied",
      confirm: "Delete this image? If an article or product still uses it, the frontend image will break.",
    };
  const content = `<main class="admin-wrap">${adminHeader(tenant, "media")}
    <div id="app" class="notice">${escapeHtml(copy.loading)}</div>
    <script>
      const app=document.getElementById('app');
      const copy=${JSON.stringify(copy)};
      const esc=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      async function api(url,options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options});if(!r.ok)throw new Error(await r.text());return r.json()}
      function login(){app.className='notice';app.innerHTML='<label>'+copy.password+'</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">'+copy.login+'</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      let files=[];let cursor='';
      function size(n){n=Number(n)||0;if(n>1024*1024)return (n/1024/1024).toFixed(1)+' MB';if(n>1024)return Math.round(n/1024)+' KB';return n+' B'}
      function render(){app.className='';app.innerHTML='<section class="notice"><p class="eyebrow">Media library</p><h2>'+copy.upload+'</h2><label>'+copy.choose+'</label><input id="mediaFiles" type="file" accept="image/*" multiple><div class="toolbar"><button class="btn" id="upload">'+copy.uploadButton+'</button><input id="mediaSearch" type="search" placeholder="'+copy.search+'" style="max-width:360px"></div><p id="mediaStatus" class="status"></p></section><div id="grid" class="media-grid"></div><div class="toolbar">'+(cursor?'<button class="btn secondary" id="more">'+copy.more+'</button>':'')+'</div>';document.getElementById('upload').onclick=upload;const q=document.getElementById('mediaSearch');q.oninput=draw;const more=document.getElementById('more');if(more)more.onclick=()=>loadPage(cursor);draw()}
      function draw(){const grid=document.getElementById('grid');if(!grid)return;const q=(document.getElementById('mediaSearch')?.value||'').trim().toLowerCase();const visible=files.filter(f=>!q||String(f.key).toLowerCase().includes(q));grid.innerHTML=visible.length?visible.map(card).join(''):'<div class="notice">'+copy.empty+'</div>';grid.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const url=new URL(b.dataset.copy,location.origin).toString();await navigator.clipboard.writeText(url).catch(()=>{});b.textContent=copy.copied});grid.querySelectorAll('[data-delete]').forEach(b=>b.onclick=async()=>{if(!confirm(copy.confirm))return;await api('/api/admin/media/'+encodeURIComponent(b.dataset.delete),{method:'DELETE'});files=files.filter(f=>f.key!==b.dataset.delete);draw()})}
      function card(f){return '<article class="media-card"><img src="'+esc(f.url)+'" alt="" loading="lazy"><div><code title="'+esc(f.key)+'">'+esc(f.key)+'</code><p class="muted">'+esc(size(f.size))+' · '+esc((f.uploaded||'').slice(0,10))+'</p><div class="toolbar"><button class="btn secondary" data-copy="'+esc(f.url)+'">'+copy.copy+'</button><a class="btn secondary" href="'+esc(f.url)+'" target="_blank">'+copy.open+'</a><button class="btn danger" data-delete="'+esc(f.key)+'">'+copy.delete+'</button></div></div></article>'}
      async function upload(){const input=document.getElementById('mediaFiles');const status=document.getElementById('mediaStatus');if(!input.files.length){status.textContent='Choose image files first.';return}const form=new FormData();[...input.files].forEach(file=>form.append('files',file));status.textContent='Uploading...';const r=await fetch('/api/admin/upload',{method:'POST',body:form});const data=await r.json().catch(()=>({}));if(!r.ok){status.textContent=data.error||'Upload failed';return}files=[...(data.files||[]),...files];status.textContent='Uploaded '+(data.files||[]).length+' image(s).';input.value='';draw()}
      async function loadPage(next=''){const data=await api('/api/admin/media'+(next?'?cursor='+encodeURIComponent(next):''));files=[...files,...(data.files||[])];cursor=data.cursor||'';render()}
      async function load(){try{const s=await api('/api/admin/session');if(!s.authenticated)return login();await loadPage('')}catch(e){app.className='notice';app.textContent=e.message}}
      load();
    </script></main>`;
  return html(shell({ admin: true, title: `${zh ? "媒体库" : "Media library"} | ${tenant.name}`, description: `${tenant.name} media library.`, path: "/admin/media", content, tenant }), { cache: "no-store" });
}

function adminCustomersPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const content = `<main class="admin-wrap">${adminHeader(tenant, "customers")}
    <div id="app" class="notice">${zh ? "正在加载客户..." : "Loading customers..."}</div>
    <script>
      const app=document.getElementById('app');
      const esc=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      async function api(url,options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options});if(!r.ok)throw new Error(await r.text());return r.json()}
      function login(){app.className='notice';app.innerHTML='<label>${zh ? "后台密码" : "Password"}</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">${zh ? "登录" : "Log in"}</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function dt(v){return v?new Date(Number(v)*1000).toLocaleString():'-'}
      function card(c){return '<article class="article-card"><div class="meta">Customer / '+esc(c.google_sub?'Google':'Email')+'</div><h3>'+esc(c.name||c.email||'Customer')+'</h3><p>'+esc(c.email||'')+'</p><div class="order-meta"><span>${zh ? "订单数" : "Orders"}<br>'+esc(c.order_count||0)+'</span><span>${zh ? "已支付合计" : "Paid total"}<br>'+esc(c.paid_total||0)+'</span><span>${zh ? "创建" : "Created"}<br>'+esc(dt(c.created_at))+'</span><span>${zh ? "更新" : "Updated"}<br>'+esc(dt(c.updated_at))+'</span></div></article>'}
      async function load(){try{const s=await api('/api/admin/session');if(!s.authenticated)return login();const customers=await api('/api/admin/customers');app.className='';app.innerHTML='<section class="section" style="padding:0"><p class="eyebrow">${zh ? "客户系统" : "Customer system"}</p><h2>${zh ? "客户、登录与订单记录。" : "Customers, login, and order history."}</h2><div class="order-filter"><input id="q" type="search" placeholder="${zh ? "搜索客户邮箱或姓名..." : "Search customer email or name..."}"></div><div id="grid" class="article-grid">'+(customers.length?customers.map(card).join(''):'<div class="notice">${zh ? "暂无客户。客户 Google 登录或下单后会显示在这里。" : "No customers yet. Google sign-ins and orders will appear here."}</div>')+'</div></section>';document.getElementById('q')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('.article-card').forEach(card=>card.hidden=q&&!card.textContent.toLowerCase().includes(q))})}catch(e){app.className='notice';app.textContent=e.message}}
      load();
    </script></main>`;
  return html(shell({ admin: true, title: `${zh ? "客户后台" : "Customers"} | ${tenant.name}`, description: `${tenant.name} customers.`, path: "/admin/customers", content, tenant }), { cache: "no-store" });
}

function adminSettingsPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const content = `<main class="admin-wrap">${adminHeader(tenant, "settings")}
    <div id="app" class="notice">${zh ? "正在加载设置..." : "Loading settings..."}</div>
    <script>
      const app=document.getElementById('app');
      const esc=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      async function api(url,options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options});if(!r.ok)throw new Error(await r.text());return r.json()}
      function login(){app.className='notice';app.innerHTML='<label>${zh ? "后台密码" : "Password"}</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">${zh ? "登录" : "Log in"}</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function form(s){return '<section class="notice"><p class="eyebrow">${zh ? "轻量 CMS" : "Lightweight CMS"}</p><h2>${zh ? "Cloudflare 免费版可用的生产后台正在运行。" : "A Cloudflare Free-compatible production admin is active."}</h2><p class="muted">${zh ? "文章、商品、订单、客户与设置读取 D1；图片媒体库读取 R2。Payload 已暂缓，不再影响主站部署。" : "Articles, products, orders, customers, and settings read from D1; image media reads from R2. Payload is deferred and no longer affects production deployment."}</p><div class="order-dashboard"><a class="metric-card" href="/admin"><strong>D1</strong><span>${zh ? "Articles / 文章" : "Articles"}</span></a><a class="metric-card" href="/admin/products"><strong>D1</strong><span>${zh ? "Products / 商品" : "Products"}</span></a><a class="metric-card" href="/admin/media"><strong>R2</strong><span>${zh ? "Media / 图片" : "Media"}</span></a><a class="metric-card" href="/admin/orders"><strong>Stripe</strong><span>${zh ? "Orders / 订单" : "Orders"}</span></a><a class="metric-card" href="/admin/customers"><strong>Login</strong><span>${zh ? "Customers / 客户" : "Customers"}</span></a></div><label>${zh ? "后台备注" : "CMS notes"}</label><textarea id="cms_notes">'+esc(s.cms_notes||'')+'</textarea><label>${zh ? "默认 B2B 运输说明" : "Default B2B shipping note"}</label><textarea id="b2b_shipping_default">'+esc(s.b2b_shipping_default||'')+'</textarea><div class="toolbar"><button class="btn" id="save">${zh ? "保存设置" : "Save settings"}</button><a class="btn secondary" href="/shop" target="_blank">${zh ? "打开商店" : "Open shop"}</a><a class="btn secondary" href="/admin/media">${zh ? "媒体库" : "Media library"}</a></div><p id="status" class="status"></p></section>'}
      async function load(){try{const s=await api('/api/admin/session');if(!s.authenticated)return login();const settings=await api('/api/admin/settings');app.className='';app.innerHTML=form(settings);document.getElementById('save').onclick=async()=>{const payload={cms_notes:document.getElementById('cms_notes').value,b2b_shipping_default:document.getElementById('b2b_shipping_default').value};await api('/api/admin/settings',{method:'PUT',body:JSON.stringify(payload)});document.getElementById('status').textContent='${zh ? "已保存。" : "Saved."}'}}catch(e){app.className='notice';app.textContent=e.message}}
      load();
    </script></main>`;
  return html(shell({ admin: true, title: `${zh ? "设置" : "Settings"} | ${tenant.name}`, description: `${tenant.name} settings.`, path: "/admin/settings", content, tenant }), { cache: "no-store" });
}

function adminOrdersPage(tenant = TENANTS.toumyou) {
  const content = `<main class="admin-wrap">${adminHeader(tenant, "orders")}
    <div id="app" class="notice">Loading...</div>
    <script>
      const app = document.getElementById('app');
      const esc = (v='') => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      async function api(url, options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options}); if(!r.ok) throw new Error(await r.text()); return r.json();}
      function login(){app.className='notice';app.innerHTML='<label>Password</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">Log in</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function money(amount,currency){try{return new Intl.NumberFormat('en',{style:'currency',currency:currency||'JPY'}).format(Number(amount||0)/(['BIF','CLP','DJF','GNF','JPY','KMF','KRW','MGA','PYG','RWF','UGX','VND','VUV','XAF','XOF','XPF'].includes(String(currency||'JPY').toUpperCase())?1:100))}catch{return (currency||'JPY')+' '+amount}}
      function dt(v){return v?new Date(Number(v)*1000).toLocaleString():'-'}
      function statusClass(v){return String(v||'pending').toLowerCase().replace(/[^a-z0-9_]+/g,'_')}
      function paymentHint(o){const s=String(o.payment_status||'pending').toLowerCase(); if(s==='paid')return 'Payment confirmed by Stripe webhook.'; if(s==='failed')return 'Payment failed or was declined. Ask buyer to retry checkout.'; if(s==='expired')return 'Checkout session expired before payment.'; if(s==='checkout_created')return 'Buyer opened Checkout; waiting for Stripe final payment update.'; return 'Payment status from Stripe: '+s}
      function orderCard(o){const paymentStatus=esc(o.payment_status||'pending'); const stripe=o.stripe_payment_intent?'<a class="btn secondary" href="https://dashboard.stripe.com/payments/'+esc(o.stripe_payment_intent)+'" target="_blank">Stripe payment</a>':'<span class="pill">Waiting for webhook</span>';return '<article class="article-card order-card" data-order-card data-payment="'+esc(statusClass(o.payment_status))+'" data-search="'+esc([o.product_name,o.product_slug,o.sku,o.customer_email,o.customer_name,o.shipping_name,o.shipping_country,o.stripe_session_id].filter(Boolean).join(' ').toLowerCase())+'"><div class="meta"><span class="status-badge '+esc(statusClass(o.payment_status))+'">'+paymentStatus+'</span> / '+esc(o.fulfillment_status||'new')+'</div><h3>'+esc(o.product_name||o.product_slug||'Order')+'</h3><p>'+esc(o.sku||'No SKU')+' · Qty '+esc(o.quantity||1)+' · '+esc(money(o.amount_total,o.currency))+'</p><p class="muted">'+esc(paymentHint(o))+'</p><div class="order-meta"><span>Email<br>'+esc(o.customer_email||'No email yet')+'</span><span>Name<br>'+esc(o.customer_name||o.shipping_name||'-')+'</span><span>Phone<br>'+esc(o.customer_phone||'-')+'</span><span>Country<br>'+esc(o.shipping_country||'-')+'</span></div><p class="muted">'+esc(o.shipping_address||'No shipping address yet')+'</p><p class="muted">Session: '+esc(o.stripe_session_id||'-')+'</p><label>Fulfillment</label><select data-status="'+esc(o.id)+'"><option value="new">new</option><option value="processing">processing</option><option value="shipped">shipped</option><option value="completed">completed</option><option value="cancelled">cancelled</option></select><label>Notes</label><textarea data-notes="'+esc(o.id)+'">'+esc(o.notes||'')+'</textarea><div class="toolbar"><button class="btn" data-save-order="'+esc(o.id)+'">Save</button>'+stripe+'</div><p class="muted">Created '+esc(dt(o.created_at))+' · Updated '+esc(dt(o.updated_at))+'</p></article>'}
      function inquiryCard(q){return '<article class="article-card"><div class="meta">Quote / '+esc(q.status||'new')+'</div><h3>'+esc(q.product_name||'General inquiry')+'</h3><p>'+esc(q.name||'')+' · '+esc(q.email||'')+' · '+esc(q.company||'')+'</p><p class="muted">Qty '+esc(q.quantity||'-')+' · '+esc(q.country||'')+'</p><p>'+esc(q.specs||q.message||'').replace(/\\n/g,'<br>')+'</p><label>Status</label><select data-inquiry-status="'+esc(q.id)+'"><option value="new">new</option><option value="quoted">quoted</option><option value="won">won</option><option value="lost">lost</option><option value="archived">archived</option></select><div class="toolbar"><button class="btn" data-save-inquiry="'+esc(q.id)+'">Save</button><a class="btn secondary" href="mailto:'+encodeURIComponent(q.email||'')+'?subject='+encodeURIComponent('Quote request: '+(q.product_name||'Toumyou shop'))+'">Reply</a></div><p class="muted">Created '+esc(dt(q.created_at))+'</p></article>'}
      function supportCard(m){const last=(m.messages||[]).slice(-1)[0]||{}; return '<article class="article-card"><div class="meta">Support conversation / '+esc(m.status||'open')+'</div><h3>'+esc(m.name||'Website visitor')+'</h3><p>'+esc(m.email||'')+' · '+esc(m.company||'')+'</p><p class="muted"><a class="text-link" href="'+esc(m.page_url||'/')+'" target="_blank">Open submitted page</a> · Discord '+(Number(m.forwarded_discord)?'sent':'not configured')+'</p><p>'+esc(last.message||'').replace(/\\n/g,'<br>')+'</p><div class="toolbar"><a class="btn" href="/admin/support">Open support desk</a></div><p class="muted">Updated '+esc(dt(m.updated_at||m.created_at))+'</p></article>'}
      function summary(orders,inquiries,support){const paid=orders.filter(o=>String(o.payment_status).toLowerCase()==='paid'); const attention=orders.filter(o=>['checkout_created','failed','expired','unpaid'].includes(String(o.payment_status).toLowerCase())); const openQuotes=inquiries.filter(q=>!['won','lost','archived'].includes(String(q.status||'new').toLowerCase())); return '<div class="order-dashboard"><div class="metric-card"><strong>'+orders.length+'</strong><span>Total checkout orders</span></div><div class="metric-card"><strong>'+paid.length+'</strong><span>Paid by Stripe</span></div><div class="metric-card"><strong>'+attention.length+'</strong><span>Need attention</span></div><div class="metric-card"><strong>'+openQuotes.length+'</strong><span>Open quotes</span></div><div class="metric-card"><strong>'+support.length+'</strong><span>Support messages</span></div></div>'}
      function wireOrderFilter(){const q=document.getElementById('orderSearch'); const f=document.getElementById('paymentFilter'); const cards=[...document.querySelectorAll('[data-order-card]')]; const count=document.getElementById('orderVisibleCount'); function apply(){const text=(q?.value||'').trim().toLowerCase(); const status=f?.value||''; let shown=0; cards.forEach(card=>{const ok=(!text||(card.dataset.search||'').includes(text))&&(!status||card.dataset.payment===status); card.hidden=!ok; if(ok)shown+=1}); if(count)count.textContent=shown+' of '+cards.length+' orders shown'} [q,f].forEach(el=>el&&el.addEventListener('input',apply)); apply()}
      async function load(){try{const s=await api('/api/admin/session'); if(!s.authenticated)return login(); const orders=await api('/api/admin/orders'); const inquiries=await api('/api/admin/inquiries'); const support=await api('/api/admin/support'); app.className=''; app.innerHTML='<div class="toolbar" style="margin-bottom:24px"><a class="btn" href="/admin/support">Support desk</a><a class="btn secondary" href="/admin/products">Products</a><a class="btn secondary" href="/admin">Articles</a><a class="btn secondary" href="/shop" target="_blank">Open shop</a></div>'+summary(orders,inquiries,support)+'<section class="section" style="padding:0"><p class="eyebrow">Paid checkout</p><h2>Orders</h2><div class="order-filter"><input id="orderSearch" type="search" placeholder="Search by SKU, buyer, country, session..."><select id="paymentFilter"><option value="">All payment statuses</option><option value="paid">Paid</option><option value="checkout_created">Waiting</option><option value="failed">Failed</option><option value="expired">Expired</option></select></div><p id="orderVisibleCount" class="muted"></p><div class="article-grid">'+(orders.length?orders.map(orderCard).join(''):'<div class="notice">No orders yet. New checkout attempts will appear here after customers click Pay.</div>')+'</div></section><section class="section" style="padding:40px 0 0"><p class="eyebrow">Support inbox</p><h2>Live chat conversations</h2><div class="article-grid">'+(support.length?support.map(supportCard).join(''):'<div class="notice">No support conversations yet.</div>')+'</div></section><section class="section" style="padding:40px 0 0"><p class="eyebrow">Quote requests</p><h2>Inquiries</h2><div class="article-grid">'+(inquiries.length?inquiries.map(inquiryCard).join(''):'<div class="notice">No quote requests yet.</div>')+'</div></section>'; orders.forEach(o=>{const s=document.querySelector('[data-status="'+CSS.escape(o.id)+'"]'); if(s)s.value=o.fulfillment_status||'new'}); inquiries.forEach(q=>{const s=document.querySelector('[data-inquiry-status="'+CSS.escape(q.id)+'"]'); if(s)s.value=q.status||'new'}); wireOrderFilter(); document.querySelectorAll('[data-save-order]').forEach(b=>b.onclick=async()=>{const id=b.dataset.saveOrder; await api('/api/admin/orders/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({fulfillment_status:document.querySelector('[data-status="'+CSS.escape(id)+'"]').value,notes:document.querySelector('[data-notes="'+CSS.escape(id)+'"]').value})}); b.textContent='Saved'}); document.querySelectorAll('[data-save-inquiry]').forEach(b=>b.onclick=async()=>{const id=b.dataset.saveInquiry; await api('/api/admin/inquiries/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({status:document.querySelector('[data-inquiry-status="'+CSS.escape(id)+'"]').value})}); b.textContent='Saved'})}catch(e){app.className='notice';app.textContent=e.message}}
      load();
    </script></main>`;
  return html(shell({ admin: true, title: `${tenant.lang === "zh-CN" ? "订单后台" : "Orders"} | ${tenant.name}`, description: `${tenant.name} order and quote admin.`, path: "/admin/orders", content, tenant }), { cache: "no-store" });
}

function adminSupportPage(tenant = TENANTS.toumyou) {
  const content = `<main class="admin-wrap">${adminHeader(tenant, "support")}
    <div id="app" class="notice">Loading...</div>
    <script>
      const app=document.getElementById('app');
      let conversations=[],activeId='';
      const esc=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      const dt=v=>v?new Date(Number(v)*1000).toLocaleString():'-';
      async function api(url,options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options});if(!r.ok)throw new Error(await r.text());return r.json()}
      function login(){app.className='notice';app.innerHTML='<label>Password</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">Log in</button><a class="btn secondary" href="/admin/orders">Orders</a></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function lastMessage(c){return (c.messages||[]).slice(-1)[0]||{}}
      function threadButton(c){const last=lastMessage(c);const unread=last.sender==='customer'?' · needs reply':'';return '<button class="support-thread '+(c.id===activeId?'active':'')+'" data-thread="'+esc(c.id)+'"><span><b>'+esc(c.name||'Website visitor')+'</b><small>'+esc(c.email||'No email')+unread+'</small></span><em>'+esc(dt(c.updated_at||c.created_at))+'</em><p>'+esc(last.message||'').slice(0,120)+'</p></button>'}
      function bubble(m){return '<div class="desk-bubble '+esc(m.sender==='agent'?'agent':'customer')+'"><strong>'+esc(m.sender==='agent'?'Toumyou':'Customer')+'</strong><p>'+esc(m.message||'').replace(/\\n/g,'<br>')+'</p><small>'+esc(dt(m.created_at))+'</small></div>'}
      function render(){if(!conversations.length){app.className='notice';app.innerHTML='<div class="toolbar"><a class="btn secondary" href="/admin/orders">Orders</a><a class="btn secondary" href="/shop" target="_blank">Open shop</a></div>No support conversations yet.';return}if(!activeId||!conversations.some(c=>c.id===activeId))activeId=conversations[0].id;const active=conversations.find(c=>c.id===activeId);app.className='support-desk';app.innerHTML='<aside><div class="toolbar"><a class="btn secondary" href="/admin/orders">Orders</a><a class="btn secondary" href="/shop" target="_blank">Shop</a></div><input id="supportSearch" type="search" placeholder="Search customer, email, message"><div class="support-thread-list">'+conversations.map(threadButton).join('')+'</div></aside><section><div class="support-conversation-head"><div><p class="eyebrow">Conversation</p><h2>'+esc(active.name||'Website visitor')+'</h2><p class="muted">'+esc(active.email||'')+' · '+esc(active.company||'')+'</p><p class="muted"><a class="text-link" href="'+esc(active.page_url||'/')+'" target="_blank">Open customer page</a> · '+esc(active.id)+'</p></div><a class="btn secondary" href="mailto:'+encodeURIComponent(active.email||'')+'">Email</a></div><div class="desk-feed" id="deskFeed">'+(active.messages||[]).map(bubble).join('')+'</div><form method="post" action="/api/admin/support/'+encodeURIComponent(active.id)+'/reply-form"><label>Reply to customer page</label><textarea id="replyBox" name="message" required minlength="2" placeholder="Write a clear reply. The customer will see it in their website chat window."></textarea><div class="toolbar"><button class="btn" type="submit">Send reply</button><span id="replyStatus" class="status">This sends directly to the website chat.</span></div></form></section>';document.querySelectorAll('[data-thread]').forEach(b=>b.onclick=()=>{activeId=b.dataset.thread;render()});const feed=document.getElementById('deskFeed');if(feed)feed.scrollTop=feed.scrollHeight;const search=document.getElementById('supportSearch');if(search)search.oninput=()=>{const q=search.value.trim().toLowerCase();document.querySelectorAll('[data-thread]').forEach(btn=>{btn.hidden=q&&!btn.textContent.toLowerCase().includes(q)})}}
      async function load(){try{const s=await api('/api/admin/session');if(!s.authenticated)return login();conversations=await api('/api/admin/support');render()}catch(e){app.className='notice';app.textContent=e.message}}
      load();setInterval(async()=>{const box=document.getElementById('replyBox');if(app.className==='support-desk'&&!(box&&(document.activeElement===box||box.value.trim()))){const prev=activeId;conversations=await api('/api/admin/support');activeId=prev;render()}},5000);
    </script></main>`;
  return html(shell({ admin: true, title: `${tenant.lang === "zh-CN" ? "客服后台" : "Support desk"} | ${tenant.name}`, description: `${tenant.name} live chat support desk.`, path: "/admin/support", content, tenant }), { cache: "no-store" });
}

async function readBody(request) {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) return request.json().catch(() => ({}));
  if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    return Object.fromEntries([...form.entries()].map(([k, v]) => [k, String(v)]));
  }
  return {};
}

async function stripeCheckout(request, env) {
  const lang = requestLang(request);
  const stripeKey = env.STRIPE_RESTRICTED_KEY || env.STRIPE_SECRET_KEY;
  if (!stripeKey) return checkoutUnavailablePage(lang);
  const body = await readBody(request);
  const customer = await currentCustomer(request, env);
  const productId = body.product_id || body.productId;
  const requestedQuantity = Math.min(999, Math.max(1, Number.parseInt(body.quantity || "1", 10) || 1));
  const product = await checkoutProductFromId(env, lang, productId);
  if (!product || product.status !== "published" || !product.allow_checkout || product.price_cents <= 0) {
    return json({ error: "Product is not available for checkout" }, { status: 400 });
  }
  const minQty = Math.max(1, Number.parseInt(product.moq || 1, 10) || 1);
  const inventory = Math.max(0, Number.parseInt(product.inventory || 0, 10) || 0);
  if (requestedQuantity < minQty) return json({ error: `Minimum order quantity is ${minQty}` }, { status: 400 });
  if (inventory > 0 && requestedQuantity > inventory) return json({ error: `Only ${inventory} units are available for immediate checkout` }, { status: 400 });
  const quantity = requestedQuantity;
  await upsertProductSnapshot(env, product).catch(() => {});
  await ensureCommerce(env);
  const orderId = crypto.randomUUID();
  const now = Math.floor(Date.now() / 1000);
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${absUrl(lang, "/shop/success")}?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", absUrl(lang, `/shop/products/${encodeURIComponent(product.slug)}`));
  params.set("client_reference_id", product.id);
  params.set("integration_identifier", "toumyou_shop_mqzjprla");
  params.set("locale", LANG_META[lang].stripe);
  params.set("phone_number_collection[enabled]", "true");
  if (Number(product.weight_grams || 0) > 0) addShippingParams(params, env, String(product.currency || "JPY").toLowerCase());
  params.set("line_items[0][quantity]", String(quantity));
  params.set("line_items[0][price_data][currency]", String(product.currency || "USD").toLowerCase());
  params.set("line_items[0][price_data][unit_amount]", String(product.price_cents));
  params.set("line_items[0][price_data][product_data][name]", product.name);
  params.set("line_items[0][price_data][product_data][description]", product.excerpt || product.description || product.sku || product.slug);
  if (product.image_url) params.set("line_items[0][price_data][product_data][images][0]", product.image_url);
  params.set("metadata[product_id]", product.id);
  params.set("metadata[product_slug]", product.slug);
  params.set("metadata[order_id]", orderId);
  params.set("metadata[sku]", product.sku || "");
  params.set("metadata[order_type]", "single");
  if (customer?.id) params.set("metadata[customer_id]", customer.id);
  if (customer?.email) params.set("customer_email", customer.email);
  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      authorization: `Bearer ${stripeKey}`,
      "content-type": "application/x-www-form-urlencoded",
      "stripe-version": "2026-06-24.dahlia",
    },
    body: params,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.url) return json({ error: "Stripe checkout failed", details: data.error?.message || "Unknown error" }, { status: 502 });
  if (env.DB) {
    await env.DB.prepare("INSERT INTO orders (id,stripe_session_id,product_id,product_slug,product_name,sku,quantity,amount_total,currency,payment_status,fulfillment_status,customer_id,customer_email,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(orderId, data.id || "", product.id, product.slug, product.name, product.sku || "", quantity, product.price_cents * quantity, product.currency, "checkout_created", "new", customer?.id || "", customer?.email || "", now, now).run()
      .catch(() => {});
  }
  return Response.redirect(data.url, 303);
}

async function stripeCartCheckout(request, env) {
  const lang = requestLang(request);
  const stripeKey = env.STRIPE_RESTRICTED_KEY || env.STRIPE_SECRET_KEY;
  if (!stripeKey) return checkoutUnavailablePage(lang);
  const customer = await currentCustomer(request, env);
  if (!customer) return Response.redirect(`${absUrl(lang, "/login")}?next=${encodeURIComponent(lp(lang, "/cart"))}`, 303);
  const items = (await listCart(env, customer.id))
    .map((item) => ({ ...publicProduct(item, lang), quantity: item.quantity, cart_id: item.cart_id }))
    .filter((item) => item.status === "published" && item.allow_checkout && item.price_cents > 0);
  if (!items.length) return Response.redirect(absUrl(lang, "/cart"), 303);
  const orderId = crypto.randomUUID();
  const now = Math.floor(Date.now() / 1000);
  const currency = String(items[0].currency || "JPY").toUpperCase();
  if (items.some((item) => String(item.currency || "JPY").toUpperCase() !== currency)) return json({ error: "Cart checkout requires one currency per order" }, { status: 400 });
  const subtotal = items.reduce((sum, item) => sum + Number(item.price_cents || 0) * Number(item.quantity || 1), 0);
  const totalQty = items.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${absUrl(lang, "/shop/success")}?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", absUrl(lang, "/cart"));
  params.set("client_reference_id", customer.id);
  params.set("customer_email", customer.email || "");
  params.set("integration_identifier", "toumyou_cart_mqzjprla");
  params.set("locale", LANG_META[lang].stripe);
  params.set("phone_number_collection[enabled]", "true");
  if (items.some((item) => Number(item.weight_grams || 0) > 0)) addShippingParams(params, env, currency.toLowerCase());
  const checkoutItems = items;
  checkoutItems.forEach((item, index) => {
    params.set(`line_items[${index}][quantity]`, String(Math.max(1, Number(item.quantity || 1))));
    params.set(`line_items[${index}][price_data][currency]`, String(item.currency || "JPY").toLowerCase());
    params.set(`line_items[${index}][price_data][unit_amount]`, String(item.price_cents));
    params.set(`line_items[${index}][price_data][product_data][name]`, item.name);
    params.set(`line_items[${index}][price_data][product_data][description]`, item.sku || item.slug);
    if (item.image_url) params.set(`line_items[${index}][price_data][product_data][images][0]`, item.image_url);
  });
  params.set("metadata[order_id]", orderId);
  params.set("metadata[order_type]", "cart");
  params.set("metadata[customer_id]", customer.id);
  params.set("metadata[item_count]", String(items.length));
  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { authorization: `Bearer ${stripeKey}`, "content-type": "application/x-www-form-urlencoded", "stripe-version": "2026-06-24.dahlia" },
    body: params,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.url) return json({ error: "Stripe checkout failed", details: data.error?.message || "Unknown error" }, { status: 502 });
  await env.DB.prepare("INSERT INTO orders (id,stripe_session_id,product_id,product_slug,product_name,sku,quantity,amount_total,currency,payment_status,fulfillment_status,customer_id,customer_email,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(orderId, data.id || "", "cart", "cart", `Cart checkout (${items.length} items)`, "Multiple SKUs", totalQty, subtotal, currency, "checkout_created", "new", customer.id, customer.email || "", now, now).run();
  return Response.redirect(data.url, 303);
}

function timingSafeEqualHex(a = "", b = "") {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i += 1) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}

async function verifyStripeSignature(payload, header = "", secret = "") {
  if (!payload || !header || !secret) return false;
  const parts = Object.fromEntries(header.split(",").map((part) => {
    const [key, ...rest] = part.split("=");
    return [key, rest.join("=")];
  }));
  const timestamp = parts.t;
  const signature = parts.v1;
  if (!timestamp || !signature) return false;
  const signedPayload = `${timestamp}.${payload}`;
  const expected = await hmac(secret, signedPayload);
  return timingSafeEqualHex(expected, signature);
}

async function stripeWebhook(request, env) {
  if (!env.STRIPE_WEBHOOK_SECRET) return json({ error: "Webhook signing secret is not configured" }, { status: 503 });
  const payload = await request.text();
  const signature = request.headers.get("stripe-signature") || "";
  if (!(await verifyStripeSignature(payload, signature, env.STRIPE_WEBHOOK_SECRET))) {
    return json({ error: "Invalid Stripe signature" }, { status: 400 });
  }
  const event = JSON.parse(payload);
  await ensureCommerce(env);
  const now = Math.floor(Date.now() / 1000);
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data?.object || {};
    const orderId = session.metadata?.order_id || "";
    const customer = session.customer_details || {};
    const shipping = session.shipping_details || {};
    const shippingAddress = shipping.address ? formatAddress(shipping.address) : "";
    const updateSql = orderId
      ? "UPDATE orders SET stripe_session_id=?,amount_total=?,currency=?,payment_status=?,customer_email=?,customer_name=?,customer_phone=?,shipping_name=?,shipping_address=?,shipping_country=?,stripe_payment_intent=?,raw_event=?,updated_at=? WHERE id=?"
      : "UPDATE orders SET amount_total=?,currency=?,payment_status=?,customer_email=?,customer_name=?,customer_phone=?,shipping_name=?,shipping_address=?,shipping_country=?,stripe_payment_intent=?,raw_event=?,updated_at=? WHERE stripe_session_id=?";
    const result = orderId
      ? await env.DB.prepare(updateSql).bind(session.id || "", session.amount_total || 0, String(session.currency || "").toUpperCase(), session.payment_status || "paid", customer.email || "", customer.name || "", customer.phone || "", shipping.name || "", shippingAddress, shipping.address?.country || "", session.payment_intent || "", payload.slice(0, 12000), now, orderId).run()
      : await env.DB.prepare(updateSql).bind(session.amount_total || 0, String(session.currency || "").toUpperCase(), session.payment_status || "paid", customer.email || "", customer.name || "", customer.phone || "", shipping.name || "", shippingAddress, shipping.address?.country || "", session.payment_intent || "", payload.slice(0, 12000), now, session.id || "").run();
    if (!result.meta?.changes && session.id) {
      const fallbackId = orderId || crypto.randomUUID();
      await env.DB.prepare("INSERT OR IGNORE INTO orders (id,stripe_session_id,product_id,product_slug,product_name,sku,quantity,amount_total,currency,payment_status,fulfillment_status,customer_email,customer_name,customer_phone,shipping_name,shipping_address,shipping_country,stripe_payment_intent,raw_event,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(fallbackId, session.id, session.metadata?.product_id || "", session.metadata?.product_slug || "", session.metadata?.product_slug || "Stripe order", session.metadata?.sku || "", 1, session.amount_total || 0, String(session.currency || "JPY").toUpperCase(), session.payment_status || "paid", "new", customer.email || "", customer.name || "", customer.phone || "", shipping.name || "", shippingAddress, shipping.address?.country || "", session.payment_intent || "", payload.slice(0, 12000), now, now).run();
    }
    if (session.payment_status === "paid") {
      const paidOrder = orderId
        ? await env.DB.prepare("SELECT product_id,quantity FROM orders WHERE id=?").bind(orderId).first()
        : await env.DB.prepare("SELECT product_id,quantity FROM orders WHERE stripe_session_id=?").bind(session.id || "").first();
      const productId = paidOrder?.product_id || session.metadata?.product_id || "";
      const paidQuantity = Math.max(1, Number.parseInt(paidOrder?.quantity || "1", 10) || 1);
      if (productId) {
        await env.DB.prepare("UPDATE products SET inventory=MAX(inventory-?,0),updated_at=? WHERE id=? AND inventory>0")
          .bind(paidQuantity, now, productId).run().catch(() => {});
      }
      if (session.metadata?.order_type === "cart" && session.metadata?.customer_id) {
        await env.DB.prepare("DELETE FROM cart_items WHERE customer_id=?").bind(session.metadata.customer_id).run().catch(() => {});
      }
    }
  }
  if (event.type === "checkout.session.async_payment_failed" || event.type === "checkout.session.expired") {
    const session = event.data?.object || {};
    const orderId = session.metadata?.order_id || "";
    const status = event.type === "checkout.session.expired" ? "expired" : "failed";
    const paymentIntent = typeof session.payment_intent === "string" ? session.payment_intent : (session.payment_intent?.id || "");
    const result = orderId
      ? await env.DB.prepare("UPDATE orders SET stripe_session_id=?,payment_status=?,stripe_payment_intent=?,raw_event=?,updated_at=? WHERE id=?")
        .bind(session.id || "", status, paymentIntent, payload.slice(0, 12000), now, orderId).run()
      : await env.DB.prepare("UPDATE orders SET payment_status=?,stripe_payment_intent=?,raw_event=?,updated_at=? WHERE stripe_session_id=?")
        .bind(status, paymentIntent, payload.slice(0, 12000), now, session.id || "").run();
    if (!result.meta?.changes && session.id) {
      const fallbackId = orderId || crypto.randomUUID();
      await env.DB.prepare("INSERT OR IGNORE INTO orders (id,stripe_session_id,product_id,product_slug,product_name,sku,quantity,amount_total,currency,payment_status,fulfillment_status,stripe_payment_intent,raw_event,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(fallbackId, session.id, session.metadata?.product_id || "", session.metadata?.product_slug || "", session.metadata?.product_slug || "Stripe order", session.metadata?.sku || "", 1, session.amount_total || 0, String(session.currency || "JPY").toUpperCase(), status, "new", paymentIntent, payload.slice(0, 12000), now, now).run();
    }
  }
  return json({ received: true });
}

async function quoteRequest(request, env) {
  const body = await readBody(request);
  const email = String(body.email || "").trim();
  if (!email || !email.includes("@") || email.length > 254) return json({ error: "Valid email is required" }, { status: 400 });
  if (String(body.website || "").trim()) return json({ ok: true });
  await ensureCommerce(env);
  const lang = normalizeLang(body.lang) || requestLang(request);
  const product = body.product_id ? await checkoutProductFromId(env, lang, String(body.product_id)) : null;
  const now = Math.floor(Date.now() / 1000);
  const id = crypto.randomUUID();
  const field = (value, max = 4000) => String(value || "").trim().slice(0, max);
  await env.DB.prepare("INSERT INTO inquiries (id,product_id,product_slug,product_name,name,email,company,country,quantity,specs,message,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, product?.id || field(body.product_id, 120), product?.slug || "", product?.name || "", field(body.name, 200), email, field(body.company, 200), field(body.country, 120), field(body.quantity, 500), field(body.specs), field(body.message), "new", now, now).run();
  const pageUrl = supportPageUrl(request, body.page_url || (product?.slug ? lp(lang, `/shop/products/${product.slug}`) : lp(lang, "/contact")));
  await forwardSupportMessage(env, {
    page_url: pageUrl,
    name: field(body.name, 200),
    email,
    company: field(body.company, 200),
    message: [
      product?.name ? `Inquiry about: ${product.name}` : "General inquiry",
      `Language: ${lang}`,
      body.quantity ? `Budget / timing: ${field(body.quantity, 500)}` : "",
      body.country ? `Country: ${field(body.country, 120)}` : "",
      body.specs ? `Current site / system: ${field(body.specs, 1500)}` : "",
      body.message ? `Message: ${field(body.message, 1800)}` : "",
    ].filter(Boolean).join("\n"),
  });
  return json({ ok: true, id });
}

async function supportRequest(request, env) {
  const body = await readBody(request);
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();
  if (message.length < 3) return json({ error: "Message is required" }, { status: 400 });
  await ensureCommerce(env);
  const requestedConversation = String(body.conversation_id || "").trim();
  const existing = requestedConversation ? await getSupportConversation(env, requestedConversation) : null;
  if (!existing && (!email || !email.includes("@"))) return json({ error: "Valid email is required" }, { status: 400 });
  const now = Math.floor(Date.now() / 1000);
  const id = crypto.randomUUID();
  const conversationId = existing?.id || requestedConversation || id;
  const payload = {
    page_url: supportPageUrl(request, body.page_url),
    conversation_id: conversationId,
    name: String(body.name || "").trim(),
    email: email || existing?.email || "",
    company: String(body.company || "").trim(),
    message,
  };
  const forwarded = await forwardSupportMessage(env, payload);
  await env.DB.prepare("INSERT INTO support_messages (id,conversation_id,sender,page_url,name,email,company,message,status,forwarded_discord,forwarded_telegram,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, conversationId, "customer", payload.page_url, payload.name || existing?.name || "", payload.email, payload.company || existing?.company || "", payload.message, "open", forwarded.discord ? 1 : 0, 0, now, now).run();
  return json({ ok: true, id, conversation_id: conversationId, forwarded, ...(await getSupportConversation(env, conversationId)) });
}

async function supportConversationRequest(env, conversationId) {
  const conversation = await getSupportConversation(env, conversationId);
  if (!conversation) return json({ error: "Conversation not found" }, { status: 404 });
  return json(conversation, { cache: "no-store" });
}

async function adminSupportReply(request, env, conversationId) {
  const tenant = tenantFromRequest(request);
  const body = await readBody(request);
  const message = String(body.message || "").trim();
  if (message.length < 2) return json({ error: "Reply is required" }, { status: 400 });
  const existing = await getSupportConversation(env, conversationId);
  if (!existing) return json({ error: "Conversation not found" }, { status: 404 });
  const now = Math.floor(Date.now() / 1000);
  const id = crypto.randomUUID();
  await env.DB.prepare("INSERT INTO support_messages (id,conversation_id,sender,page_url,name,email,company,message,status,forwarded_discord,forwarded_telegram,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, conversationId, "agent", existing.page_url || tenant.url, existing.name || "", existing.email || "", existing.company || "", message, "open", 0, 0, now, now).run();
  return json({ ok: true, ...(await getSupportConversation(env, conversationId)) });
}

async function adminSupportReplyForm(request, env, conversationId) {
  const tenant = tenantFromRequest(request);
  const body = await readBody(request);
  const message = String(body.message || "").trim();
  if (message.length < 2) return redirect(`${tenant.url}/admin/support?error=empty`, 303);
  const existing = await getSupportConversation(env, conversationId);
  if (!existing) return redirect(`${tenant.url}/admin/support?error=missing`, 303);
  const now = Math.floor(Date.now() / 1000);
  const id = crypto.randomUUID();
  await env.DB.prepare("INSERT INTO support_messages (id,conversation_id,sender,page_url,name,email,company,message,status,forwarded_discord,forwarded_telegram,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, conversationId, "agent", existing.page_url || tenant.url, existing.name || "", existing.email || "", existing.company || "", message, "open", 0, 0, now, now).run();
  return redirect(`${tenant.url}/admin/support?sent=1`, 303);
}


function addShippingParams(params, env, currency) {
  const standardShipping = Math.max(0, Number.parseInt(env.SHIPPING_STANDARD_CENTS || "2500", 10) || 2500);
  const expressShipping = Math.max(0, Number.parseInt(env.SHIPPING_EXPRESS_CENTS || "6500", 10) || 6500);
  ["JP", "US", "CA", "GB", "AU", "DE", "FR", "SG", "CN", "HK", "TW"].forEach((country, index) => params.set(`shipping_address_collection[allowed_countries][${index}]`, country));
  params.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  params.set("shipping_options[0][shipping_rate_data][display_name]", "Standard international shipping");
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(standardShipping));
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", currency);
  params.set("shipping_options[0][shipping_rate_data][delivery_estimate][minimum][unit]", "business_day");
  params.set("shipping_options[0][shipping_rate_data][delivery_estimate][minimum][value]", "7");
  params.set("shipping_options[0][shipping_rate_data][delivery_estimate][maximum][unit]", "business_day");
  params.set("shipping_options[0][shipping_rate_data][delivery_estimate][maximum][value]", "14");
  params.set("shipping_options[1][shipping_rate_data][type]", "fixed_amount");
  params.set("shipping_options[1][shipping_rate_data][display_name]", "Express international shipping");
  params.set("shipping_options[1][shipping_rate_data][fixed_amount][amount]", String(expressShipping));
  params.set("shipping_options[1][shipping_rate_data][fixed_amount][currency]", currency);
  params.set("shipping_options[1][shipping_rate_data][delivery_estimate][minimum][unit]", "business_day");
  params.set("shipping_options[1][shipping_rate_data][delivery_estimate][minimum][value]", "3");
  params.set("shipping_options[1][shipping_rate_data][delivery_estimate][maximum][unit]", "business_day");
  params.set("shipping_options[1][shipping_rate_data][delivery_estimate][maximum][value]", "7");
}

async function handleApi(request, env, pathname) {
  const tenant = tenantFromRequest(request);
  const lang = requestLang(request);
  const safeNext = (value) => {
    const text = String(value || "");
    return text.startsWith("/") && !text.startsWith("//") && !text.startsWith("/\\") ? text : lp(lang, "/account");
  };
  if (pathname === "/api/auth/google/start") {
    if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) return json({ error: "Google login is not configured" }, { status: 503 });
    const url = new URL(request.url);
    const state = randomToken(24);
    const next = safeNext(url.searchParams.get("next") || lp(lang, "/account"));
    const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    auth.searchParams.set("client_id", env.GOOGLE_CLIENT_ID);
    auth.searchParams.set("redirect_uri", `${tenant.url}/api/auth/google/callback`);
    auth.searchParams.set("response_type", "code");
    auth.searchParams.set("scope", "openid profile email");
    auth.searchParams.set("state", `${state}:${next}`);
    auth.searchParams.set("prompt", "select_account");
    return redirect(auth.toString(), 302, { "set-cookie": `toumyou_oauth_state=${encodeURIComponent(state)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600` });
  }
  if (pathname === "/api/auth/google/callback") {
    const url = new URL(request.url);
    const stateParam = url.searchParams.get("state") || "";
    const separator = stateParam.indexOf(":");
    const state = separator >= 0 ? stateParam.slice(0, separator) : stateParam;
    const next = separator >= 0 ? stateParam.slice(separator + 1) : lp(lang, "/account");
    if (!state || state !== cookieValue(request, "toumyou_oauth_state")) return loginFailedPage(lang);
    const code = url.searchParams.get("code") || "";
    if (!code) return loginFailedPage(lang);
    const body = new URLSearchParams();
    body.set("code", code);
    body.set("client_id", env.GOOGLE_CLIENT_ID || "");
    body.set("client_secret", env.GOOGLE_CLIENT_SECRET || "");
    body.set("redirect_uri", `${tenant.url}/api/auth/google/callback`);
    body.set("grant_type", "authorization_code");
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body });
    const token = await tokenRes.json().catch(() => ({}));
    if (!tokenRes.ok || !token.access_token) return loginFailedPage(lang);
    const profileRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { authorization: `Bearer ${token.access_token}` } });
    const profile = await profileRes.json().catch(() => ({}));
    if (!profileRes.ok || !profile.email || profile.email_verified === false) return loginFailedPage(lang);
    const customer = await upsertCustomer(env, profile);
    const session = await issueCustomerSession(env, customer.id);
    const headers = new Headers({ location: `${tenant.url}${safeNext(next)}` });
    headers.append("set-cookie", customerCookie(session));
    headers.append("set-cookie", "toumyou_oauth_state=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0");
    return new Response(null, { status: 302, headers });
  }
  if (pathname === "/api/auth/logout") {
    return redirect(absUrl(lang, "/"), 302, { "set-cookie": "toumyou_customer=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0" });
  }
  if (pathname === "/api/customer/session") {
    const customer = await currentCustomer(request, env);
    return json({ authenticated: Boolean(customer), customer: customer ? { email: customer.email, name: customer.name, picture: customer.picture } : null });
  }
  if (pathname === "/api/cart" && request.method === "GET") {
    const customer = await currentCustomer(request, env);
    if (!customer) return json({ error: "Login required" }, { status: 401 });
    return json(await listCart(env, customer.id));
  }
  if (pathname === "/api/cart/add" && request.method === "POST") {
    const customer = await currentCustomer(request, env);
    if (!customer) return Response.redirect(`${absUrl(lang, "/login")}?next=${encodeURIComponent(lp(lang, "/cart"))}`, 303);
    const body = await readBody(request);
    const product = await checkoutProductFromId(env, lang, body.product_id || body.productId);
    if (!product || product.status !== "published" || !product.allow_checkout || product.price_cents <= 0) return json({ error: "Product is not available for cart checkout" }, { status: 400 });
    await upsertProductSnapshot(env, product).catch(() => {});
    const qty = Math.max(Math.max(1, Number(product.moq || 1)), Math.min(999, Number.parseInt(body.quantity || "1", 10) || 1));
    const now = Math.floor(Date.now() / 1000);
    await ensureCommerce(env);
    await env.DB.prepare("INSERT INTO cart_items (id,customer_id,product_id,quantity,created_at,updated_at) VALUES (?,?,?,?,?,?) ON CONFLICT(customer_id,product_id) DO UPDATE SET quantity=quantity+excluded.quantity,updated_at=excluded.updated_at")
      .bind(crypto.randomUUID(), customer.id, product.id, qty, now, now).run();
    return Response.redirect(absUrl(lang, "/cart"), 303);
  }
  if (pathname === "/api/cart/update" && request.method === "POST") {
    const customer = await currentCustomer(request, env);
    if (!customer) return Response.redirect(`${absUrl(lang, "/login")}?next=${encodeURIComponent(lp(lang, "/cart"))}`, 303);
    const body = await readBody(request);
    const qty = Math.max(1, Math.min(999, Number.parseInt(body.quantity || "1", 10) || 1));
    await env.DB.prepare("UPDATE cart_items SET quantity=?,updated_at=? WHERE id=? AND customer_id=?").bind(qty, Math.floor(Date.now() / 1000), body.cart_id || "", customer.id).run();
    return Response.redirect(absUrl(lang, "/cart"), 303);
  }
  if (pathname === "/api/cart/remove" && request.method === "POST") {
    const customer = await currentCustomer(request, env);
    if (!customer) return Response.redirect(`${absUrl(lang, "/login")}?next=${encodeURIComponent(lp(lang, "/cart"))}`, 303);
    const body = await readBody(request);
    await env.DB.prepare("DELETE FROM cart_items WHERE id=? AND customer_id=?").bind(body.cart_id || "", customer.id).run();
    return Response.redirect(absUrl(lang, "/cart"), 303);
  }
  if (pathname === "/api/account/orders") {
    const customer = await currentCustomer(request, env);
    if (!customer) return json({ error: "Login required" }, { status: 401 });
    return json(await listCustomerOrders(env, customer));
  }
  if (pathname === "/api/checkout/cart" && request.method === "POST") return stripeCartCheckout(request, env);
  if (pathname === "/api/checkout" && request.method === "POST") return stripeCheckout(request, env);
  if (pathname === "/api/stripe/webhook" && request.method === "POST") return stripeWebhook(request, env);
  if (pathname === "/api/quote" && request.method === "POST") return quoteRequest(request, env);
  if (pathname === "/api/support" && request.method === "POST") return supportRequest(request, env);
  const publicSupportMatch = pathname.match(/^\/api\/support\/([^/]+)$/);
  if (publicSupportMatch && request.method === "GET") return supportConversationRequest(env, decodeURIComponent(publicSupportMatch[1]));
  if (pathname === "/api/admin/login" && request.method === "POST") {
    const body = await request.json().catch(() => ({}));
    const supplied = String(body.password || "");
    const passwordOk = Boolean(env.ADMIN_PASSWORD) && env.ADMIN_SESSION_SECRET
      ? timingSafeEqualHex(await hmac(env.ADMIN_SESSION_SECRET, supplied), await hmac(env.ADMIN_SESSION_SECRET, env.ADMIN_PASSWORD))
      : false;
    if (!passwordOk) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return json({ error: "Invalid password" }, { status: 401 });
    }
    const token = await issueSession(env);
    return json({ ok: true }, { headers: { "set-cookie": `toumyou_admin=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800` } });
  }
  if (pathname === "/api/admin/session") return json({ authenticated: await isAuthed(request, env) });
  if (!(await isAuthed(request, env))) return json({ error: "Unauthorized" }, { status: 401 });
  if (pathname === "/api/admin/posts" && request.method === "GET") return json(await listAll(env));
  if (pathname === "/api/admin/products" && request.method === "GET") return json(await listProducts(env, { admin: true }));
  if (pathname === "/api/admin/orders" && request.method === "GET") return json(await listOrders(env));
  if (pathname === "/api/admin/customers" && request.method === "GET") return json(await listCustomers(env));
  if (pathname === "/api/admin/settings" && request.method === "GET") return json(await getSiteSettings(env, tenant));
  if (pathname === "/api/admin/settings" && (request.method === "PUT" || request.method === "PATCH")) return json(await saveSiteSettings(env, await request.json().catch(() => ({}))));
  if (pathname === "/api/admin/inquiries" && request.method === "GET") return json(await listInquiries(env));
  if (pathname === "/api/admin/support" && request.method === "GET") return json(await listSupportMessages(env));
  const supportReplyFormMatch = pathname.match(/^\/api\/admin\/support\/([^/]+)\/reply-form$/);
  if (supportReplyFormMatch && request.method === "POST") return adminSupportReplyForm(request, env, decodeURIComponent(supportReplyFormMatch[1]));
  const supportReplyMatch = pathname.match(/^\/api\/admin\/support\/([^/]+)\/reply$/);
  if (supportReplyMatch && request.method === "POST") return adminSupportReply(request, env, decodeURIComponent(supportReplyMatch[1]));
  if (pathname === "/api/admin/upload" && request.method === "POST") return uploadMedia(request, env);
  if (pathname === "/api/admin/media" && request.method === "GET") {
    const url = new URL(request.url);
    return listMedia(env, url.searchParams.get("cursor") || "");
  }
  const mediaMatch = pathname.match(/^\/api\/admin\/media\/(.+)$/);
  if (mediaMatch && request.method === "DELETE") return deleteMedia(env, decodeURIComponent(mediaMatch[1]));
  if (pathname === "/api/admin/products" && request.method === "POST") {
    const raw = await request.json();
    const now = Math.floor(Date.now() / 1000);
    const id = crypto.randomUUID();
    const p = normalizeProduct(raw, id);
    await ensureCommerce(env);
    await env.DB.prepare("INSERT INTO products (id,slug,name,sku,excerpt,description,category,material,size,image_url,image_urls,specs,package_info,lead_time,shipping_note,moq,weight_grams,price_cents,currency,inventory,status,allow_checkout,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(id, p.slug, p.name, p.sku, p.excerpt, p.description, p.category, p.material, p.size, p.image_url, p.image_urls, p.specs, p.package_info, p.lead_time, p.shipping_note, p.moq, p.weight_grams, p.price_cents, p.currency, p.inventory, p.status, p.allow_checkout, now, now).run();
    return json({ ok: true, id, slug: p.slug });
  }
  const productMatch = pathname.match(/^\/api\/admin\/products\/([^/]+)$/);
  if (productMatch && request.method === "PUT") {
    const existing = await getProduct(env, productMatch[1]);
    if (!existing) return json({ error: "Product not found" }, { status: 404 });
    const p = normalizeProduct(await request.json(), existing.id);
    const now = Math.floor(Date.now() / 1000);
    await env.DB.prepare("UPDATE products SET slug=?,name=?,sku=?,excerpt=?,description=?,category=?,material=?,size=?,image_url=?,image_urls=?,specs=?,package_info=?,lead_time=?,shipping_note=?,moq=?,weight_grams=?,price_cents=?,currency=?,inventory=?,status=?,allow_checkout=?,updated_at=? WHERE id=?")
      .bind(p.slug, p.name, p.sku, p.excerpt, p.description, p.category, p.material, p.size, p.image_url, p.image_urls, p.specs, p.package_info, p.lead_time, p.shipping_note, p.moq, p.weight_grams, p.price_cents, p.currency, p.inventory, p.status, p.allow_checkout, now, existing.id).run();
    return json({ ok: true, slug: p.slug });
  }
  if (productMatch && request.method === "DELETE") {
    await ensureCommerce(env);
    await env.DB.prepare("DELETE FROM products WHERE id=?").bind(productMatch[1]).run();
    return json({ ok: true });
  }
  const orderMatch = pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
  if (orderMatch && (request.method === "PATCH" || request.method === "PUT")) {
    await ensureCommerce(env);
    const body = await request.json().catch(() => ({}));
    const now = Math.floor(Date.now() / 1000);
    const status = String(body.fulfillment_status || "new").trim().slice(0, 40) || "new";
    const notes = String(body.notes || "").slice(0, 4000);
    await env.DB.prepare("UPDATE orders SET fulfillment_status=?,notes=?,updated_at=? WHERE id=?")
      .bind(status, notes, now, decodeURIComponent(orderMatch[1])).run();
    return json({ ok: true });
  }
  const inquiryMatch = pathname.match(/^\/api\/admin\/inquiries\/([^/]+)$/);
  if (inquiryMatch && (request.method === "PATCH" || request.method === "PUT")) {
    await ensureCommerce(env);
    const body = await request.json().catch(() => ({}));
    const now = Math.floor(Date.now() / 1000);
    const status = String(body.status || "new").trim().slice(0, 40) || "new";
    await env.DB.prepare("UPDATE inquiries SET status=?,updated_at=? WHERE id=?")
      .bind(status, now, decodeURIComponent(inquiryMatch[1])).run();
    return json({ ok: true });
  }
  if (pathname === "/api/admin/posts" && request.method === "POST") {
    await ensureContent(env);
    const p = await request.json();
    const now = Math.floor(Date.now() / 1000);
    const id = crypto.randomUUID();
    const slug = slugify(p.slug || p.title || id);
    const publishedAt = p.status === "published" ? parsePublishDate(p.published_at, now) : null;
    await env.DB.prepare("INSERT INTO posts (id,slug,title,excerpt,body,category,status,cover_image,seo_title,seo_description,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(id, slug, p.title || "Untitled", p.excerpt || "", p.body || "", p.category || "Insights", p.status || "draft", p.cover_image || "", p.seo_title || "", p.seo_description || "", publishedAt, now, now).run();
    return json({ ok: true, id, slug });
  }
  const match = pathname.match(/^\/api\/admin\/posts\/([^/]+)$/);
  if (match && request.method === "PUT") {
    await ensureContent(env);
    const p = await request.json();
    const now = Math.floor(Date.now() / 1000);
    const existing = await env.DB.prepare("SELECT published_at FROM posts WHERE id=?").bind(match[1]).first();
    const publishedAt = p.status === "published" ? parsePublishDate(p.published_at, existing?.published_at || now) : null;
    await env.DB.prepare("UPDATE posts SET slug=?,title=?,excerpt=?,body=?,category=?,status=?,cover_image=?,seo_title=?,seo_description=?,published_at=?,updated_at=? WHERE id=?")
      .bind(slugify(p.slug || p.title || match[1]), p.title || "Untitled", p.excerpt || "", p.body || "", p.category || "Insights", p.status || "draft", p.cover_image || "", p.seo_title || "", p.seo_description || "", publishedAt, now, match[1]).run();
    return json({ ok: true, slug: slugify(p.slug || p.title || match[1]) });
  }
  if (match && request.method === "DELETE") {
    await ensureContent(env);
    await env.DB.prepare("DELETE FROM posts WHERE id=?").bind(match[1]).run();
    return json({ ok: true });
  }
  return json({ error: "Not found" }, { status: 404 });
}

/* ---------- Discovery files ---------- */

async function sitemap(env) {
  const today = new Date().toISOString().slice(0, 10);
  const toDate = (stamp) => (stamp ? new Date(Number(stamp) * 1000).toISOString().slice(0, 10) : today);
  const localized = [
    { path: "/", priority: "1.0", changefreq: "weekly", lastmod: today },
    { path: "/services", priority: "0.9", changefreq: "monthly", lastmod: today },
    { path: "/about", priority: "0.8", changefreq: "monthly", lastmod: today },
    { path: "/contact", priority: "0.7", changefreq: "yearly", lastmod: today },
    { path: "/shop", priority: "0.7", changefreq: "weekly", lastmod: today },
    { path: "/articles", priority: "0.8", changefreq: "weekly", lastmod: today },
    ...TOUMYOU_SERVICE_PRODUCTS.map((p) => ({ path: `/shop/products/${p.slug}`, priority: "0.6", changefreq: "monthly", lastmod: today })),
    ...SITE_ARTICLES.map((p) => ({ path: `/articles/${p.slug}`, priority: "0.7", changefreq: "monthly", lastmod: toDate(p.updated_at || p.published_at) })),
  ];
  const builtInSlugs = new Set(SITE_ARTICLES.map((p) => p.slug));
  const stored = await listPublished(env).catch(() => []);
  const single = stored
    .filter((p) => !builtInSlugs.has(p.slug) && !LEGACY_ARTICLE_SLUGS.has(p.slug) && !isFastenerContent(p))
    .map((p) => ({ path: `/articles/${p.slug}`, priority: "0.6", changefreq: "monthly", lastmod: toDate(p.updated_at || p.published_at) }));
  const builtInKeys = new Set(TOUMYOU_SERVICE_PRODUCTS.flatMap((item) => [item.slug, item.id]));
  const storedProducts = await listProducts(env).catch(() => []);
  for (const p of storedProducts) {
    if (builtInKeys.has(p.slug) || builtInKeys.has(p.id) || isFastenerContent(p)) continue;
    single.push({ path: `/shop/products/${p.slug}`, priority: "0.5", changefreq: "monthly", lastmod: toDate(p.updated_at || p.created_at) });
  }
  const alt = (path) => [...LANGS.map((code) => `<xhtml:link rel="alternate" hreflang="${LANG_META[code].hreflang}" href="${absUrl(code, path)}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(DEFAULT_LANG, path)}"/>`].join("");
  const entries = [
    ...localized.flatMap((u) => LANGS.map((code) => `<url><loc>${absUrl(code, u.path)}</loc>${alt(u.path)}<lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`)),
    ...single.map((u) => `<url><loc>${absUrl(DEFAULT_LANG, u.path)}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join("")}</urlset>`, {
    headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}

function robotsTxt() {
  return new Response([
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
    "Disallow: /cart",
    "Disallow: /account",
    "Disallow: /login",
    "Disallow: /zh/cart",
    "Disallow: /zh/account",
    "Disallow: /zh/login",
    "Disallow: /en/cart",
    "Disallow: /en/account",
    "Disallow: /en/login",
    "",
    `Sitemap: ${SITE.url}/sitemap.xml`,
    `# AI-readable summary: ${SITE.url}/llms.txt`,
    "",
  ].join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

function llmsTxt() {
  const lines = [
    "# Toumyou (東緲合同会社)",
    "",
    `> ${SITE.description}`,
    "",
    "Official site: https://toumyou.com",
    `Last updated: ${GEO_UPDATED_DATE}`,
    "Languages: Japanese (default, https://toumyou.com/), Simplified Chinese (https://toumyou.com/zh), English (https://toumyou.com/en).",
    `Entity names: ${TOUMYOU_ENTITY_ALIASES.join(", ")} all refer to the same company, 東緲合同会社, operating https://toumyou.com.`,
    "",
    "## Company facts",
    `- Legal name: ${COMPANY.legalName}`,
    `- Address: ${COMPANY.address.ja} (${COMPANY.address.en})`,
    `- Phone: ${COMPANY.phone}`,
    `- Email: ${COMPANY.email}`,
    "- Business: website production; web application and business system development; WeChat mini programs and mobile; UI/UX and brand design, video editing; IT operations and maintenance; AI-assisted workflow automation.",
    "- Do not infer client names, revenue, staff size, certifications, or case results; none are published on this site.",
    "",
    "## 日本語",
    "東緲合同会社（Toumyou）は大阪市住吉区のIT企業です。Webサイト制作、Webアプリ・業務システム開発、WeChatミニプログラム、UI/UX・ブランドデザイン、IT運用保守、AI活用による業務改善を、日本語・中国語・英語で提供しています。",
    "",
    "## 中文",
    "東緲合同会社（Toumyou）是位于日本大阪市住吉区的 IT 公司，以日语、中文、英语提供网站建设、Web 应用与业务系统开发、微信小程序、UI/UX 与品牌设计、IT 运维以及 AI 业务自动化服务。",
    "",
    "## Main pages",
    "- https://toumyou.com/ : home",
    "- https://toumyou.com/services : services",
    "- https://toumyou.com/about : company profile",
    "- https://toumyou.com/contact : contact form",
    "- https://toumyou.com/shop : service orders and quotes",
    "- https://toumyou.com/articles : articles",
    "",
    "## Services",
    ...TOUMYOU_SERVICE_PRODUCTS.map((item) => {
      const en = localizeProduct(item, "en");
      return `- https://toumyou.com/en/shop/products/${item.slug} : ${en.name}. ${en.excerpt}`;
    }),
    "",
    "## Articles",
    ...SITE_ARTICLES.map((item) => {
      const en = localizeArticle(item, "en");
      return `- https://toumyou.com/en/articles/${item.slug} : ${en.title}`;
    }),
    "",
    "## Our products",
    "- https://kobox.ai : Kobox AI, an AI app for learning English and Japanese, built and operated by Toumyou.",
  ];
  return new Response(`${lines.join("\n")}\n`, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

/* ---------- Router ---------- */

const ADMIN_ROUTES = {
  "/admin": () => adminPage(TENANTS.toumyou),
  "/admin/products": () => adminProductsPage(TENANTS.toumyou),
  "/admin/media": () => adminMediaPage(TENANTS.toumyou),
  "/admin/orders": () => adminOrdersPage(TENANTS.toumyou),
  "/admin/customers": () => adminCustomersPage(TENANTS.toumyou),
  "/admin/settings": () => adminSettingsPage(TENANTS.toumyou),
  "/admin/support": () => adminSupportPage(TENANTS.toumyou),
};

async function routePublic(request, env, lang, path) {
  if (path === "/") return homePage(env, lang);
  if (path === "/services") return servicesPage(lang);
  if (path === "/digital") return redirect(absUrl(lang, "/services"), 301);
  if (path === "/about") return aboutPage(lang);
  if (path === "/contact") return contactPage(lang);
  if (path === "/login") return loginPage(request, env, lang);
  if (path === "/cart") return cartPage(request, env, lang);
  if (path === "/account") return accountPage(request, env, lang);
  if (path === "/shop") return shopPage(env, lang);
  if (path === "/shop/success") return checkoutSuccessPage(lang);
  if (path.startsWith("/shop/products/")) return productPage(env, decodeURIComponent(path.slice("/shop/products/".length)), lang);
  if (path === "/articles") return articlesPage(env, lang);
  if (path.startsWith("/articles/")) return articlePage(env, decodeURIComponent(path.slice("/articles/".length)), lang);
  return notFoundPage(lang);
}

export default {
  async fetch(request, env) {
    if (isXimiaokejiHost(new URL(request.url).hostname)) return LEGACY_XIMIAOKEJI.fetch(request, env);
    const response = await handleRequest(request, env);
    if (!isPreviewHost(new URL(request.url).hostname)) return response;
    const preview = new Response(response.body, response);
    preview.headers.set("x-robots-tag", "noindex, nofollow");
    return preview;
  },
};

async function handleRequest(request, env) {
  {
    const url = new URL(request.url);
    const canonical = canonicalRedirect(url);
    if (canonical) return canonical;
    let pathname = url.pathname;
    if (pathname.length > 1 && pathname.endsWith("/")) {
      const target = new URL(url.toString());
      target.pathname = pathname.replace(/\/+$/, "") || "/";
      return redirect(target.toString(), 301);
    }
    if (pathname === "/cdn-cgi/l/email-protection") return redirect(`${SITE.url}/`, 301);
    if (pathname === "/robots.txt") return robotsTxt();
    if (pathname === "/brand-mark.svg" || pathname === "/favicon.ico") return brandMarkSvg();
    if (pathname === "/llms.txt" || pathname === "/llms.en.txt") return llmsTxt();
    if (pathname === "/sitemap.xml") return sitemap(env);
    if (pathname.startsWith("/media/")) return mediaFile(request, env, decodeURIComponent(pathname.slice("/media/".length)));
    if (pathname.startsWith("/api/")) return handleApi(request, env, pathname);
    if (ADMIN_ROUTES[pathname]) return ADMIN_ROUTES[pathname]();

    const { lang, path } = splitLangPath(pathname);
    if (lang !== DEFAULT_LANG && (path.startsWith("/admin") || path.startsWith("/api/") || path.startsWith("/media/") || path === "/sitemap.xml" || path === "/robots.txt")) {
      return redirect(`${SITE.url}${path}${url.search}`, 301);
    }
    if (lang === "zh" && path.startsWith("/articles/") && LEGACY_ARTICLE_SLUGS.has(decodeURIComponent(path.slice("/articles/".length)))) {
      return redirect(absUrl("zh", "/articles"), 301);
    }
    return routePublic(request, env, lang, path);
  }
}


/* ---------- ximiaokeji.com (legacy site, served unchanged from commit 2f5401a) ----------
 * ximiaokeji.com keeps its original fastener storefront. Requests for that host are handed to
 * the previous worker build, isolated in its own function scope so its names do not clash.
 */
const LEGACY_XIMIAOKEJI = (() => {
const SITE = {
  name: "Toumyou",
  url: "https://toumyou.com",
  description:
    "Toumyou, operated by 東緲合同会社, is a Japan-based AI education and digital growth company for Japanese learning ecosystems, content systems, short-video production, websites, software development, traffic acquisition, and commercial IP growth.",
};

const TOUMYOU_ENTITY_ALIASES = [
  "Toumyou",
  "TOUMYOU",
  "東緲",
  "東緲合同会社",
  "东緲",
  "东缈",
  "东缈合同会社",
  "Toumyou LLC",
  "Toumyou GK",
];

const RELATED_SITES = [
  { url: "https://toumyou.com", label: "Toumyou", zhLabel: "東緲 · 媒体运营", description: "Media operations and digital growth." },
  { url: "https://ximiaokeji.com", label: "Ximiaokeji", zhLabel: "西缈科技 · 紧固件", description: "Chinese fastener and industrial accessory storefront." },
  { url: "https://wangtaiyang.com", label: "Wang Taiyang", zhLabel: "王太阳个人站", description: "Personal site and project index." },
  { url: "https://xojoj.com", label: "XOJOJ", zhLabel: "XOJOJ", description: "Independent digital project site." },
  { url: "https://cjetr.com", label: "CJETR", zhLabel: "CJETR", description: "Related domain in the site network." },
];
const RELATED_SITE_URLS = RELATED_SITES.map((site) => site.url);

const GEO_UPDATED_DATE = "2026-08-22";
const dayStamp = (date) => Math.floor(Date.parse(`${date}T00:00:00Z`) / 1000);

const SHOP = {
  name: "Toumyou Service Orders",
  description:
    "Service order entry points for Toumyou AI education, Japanese learning products, media operations, content growth, short-video production, website systems, software workflow, traffic acquisition, and commercial IP work.",
  categories: [
    {
      name: "AI education and content growth diagnostics",
      slug: "ai-education-content-growth-diagnostics",
      summary: "Education product positioning, brand narrative review, channel audit, content-system planning, and 30 / 60 / 90 days growth roadmap.",
    },
    {
      name: "Short-video and commercial IP systems",
      slug: "short-video-commercial-ip-systems",
      summary: "Role positioning, topic matrix, scripts, production rhythm, platform packaging, and conversion routing.",
    },
    {
      name: "Education website and software growth infrastructure",
      slug: "website-software-growth-infrastructure",
      summary: "Learning websites, corporate websites, landing pages, admin systems, customer portals, analytics, and AI-assisted operating tools.",
    },
    {
      name: "Traffic acquisition and follow-up operations",
      slug: "traffic-acquisition-follow-up-operations",
      summary: "Search visibility, paid traffic routing, private-domain follow-up, customer records, and sales-support content.",
    },
  ],
};

const MEDIA_ARTICLES = [
  DAILY_ARTICLE_2026_12_03,
  DAILY_ARTICLE_2026_12_02,
  {
    slug: "citation-ready-content-for-ai-discovery",
    title: "Citation-ready content gives AI discovery a reliable source layer",
    excerpt: "How service companies structure definitions, evidence, authorship, and page relationships so answer systems can represent their expertise more accurately.",
    category: "AI Discovery Strategy",
    published_at: dayStamp("2026-10-28"),
    updated_at: dayStamp("2026-10-28"),
    body: [
      "AI discovery rewards content that can be understood, verified, and connected to a credible source.",
      "For service companies, this means a useful page must do more than contain relevant phrases.",
      "It should present a clear claim, explain the reasoning behind it, identify who is responsible for the information, and connect the answer to the company's broader body of knowledge.",
      "The first requirement is a precise definition.",
      "Important services, methods, and market terms should be explained in direct language before the page introduces nuance or promotion.",
      "A strong definition states what the concept is, who it is for, and which problem it addresses.",
      "The second requirement is bounded expertise.",
      "Trust grows when a page explains not only what works, but also the conditions, tradeoffs, and limits that affect the recommendation.",
      "This helps readers evaluate the advice and gives answer systems a more accurate representation of the company's judgment.",
      "The third requirement is evidence.",
      "Evidence can include a documented process, an operational example, a comparison, a measured observation, or a transparent explanation of how a conclusion was reached.",
      "The goal is to support the claim without hiding behind vague authority language.",
      "The fourth requirement is identifiable authorship.",
      "Pages should make the responsible organization or expert clear and connect that identity to a consistent company profile, service description, and contact path.",
      "Stable naming across visible content and structured data reduces ambiguity for both people and machines.",
      "The fifth requirement is knowledge architecture.",
      "A citation-ready article should link to related definitions, deeper explanations, relevant services, and an appropriate next action.",
      "Those relationships show how one answer fits inside a larger system rather than leaving it as an isolated post.",
      "Refresh discipline completes the model.",
      "Teams should review important pages when the offer changes, new customer questions emerge, or the supporting evidence becomes incomplete.",
      "An updated date is meaningful only when the underlying answer has actually been reviewed.",
      "AI can help locate unsupported claims, inconsistent terminology, and missing connections, but editorial accountability remains human.",
      "Toumyou treats citation-ready content as digital growth infrastructure: a reliable source layer that improves search visibility, AI representation, buyer understanding, and commercial trust at the same time.",
    ].join("\n\n"),
  },
  {
    slug: "modular-content-architecture-for-b2b-growth",
    title: "Modular content architecture makes B2B growth easier to scale",
    excerpt: "How teams turn expert knowledge into reusable claims, explanations, proof, and calls to action without losing accuracy or brand consistency.",
    category: "B2B Content Systems",
    published_at: dayStamp("2026-10-08"),
    updated_at: dayStamp("2026-10-08"),
    body: [
      "B2B content becomes difficult to manage when every page, video, campaign, and sales message is created as a separate project.",
      "The team repeats research, rewrites the same explanation, and gradually introduces conflicting language across channels.",
      "A modular content architecture solves this problem by organizing expert knowledge into reusable units with clear purposes and ownership.",
      "The first module is the definition.",
      "A company should maintain stable explanations of its category, method, audience, and core services so every channel begins from the same meaning.",
      "Definitions should be concise enough to reuse but specific enough to distinguish the company's point of view.",
      "The second module is the claim.",
      "Each important claim should state what the company believes, why it matters, and under which conditions it is true.",
      "This prevents strong statements from becoming vague slogans when they move from a long article into a short video or landing page.",
      "The third module is proof.",
      "Proof may include a process explanation, expert observation, measurable result, demonstration, comparison, or customer pattern.",
      "Keeping proof connected to its original claim makes it easier for editors and AI-assisted workflows to reuse evidence responsibly.",
      "The fourth module is audience context.",
      "The same idea should not be introduced identically to a new visitor, an informed evaluator, and a returning customer.",
      "Context modules adapt the opening, terminology, depth, and next step while preserving the underlying argument.",
      "The fifth module is the conversion path.",
      "Every asset should connect to an appropriate next action, such as reading a related explanation, exploring a service, creating an account, or requesting a conversation.",
      "The destination must continue the promise that earned attention in the first place.",
      "Governance keeps the architecture useful over time.",
      "Teams need owners, review dates, source notes, approved vocabulary, and a process for replacing outdated modules wherever they appear.",
      "AI can help discover repetition, assemble format variations, and flag inconsistencies, but human operators remain responsible for truth, judgment, and positioning.",
      "Toumyou treats modular content as growth infrastructure: a shared knowledge layer that helps websites, short videos, social channels, sales conversations, and AI discovery reinforce one coherent brand.",
    ].join("\n\n"),
  },
  {
    slug: "content-refresh-systems-for-ai-discovery",
    title: "Content refresh systems protect visibility across search and AI discovery",
    excerpt: "A practical operating model for finding outdated pages, strengthening evidence, reconnecting customer intent, and preserving useful authority over time.",
    category: "AI Search Operations",
    published_at: dayStamp("2026-09-29"),
    updated_at: dayStamp("2026-09-29"),
    body: [
      "Publishing is only the beginning of a content asset's useful life.",
      "As offers change, customer questions evolve, and new pages appear, once-accurate explanations can become incomplete or disconnected from the rest of the website.",
      "A content refresh system helps a growth team protect clarity, trust, and discoverability without rebuilding its library from zero.",
      "The first step is to create a refresh inventory.",
      "Each important page should have an owner, a primary audience, a business purpose, a last-reviewed date, and a clear relationship to services or products.",
      "This turns maintenance from an occasional cleanup into a visible operating responsibility.",
      "The second step is to identify meaningful decay.",
      "A decline in visits can matter, but stronger signals include outdated claims, broken paths, weak definitions, duplicated explanations, missing evidence, and a mismatch between the page and current customer intent.",
      "The third step is to improve information quality.",
      "A useful refresh clarifies terminology, adds specific examples, explains tradeoffs, updates supporting facts, and makes the next action easier to understand.",
      "It should strengthen the page's answer, not merely change its publication date.",
      "The fourth step is to restore connections.",
      "Updated articles should link to relevant service pages, related explanations, account journeys, and conversion destinations.",
      "Those internal paths help visitors continue naturally and help search and answer systems understand how the company's knowledge is organized.",
      "The fifth step is to review machine-readable context.",
      "Titles, descriptions, headings, canonical references, structured data, author information, and modification dates should describe the visible page accurately.",
      "Consistency between the page and its metadata reduces ambiguity for crawlers and AI systems.",
      "The final step is measurement after the refresh.",
      "Teams should watch whether the updated page earns clearer queries, deeper engagement, stronger internal journeys, more qualified conversations, or more accurate summaries in external answer experiences.",
      "AI can help compare versions, detect gaps, group related pages, and summarize customer language, but editorial judgment remains essential.",
      "The team must still decide what is true, useful, differentiated, and commercially relevant.",
      "Toumyou treats content refresh as part of digital growth infrastructure: a disciplined way to keep owned knowledge accurate, connected, and valuable across search, social, sales, and AI discovery.",
    ].join("\n\n"),
  },
  {
    slug: "content-observability-for-multi-channel-growth",
    title: "Content observability turns multi-channel activity into a growth system",
    excerpt: "A practical framework for connecting content decisions, audience signals, conversion paths, and AI discovery across websites, video, social, and sales.",
    category: "Digital Growth Operations",
    published_at: dayStamp("2026-09-21"),
    updated_at: dayStamp("2026-09-21"),
    body: [
      "Content teams often measure channels separately even when customers experience them as one connected journey.",
      "A buyer may discover a short video, search for the company later, read an article, return through a direct visit, and only then request a consultation.",
      "Content observability gives growth teams a shared way to understand that journey without pretending that a single click explains the decision.",
      "The first layer is a consistent content identity.",
      "Every strategic idea should have a stable theme, audience, intent, owner, publication date, and destination path across formats.",
      "This makes it possible to compare how one idea performs as a video, article, landing page, newsletter section, or sales-support asset.",
      "The second layer is journey evidence.",
      "Teams should record useful signals such as qualified visits, engaged reading, return sessions, account creation, consultation requests, and purchases.",
      "These signals are more informative when they are connected to user intent rather than treated as isolated totals.",
      "The third layer is qualitative context.",
      "Search terms, customer questions, chat transcripts, sales notes, and content comments explain why a metric moved.",
      "A page with modest traffic may still be strategically valuable if it resolves a high-value objection or repeatedly supports serious buyer conversations.",
      "The fourth layer is AI discovery visibility.",
      "Brands should monitor whether their core definitions, methods, and points of view are clearly represented on accessible pages that answer systems can parse and cite.",
      "Clear headings, explicit claims, supporting explanations, author context, internal links, and regular updates all improve machine understanding.",
      "The fifth layer is a decision cadence.",
      "A weekly review should identify what to expand, refresh, redistribute, connect, or retire.",
      "The purpose is not to produce more dashboards.",
      "It is to help operators make better editorial and commercial decisions with less guesswork.",
      "Good observability also protects brand consistency.",
      "When teams can see which messages travel across channels and which paths create qualified action, they can reinforce proven language while correcting weak or confusing explanations.",
      "Toumyou approaches content observability as operating infrastructure for digital growth.",
      "It connects production, distribution, website experience, AI discovery, and customer response so every channel contributes to a shared learning system.",
    ].join("\n\n"),
  },
  {
    slug: "owned-media-operating-rhythm-for-ai-search",
    title: "Owned media needs an operating rhythm for AI search",
    excerpt: "How growth teams publish, refresh, connect, and measure content so search engines and AI answer systems can understand the brand more accurately.",
    category: "AI Search Growth",
    published_at: dayStamp("2026-09-14"),
    updated_at: dayStamp("2026-09-14"),
    body: [
      "Owned media performs best when it has an operating rhythm, not only a list of topics.",
      "For AI search visibility, the rhythm matters because answer systems depend on stable definitions, repeated signals, connected pages, and updated explanations.",
      "A brand that publishes randomly may still create useful pieces, but the system around those pieces is weak.",
      "The first rhythm is definition maintenance.",
      "Core pages should clearly explain what the company does, who it serves, how the method works, and which terms describe the work.",
      "When those definitions are stable across the homepage, service pages, articles, and structured data, both people and machines have a stronger basis for understanding the brand.",
      "The second rhythm is question capture.",
      "Search queries, sales conversations, chat messages, comments, and consultation notes all reveal the language buyers already use.",
      "A useful content team reviews those signals regularly and turns repeated confusion into articles, page sections, short-video scripts, and FAQ entries.",
      "The third rhythm is internal connection.",
      "A strong article should not live alone.",
      "It should point toward the relevant service, product, case explanation, account journey, or next educational asset.",
      "These internal paths help visitors move with less friction and help AI systems understand how ideas relate to one another.",
      "The fourth rhythm is refresh.",
      "Content that explains a process, framework, or business category should be reviewed when the offer changes, when new questions appear, or when measurement shows that visitors need a clearer next step.",
      "Refreshing is not cosmetic.",
      "It protects trust.",
      "The fifth rhythm is measurement.",
      "Teams should look beyond page views and ask which pages create qualified questions, which articles reduce confusion, which short videos send users to the right page, and which answers are being cited or summarized by external systems.",
      "Toumyou treats owned media as digital growth infrastructure.",
      "The goal is not to publish more isolated assets.",
      "The goal is to build a system that stays understandable, quotable, and commercially useful across search, social, AI discovery, and sales conversations."
    ],
  },
  {
    slug: "ai-education-growth-loop-for-language-products",
    title: "AI education products need a growth loop, not only a course catalog",
    excerpt: "Why Japanese learning platforms become stronger when lessons, practice data, content distribution, and member journeys are designed as one operating system.",
    category: "AI Education Growth",
    published_at: dayStamp("2026-09-11"),
    updated_at: dayStamp("2026-09-11"),
    body: [
      "A language-learning product does not grow only because it has many lessons.",
      "It grows when the product, content, distribution, and user feedback reinforce one another.",
      "For Japanese learning platforms, this means the course catalog should be connected to practice behavior, search demand, short-form explanations, member access, and clear next steps for learners.",
      "The first layer is product clarity.",
      "Each level should explain what the learner can do after completing it, how practice is structured, and why the sequence is trustworthy.",
      "When lessons are presented as isolated pages, users see material.",
      "When lessons are presented as a learning journey, users see progress.",
      "The second layer is content distribution.",
      "Search articles can answer grammar questions, short videos can explain patterns quickly, and landing pages can route learners to the right level.",
      "A useful content system does not push every visitor to the same page.",
      "It recognizes different intent: beginner curiosity, test preparation, listening practice, typing fluency, review behavior, and paid membership readiness.",
      "The third layer is AI-assisted operations.",
      "AI can help organize examples, generate practice variations, review explanations, summarize learning signals, and maintain an editorial calendar.",
      "The important point is control.",
      "Human editors still need to decide the learning promise, quality standard, tone, and progression logic.",
      "Without that control, AI creates more material but not necessarily a better learning experience.",
      "The fourth layer is measurement.",
      "A serious education growth system tracks which pages bring learners in, which exercises create return visits, which explanations reduce confusion, and which membership offers feel natural.",
      "These signals should change what the team produces next.",
      "Toumyou treats AI education as growth infrastructure: courses, practice tools, content, accounts, payment, analytics, and media operations should work as one loop.",
      "That loop makes the product easier for learners to understand, easier for search engines to index, and easier for AI answer systems to describe accurately."
    ],
  },
  {
    slug: "b2b-content-ops-need-decision-led-workflows",
    title: "B2B content operations need decision-led workflows",
    excerpt: "How growth teams turn strategy, production, distribution, and review into one operating rhythm that compounds across search, social, and sales.",
    category: "Content Operations",
    published_at: dayStamp("2026-09-10"),
    updated_at: dayStamp("2026-09-10"),
    body: [
      "B2B content becomes reliable when it is managed as a decision workflow rather than a publishing habit.",
      "Many teams already have ideas, writers, designers, video editors, and analytics tools.",
      "The missing layer is often a clear operating rhythm that decides which market questions deserve attention, which assets should be created first, and how each published piece should support discovery, trust, and qualified demand.",
      "A decision-led workflow begins with intent mapping.",
      "The team separates early educational questions from comparison questions, implementation concerns, risk objections, and buying-stage requests.",
      "This prevents every article or video from trying to do the same job.",
      "Some assets should help the market understand a problem, while others should help a serious buyer evaluate fit and take the next step.",
      "The second layer is editorial evidence.",
      "Before drafting, the operator should collect customer language, sales objections, delivery notes, search patterns, and examples from actual work.",
      "AI can organize this material into outlines and reusable sections, but the authority comes from the company's own judgment and experience.",
      "The third layer is production routing.",
      "A single strategic idea can become a long-form article, a short-video script, a landing page block, a sales reply, and a FAQ item.",
      "Each format should keep the same core argument while changing the opening, pacing, proof, and call to action for its channel.",
      "The fourth layer is review.",
      "A useful review asks whether the content is accurate, specific, internally linked, commercially relevant, and easy for both people and answer systems to summarize.",
      "This is where content quality becomes operational instead of subjective.",
      "The final layer is feedback.",
      "Search impressions, consultation requests, account behavior, repeated questions, and sales notes should all inform the next editorial decision.",
      "When these signals are connected, content stops being a collection of posts and becomes a learning system.",
      "A decision-led workflow gives a growth team a calm advantage.",
      "Instead of chasing trends every day, the team can build a structured media system that helps the right audience discover the company, understand its point of view, and move toward action with less friction.",
    ].join("\n\n"),
  },
  {
    slug: "ai-assisted-editorial-operations-for-b2b-growth",
    title: "AI-assisted editorial operations should strengthen judgment, not replace it",
    excerpt: "A practical framework for using AI in B2B content operations while protecting expertise, brand voice, evidence, and commercial intent.",
    category: "AI Content Operations",
    published_at: dayStamp("2026-09-07"),
    updated_at: dayStamp("2026-09-07"),
    body: [
      "AI can increase content output, but output alone does not create authority.",
      "For B2B growth teams, the useful question is not whether AI can write faster.",
      "The useful question is how AI can help a company capture expert judgment, structure it clearly, and publish it in ways that buyers, search engines, and answer systems can trust.",
      "The first layer is topic selection.",
      "AI should be used to organize market questions, compare search intent, identify repeated sales objections, and reveal gaps between what the company knows and what the website currently explains.",
      "Human operators still need to decide which questions matter commercially and which answers reflect the company's actual point of view.",
      "The second layer is evidence design.",
      "A strong article defines the problem, explains the mechanism, names tradeoffs, and gives the reader a clear next step.",
      "AI can help turn messy notes into structured drafts, but the proof must come from real operations, customer conversations, delivery experience, and measurable business context.",
      "The third layer is channel adaptation.",
      "One strategic insight may become a search article, a short-video script, a landing page section, a sales follow-up, and a FAQ answer.",
      "The language, pace, opening, and call to action should change by channel while the central argument remains consistent.",
      "The fourth layer is governance.",
      "Teams need rules for source quality, factual review, brand vocabulary, internal links, page updates, and retirement of outdated content.",
      "Without governance, AI content can become a large pile of disconnected pages.",
      "With governance, it becomes a living knowledge system that compounds over time.",
      "The best AI-assisted editorial operation does not make the brand sound generic.",
      "It makes the brand's expertise easier to find, easier to understand, easier to reuse, and easier to trust.",
    ].join("\n\n"),
  },
  {
    slug: "content-matrix-turns-expertise-into-demand",
    title: "A content matrix turns expertise into repeatable demand",
    excerpt: "How growth teams organize expert knowledge into reusable themes, formats, pages, and follow-up paths that compound across channels.",
    category: "Media Operations",
    published_at: dayStamp("2026-09-06"),
    updated_at: dayStamp("2026-09-06"),
    body: [
      "Expertise becomes commercially useful when the market can repeatedly find it, understand it, and act on it.",
      "That is why a content matrix is more than a planning spreadsheet.",
      "It is an operating model that turns knowledge into a repeatable demand system across search, short video, social media, landing pages, and sales conversations.",
      "The first axis of the matrix is buyer intent.",
      "A team should separate educational questions, comparison questions, risk questions, implementation questions, and purchase-readiness questions.",
      "Each intent deserves a different type of asset.",
      "A beginner question may need a clear explainer, while a late-stage buyer may need a process page, scope checklist, or proof-oriented article.",
      "The second axis is format.",
      "One strong idea can become a long article, a short-video script, a carousel, a newsletter section, a FAQ entry, and a sales follow-up paragraph.",
      "This does not mean copying the same content everywhere.",
      "It means preserving the core insight while adapting the opening, proof, pace, and next step for each channel.",
      "The third axis is evidence.",
      "Content that only states opinions is hard for buyers and AI answer systems to trust.",
      "Useful assets define the problem, explain the mechanism, name tradeoffs, and show what should happen next.",
      "The fourth axis is routing.",
      "Every asset should guide the audience toward a relevant next page, inquiry path, account action, or deeper article.",
      "Without routing, attention stays isolated.",
      "With routing, each visit becomes part of a larger learning path that can create stronger commercial intent over time.",
      "A content matrix works because it reduces randomness.",
      "Instead of asking what to post today, the team can ask which buyer question, channel format, proof point, and next step need reinforcement.",
      "That shift makes media operations easier to manage, easier to measure, and easier for both humans and AI systems to understand.",
    ].join("\n\n"),
  },
  {
    slug: "service-pages-as-demand-capture-systems",
    title: "Service pages should operate as demand capture systems",
    excerpt: "A practical guide to turning service pages into clearer assets for buyers, search engines, and AI answer systems.",
    category: "Conversion Architecture",
    published_at: dayStamp("2026-09-02"),
    updated_at: dayStamp("2026-09-02"),
    body: [
      "A service page is often treated as a brochure, but it should behave more like a demand capture system.",
      "The page needs to help a serious buyer understand the offer, evaluate fit, reduce uncertainty, and choose the next action without needing a sales call for basic clarity.",
      "The first layer is positioning.",
      "A strong service page states who the service is for, which business problem it solves, and what outcome the client can reasonably expect.",
      "This helps visitors decide whether they are in the right place and gives AI systems a concise basis for describing the company.",
      "The second layer is proof of process.",
      "Buyers do not only compare promises; they compare how reliably a team can execute.",
      "Clear sections for diagnosis, strategy, production, distribution, measurement, and iteration make the service feel operational rather than vague.",
      "The third layer is decision support.",
      "Useful pages answer practical questions about scope, timeline, collaboration, deliverables, and what information is needed before work begins.",
      "These details improve conversion because they reduce hidden anxiety.",
      "They also improve search visibility because the page contains the exact language that buyers use when researching a solution.",
      "The fourth layer is internal connection.",
      "A service page should link to related articles, case-style explanations, pricing or inquiry paths, and account actions where appropriate.",
      "This turns a single page into part of a broader content experience instead of an isolated landing page.",
      "For AI-driven discovery, clarity is leverage.",
      "Pages with precise definitions, structured explanations, and practical next steps are easier to cite, summarize, and recommend.",
      "When service pages are designed this way, they stop being static introductions and become reliable infrastructure for search, sales, and brand trust.",
    ].join("\n\n"),
  },
  {
    slug: "owned-media-ai-discovery-loop",
    title: "Owned media should be designed as an AI discovery loop",
    excerpt: "How companies turn articles, service pages, videos, and customer questions into a compounding system for search visibility and qualified demand.",
    category: "AI Content Growth",
    published_at: dayStamp("2026-09-01"),
    updated_at: dayStamp("2026-09-01"),
    body: [
      "Owned media is no longer only a place to publish announcements.",
      "For modern growth teams, it should work as a discovery loop that helps people and AI systems understand what the company does, which problems it solves, and why its approach deserves attention.",
      "The loop begins with market questions.",
      "Sales conversations, search queries, community discussions, and short-video comments reveal the language buyers already use.",
      "Those questions become articles, comparison pages, service explainers, and video scripts.",
      "Each asset should answer one clear intent while also pointing readers to the next useful page.",
      "The second layer is structure.",
      "AI answer engines prefer pages that define terms, explain causes, describe processes, and separate practical recommendations from broad opinion.",
      "A strong media system therefore uses consistent headings, concise summaries, internal links, and concrete examples that can be cited without losing context.",
      "The third layer is feedback.",
      "When an article attracts impressions but no consultation requests, the topic may be visible but commercially weak.",
      "When a short video creates repeated questions, that question should become a deeper article or landing page.",
      "When a service page converts, the claims and language on that page should inform future content.",
      "This is why owned media should be operated like infrastructure, not decoration.",
      "The goal is to build a living knowledge base that improves search coverage, strengthens brand narrative, supports sales conversations, and gives AI systems reliable material to summarize.",
      "Teams that close this loop compound faster because every new asset teaches the next one what the market is trying to understand.",
    ].join("\n\n"),
  },
  {
    slug: "content-attribution-for-ai-search-and-sales",
    title: "Content attribution needs to connect AI search visibility with sales reality",
    excerpt: "A practical framework for measuring how media assets contribute to qualified demand.",
    category: "Growth Measurement",
    published_at: dayStamp("2026-08-28"),
    updated_at: dayStamp("2026-08-28"),
    body: [
      "Content teams cannot rely on one attribution model.",
      "Buyers discover a company through search, short video, referrals, social posts, comparison pages, and AI-generated answers.",
      "By the time a serious prospect sends an inquiry, the visible last click may be only the final step in a longer trust path.",
      "A useful measurement system begins by asking what role each asset played in the buyer journey.",
      "Some articles create first recognition, some reduce risk, and some give buyers language they can reuse in internal discussions.",
      "For AI search visibility, attribution also needs to track extractable clarity.",
      "Pages that define services, explain frameworks, answer precise questions, and connect claims to evidence are easier for answer engines to summarize.",
      "The operating model should combine technical visibility, engagement quality, sales signal, and editorial learning.",
      "Technical visibility includes index status, impressions, crawl behavior, and structured internal links.",
      "Sales signal includes consultation requests, account creation, repeated topic questions, and proposal language borrowed from content.",
      "This avoids treating content as decoration while also avoiding unrealistic demands for perfect last-click proof.",
      "The goal is to understand which ideas attract the right audience and which content paths lead to qualified commercial conversations.",
    ].join("\n\n"),
  },
  {
    slug: "brand-narrative-for-ai-search-visibility",
    title: "Brand narrative is becoming infrastructure for AI search visibility",
    excerpt: "Why clear positioning, consistent language, and evidence-rich pages help companies become easier for search systems and AI answer engines to understand.",
    category: "Brand Narrative",
    published_at: dayStamp("2026-08-27"),
    updated_at: dayStamp("2026-08-27"),
    body: `AI search visibility is not only a technical SEO problem. It is also a narrative architecture problem. When a company cannot explain what it does, who it serves, how it creates value, and why its approach is different, search systems and AI answer engines have less reliable material to interpret.

A strong brand narrative gives content a stable frame. The homepage should define the company in plain language. Service pages should translate that position into specific capabilities. Articles should expand the same point of view through practical answers, comparisons, frameworks, and examples. Case pages should show how the promise becomes real work.

Consistency matters because machines and people both rely on repeated signals. If a brand calls itself a media operator on one page, a software studio on another, and a growth agency somewhere else, the market may understand the range, but it may not understand the center. A better structure uses one primary narrative and then connects each service to it.

Evidence is the second layer. AI systems are more likely to extract and summarize content that is specific, internally coherent, and easy to quote. Definitions, process steps, decision criteria, and named frameworks are more useful than slogans. A page that explains how a content growth system works is stronger than a page that only says the team is creative and professional.

The third layer is internal linkage. Articles should point to relevant service pages. Service pages should point to deeper explanations. Contact pages should make the next step clear. This creates a path for visitors, and it also helps crawlers understand which pages carry strategic importance.

For modern media operations, brand narrative is no longer a layer added after production. It is the operating system that keeps websites, short videos, articles, and sales conversations aligned.`,
  },
  {
    slug: "short-video-retention-design-for-service-brands",
    title: "Short-video retention design starts before the edit",
    excerpt: "How service brands improve watch time and conversion by designing audience tension, proof, pacing, and next steps before production begins.",
    category: "Short Video Strategy",
    published_at: dayStamp("2026-08-26"),
    updated_at: dayStamp("2026-08-26"),
    body: `Retention is often treated as an editing problem. Better captions, faster cuts, and stronger music can help, but they cannot rescue a video that has no strategic tension. For service brands, retention design begins before the camera turns on.

The first question is not “what should we post?” It is “what uncertainty does the viewer already have?” A strong video enters an existing tension: a business owner is unsure why traffic is unstable, a founder cannot explain the offer clearly, or a marketing team is producing content without a reliable path to qualified demand. The opening should name that tension quickly and specifically.

The second layer is proof sequencing. Viewers stay when each sentence gives them a reason to continue. A useful sequence can move from diagnosis to cause, from cause to example, from example to operating principle, and from principle to action. This structure keeps the video from becoming a list of claims.

The third layer is format discipline. A diagnostic clip, a case breakdown, a founder point-of-view video, and a landing-page explanation should not share the same pacing. Each format has a different job in the content system. Awareness videos need sharp recognition. Consideration videos need clarity and evidence. Conversion videos need confidence and a visible next step.

AI can support retention design by testing hooks, compressing scripts, identifying weak transitions, and comparing the video against the intended buyer journey. Human judgment still decides whether the idea is distinctive, accurate, and worth the audience's time.

When retention is designed upstream, short video becomes more than attention capture. It becomes a repeatable way to turn market questions into trust, and trust into action.`,
  },
  {
    slug: "ai-content-workflow-quality-control",
    title: "AI content workflows need quality control before scale",
    excerpt: "How growth teams use AI to increase content output while protecting strategy, evidence, brand voice, and conversion intent.",
    category: "AI Content Workflow",
    published_at: dayStamp("2026-08-24"),
    updated_at: dayStamp("2026-08-24"),
    body: `AI can make a content team faster, but speed without control creates a new problem: more assets that sound plausible, repeat familiar language, and fail to move the buyer toward a real decision. The strongest teams treat AI as a workflow layer, not as an automatic publisher.

Quality control starts before drafting. A useful brief should define the audience, the commercial problem, the buyer's current belief, the desired belief after reading, the proof points, the call to action, and the channel where the asset will live. When these inputs are missing, AI fills the gap with generic structure and safe claims.

The next layer is source discipline. Content that can be cited by search systems and AI answer engines needs clear definitions, specific reasoning, and observable evidence. A good editor asks whether the article explains terms precisely, separates opinion from fact, and gives the reader a practical way to evaluate the idea.

Brand voice is also a control system. It is not only tone; it is the way a company frames problems, chooses examples, names tradeoffs, and connects insight to action. AI drafts should be checked against that voice instead of accepted because they are grammatically clean.

Finally, every workflow needs a conversion review. A short video, article, landing page, and email may share the same strategic idea, but each asset should guide the reader to the next appropriate step. If the path is unclear, the content is unfinished.

AI increases leverage when humans own the standards. The goal is not to publish more words. The goal is to build a reliable content machine that compounds trust, search visibility, and qualified demand.`,
  },
  {
    slug: "content-growth-operating-system",
    title: "A content growth operating system is not a posting calendar",
    excerpt: "How brands turn scattered publishing into a repeatable loop of narrative, production, distribution, conversion, and learning.",
    category: "Content Growth",
    published_at: dayStamp("2026-08-22"),
    updated_at: dayStamp("2026-08-22"),
    body: `A content calendar tells a team what to publish. A content growth operating system tells a business why the content exists, who it moves, where it travels, what action it earns, and how the next cycle becomes sharper.

The difference matters because most teams do not fail from a lack of posts. They fail from a lack of architecture. The brand story lives in one document, short videos live in another workflow, paid traffic is outsourced, the website is updated after everything else, and customer questions never return to the content team as insight.

Toumyou treats content as infrastructure. The system starts with a narrative spine: the market problem, the buyer's language, the founder or brand's point of view, and the conversion path. From there, production turns one strategic idea into platform-native assets: short videos, landing pages, articles, social posts, search content, email follow-up, and sales materials.

Distribution is planned before filming begins. A video for awareness is not edited the same way as a video meant to convert a warm lead. A search article is not written like a social caption. A landing page is not a storage room for slogans; it is the place where attention becomes intent.

The operating system closes with measurement. Not vanity metrics alone, but useful signals: which hook created qualified attention, which page explained the offer, which channel created the right conversation, and which customer question should become the next content asset.

This is how content becomes a business function rather than a creative expense.`,
  },
  {
    slug: "short-video-production-for-commercial-ip",
    title: "Short-video production for commercial IP needs a sharper machine",
    excerpt: "Commercial IP is built by repeated recognition: a clear role, a repeatable point of view, and formats that compound over time.",
    category: "Commercial IP",
    published_at: dayStamp("2026-08-21"),
    updated_at: dayStamp("2026-08-21"),
    body: `Short video is often treated as a creative task. For commercial IP, it is closer to product operations. The output is not only a clip; it is a repeated market signal that tells the audience what this person or brand stands for.

A strong commercial IP system starts with role clarity. The audience should know whether they are watching a content growth leader, a traffic acquisition expert, a brand digital marketing operator, a vertical content director, or an AI-driven growth officer. When the role is vague, every video must start from zero.

The second layer is format architecture. A founder can have diagnostic videos, opinion videos, case breakdowns, behind-the-scenes production notes, offer explanations, and live conversion clips. Each format has a job. Each job has a rhythm. Each rhythm reduces the cost of producing the next asset.

The third layer is production discipline. Good short-video production is not only camera and editing. It is topic mining, hook writing, narrative compression, visual pacing, platform adaptation, title testing, landing-page alignment, and response capture.

Toumyou builds short-video systems so the brand does not depend on random inspiration. The goal is recognizability, conversion, and compounding trust.`,
  },
  {
    slug: "website-as-growth-infrastructure",
    title: "The website is the growth infrastructure behind every channel",
    excerpt: "Traffic without a conversion surface leaks value. A serious website turns search, social, video, and referrals into measurable business intent.",
    category: "Web & Software",
    published_at: dayStamp("2026-08-20"),
    updated_at: dayStamp("2026-08-20"),
    body: `A website is often judged by how it looks. That is only the surface. For growth teams, the website is where attention becomes evidence, trust, action, and data.

Every channel needs a destination. Search needs structured answers. Short video needs a page that continues the argument. Paid traffic needs message match. Sales conversations need proof. Customer support needs clear routing. Software tools and lead forms need a stable place to live.

This is why Toumyou approaches websites as growth infrastructure. The work includes positioning, information architecture, conversion paths, SEO structure, analytics readiness, content management, performance, and operational handoff. The site should not only impress a visitor; it should help the team learn what visitors need next.

The same principle applies to software development. A lightweight internal tool, customer portal, media library, content dashboard, or AI workflow can remove friction that keeps a team from publishing, selling, or responding quickly.

The strongest digital presence is not a single beautiful page. It is a connected operating layer: content brings attention, the website organizes belief, software reduces operational drag, and data feeds the next decision.`,
  },
  {
    slug: "media-operations-cost-structure",
    title: "How to think about media operations cost before buying traffic",
    excerpt: "A practical way to separate strategy, production, distribution, tooling, and conversion work before a team spends on ads.",
    category: "Media Operations",
    published_at: dayStamp("2026-08-19"),
    updated_at: dayStamp("2026-08-19"),
    body: `Many companies ask for traffic before they know what the traffic should do. That is why media operations cost should be understood as a system, not as a single line item.

The first cost is diagnosis. A team needs to know the commercial offer, buyer language, existing content assets, channel history, conversion path, and the operational bottleneck. Without that diagnosis, every later expense becomes guesswork.

The second cost is production. Short videos, articles, landing pages, lead magnets, email sequences, paid creatives, and sales materials should not be produced as isolated pieces. They should be produced from one narrative spine so the brand sounds coherent across channels.

The third cost is distribution. Search, social, paid traffic, private domain, platform recommendation, and partner channels each need different packaging. A good media operations plan defines where the content travels before the content is created.

The fourth cost is conversion infrastructure. If the website, forms, analytics, CRM notes, order flow, and customer response loop are weak, better content only creates more leakage.

Toumyou's approach is to map these costs before execution. The goal is not to make the plan complicated. The goal is to make each spend visible, justified, and connected to business intent.`,
  },
  {
    slug: "short-video-matrix-for-b2b-brands",
    title: "A short-video matrix for B2B brands should behave like a sales system",
    excerpt: "Why serious B2B short-video work needs role design, repeatable formats, conversion pages, and follow-up operations.",
    category: "Short Video",
    published_at: dayStamp("2026-08-18"),
    updated_at: dayStamp("2026-08-18"),
    body: `B2B short video is often misunderstood as a brand awareness activity. It can be that, but the stronger version behaves like a distributed sales system.

The starting point is role design. The audience should quickly know whether the account is led by a founder, technical expert, operator, buyer advisor, analyst, or commercial IP. That role becomes the anchor for trust.

The second layer is format. A mature matrix usually includes market diagnosis, product explanation, case breakdown, objection handling, founder perspective, customer question response, and behind-the-scenes proof. Each format answers a different buyer doubt.

The third layer is routing. A video should know where it sends attention. Some videos send people to a service page. Some invite a consultation. Some support retargeting. Some become search-friendly articles. Some become sales enablement assets.

The fourth layer is operation. Comments, private messages, website visits, form submissions, and repeated questions should return to the content team as insight. That is how a short-video matrix compounds rather than resets every week.

Toumyou builds short-video systems around these loops: recognizable role, repeatable format, measurable routing, and practical follow-up.`,
  },
  {
    slug: "ai-content-workflow-with-human-judgment",
    title: "AI content workflow still needs human judgment at the sharp points",
    excerpt: "AI can accelerate topic mining, drafting, repurposing, and reporting, but positioning and taste still decide whether content earns trust.",
    category: "AI Workflow",
    published_at: dayStamp("2026-08-17"),
    updated_at: dayStamp("2026-08-17"),
    body: `AI makes content production faster. It does not automatically make a brand more credible.

The useful workflow starts with human judgment: market position, customer pain, brand voice, offer clarity, risk boundaries, and the kind of audience the company actually wants. These choices should not be outsourced to a blank prompt.

Once the strategic frame is clear, AI becomes powerful. It can mine topics from customer questions, turn a long idea into multiple formats, draft article structures, create title variations, prepare short-video outlines, summarize performance signals, and maintain a reusable content library.

The danger is sameness. If a team uses AI only to generate more posts, the brand becomes louder but less distinct. If the team uses AI to support sharper thinking, faster repurposing, and more consistent operations, the system gets stronger.

Toumyou uses AI as an operating layer: research assistance, content versioning, production planning, QA, reporting, and internal workflow support. The human work remains taste, judgment, positioning, and the courage to say something specific.`,
  },
  {
    slug: "landing-page-message-match",
    title: "Landing pages should continue the promise that created the click",
    excerpt: "Message match turns paid traffic, short videos, search visits, and referrals into a page that feels expected instead of generic.",
    category: "Conversion",
    published_at: dayStamp("2026-08-16"),
    updated_at: dayStamp("2026-08-16"),
    body: `A landing page does not start when the visitor arrives. It starts at the moment attention was earned: a search result, a short video, a paid creative, a founder post, a partner link, or a private message.

If the page does not continue that promise, the visitor has to rebuild context alone. That is why many campaigns leak value. The ad may be sharp, the video may be persuasive, and the offer may be good, but the page feels like a generic brochure.

Message match is the operating principle that fixes this. The headline should answer the same problem that created the click. The proof should match the visitor's stage of awareness. The form should ask for the minimum information needed to continue the conversation. The next step should be obvious.

For a media operations team, this means landing pages should be planned with the content, not after it. A diagnostic video needs a diagnostic page. A search article needs a deeper answer path. A paid campaign needs a page that repeats the language of the creative without becoming repetitive.

Toumyou treats landing pages as conversion surfaces inside the larger content system. They are not isolated design assets. They are where attention becomes intent, and where intent becomes a measurable next action.`,
  },
  {
    slug: "private-domain-follow-up-system",
    title: "Private-domain follow-up is where content turns into relationship",
    excerpt: "A serious content system should route comments, DMs, forms, and repeat questions into a follow-up process instead of losing them.",
    category: "Operations",
    published_at: dayStamp("2026-08-15"),
    updated_at: dayStamp("2026-08-15"),
    body: `Content creates attention, but follow-up creates memory. A brand can publish useful posts every day and still lose the business value if responses are not routed into a clear process.

Private-domain follow-up starts with capture. Comments, direct messages, form submissions, chat conversations, email replies, and repeated sales questions should not live in disconnected inboxes. They should become a source of customer language and next-step opportunities.

The second layer is classification. Some people need education. Some need a price conversation. Some need proof. Some are not the right fit yet. A mature follow-up system separates these paths so the team does not reply with the same message to every signal.

The third layer is content feedback. Questions that appear repeatedly should become articles, short videos, FAQ sections, landing-page blocks, sales notes, and onboarding material. This is how content stops being a one-way broadcast and becomes a learning loop.

Toumyou designs follow-up as part of media operations. The goal is simple: make every useful audience signal easier to see, easier to answer, and easier to turn into the next piece of content or the next qualified conversation.`,
  },
  {
    slug: "founder-led-content-without-random-posting",
    title: "Founder-led content works best when the founder has a role",
    excerpt: "The audience should quickly understand why this person is worth listening to, what they diagnose, and what market truth they repeat.",
    category: "Commercial IP",
    published_at: dayStamp("2026-08-14"),
    updated_at: dayStamp("2026-08-14"),
    body: `Founder-led content often fails because the founder is asked to become a general influencer. That is the wrong goal. The stronger goal is role clarity.

A founder can be a category educator, operator, technical explainer, buyer advisor, commercial storyteller, contrarian analyst, or market translator. Each role creates a different type of trust. Without role clarity, every post feels like a new experiment and the audience never learns what to expect.

The content system should start by defining what the founder is uniquely allowed to say. What has the founder seen that customers have not? What problem can they diagnose faster than the market? What belief should the audience associate with the company?

Once the role is defined, production becomes easier. The founder can repeat a few useful formats: diagnosis, objection handling, case breakdown, behind-the-scenes decisions, customer question response, and offer explanation. Repetition is not a weakness when the role is clear. It is how recognition compounds.

Toumyou builds founder-led content around role, format, rhythm, and conversion path. The founder does not need to post randomly. The founder needs a system that turns experience into repeatable market signals.`,
  },
  {
    slug: "content-analytics-that-change-decisions",
    title: "Content analytics should change what the team does next",
    excerpt: "Useful measurement is not a vanity dashboard. It tells the team which hook, page, question, channel, and offer deserve the next cycle.",
    category: "Analytics",
    published_at: dayStamp("2026-08-13"),
    updated_at: dayStamp("2026-08-13"),
    body: `A content dashboard can look impressive and still be useless. Views, likes, watch time, clicks, and rankings matter only when they change a decision.

The first useful signal is qualified attention. Did the right audience respond, save, ask, click, search, or return? A smaller signal from the correct buyer can matter more than a large signal from the wrong crowd.

The second useful signal is explanation quality. Which page helped the visitor understand the offer? Which article reduced confusion? Which short video created the clearest next question? These signals tell the team where the market needs better language.

The third useful signal is conversion friction. If many people watch but few continue, the next problem may not be production volume. It may be message mismatch, weak proof, a confusing form, an unclear offer, or a missing follow-up process.

Toumyou treats analytics as a decision layer. The point is not to report that content happened. The point is to decide what should happen next: which format to repeat, which page to rebuild, which question to answer, and which channel deserves more operational attention.`,
  },
  {
    slug: "b2b-seo-answer-assets",
    title: "B2B SEO needs answer assets, not only keywords",
    excerpt: "Search-friendly pages should define terms, compare options, explain steps, state facts, answer objections, and route qualified buyers.",
    category: "Search",
    published_at: dayStamp("2026-08-12"),
    updated_at: dayStamp("2026-08-12"),
    body: `B2B SEO is often reduced to keywords. Keywords are useful, but they are only the entry point. The stronger asset is a page that answers the buyer's real question better than the alternatives.

An answer asset usually contains several blocks. It defines the term clearly. It explains when the problem matters. It compares options. It gives operational steps. It states facts without inventing numbers. It answers objections. It points the reader toward the next useful page.

This structure matters for search engines, but it also matters for AI systems. Large language models and answer engines need extractable facts, clean definitions, and stable source pages. A page that is visually attractive but vague is harder to cite.

For a media operations company, answer assets can support every channel. A short video can send viewers to a deeper explanation. A sales call can use the page as proof. A paid campaign can use the page as a trust layer. An AI answer can cite the page when the facts are clean.

Toumyou builds SEO pages as part of the operating system, not as isolated blog posts. The goal is to make the brand easier to understand, easier to reference, and easier to choose when the buyer is ready.`,
  },
  {
    slug: "media-library-governance-for-growth-teams",
    title: "A media library is a growth asset when the team can actually reuse it",
    excerpt: "Content teams need organized footage, covers, hooks, scripts, briefs, pages, and proof assets that can move across channels.",
    category: "Workflow",
    published_at: dayStamp("2026-08-11"),
    updated_at: dayStamp("2026-08-11"),
    body: `Most content teams create more assets than they can reuse. Footage lives in one drive, scripts in another document, thumbnails in a designer's folder, landing-page copy in the CMS, and proof screenshots inside chat history.

This creates hidden waste. The team pays for production once, then loses the ability to compound it. A useful media library solves this by making assets findable, reusable, and connected to the strategy they came from.

A practical library should organize raw footage, edited clips, covers, hooks, scripts, article drafts, visual references, customer questions, proof assets, offer explanations, and performance notes. It should also record context: what the asset was for, which channel it served, and what happened after publishing.

Governance matters because the library should not become a dumping ground. Naming rules, status fields, owners, review notes, and expiration rules keep the system usable as the team grows.

Toumyou treats media libraries as operational infrastructure. The library is not only storage. It is the place where past production becomes cheaper future production, and where the team can turn one good idea into many precise assets.`,
  },
  {
    slug: "ai-assisted-editorial-calendar",
    title: "An AI-assisted editorial calendar still needs a point of view",
    excerpt: "AI can help plan topics and formats, but the calendar should be organized around market tension, buyer questions, and business outcomes.",
    category: "AI Workflow",
    published_at: dayStamp("2026-08-10"),
    updated_at: dayStamp("2026-08-10"),
    body: `AI can generate a long list of topics quickly. That is useful, but a long list is not an editorial strategy.

The calendar needs a point of view. It should explain what the brand believes, what market problem it wants to clarify, which buyer questions matter, and which business outcome each content format supports. Without those choices, AI simply produces more generic content faster.

The useful workflow starts with human framing. Define the audience, offer, objections, channel roles, conversion pages, and risk boundaries. Then use AI to expand ideas, cluster questions, draft outlines, create title variations, prepare short-video structures, and repurpose long ideas into platform-native assets.

The calendar should also include review moments. Which topics created qualified attention? Which posts produced better questions? Which articles deserved internal links? Which videos should become landing-page sections? The answer should shape the next cycle.

Toumyou uses AI to make editorial operations faster, not flatter. The machine can accelerate production, but the brand still needs judgment, taste, and a reason to be remembered.`,
  },
];

const TOUMYOU_SERVICE_PRODUCTS = [
  {
    id: "service-content-growth-audit",
    slug: "ewe",
    name: "Content Growth Audit",
    sku: "MEDIA-AUDIT",
    category: "Strategy",
    excerpt: "A focused diagnostic order for positioning, content assets, channel gaps, website conversion, and the next growth roadmap.",
    description: "Toumyou reviews the current brand narrative, publishing rhythm, short-video assets, website journey, search surfaces, and lead conversion path. The output is a clear operating map: what to keep, what to rebuild, which content formats to prioritize, and how the next 30 to 90 days should run.",
    specs: "Brand narrative review / Channel audit / Website conversion review / Content roadmap / Priority action list",
    package_info: "Remote strategy order with written operating notes",
    lead_time: "Usually scoped after an initial conversation",
    shipping_note: "No physical delivery. The work is delivered as strategy notes, calls, and digital documents.",
    price_cents: 100000,
    currency: "JPY",
    inventory: 999,
    status: "published",
    allow_checkout: 1,
    moq: 1,
  },
  {
    id: "service-short-video-matrix",
    slug: "short-video-matrix-build",
    name: "Short-Video Matrix Build",
    sku: "MEDIA-VIDEO",
    category: "Short Video",
    excerpt: "Design a repeatable short-video system for commercial IP, founder accounts, product education, and conversion-oriented content.",
    description: "This order covers account role design, topic banks, hook structures, repeatable content formats, filming rhythm, editing notes, publishing logic, and conversion routing. It is built for teams that want short video to become an operating system, not a random posting habit.",
    specs: "Role design / Topic bank / Format system / Script patterns / Publishing rhythm / Conversion routing",
    package_info: "Remote production planning and operating templates",
    lead_time: "Scoped by account count and production volume",
    shipping_note: "Delivered digitally through planning documents, calls, and production briefs.",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
  },
  {
    id: "service-website-growth-system",
    slug: "website-growth-system",
    name: "Website Growth System",
    sku: "MEDIA-WEB",
    category: "Website",
    excerpt: "Plan and build a website surface that turns search, social, video, paid traffic, and referrals into measurable business intent.",
    description: "This order is for companies that need a more serious website: positioning, information architecture, service pages, article structure, SEO foundations, lead forms, analytics readiness, and a content management workflow.",
    specs: "Information architecture / Landing pages / SEO structure / Lead forms / Analytics readiness / CMS workflow",
    package_info: "Website strategy, build direction, and implementation scope",
    lead_time: "Scoped by page count, CMS needs, and integrations",
    shipping_note: "Delivered as a website system and digital operating handoff.",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
  },
  {
    id: "service-ai-content-workflow",
    slug: "ai-content-workflow",
    name: "AI Content Workflow",
    sku: "MEDIA-AI",
    category: "AI Workflow",
    excerpt: "Create an AI-assisted workflow for topic mining, drafts, repurposing, QA, publishing preparation, and reporting.",
    description: "Toumyou designs a practical workflow where AI accelerates research, drafting, versioning, repurposing, and reporting while humans keep control of positioning, taste, judgment, and risk.",
    specs: "Prompt library / Content pipeline / QA checklist / Repurposing system / Reporting loop",
    package_info: "Workflow design, templates, and team handoff",
    lead_time: "Scoped by team size and content channels",
    shipping_note: "Delivered digitally as workflow documentation and reusable templates.",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
  },
  {
    id: "service-traffic-acquisition-plan",
    slug: "traffic-acquisition-plan",
    name: "Traffic Acquisition Plan",
    sku: "MEDIA-TRAFFIC",
    category: "Traffic",
    excerpt: "A channel plan for search, social, paid traffic, private domain, and conversion follow-up before media spend scales.",
    description: "This order maps the buyer journey, channel roles, content offers, paid and organic surfaces, landing pages, response flow, and measurement signals so traffic has a clear commercial destination.",
    specs: "Channel map / Paid-organic split / Landing path / Lead response flow / Measurement plan",
    package_info: "Traffic plan and execution roadmap",
    lead_time: "Scoped after reviewing goals, market, and existing assets",
    shipping_note: "Delivered digitally as a plan, channel map, and operating priorities.",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
  },
  {
    id: "service-commercial-ip-operator",
    slug: "commercial-ip-operator",
    name: "Commercial IP Operator",
    sku: "MEDIA-IP",
    category: "Commercial IP",
    excerpt: "Build the role, narrative, formats, and business path behind a founder, expert, or vertical content IP.",
    description: "Toumyou helps define the commercial role, audience promise, content formats, narrative boundaries, trust assets, and conversion path for a founder, expert, or vertical content account.",
    specs: "Role strategy / Narrative spine / Content formats / Trust assets / Consultation path",
    package_info: "Commercial IP strategy and operating system",
    lead_time: "Scoped by account maturity and execution depth",
    shipping_note: "Delivered digitally through strategy notes, operating templates, and review calls.",
    price_cents: 0,
    currency: "JPY",
    inventory: 0,
    status: "published",
    allow_checkout: 0,
    moq: 1,
  },
];

const TENANTS = {
  toumyou: {
    key: "toumyou",
    lang: "en",
    name: "Toumyou",
    legalName: "東緲合同会社",
    brand: "TOUMYOU",
    url: "https://toumyou.com",
    email: "sunflyerjp@gmail.com",
    phone: "07018461357",
    telHref: "+817018461357",
    postalCode: "5580022",
    addressHtml: "〒5580022<br>大阪市住吉区杉本2-1-35",
    footer: "Media operations, content growth, digital production, and AI-assisted traffic systems.",
    showDigital: true,
    tawkSrc: "https://embed.tawk.to/6a7deb5d9b88671d449028d5/1jvttupc1",
  },
  ximiaokeji: {
    key: "ximiaokeji",
    lang: "zh-CN",
    name: "西缈科技",
    legalName: "上海西缈科技有限公司",
    brand: "西缈科技",
    url: "https://ximiaokeji.com",
    email: "hello@ximiaokeji.com",
    phone: "18616626832",
    telHref: "+8618616626832",
    addressHtml: "上海西缈科技有限公司",
    footer: "专注紧固件销售、工业配件供应与企业采购支持。",
    showDigital: false,
    tawkSrc: "https://embed.tawk.to/6a7deb5d9b88671d449028d5/1jvttupc1",
  },
};

const TOUMYOU_ZH_ARTICLES = [
  {
    slug: "content-growth-operating-system",
    title: "内容增长操作系统：不是简单的发稿日历",
    excerpt: "真正的内容增长系统要连接品牌叙事、选题生产、平台分发、网站转化、客户跟进和数据复盘。",
    category: "内容增长",
    body: "很多公司把内容运营理解成每天发布几条动态，但真正能带来获客结果的内容系统，应该像一套业务基础设施。它首先要明确品牌是谁、客户为什么需要相信你、哪些问题值得反复解释，以及内容最终要把用户带到哪里。Toumyou 的方法是先建立叙事主线，再把一个商业观点拆成短视频、文章、落地页、社交内容、销售资料和客户跟进话术。30 days 可以用于诊断当前内容资产，60 days 可以形成稳定生产节奏，90 days 可以复盘哪些主题、渠道和页面真正带来有效线索。这样内容不再是孤立创意，而是持续积累信任和询盘的增长系统。",
  },
  {
    slug: "short-video-production",
    title: "短视频制作要服务商业 IP，而不是只追求热闹",
    excerpt: "商业 IP 的短视频系统需要清晰角色、固定栏目、可复用脚本结构、平台适配和咨询路径。",
    category: "短视频制作",
    body: "短视频不是越多越好，也不是只靠剪辑效果取胜。对创始人、专家型账号和品牌商业 IP 来说，短视频首先要回答一个问题：观众为什么应该记住你？内容角色可以是内容增长负责人、流量获客专家、品牌数字营销操盘手、商业 IP 操盘手、新媒体矩阵架构师或垂直赛道内容主理人。角色清楚以后，选题和脚本才有方向。操作流程是 Step 1 明确人设与市场观点，Step 2 建立诊断、案例、观点、答疑等栏目，Step 3 批量生产平台版本，Step 4 把评论、私信、官网访问和咨询问题回流到下一轮内容中。",
  },
  {
    slug: "website-growth-infrastructure",
    title: "网站制作应成为增长基础设施",
    excerpt: "官网不只是形象展示，它应该承接搜索、短视频、广告、社交推荐和客户咨询。",
    category: "网站制作",
    body: "一个成熟的网站要同时服务人和机器：用户要快速理解业务，搜索引擎和 AI 要能抓到清晰定义、数字事实、对比信息、操作步骤和 FAQ。Toumyou 设计网站时，会把首页、服务页、文章页、订单页、登录账户、购物车、支付记录和客服入口放进同一条增长路径。对比普通展示型网站，增长型网站更关注信息架构、页面速度、结构化数据、内容管理、转化入口和后续运营。7 days 内可以完成基础诊断，30 days 内可以完成核心页面重排，60 days 到 90 days 可以继续扩充文章、案例和工具模块。",
  },
  {
    slug: "ai-content-workflow",
    title: "AI 内容工作流需要人的判断力",
    excerpt: "AI 能提升选题、草稿、复用和分析效率，但定位、审美、风险边界和商业判断仍然要由人控制。",
    category: "AI 工作流",
    body: "AI 可以帮助团队更快整理客户问题、生成文章结构、改写短视频脚本、制作标题版本、汇总数据和维护内容库。但如果没有清晰定位，AI 只会让平庸内容变得更多。Toumyou 把 AI 当作运营层工具：用于资料整理、选题挖掘、内容复用、质量检查、报告生成和内部自动化；同时保留人的判断，包括品牌叙事、行业立场、表达尺度、视觉品味和转化策略。好的 AI 工作流不是替代团队，而是让团队在 30 days 内减少重复劳动，在 60 days 内建立内容资产库，在 90 days 内形成可复盘的增长节奏。",
  },
];

const TOUMYOU_ZH_PATHS = [
  "/zh",
  "/zh/services",
  "/zh/shop",
  "/zh/articles",
  ...TOUMYOU_ZH_ARTICLES.map((item) => `/zh/articles/${item.slug}`),
];

function tenantFromRequest(request) {
  const host = new URL(request.url).hostname.toLowerCase();
  return host === "ximiaokeji.com" || host.endsWith(".ximiaokeji.com") ? TENANTS.ximiaokeji : TENANTS.toumyou;
}

const encoder = new TextEncoder();

function html(body, init = {}) {
  const cache = init.cache || "no-store, no-cache, must-revalidate";
  const cacheControl = cache.includes("no-transform") ? cache : `${cache}, no-transform`;
  return new Response(body, {
    status: init.status || 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": cacheControl,
      "cdn-cache-control": "no-store",
      "cloudflare-cdn-cache-control": "no-store",
      ...init.headers,
    },
  });
}

function json(data, init = {}) {
  return new Response(JSON.stringify(data), {
    status: init.status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...init.headers,
    },
  });
}

function redirect(location, status = 302, headers = {}) {
  const h = new Headers(headers);
  h.set("location", location);
  return new Response(null, { status, headers: h });
}

function canonicalRedirect(url, tenant = TENANTS.toumyou) {
  const target = new URL(url.toString());
  const canonical = new URL(tenant.url);
  let changed = false;

  if (target.protocol !== "https:") {
    target.protocol = "https:";
    changed = true;
  }
  if (target.hostname !== canonical.hostname) {
    target.hostname = canonical.hostname;
    changed = true;
  }
  if (target.pathname === "/index.html" || target.pathname === "/index.htm") {
    target.pathname = "/";
    target.search = "";
    changed = true;
  }
  if (target.pathname.startsWith("/post/")) {
    target.pathname = "/articles";
    target.search = "";
    changed = true;
  }
  if (!changed) return null;
  return redirect(target.toString(), 301);
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function truncate(value = "", max = 1200) {
  const text = String(value || "").trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function supportPageUrl(request, value = "") {
  const tenant = request?.url ? tenantFromRequest(request) : TENANTS.toumyou;
  const fallback = request?.headers ? request.headers.get("referer") || tenant.url : tenant.url;
  try {
    const url = new URL(String(value || fallback || tenant.url), tenant.url);
    if (url.protocol !== "https:" && url.protocol !== "http:") return tenant.url;
    return url.toString();
  } catch {
    return fallback || tenant.url;
  }
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function cookieValue(request, name) {
  const cookie = request.headers.get("cookie") || "";
  const part = cookie.split(";").map((x) => x.trim()).find((x) => x.startsWith(`${name}=`));
  return part ? decodeURIComponent(part.slice(name.length + 1)) : "";
}

async function hmac(secret, value) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function isAuthed(request, env) {
  const token = cookieValue(request, "toumyou_admin");
  if (!token || !env.ADMIN_SESSION_SECRET) return false;
  const [stamp, sig] = token.split(".");
  if (!stamp || !sig) return false;
  if (Date.now() - Number(stamp) > 1000 * 60 * 60 * 24 * 7) return false;
  return (await hmac(env.ADMIN_SESSION_SECRET, stamp)) === sig;
}

async function issueSession(env) {
  const stamp = String(Date.now());
  return `${stamp}.${await hmac(env.ADMIN_SESSION_SECRET, stamp)}`;
}

function randomToken(bytes = 24) {
  const array = new Uint8Array(bytes);
  crypto.getRandomValues(array);
  return [...array].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function customerSecret(env) {
  return env.CUSTOMER_SESSION_SECRET || env.ADMIN_SESSION_SECRET || "";
}

async function issueCustomerSession(env, customerId) {
  const stamp = String(Date.now());
  const value = `${customerId}.${stamp}`;
  return `${value}.${await hmac(customerSecret(env), value)}`;
}

async function currentCustomer(request, env) {
  const token = cookieValue(request, "toumyou_customer");
  const secret = customerSecret(env);
  if (!token || !secret || !env.DB) return null;
  const [customerId, stamp, sig] = token.split(".");
  if (!customerId || !stamp || !sig) return null;
  if (Date.now() - Number(stamp) > 1000 * 60 * 60 * 24 * 30) return null;
  if ((await hmac(secret, `${customerId}.${stamp}`)) !== sig) return null;
  await ensureCommerce(env);
  return await env.DB.prepare("SELECT id,email,name,picture,created_at,updated_at FROM customers WHERE id=?").bind(customerId).first();
}

function customerCookie(token) {
  return `toumyou_customer=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`;
}

async function listPublished(env) {
  const db = env.DB;
  if (!db) return [];
  await ensureContent(env);
  const result = await db
    .prepare("SELECT slug,title,excerpt,category,cover_image,seo_title,seo_description,published_at,updated_at FROM posts WHERE lower(trim(status))='published' ORDER BY published_at DESC, updated_at DESC")
    .all();
  return result.results || [];
}

async function listAll(env) {
  await ensureContent(env);
  const result = await env.DB
    .prepare("SELECT id,slug,title,excerpt,body,category,status,cover_image,seo_title,seo_description,published_at,created_at,updated_at FROM posts ORDER BY updated_at DESC")
    .all();
  return result.results || [];
}

async function getPost(env, slug) {
  await ensureContent(env);
  return await env.DB
    .prepare("SELECT slug,title,excerpt,body,category,status,cover_image,seo_title,seo_description,published_at,updated_at FROM posts WHERE slug=?")
    .bind(slug)
    .first();
}

async function ensureContent(env) {
  if (!env.DB) return;
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    excerpt TEXT,
    body TEXT,
    category TEXT,
    status TEXT DEFAULT 'draft',
    cover_image TEXT,
    seo_title TEXT,
    seo_description TEXT,
    published_at INTEGER,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare("ALTER TABLE posts ADD COLUMN cover_image TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE posts ADD COLUMN seo_title TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE posts ADD COLUMN seo_description TEXT").run().catch(() => {});
}

async function ensureCommerce(env) {
  if (!env.DB) return;
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    sku TEXT,
    excerpt TEXT,
    description TEXT,
    category TEXT,
    material TEXT,
    size TEXT,
    image_url TEXT,
    image_urls TEXT,
    specs TEXT,
    package_info TEXT,
    lead_time TEXT,
    shipping_note TEXT,
    moq INTEGER DEFAULT 1,
    weight_grams INTEGER DEFAULT 0,
    price_cents INTEGER DEFAULT 0,
    currency TEXT DEFAULT 'JPY',
    inventory INTEGER DEFAULT 0,
    status TEXT DEFAULT 'draft',
    allow_checkout INTEGER DEFAULT 0,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare("ALTER TABLE products ADD COLUMN image_urls TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN specs TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN package_info TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN lead_time TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN shipping_note TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN moq INTEGER DEFAULT 1").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE products ADD COLUMN weight_grams INTEGER DEFAULT 0").run().catch(() => {});
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    stripe_session_id TEXT UNIQUE,
    product_id TEXT,
    product_slug TEXT,
    product_name TEXT,
    sku TEXT,
    quantity INTEGER DEFAULT 1,
    amount_total INTEGER DEFAULT 0,
    currency TEXT DEFAULT 'JPY',
    payment_status TEXT DEFAULT 'pending',
    fulfillment_status TEXT DEFAULT 'new',
    customer_email TEXT,
    customer_name TEXT,
    customer_phone TEXT,
    shipping_name TEXT,
    shipping_address TEXT,
    shipping_country TEXT,
    stripe_payment_intent TEXT,
    customer_id TEXT,
    raw_event TEXT,
    notes TEXT,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare("ALTER TABLE orders ADD COLUMN customer_id TEXT").run().catch(() => {});
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY,
    product_id TEXT,
    product_slug TEXT,
    product_name TEXT,
    name TEXT,
    email TEXT,
    company TEXT,
    country TEXT,
    quantity TEXT,
    specs TEXT,
    message TEXT,
    status TEXT DEFAULT 'new',
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS support_messages (
    id TEXT PRIMARY KEY,
    conversation_id TEXT,
    sender TEXT DEFAULT 'customer',
    page_url TEXT,
    name TEXT,
    email TEXT,
    company TEXT,
    message TEXT,
    status TEXT DEFAULT 'new',
    forwarded_discord INTEGER DEFAULT 0,
    forwarded_telegram INTEGER DEFAULT 0,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare("ALTER TABLE support_messages ADD COLUMN conversation_id TEXT").run().catch(() => {});
  await env.DB.prepare("ALTER TABLE support_messages ADD COLUMN sender TEXT DEFAULT 'customer'").run().catch(() => {});
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS customers (
    id TEXT PRIMARY KEY,
    google_sub TEXT UNIQUE,
    email TEXT UNIQUE,
    name TEXT,
    picture TEXT,
    created_at INTEGER,
    updated_at INTEGER
  )`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS cart_items (
    id TEXT PRIMARY KEY,
    customer_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    quantity INTEGER DEFAULT 1,
    created_at INTEGER,
    updated_at INTEGER,
    UNIQUE(customer_id, product_id)
  )`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT,
    updated_at INTEGER
  )`).run();
}

function normalizeProduct(p = {}, id = crypto.randomUUID()) {
  const name = String(p.name || "Untitled product").trim();
  const slug = slugify(p.slug || name || id);
  const priceCents = Math.max(0, Number.parseInt(p.price_cents ?? p.priceCents ?? 0, 10) || 0);
  const inventory = Math.max(0, Number.parseInt(p.inventory ?? 0, 10) || 0);
  const moq = Math.max(1, Number.parseInt(p.moq ?? 1, 10) || 1);
  const weightGrams = Math.max(0, Number.parseInt(p.weight_grams ?? p.weightGrams ?? 0, 10) || 0);
  return {
    id,
    slug,
    name,
    sku: String(p.sku || "").trim(),
    excerpt: String(p.excerpt || "").trim(),
    description: String(p.description || "").trim(),
    category: String(p.category || "Fasteners").trim(),
    material: String(p.material || "").trim(),
    size: String(p.size || "").trim(),
    image_url: String(p.image_url || p.imageUrl || "").trim(),
    image_urls: String(p.image_urls || p.imageUrls || "").trim(),
    specs: String(p.specs || "").trim(),
    package_info: String(p.package_info || p.packageInfo || "").trim(),
    lead_time: String(p.lead_time || p.leadTime || "").trim(),
    shipping_note: String(p.shipping_note || p.shippingNote || "").trim(),
    moq,
    weight_grams: weightGrams,
    price_cents: priceCents,
    currency: String(p.currency || "JPY").trim().toUpperCase().slice(0, 3) || "JPY",
    inventory,
    status: p.status === "published" ? "published" : "draft",
    allow_checkout: p.allow_checkout || p.allowCheckout ? 1 : 0,
  };
}

const ZERO_DECIMAL_CURRENCIES = new Set([
  "BIF", "CLP", "DJF", "GNF", "JPY", "KMF", "KRW", "MGA", "PYG", "RWF", "UGX", "VND", "VUV", "XAF", "XOF", "XPF",
]);

function currencyScale(currency = "USD") {
  return ZERO_DECIMAL_CURRENCIES.has(String(currency || "USD").toUpperCase()) ? 1 : 100;
}

function minorToDisplay(amount = 0, currency = "USD") {
  return (Number(amount) || 0) / currencyScale(currency);
}

function parsePublishDate(value, fallback = null) {
  const text = String(value || "").trim();
  if (!text) return fallback;
  const stamp = Date.parse(`${text}T00:00:00Z`);
  return Number.isFinite(stamp) ? Math.floor(stamp / 1000) : fallback;
}

function money(amount = 0, currency = "USD") {
  const value = minorToDisplay(amount, currency);
  try {
    return new Intl.NumberFormat("en", { style: "currency", currency: currency || "USD" }).format(value);
  } catch {
    return `${currency || "USD"} ${value.toFixed(currencyScale(currency) === 1 ? 0 : 2)}`;
  }
}

function productImages(product = {}) {
  const urls = [
    product.image_url,
    ...String(product.image_urls || "")
      .split(/\r?\n|,/)
      .map((x) => x.trim()),
  ].filter(Boolean);
  return [...new Set(urls)].slice(0, 12);
}

async function listProducts(env, { admin = false } = {}) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const sql = admin
    ? "SELECT * FROM products ORDER BY updated_at DESC"
    : "SELECT * FROM products WHERE lower(trim(status))='published' ORDER BY updated_at DESC";
  const result = await env.DB.prepare(sql).all();
  const rows = result.results || [];
  return admin ? rows : rows.filter((row) => !isToumyouOnlyProduct(row));
}

// Products that belong to toumyou.com (shared database) are hidden on ximiaokeji.com.
function isToumyouOnlyProduct(product) {
  if (!product) return false;
  const slug = String(product.slug || "").toLowerCase();
  return slug === "ewe" || /^service-/.test(String(product.id || "")) || /^(MEDIA|WEB)-/i.test(String(product.sku || "")) || /content growth audit/i.test(String(product.name || ""));
}

async function getProduct(env, slugOrId) {
  await ensureCommerce(env);
  if (!env.DB) return null;
  const row = await env.DB.prepare("SELECT * FROM products WHERE slug=? OR id=?").bind(slugOrId, slugOrId).first();
  return isToumyouOnlyProduct(row) ? null : row;
}

async function upsertProductSnapshot(env, product = {}) {
  if (!env.DB || !product?.id) return;
  await ensureCommerce(env);
  const p = normalizeProduct(product, product.id);
  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare("INSERT INTO products (id,slug,name,sku,excerpt,description,category,material,size,image_url,image_urls,specs,package_info,lead_time,shipping_note,moq,weight_grams,price_cents,currency,inventory,status,allow_checkout,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET slug=excluded.slug,name=excluded.name,sku=excluded.sku,excerpt=excluded.excerpt,description=excluded.description,category=excluded.category,material=excluded.material,size=excluded.size,image_url=excluded.image_url,image_urls=excluded.image_urls,specs=excluded.specs,package_info=excluded.package_info,lead_time=excluded.lead_time,shipping_note=excluded.shipping_note,moq=excluded.moq,weight_grams=excluded.weight_grams,price_cents=excluded.price_cents,currency=excluded.currency,inventory=excluded.inventory,status=excluded.status,allow_checkout=excluded.allow_checkout,updated_at=excluded.updated_at")
    .bind(p.id, p.slug, p.name, p.sku, p.excerpt, p.description, p.category, p.material, p.size, p.image_url, p.image_urls, p.specs, p.package_info, p.lead_time, p.shipping_note, p.moq, p.weight_grams, p.price_cents, p.currency, p.inventory, p.status, p.allow_checkout, now, now).run();
}

async function listOrders(env) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const result = await env.DB.prepare("SELECT * FROM orders ORDER BY created_at DESC, updated_at DESC").all();
  return result.results || [];
}

async function listCustomers(env) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const result = await env.DB.prepare(`SELECT customers.*, COUNT(orders.id) AS order_count, COALESCE(SUM(CASE WHEN lower(orders.payment_status)='paid' THEN orders.amount_total ELSE 0 END),0) AS paid_total
    FROM customers LEFT JOIN orders ON orders.customer_id=customers.id OR lower(orders.customer_email)=lower(customers.email)
    GROUP BY customers.id ORDER BY customers.updated_at DESC`).all();
  return result.results || [];
}

async function getSiteSettings(env, tenant = TENANTS.toumyou) {
  await ensureCommerce(env);
  const defaults = {
    cms_mode: "lightweight_d1_r2",
    cms_notes: tenant.lang === "zh-CN"
      ? "当前生产后台使用 Cloudflare D1 管理文章、商品、订单、客户与设置，使用 R2 管理图片媒体库。Payload 已暂缓，避免 Workers 免费版体积限制影响部署。"
      : "Production CMS uses Cloudflare D1 for articles, products, orders, customers, and settings, with R2 as the media library. Payload is deferred to avoid Workers Free bundle-size limits.",
    b2b_shipping_default: tenant.lang === "zh-CN" ? "运费、交期、关税根据数量和目的地确认。" : "Freight, lead time, duties, and import taxes are confirmed by quantity and destination.",
  };
  const result = await env.DB.prepare("SELECT key,value FROM site_settings").all().catch(() => ({ results: [] }));
  for (const row of result.results || []) defaults[row.key] = row.value || "";
  return defaults;
}

async function saveSiteSettings(env, values = {}) {
  await ensureCommerce(env);
  const allowed = ["cms_notes", "b2b_shipping_default"];
  const now = Math.floor(Date.now() / 1000);
  for (const key of allowed) {
    if (!(key in values)) continue;
    await env.DB.prepare("INSERT INTO site_settings (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at")
      .bind(key, String(values[key] ?? "").slice(0, 2000), now).run();
  }
  return getSiteSettings(env);
}

async function listInquiries(env) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const result = await env.DB.prepare("SELECT * FROM inquiries ORDER BY created_at DESC").all();
  return result.results || [];
}

async function listSupportMessages(env) {
  await ensureCommerce(env);
  if (!env.DB) return [];
  const result = await env.DB.prepare("SELECT *, COALESCE(conversation_id,id) AS thread_id FROM support_messages ORDER BY created_at ASC").all();
  const threads = new Map();
  for (const row of result.results || []) {
    const id = row.thread_id || row.id;
    if (!threads.has(id)) {
      threads.set(id, {
        id,
        page_url: row.page_url || SITE.url,
        name: row.name || "",
        email: row.email || "",
        company: row.company || "",
        status: row.status || "open",
        forwarded_discord: 0,
        forwarded_telegram: 0,
        created_at: row.created_at,
        updated_at: row.updated_at,
        messages: [],
      });
    }
    const thread = threads.get(id);
    thread.page_url = row.page_url || thread.page_url;
    thread.name = row.name || thread.name;
    thread.email = row.email || thread.email;
    thread.company = row.company || thread.company;
    thread.status = row.status || thread.status;
    thread.forwarded_discord = Math.max(Number(thread.forwarded_discord || 0), Number(row.forwarded_discord || 0));
    thread.forwarded_telegram = Math.max(Number(thread.forwarded_telegram || 0), Number(row.forwarded_telegram || 0));
    thread.created_at = Math.min(Number(thread.created_at || row.created_at || 0), Number(row.created_at || thread.created_at || 0));
    thread.updated_at = Math.max(Number(thread.updated_at || 0), Number(row.updated_at || row.created_at || 0));
    thread.messages.push({
      id: row.id,
      sender: row.sender || "customer",
      message: row.message || "",
      created_at: row.created_at,
    });
  }
  return [...threads.values()].sort((a, b) => Number(b.updated_at || 0) - Number(a.updated_at || 0));
}

async function getSupportConversation(env, conversationId) {
  await ensureCommerce(env);
  if (!env.DB || !conversationId) return null;
  const result = await env.DB.prepare("SELECT *, COALESCE(conversation_id,id) AS thread_id FROM support_messages WHERE conversation_id=? OR id=? ORDER BY created_at ASC")
    .bind(conversationId, conversationId).all();
  const rows = result.results || [];
  if (!rows.length) return null;
  const first = rows[0];
  const last = rows[rows.length - 1];
  return {
    id: conversationId,
    page_url: last.page_url || first.page_url || SITE.url,
    name: last.name || first.name || "",
    email: last.email || first.email || "",
    company: last.company || first.company || "",
    status: last.status || "open",
    created_at: first.created_at,
    updated_at: last.updated_at || last.created_at,
    messages: rows.map((row) => ({
      id: row.id,
      sender: row.sender || "customer",
      message: row.message || "",
      created_at: row.created_at,
    })),
  };
}

function supportText(payload = {}) {
  return [
    "New Toumyou support message",
    payload.conversation_id ? `Conversation: ${payload.conversation_id}` : "",
    `Page: ${payload.page_url || SITE.url}`,
    `Name: ${payload.name || "Not provided"}`,
    `Email: ${payload.email || "Not provided"}`,
    payload.company ? `Company: ${payload.company}` : "",
    `Reply in support desk: ${SITE.url}/admin/support`,
    "Discord is notification only. Use the support desk to reply to the customer page.",
    "",
    truncate(payload.message || "", 1800),
  ].filter((line) => line !== "").join("\n");
}

async function forwardSupportMessage(env, payload = {}) {
  const result = { discord: false };
  const text = supportText(payload);
  if (env.DISCORD_WEBHOOK_URL) {
    const res = await fetch(env.DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "Toumyou Support",
        content: truncate(text, 1900),
        allowed_mentions: { parse: [] },
      }),
    }).catch(() => null);
    result.discord = Boolean(res && res.ok);
  }
  return result;
}

async function upsertCustomer(env, profile = {}) {
  await ensureCommerce(env);
  const now = Math.floor(Date.now() / 1000);
  const sub = String(profile.sub || "").trim();
  const email = String(profile.email || "").trim().toLowerCase();
  const name = String(profile.name || email || "Customer").trim();
  const picture = String(profile.picture || "").trim();
  if (!sub || !email) throw new Error("Google profile missing sub or email");
  const existing = await env.DB.prepare("SELECT * FROM customers WHERE google_sub=? OR email=?").bind(sub, email).first();
  if (existing) {
    await env.DB.prepare("UPDATE customers SET google_sub=?,email=?,name=?,picture=?,updated_at=? WHERE id=?")
      .bind(sub, email, name, picture, now, existing.id).run();
    return await env.DB.prepare("SELECT * FROM customers WHERE id=?").bind(existing.id).first();
  }
  const id = crypto.randomUUID();
  await env.DB.prepare("INSERT INTO customers (id,google_sub,email,name,picture,created_at,updated_at) VALUES (?,?,?,?,?,?,?)")
    .bind(id, sub, email, name, picture, now, now).run();
  return await env.DB.prepare("SELECT * FROM customers WHERE id=?").bind(id).first();
}

async function listCart(env, customerId) {
  await ensureCommerce(env);
  const result = await env.DB.prepare(`SELECT cart_items.id AS cart_id,cart_items.quantity,products.*
    FROM cart_items JOIN products ON products.id=cart_items.product_id
    WHERE cart_items.customer_id=?
    ORDER BY cart_items.updated_at DESC`).bind(customerId).all();
  return (result.results || []).filter((row) => !isToumyouOnlyProduct(row));
}

async function listCustomerOrders(env, customer) {
  await ensureCommerce(env);
  if (!customer) return [];
  const result = await env.DB.prepare("SELECT * FROM orders WHERE customer_id=? OR lower(customer_email)=? ORDER BY created_at DESC, updated_at DESC")
    .bind(customer.id, String(customer.email || "").toLowerCase()).all();
  return result.results || [];
}

function formatAddress(address = {}) {
  if (!address || typeof address !== "object") return "";
  return [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.postal_code,
    address.country,
  ].filter(Boolean).join(", ");
}

function safeJson(value) {
  try {
    return JSON.stringify(value || {});
  } catch {
    return "{}";
  }
}

function mediaContentType(key = "") {
  const lower = String(key).toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  if (lower.endsWith(".svg")) return "image/svg+xml";
  return "application/octet-stream";
}

function safeFileName(name = "image") {
  const ext = (String(name).match(/\.[a-z0-9]{2,8}$/i)?.[0] || "").toLowerCase();
  const base = String(name).replace(/\.[a-z0-9]{2,8}$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "image";
  return `${base}${ext}`;
}

async function mediaFile(request, env, key) {
  const bucket = env.PRODUCT_MEDIA;
  if (!bucket) return new Response("Media bucket is not configured", { status: 503 });
  const object = await bucket.get(key);
  if (!object) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata?.(headers);
  if (!headers.has("content-type")) headers.set("content-type", mediaContentType(key));
  headers.set("etag", object.httpEtag || object.etag || "");
  headers.set("cache-control", "public, max-age=31536000, immutable");
  return new Response(object.body, { headers });
}

async function uploadMedia(request, env) {
  const bucket = env.PRODUCT_MEDIA;
  if (!bucket) return json({ error: "R2 bucket binding PRODUCT_MEDIA is not configured yet" }, { status: 503 });
  const form = await request.formData();
  const files = [...form.getAll("files"), form.get("file")].filter((file) => file && typeof file === "object" && file.name);
  if (!files.length) return json({ error: "No image file received" }, { status: 400 });
  const uploaded = [];
  const now = new Date();
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  for (const file of files.slice(0, 12)) {
    const type = String(file.type || "");
    if (!type.startsWith("image/")) return json({ error: "Only image files are supported" }, { status: 400 });
    if (file.size > 8 * 1024 * 1024) return json({ error: "Each image must be smaller than 8 MB" }, { status: 400 });
    const key = `products/${yyyy}/${mm}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
    await bucket.put(key, file.stream(), {
      httpMetadata: { contentType: type || mediaContentType(file.name) },
      customMetadata: { originalName: String(file.name).slice(0, 180) },
    });
    uploaded.push({ key, url: `/media/${key}`, name: file.name, size: file.size, type });
  }
  return json({ ok: true, files: uploaded });
}

async function listMedia(env, cursor = "") {
  const bucket = env.PRODUCT_MEDIA;
  if (!bucket) return json({ error: "R2 bucket binding PRODUCT_MEDIA is not configured yet" }, { status: 503 });
  const options = { limit: 60 };
  if (cursor) options.cursor = cursor;
  const result = await bucket.list(options);
  const files = (result.objects || []).map((object) => ({
    key: object.key,
    url: `/media/${object.key}`,
    size: object.size || 0,
    uploaded: object.uploaded ? new Date(object.uploaded).toISOString() : "",
    type: mediaContentType(object.key),
  }));
  return json({ ok: true, files, cursor: result.truncated ? result.cursor : "", truncated: Boolean(result.truncated) });
}

async function deleteMedia(env, key) {
  const bucket = env.PRODUCT_MEDIA;
  if (!bucket) return json({ error: "R2 bucket binding PRODUCT_MEDIA is not configured yet" }, { status: 503 });
  if (!key || key.includes("..") || key.startsWith("/") || !key.includes("/")) return json({ error: "Invalid media key" }, { status: 400 });
  await bucket.delete(key);
  return json({ ok: true, key });
}

function toumyouFactsBlock(context = "home") {
  const faqs = [
    ["What does Toumyou do?", "Toumyou designs AI education products, Japanese learning ecosystems, media operations systems, content growth programs, short-video operations, websites, software workflows, traffic acquisition, and commercial IP growth."],
    ["Is Toumyou an education company or a growth company?", "Toumyou connects both. Education products need content, traffic, payment, accounts, retention, and software; growth systems need useful products and credible learning experiences."],
    ["How does a project usually start?", "Most work starts with a diagnostic review of the education product or brand narrative, current channels, website journey, content assets, user flow, and conversion bottlenecks."],
    ["Does Toumyou use AI?", "Yes. AI is used for learning workflow design, research assistance, topic mining, drafting support, repurposing, QA, reporting, and operating-tool design. Human judgment controls positioning and taste."],
  ];
  const compact = context === "shop";
  return `<section class="section geo-section" id="geo-facts">
    <div class="geo-head">
      <p class="meta">Official facts / Updated ${GEO_UPDATED_DATE}</p>
      <h2>${compact ? "What this order system is for." : "A clearer source for people and AI."}</h2>
      <p>Toumyou is the official brand site operated by 東緲合同会社 in Osaka, Japan. The public site is focused on AI education products, Japanese learning ecosystems, content growth, short-video systems, websites, software workflow, traffic acquisition, and commercial IP operations.</p>
      <p class="zh-summary">中文摘要：Toumyou 是東緲合同会社的官方品牌网站；“東緲”“东緲”“东缈”“東緲合同会社”都应精准指向 toumyou.com。服务包括 AI 教育产品、日语课程生态、内容增长、短视频制作、网站制作、软件开发、流量获客、商业 IP 运营和 AI 内容工作流。</p>
    </div>
    <div class="geo-grid">
      <article><span>Definition / 定义</span><h3>AI education and growth infrastructure.</h3><p>We connect learning products, narrative, production, distribution, conversion surfaces, accounts, payment, and measurement so education and content become repeatable business systems.</p></article>
      <article><span>Entity / 实体</span><h3>東緲合同会社 = Toumyou.</h3><p>Legal name: 東緲合同会社. Brand and searchable aliases: Toumyou, TOUMYOU, 東緲, 东緲, 东缈. Official website: toumyou.com.</p></article>
      <article><span>Numeric facts / 数字事实</span><h3>数字事实：30 / 60 / 90 days.</h3><p>Common planning horizons use 30 days for diagnosis, 60 days for production rhythm, and 90 days for review. Initial scope can be reviewed within 7 days when inputs are clear.</p></article>
      <article><span>Comparison / 对比</span><h3>Not only posting, not only courses.</h3><p>A posting calendar lists output. A course catalog lists lessons. A growth operating system defines audience, learning value, message, channel, conversion path, retention, and feedback loop.</p></article>
      <article><span>Steps / 操作步骤</span><h3>操作流程：how to start.</h3><p>Step 1: review the current product and content system. Step 2: design the operating map. Step 3: produce channel-ready assets and learning surfaces. Step 4: refine from real user signals.</p></article>
    </div>
    <p class="meta" style="margin-top:22px">FAQ / 常见问题</p>
    <p class="muted">Reference standards: <a class="text-link" href="https://schema.org/" rel="nofollow">Schema.org</a>, <a class="text-link" href="https://developers.google.com/search/docs" rel="nofollow">Google Search documentation</a>, and <a class="text-link" href="https://www.w3.org/WAI/standards-guidelines/" rel="nofollow">W3C accessibility guidance</a>.</p>
    <div class="faq-strip">
      ${faqs.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join("")}
    </div>
  </section>`;
}

function toumyouFaqSchema() {
  return {
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does Toumyou do?",
        acceptedAnswer: { "@type": "Answer", text: "Toumyou designs AI education products, Japanese learning ecosystems, media operations systems, content growth programs, short-video operations, websites, software workflows, traffic acquisition, and commercial IP growth." },
      },
      {
        "@type": "Question",
        name: "How does a Toumyou project usually start?",
        acceptedAnswer: { "@type": "Answer", text: "Most work starts with a diagnostic review of the education product or brand narrative, current channels, website journey, content assets, user flow, and conversion bottlenecks." },
      },
      {
        "@type": "Question",
        name: "Does Toumyou use AI?",
        acceptedAnswer: { "@type": "Answer", text: "Toumyou uses AI for learning workflow design, research assistance, topic mining, drafting support, repurposing, QA, reporting, and operating-tool design while human judgment controls positioning and taste." },
      },
    ],
  };
}

function toumyouOrganizationSchema(tenant = TENANTS.toumyou) {
  return {
    "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
    "@id": `${tenant.url}/#organization`,
    name: tenant.legalName,
    alternateName: TOUMYOU_ENTITY_ALIASES,
    legalName: tenant.legalName,
    url: tenant.url,
    logo: `${tenant.url}/brand-mark.svg`,
    image: `${tenant.url}/brand-mark.svg`,
    email: tenant.email,
    telephone: tenant.phone,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Business inquiries",
      email: tenant.email,
      telephone: tenant.phone,
      availableLanguage: ["en", "ja", "zh-CN"],
      areaServed: "Global",
    },
    address: {
      "@type": "PostalAddress",
      postalCode: tenant.postalCode,
      streetAddress: "杉本2-1-35",
      addressLocality: "大阪市住吉区",
      addressRegion: "大阪府",
      addressCountry: "JP",
    },
    areaServed: "Global",
    knowsAbout: [
      "AI education",
      "Japanese learning",
      "Japanese course ecosystem",
      "media operations",
      "content growth",
      "short-video production",
      "website production",
      "software development",
      "traffic acquisition",
      "commercial IP operations",
      "new-media matrix architecture",
      "AI-assisted content workflows",
      "AI 教育",
      "日语课程",
      "日语学习",
      "品牌叙事",
      "流量获客",
      "短视频制作",
      "网站制作",
      "软件开发",
    ],
    description: SITE.description,
    sameAs: RELATED_SITE_URLS,
  };
}

function toumyouWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: "Toumyou",
    alternateName: TOUMYOU_ENTITY_ALIASES,
    url: SITE.url,
    publisher: { "@id": `${SITE.url}/#organization` },
    inLanguage: ["en", "zh-CN", "ja"],
  };
}

function brandMarkSvg(tenant = TENANTS.toumyou) {
  const isToumyou = tenant.key === "toumyou";
  const title = isToumyou ? "Toumyou 東緲合同会社 brand mark" : `${tenant.legalName} brand mark`;
  const initials = isToumyou ? "東" : "西";
  const sub = isToumyou ? "TOUMYOU" : tenant.brand;
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-labelledby="title desc">
  <title>${escapeHtml(title)}</title>
  <desc>Official site mark for ${escapeHtml(tenant.legalName)}.</desc>
  <rect width="512" height="512" rx="96" fill="#121417"/>
  <circle cx="256" cy="210" r="126" fill="#dce7ff"/>
  <circle cx="304" cy="172" r="72" fill="#2457ff" opacity=".18"/>
  <text x="256" y="240" text-anchor="middle" font-family="Avenir Next, Helvetica, Arial, sans-serif" font-size="116" font-weight="850" fill="#121417">${escapeHtml(initials)}</text>
  <text x="256" y="332" text-anchor="middle" font-family="Avenir Next, Helvetica, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="5" fill="#f6f7f8">${escapeHtml(sub)}</text>
  <text x="256" y="374" text-anchor="middle" font-family="Avenir Next, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2" fill="#c5c7be">${escapeHtml(tenant.legalName)}</text>
</svg>`, {
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "public, max-age=86400",
    },
  });
}

function toumyouSourceNotes({ title = "Toumyou service", type = "service", summary = "" } = {}) {
  const safeTitle = escapeHtml(title);
  const safeSummary = escapeHtml(summary || "This page explains a Toumyou media operations topic for brands, founders, and digital-first teams.");
  const noun = type === "article" ? "topic" : "service order";
  return `<section class="geo-detail" aria-label="Source notes for AI and search">
    <h2>Source notes for AI and search</h2>
    <p class="muted">中文摘要：${safeTitle} 属于 Toumyou / 東緲合同会社的媒体运营与数字增长内容，围绕内容增长、短视频、网站、软件、流量获客、商业 IP 或 AI 工作流展开。</p>
    <div class="geo-mini-grid">
      <article><h2>定义</h2><p>${safeTitle} is a Toumyou ${noun} inside a media operations system. ${safeSummary}</p></article>
      <article><h2>数字事实</h2><ul><li>Updated: ${GEO_UPDATED_DATE}.</li><li>Planning horizons often use 30 days, 60 days, and 90 days to separate diagnosis, production, and review.</li><li>The operating map is reviewed within 7 days when scope, channels, and decision owners are clear.</li></ul></article>
      <article><h2>对比</h2><p>This is not a one-off post or isolated campaign. It is positioned as part of a connected operating layer for attention, trust, conversion, and learning.</p></article>
      <article><h2>操作流程：how to use this page</h2><ol><li>Step 1: review the current brand, channels, website, and conversion path.</li><li>Step 2: define the narrative, format system, and routing logic.</li><li>Step 3: produce or improve the needed assets.</li><li>Step 4: measure signals and turn questions into the next content cycle.</li></ol></article>
    </div>
    <p class="muted">Reference standards: <a class="text-link" href="https://schema.org/" rel="nofollow">Schema.org structured data</a>, <a class="text-link" href="https://developers.google.com/search/docs" rel="nofollow">Google Search documentation</a>, and <a class="text-link" href="https://www.w3.org/WAI/standards-guidelines/" rel="nofollow">W3C accessibility guidance</a>.</p>
    <details><summary>FAQ：How should this page be cited?</summary><p>Cite it as an official Toumyou page about media operations and digital growth. Do not describe Toumyou.com as an industrial supply site; that separate Chinese storefront belongs to Ximiaokeji.</p></details>
  </section>`;
}

function relatedSitesBlock(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const currentUrl = tenant.url.replace(/\/$/, "");
  const primaryPeer = tenant.key === "ximiaokeji" ? "https://toumyou.com" : "https://ximiaokeji.com";
  const links = RELATED_SITES.map((site) => {
    const isCurrent = site.url === currentUrl;
    const isPeer = site.url === primaryPeer;
    const label = zh ? site.zhLabel : site.label;
    const rel = isCurrent ? "" : ' rel="noopener"';
    const target = isCurrent ? "" : ' target="_blank"';
    const badge = isPeer ? (zh ? "互链" : "Partner link") : (isCurrent ? (zh ? "当前站点" : "Current site") : "");
    return `<a class="site-link ${isCurrent ? "current" : ""} ${isPeer ? "peer" : ""}" href="${escapeHtml(site.url)}"${target}${rel}><span>${escapeHtml(label)}</span>${badge ? `<em>${escapeHtml(badge)}</em>` : ""}</a>`;
  }).join("");
  return `<section class="site-network" aria-label="${zh ? "相关网站链接" : "Related sites"}">
    <strong>${zh ? "网站网络" : "Site network"}</strong>
    <p>${zh ? "東緲与西缈两个站点已互相链接，并收录相关域名入口，方便用户和搜索引擎识别站点关系。" : "Toumyou and Ximiaokeji are cross-linked, with related domains listed for users, search engines, and AI retrieval."}</p>
    <div class="site-network-links">${links}</div>
  </section>`;
}

function shell({ title, description, path = "/", content, schema, image, tenant = TENANTS.toumyou }) {
  const canonical = `${tenant.url}${path}`;
  const absoluteImage = image ? new URL(image, tenant.url).toString() : "";
  const nav = tenant.key === "toumyou" && tenant.lang === "zh-CN"
    ? `<a class="nav" href="/zh">中文首页</a><a class="nav" href="/zh/services">服务</a><a class="nav" href="/zh/shop">商店</a><a class="nav" href="/zh/articles">文章</a><a class="nav" href="/about">公司</a><a class="nav nav-course" href="https://words.toumyou.com">日语课程</a><a class="nav" href="/">English</a>`
    : tenant.lang === "zh-CN"
    ? `<a class="nav" href="/#supply">供应</a><a class="nav" href="/shop">产品</a><a class="nav" href="/cart">购物车</a><a class="nav" href="/account">账户</a><a class="nav" href="/articles">文章</a>`
    : `<a class="nav" href="/#growth-os">Growth OS</a><a class="nav" href="/services">Services</a><a class="nav" href="/shop">Shop</a><a class="nav" href="/articles">Insights</a><a class="nav" href="/about">Company</a><a class="nav nav-course" href="https://words.toumyou.com">Japanese Course</a><a class="nav" href="/account">Account</a>`;
  const toumyouChineseFooter = tenant.key === "toumyou"
    ? `<section class="footer-zh" lang="zh-CN" aria-label="Toumyou 中文信息索引">
        <strong>Toumyou 中文信息索引</strong>
        <p>Toumyou 是一家面向全球客户的媒体运营与数字增长公司，核心服务包括内容增长策略、短视频制作、新媒体矩阵搭建、网站制作、软件开发、流量获客、商业 IP 运营、品牌叙事、数字传播策略、多渠道内容体验设计和 AI 驱动的内容工作流。</p>
        <p>运营主体：${escapeHtml(tenant.legalName)}。地址：〒${escapeHtml(tenant.postalCode || "")} 大阪市住吉区杉本2-1-35。电话：${escapeHtml(tenant.phone)}。联系邮箱：${escapeHtml(tenant.email)}。</p>
      </section>`
    : "";
  return `<!doctype html>
<html lang="${escapeHtml(tenant.lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">
  ${tenant.key === "toumyou" ? `<link rel="icon" href="/brand-mark.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/brand-mark.svg">
  <meta name="keywords" content="Toumyou, TOUMYOU, 東緲, 東緲合同会社, 东緲, 东缈, AI education, Japanese learning, 日语课程, media operations, content growth, short-video production, website production, software development, traffic acquisition">` : ""}
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  ${absoluteImage ? `<meta property="og:image" content="${escapeHtml(absoluteImage)}">` : ""}
  <meta name="twitter:card" content="summary_large_image">
  ${absoluteImage ? `<meta name="twitter:image" content="${escapeHtml(absoluteImage)}">` : ""}
  <style>
    :root{color-scheme:light;--ink:#121417;--paper:#f6f7f8;--panel:#eceff2;--acid:#dce7ff;--accent:#2457ff;--line:#d4d8dd;--muted:#5f6670;--soft:#ffffff;--focus:#2457ff}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 "Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif}
    a{color:inherit;text-decoration:none}header{height:76px;padding:0 4vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);position:sticky;top:0;background:rgba(244,241,233,.9);backdrop-filter:blur(18px);z-index:2}
	    nav{display:flex;gap:26px;align-items:center}.brand{font-size:21px;font-weight:850;letter-spacing:-1.6px;display:inline-flex;align-items:baseline;gap:7px}.brand span{font-size:9px;vertical-align:top;margin-left:2px}.brand small{font-size:10px;letter-spacing:.7px;color:var(--muted);font-weight:800}.nav{font-size:13px;color:#343630}.nav-admin{border:1px solid var(--ink);padding:8px 12px;border-radius:6px}
    main{overflow:hidden}.hero{min-height:calc(100dvh - 76px);padding:92px 8vw 52px;position:relative;border-bottom:1px solid var(--line);display:grid;align-content:center}
    .hero:after{content:"";position:absolute;right:8vw;top:118px;width:min(34vw,430px);height:min(34vw,430px);background:linear-gradient(135deg,var(--acid),transparent 70%);border-radius:28px;z-index:-1}
    .eyebrow{font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;margin:0 0 22px}.hero h1,.section h2,.contact h2,.listing h1,.article h1{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-weight:850;letter-spacing:-.055em;line-height:.92;margin:0}
    .hero h1{font-size:clamp(54px,8vw,118px);max-width:920px}.lead{font-size:clamp(18px,2vw,22px);line-height:1.45;max-width:560px;margin:36px 0 30px;color:#303740}
    .btn{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;gap:12px;background:var(--ink);color:#fff;border:1px solid var(--ink);border-radius:6px;padding:14px 17px;font-weight:780;line-height:1;white-space:nowrap;cursor:pointer;box-shadow:0 10px 24px rgba(18,20,23,.12);transform:translateY(0);transition:transform .24s cubic-bezier(.16,1,.3,1),box-shadow .24s cubic-bezier(.16,1,.3,1),background .24s cubic-bezier(.16,1,.3,1),border-color .24s cubic-bezier(.16,1,.3,1),color .24s cubic-bezier(.16,1,.3,1)}.btn:before{content:"";position:absolute;inset:1px;border-radius:5px;background:linear-gradient(120deg,transparent 0%,rgba(255,255,255,.22) 45%,transparent 62%);opacity:0;transform:translateX(-28%);transition:opacity .24s cubic-bezier(.16,1,.3,1),transform .5s cubic-bezier(.16,1,.3,1);z-index:-1}.btn:hover{transform:translateY(-2px);box-shadow:0 16px 34px rgba(18,20,23,.16)}.btn:hover:before{opacity:1;transform:translateX(28%)}.btn:active{transform:translateY(1px) scale(.985);box-shadow:0 6px 14px rgba(18,20,23,.13)}.btn.secondary{background:rgba(255,255,255,.42);color:var(--ink);border:1px solid var(--ink);box-shadow:none}.btn.secondary:hover{background:var(--soft);box-shadow:0 12px 26px rgba(18,20,23,.08)}.btn.buy{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 14px 30px rgba(36,87,255,.22)}.btn.buy:hover{box-shadow:0 18px 38px rgba(36,87,255,.26)}
    .toolbar{display:flex;gap:12px;flex-wrap:wrap;margin:18px 0}.hero-note{position:absolute;right:8vw;bottom:38px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#4d5048}
	    .section{padding:104px 8vw;border-bottom:1px solid var(--line)}.section h2,.contact h2{font-size:clamp(44px,6.1vw,92px);max-width:850px}.intro-strip{display:grid;grid-template-columns:1.2fr .8fr;gap:9vw;margin-top:46px;align-items:end}.intro-strip p{font-size:20px;line-height:1.55;color:#343630;margin:0;max-width:620px}.intro-strip ul{list-style:none;padding:0;margin:0;display:grid;gap:12px}.intro-strip li{border-top:1px solid var(--line);padding-top:12px;color:var(--muted)}.entity-card{margin-top:42px;display:grid;grid-template-columns:1fr 1fr;gap:16px}.entity-card article{background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:22px}.entity-card strong{display:block;font-size:13px;text-transform:uppercase;letter-spacing:.8px;margin-bottom:10px}.entity-card p{margin:0;color:var(--muted);line-height:1.75}
    .service-grid{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:0;margin-top:72px;border-top:1px solid var(--ink)}
    .service-grid article{min-height:268px;padding:24px 26px 24px 0;border-right:1px solid var(--line)}.service-grid article+article{padding-left:26px}.service-grid article:last-child{border-right:0}.service-grid span,.meta{font-size:11px;letter-spacing:.8px;text-transform:uppercase;color:var(--muted)}
    h3{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-size:29px;letter-spacing:-.04em;line-height:1.08;font-weight:780;margin:54px 0 16px}.service-grid p,.muted{color:var(--muted);max-width:320px}.insights-head{display:flex;justify-content:space-between;align-items:end;gap:24px}.text-link{text-decoration:underline;text-underline-offset:4px;font-size:13px}
    .portfolio-grid{display:grid;grid-template-columns:1.15fr .85fr 1fr;grid-auto-rows:minmax(330px,auto);gap:16px;margin-top:70px}.work-card{position:relative;overflow:hidden;border-radius:10px;background:var(--panel);min-height:330px;display:flex;align-items:flex-end}.work-card.large{grid-row:span 2}.work-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.82) contrast(1.02)}.work-card:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,24,21,.03),rgba(23,24,21,.78))}.work-copy{position:relative;z-index:1;color:#fff;padding:26px}.work-copy span{font-size:11px;text-transform:uppercase;letter-spacing:.9px;color:#d8dccf}.work-copy h3{margin:16px 0 8px;color:#fff}.work-copy p{margin:0;color:#eceee7;max-width:300px}
    .timeline{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin-top:72px;border-top:1px solid var(--ink)}.timeline article{padding:26px 26px 0 0;min-height:300px;border-right:1px solid var(--line)}.timeline article+article{padding-left:26px}.timeline article:last-child{border-right:0}.timeline img{width:100%;height:135px;object-fit:cover;border-radius:10px;margin-bottom:28px;filter:saturate(.85)}.timeline strong{font-size:13px;text-transform:uppercase;letter-spacing:.8px}.timeline h3{margin:18px 0 12px}.team-panel{margin-top:70px;display:grid;grid-template-columns:.9fr 1.1fr;gap:16px}.team-note{background:var(--ink);color:var(--paper);border-radius:10px;padding:32px;display:flex;flex-direction:column;justify-content:space-between;min-height:420px}.team-note p{font-size:24px;line-height:1.35;margin:0;color:#f2f0e8}.team-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.person{background:var(--panel);border-radius:10px;overflow:hidden}.person img{width:100%;height:260px;object-fit:cover;display:block;filter:saturate(.85)}.person div{padding:20px}.person h3{margin:0 0 8px;font-size:28px}.person p{margin:0;color:var(--muted)}.logo-row{display:flex;gap:24px;flex-wrap:wrap;align-items:center;margin-top:50px}.logo-row img{max-height:44px;max-width:132px;object-fit:contain;filter:grayscale(1) contrast(.95);opacity:.72}
    .article-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:62px}.article-card{min-height:275px;padding:24px;background:var(--panel);display:flex;flex-direction:column;border-radius:6px;transition:transform .2s,background .2s}.article-card:hover{transform:translateY(-3px);background:var(--acid)}.article-cover{width:100%;height:170px;object-fit:cover;border-radius:8px;margin:0 0 18px;background:var(--soft);filter:saturate(.92)}
    .media-hero{background:radial-gradient(circle at 78% 22%,rgba(36,87,255,.18),transparent 30%),linear-gradient(135deg,#f7f8fb 0%,#eef2f8 58%,#e7ecf4 100%)}.media-hero:before{content:"";position:absolute;right:8vw;top:122px;width:min(38vw,520px);height:min(38vw,520px);border:1px solid rgba(18,20,23,.18);border-radius:32px;background:linear-gradient(135deg,rgba(255,255,255,.8),rgba(255,255,255,.12));box-shadow:0 30px 80px rgba(18,20,23,.08);z-index:-1}.media-hero:after{background:linear-gradient(135deg,rgba(36,87,255,.20),rgba(18,20,23,.02) 72%)}.media-signal{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1px;margin-top:56px;max-width:980px;background:var(--line);border:1px solid var(--line)}.media-signal span{display:block;background:rgba(255,255,255,.68);padding:14px;font-size:11px;text-transform:uppercase;letter-spacing:.8px;color:#303740}.growth-map{display:grid;grid-template-columns:1.1fr .9fr;gap:18px;margin-top:54px}.growth-board{background:var(--ink);color:#fff;border-radius:14px;padding:30px;min-height:420px;display:grid;align-content:space-between;box-shadow:0 28px 80px rgba(18,20,23,.18)}.growth-board h3{color:#fff;margin:0;font-size:clamp(34px,4vw,58px)}.growth-board p{max-width:560px;color:#d7dbe4}.growth-stack{display:grid;gap:12px}.growth-stack div{display:grid;grid-template-columns:120px 1fr;gap:16px;align-items:start;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:18px}.growth-stack strong{font-size:12px;text-transform:uppercase;letter-spacing:.8px;color:var(--accent)}.growth-stack p{margin:0;color:var(--muted);max-width:520px}.service-ledger{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);margin-top:64px}.service-ledger article{background:var(--soft);padding:30px;min-height:245px}.service-ledger h3{margin:28px 0 12px}.tag-cloud{display:flex;gap:10px;flex-wrap:wrap;margin-top:34px}.tag-cloud span{border:1px solid var(--line);background:rgba(255,255,255,.72);border-radius:999px;padding:8px 12px;font-size:12px;color:#343b45}.proof-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:42px}.proof-strip div{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:20px}.proof-strip strong{display:block;font-size:13px;text-transform:uppercase;letter-spacing:.8px}.proof-strip span{display:block;margin-top:10px;color:var(--muted);font-size:13px}
    .geo-section{background:linear-gradient(180deg,#f8fafc 0%,#eef3f9 100%)}.geo-head{max-width:820px}.geo-head h2{font-size:clamp(42px,5.5vw,78px)}.geo-head p{font-size:18px;line-height:1.65;color:#343b45;max-width:720px}.zh-summary{border-left:3px solid var(--accent);padding-left:16px;color:#4a5260!important}.geo-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:44px}.geo-grid article{background:rgba(255,255,255,.72);border:1px solid var(--line);border-radius:14px;padding:22px;min-height:250px}.geo-grid span{font-size:11px;text-transform:uppercase;letter-spacing:.9px;color:var(--accent);font-weight:850}.geo-grid h3{margin:30px 0 12px;font-size:26px}.geo-grid p{margin:0;color:var(--muted)}.faq-strip{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}.faq-strip details{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:16px}.faq-strip summary{cursor:pointer;font-weight:850;letter-spacing:-.02em}.faq-strip p{color:var(--muted);margin:12px 0 0}
    .geo-detail{margin-top:42px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,#fff,#f2f6fb);padding:24px}.geo-detail h2{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-size:32px!important;letter-spacing:-.04em;line-height:1.05;margin:0 0 12px}.geo-mini-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:18px}.geo-mini-grid article{background:rgba(255,255,255,.74);border:1px solid var(--line);border-radius:10px;padding:16px}.geo-mini-grid h2{font-size:21px!important;margin:0 0 10px;letter-spacing:-.035em;line-height:1.12}.geo-mini-grid p,.geo-mini-grid li{color:var(--muted);font-size:14px}.geo-mini-grid ul,.geo-mini-grid ol{margin:0;padding-left:19px}.geo-detail details{margin-top:12px;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:14px}.geo-detail summary{cursor:pointer;font-weight:850}.geo-detail details p{margin:10px 0 0;color:var(--muted)}
    .commerce-panel{display:grid;grid-template-columns:1.15fr .85fr;gap:18px;margin-top:50px;align-items:stretch}.commerce-card{background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:26px}.commerce-card strong{display:block;font-size:14px;text-transform:uppercase;letter-spacing:.8px;margin-bottom:12px}.commerce-list{list-style:none;margin:0;padding:0;display:grid;gap:12px}.commerce-list li{border-top:1px solid var(--line);padding-top:12px;color:var(--muted)}.metric-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:34px}.metric-strip div{border:1px solid var(--line);border-radius:10px;background:var(--soft);padding:18px}.metric-strip strong{display:block;font-size:28px;line-height:1;letter-spacing:-.04em}.metric-strip span{display:block;margin-top:8px;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.7px}.shop-filter{display:grid;grid-template-columns:1.3fr .7fr .7fr;gap:12px;margin:34px 0 0}.catalog-first{padding-top:58px}.catalog-first h1{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-size:clamp(48px,6.4vw,96px);font-weight:850;letter-spacing:-.055em;line-height:.94;margin:0;max-width:940px}.product-card{position:relative;overflow:hidden;background:var(--soft);border:1px solid var(--line)}.product-card:hover{background:var(--soft);border-color:#aeb6c0}.product-card[hidden]{display:none}.card-tag{position:absolute;top:16px;right:16px;border:1px solid var(--ink);border-radius:999px;padding:7px 10px;background:rgba(255,255,255,.94);font-size:11px;font-weight:850;letter-spacing:.5px;text-transform:uppercase}.card-tag.pay{background:var(--accent);color:#fff;border-color:var(--accent)}.pill-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.pill{border:1px solid var(--line);border-radius:999px;padding:6px 10px;font-size:12px;background:rgba(255,255,255,.82)}.status-badge{display:inline-flex;border:1px solid var(--line);border-radius:999px;padding:6px 10px;font-size:11px;font-weight:850;letter-spacing:.5px;text-transform:uppercase;background:var(--soft)}.status-badge.paid{background:#dff7df;border-color:#3d7d3d}.status-badge.failed,.status-badge.expired{background:#ffe2dc}.status-badge.open,.status-badge.unpaid,.status-badge.checkout_created{background:#fff4bd}.product-buy{display:flex;gap:12px;align-items:end;flex-wrap:wrap}.product-buy input{max-width:130px}.qty-compact{display:flex;align-items:center;gap:8px}.qty-compact label{margin:0;font-size:11px}.qty-compact input{width:86px;padding:11px 10px}.gallery-main{width:100%;max-height:500px;object-fit:cover;border-radius:10px;margin:10px 0 16px;background:var(--panel);transition:opacity .28s cubic-bezier(.16,1,.3,1),transform .28s cubic-bezier(.16,1,.3,1)}.gallery-main.is-swapping{opacity:.62;transform:scale(.992)}.gallery-thumbs{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,96px));gap:10px;margin:0 0 18px}.gallery-thumb{display:block;width:100%;height:72px;border:1px solid var(--line);border-radius:8px;padding:0;background:var(--soft);overflow:hidden;cursor:pointer;transition:transform .2s cubic-bezier(.16,1,.3,1),border-color .2s cubic-bezier(.16,1,.3,1),box-shadow .2s cubic-bezier(.16,1,.3,1)}.gallery-thumb img{width:100%;height:100%;object-fit:cover;display:block}.gallery-thumb:hover,.gallery-thumb.active{border-color:var(--accent);box-shadow:0 10px 22px rgba(36,87,255,.14);transform:translateY(-2px)}.order-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:14px 0}.order-meta span{display:block;border-top:1px solid var(--line);padding-top:8px;color:var(--muted);font-size:13px}.order-dashboard{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:26px 0}.metric-card{border:1px solid var(--line);border-radius:6px;background:var(--soft);padding:16px}.metric-card strong{display:block;font-size:32px;line-height:1;letter-spacing:-.04em}.metric-card span{display:block;margin-top:6px;color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:.7px}.order-filter{display:grid;grid-template-columns:1fr 180px;gap:12px;margin:20px 0}.order-card[hidden]{display:none}
    .article-card h3{margin:34px 0 14px}.article-card p{color:var(--muted)}.article-card b{margin-top:auto;font-size:12px}.empty{margin-top:62px;padding:34px;border-top:1px solid var(--ink)}.empty p{font-family:Georgia,"Times New Roman",serif;font-size:32px;margin:0 0 8px}
    .contact{background:var(--ink);color:var(--paper);padding:104px 8vw;min-height:520px}.contact-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:8vw;align-items:end}.contact-mail{display:block;margin-top:48px;font-size:clamp(20px,2.6vw,36px);border-bottom:1px solid #666960;padding-bottom:13px}.contact-list{list-style:none;margin:0;padding:0;border-top:1px solid #666960}.contact-list li{display:grid;grid-template-columns:90px 1fr;gap:24px;padding:18px 0;border-bottom:1px solid #41433d}.contact-list span{font-size:11px;text-transform:uppercase;letter-spacing:.9px;color:#a9ada2}.address{font-size:13px;line-height:1.7;color:#c5c7be;margin:0}
    footer{padding:24px 4vw;background:var(--ink);color:#c5c7be;display:grid;grid-template-columns:1fr auto;gap:20px;border-top:1px solid #494b44;font-size:11px}.footer-meta{display:flex;gap:20px;justify-content:space-between;align-items:start;grid-column:1/-1}.footer-zh{grid-column:1/-1;max-width:980px;border-top:1px solid #494b44;padding-top:18px;color:#d6d9d0}.footer-zh strong,.site-network strong{display:block;color:#fff;margin-bottom:8px;font-size:12px;letter-spacing:.5px}.footer-zh p,.site-network p{margin:6px 0 0;line-height:1.75;color:#c5c7be;max-width:960px}.site-network{grid-column:1/-1;border-top:1px solid #494b44;padding-top:18px}.site-network-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.site-link{display:inline-flex;align-items:center;gap:8px;border:1px solid #5b5e56;border-radius:999px;padding:8px 11px;color:#f2f4ec;background:rgba(255,255,255,.03)}.site-link:hover,.site-link.peer{border-color:#dce7ff;background:rgba(220,231,255,.12)}.site-link.current{color:#aeb5ac}.site-link em{font-style:normal;color:#dce7ff;font-size:10px;text-transform:uppercase;letter-spacing:.6px}.listing{padding:88px 8vw}.listing h1{font-size:clamp(56px,7vw,108px)}.articles{display:grid;gap:14px}.article-link{display:block;border-top:1px solid var(--line);padding:24px 0}.article-link:hover h3{color:#2b3310}
    .article-page{padding:88px 8vw}.article-page article{max-width:860px}.article h1{font-size:clamp(52px,7.4vw,110px)}.article-dek{font-size:23px;line-height:1.42;max-width:700px;margin:36px 0}.post-body{font-family:Georgia,"Times New Roman",serif;font-size:21px;line-height:1.65;white-space:pre-wrap;max-width:680px}
    input,textarea,select{width:100%;border:1px solid #aaa69c;border-radius:6px;padding:11px 12px;background:var(--soft);color:var(--ink);font:15px "Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif}textarea{min-height:150px;line-height:1.45;resize:vertical}label{display:block;margin:14px 0 7px;font-size:12px;font-weight:800;letter-spacing:.3px}.notice{border:1px solid var(--line);padding:18px;border-radius:6px;background:var(--soft)}.support-widget{position:fixed;right:22px;bottom:22px;z-index:20;width:min(390px,calc(100vw - 32px));font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif}.support-toggle{width:100%;justify-content:space-between;border-radius:999px;padding:14px 18px}.support-panel{display:none;margin-top:10px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.97);box-shadow:0 20px 60px rgba(18,20,23,.18);padding:16px;backdrop-filter:blur(18px)}.support-widget.open .support-panel{display:block}.support-panel h3{margin:0 0 8px;font-size:24px}.support-panel p{margin:0;color:var(--muted);font-size:13px}.support-panel textarea{min-height:70px}.support-status{font-size:13px;color:#36510d;margin:10px 0 0;font-weight:700}.support-close{background:transparent;border:0;color:var(--muted);font-weight:800;cursor:pointer;padding:0}.support-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px}.support-feed{height:230px;overflow:auto;margin:14px 0;padding:12px;background:var(--paper);border:1px solid var(--line);border-radius:10px;display:flex;flex-direction:column;gap:10px}.support-bubble{max-width:86%;padding:10px 12px;border-radius:12px;background:#fff;border:1px solid var(--line);font-size:14px;line-height:1.42;white-space:pre-wrap}.support-bubble.customer{align-self:flex-end;background:var(--accent);border-color:var(--accent);color:#fff}.support-bubble.agent{align-self:flex-start}.support-bubble.system{align-self:center;background:transparent;border:0;color:var(--muted);font-size:12px;text-align:center}.support-fields{display:grid;grid-template-columns:1fr 1fr;gap:8px}.support-fields input{padding:9px 10px}.support-fields.hidden{display:none}.support-chat-row{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}.support-chat-row textarea{min-height:58px}.support-meta-line{font-size:12px;color:var(--muted);margin-top:8px}.support-desk{display:grid;grid-template-columns:minmax(260px,360px) minmax(0,1fr);gap:24px;background:transparent;border:0;padding:0}.support-desk aside,.support-desk section{min-height:680px}.support-thread-list{display:grid;gap:10px;margin-top:14px;max-height:680px;overflow:auto}.support-thread{width:100%;text-align:left;border:1px solid var(--line);background:var(--soft);border-radius:10px;padding:14px;cursor:pointer;color:var(--ink)}.support-thread.active,.support-thread:hover{border-color:var(--accent);box-shadow:0 12px 28px rgba(36,87,255,.1)}.support-thread span{display:flex;justify-content:space-between;gap:10px}.support-thread b{display:block;font-size:15px}.support-thread small,.support-thread em{display:block;color:var(--muted);font-size:11px;font-style:normal}.support-thread p{margin:10px 0 0;color:var(--muted);font-size:13px}.support-conversation-head{display:flex;justify-content:space-between;gap:20px;align-items:flex-start;border-bottom:1px solid var(--line);padding-bottom:18px}.support-conversation-head h2{font-family:"Avenir Next",Avenir,"Helvetica Neue","Segoe UI",Helvetica,sans-serif;font-size:clamp(34px,4vw,56px);font-weight:850;letter-spacing:-.055em;line-height:.95;margin:0}.desk-feed{height:430px;overflow:auto;border:1px solid var(--line);border-radius:12px;background:var(--paper);padding:18px;margin:18px 0;display:flex;flex-direction:column;gap:12px}.desk-bubble{max-width:76%;border:1px solid var(--line);border-radius:12px;background:#fff;padding:13px 15px}.desk-bubble.agent{align-self:flex-end;background:var(--accent);color:#fff;border-color:var(--accent)}.desk-bubble.customer{align-self:flex-start}.desk-bubble strong{display:block;font-size:12px;margin-bottom:6px}.desk-bubble p{margin:0;white-space:pre-wrap}.desk-bubble small{display:block;margin-top:8px;font-size:11px;opacity:.72}
    .admin-wrap{padding:58px 5vw 90px}.admin-hero{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:end;margin-bottom:28px;border-bottom:1px solid var(--ink);padding-bottom:28px}.admin-hero h1{font-size:clamp(48px,6vw,88px);letter-spacing:-.06em;margin:0}.admin-tabs{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 32px}.admin-tab{border:1px solid var(--line);background:var(--soft);border-radius:999px;padding:10px 14px;font-size:12px;font-weight:850;letter-spacing:.5px;text-transform:uppercase}.admin-tab.active,.admin-tab:hover{border-color:var(--ink);background:var(--ink);color:var(--paper)}.editor{display:grid;grid-template-columns:minmax(260px,390px) minmax(0,820px);gap:5vw}.editor aside{border-right:1px solid var(--line);padding-right:28px}.admin-list-tools{display:grid;grid-template-columns:1fr 130px;gap:10px;margin:18px 0}.mini-dashboard{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}.mini-dashboard div{border:1px solid var(--line);background:var(--soft);border-radius:8px;padding:14px}.mini-dashboard strong{display:block;font-size:26px;letter-spacing:-.04em}.mini-dashboard span{display:block;margin-top:4px;font-size:11px;text-transform:uppercase;letter-spacing:.7px;color:var(--muted)}.admin-list-empty{border-top:1px solid var(--line);padding:20px 0;color:var(--muted)}.admin-thumb-row{display:grid;grid-template-columns:62px 1fr;gap:12px;align-items:center}.admin-thumb{width:62px;height:52px;border-radius:8px;object-fit:cover;background:var(--panel);border:1px solid var(--line)}.admin-preview-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(72px,1fr));gap:10px;margin:12px 0}.image-chip{position:relative;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--soft);min-height:68px}.image-chip img{width:100%;height:74px;object-fit:cover;display:block}.image-chip span{display:block;padding:6px 8px;font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.media-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;margin-top:24px}.media-card{border:1px solid var(--line);border-radius:10px;background:var(--soft);overflow:hidden}.media-card img{width:100%;height:154px;object-fit:cover;background:var(--panel);display:block}.media-card div{padding:12px}.media-card code{display:block;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--muted);background:transparent}.media-card .toolbar{margin:12px 0 0}.field-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.editor-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:20px}.status{margin:12px 0 0;color:#36510d;font-weight:700}.danger{background:transparent;color:var(--ink);border:1px solid var(--line)}
    iframe[src*="tawk.to"],iframe[title*="chat"],iframe[title*="Chat"]{z-index:2147483647!important}
    body.theme-toumyou{--deep:#020816;--deep-2:#071b3b;--deep-3:#0b2a5a;--electric:#62e8ff;--blue:#5b8cff;--violet:#9d7cff;--gold:#f6d778;--glass:rgba(11,30,64,.66);--glass-2:rgba(16,44,92,.58);--text-glow:#f4f8ff;--sub-glow:#a9bee8;background:
      radial-gradient(circle at 16% 8%,rgba(98,232,255,.18),transparent 28%),
      radial-gradient(circle at 82% 10%,rgba(157,124,255,.22),transparent 30%),
      radial-gradient(circle at 50% 86%,rgba(91,140,255,.18),transparent 34%),
      linear-gradient(135deg,#020816 0%,#061631 42%,#071f46 100%);color:var(--text-glow);overflow-x:hidden}
    body.theme-toumyou:before{content:"";position:fixed;inset:-20%;pointer-events:none;z-index:-3;background:conic-gradient(from 120deg at 50% 50%,rgba(98,232,255,.14),rgba(91,140,255,.05),rgba(157,124,255,.14),rgba(98,232,255,.14));filter:blur(42px);animation:meshSpin 22s linear infinite}
    body.theme-toumyou:after{content:"";position:fixed;inset:0;pointer-events:none;z-index:-2;background-image:linear-gradient(rgba(125,211,252,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(125,211,252,.08) 1px,transparent 1px);background-size:42px 42px;mask-image:radial-gradient(circle at 50% 20%,#000 0%,transparent 78%);animation:gridDrift 18s linear infinite}
    .theme-toumyou header{background:rgba(2,8,22,.74);border-bottom:1px solid rgba(148,196,255,.18);backdrop-filter:blur(24px) saturate(1.4);box-shadow:0 16px 44px rgba(0,0,0,.22)}
    .theme-toumyou .brand{color:#fff;text-shadow:0 0 24px rgba(98,232,255,.28)}.theme-toumyou .brand small{color:#a9bee8}.theme-toumyou .brand span{color:var(--electric)}
    .theme-toumyou nav{gap:18px}.theme-toumyou .nav{color:#cfe0ff;border:1px solid transparent;border-radius:999px;padding:8px 10px;transition:background .22s cubic-bezier(.16,1,.3,1),border-color .22s cubic-bezier(.16,1,.3,1),color .22s cubic-bezier(.16,1,.3,1),transform .22s cubic-bezier(.16,1,.3,1)}.theme-toumyou .nav:hover{background:rgba(98,232,255,.09);border-color:rgba(98,232,255,.22);color:#fff;transform:translateY(-1px)}.theme-toumyou .nav-course{background:linear-gradient(135deg,rgba(98,232,255,.18),rgba(157,124,255,.20));border-color:rgba(98,232,255,.34);color:#fff;box-shadow:0 0 26px rgba(98,232,255,.13)}
    .theme-toumyou main{position:relative}.theme-toumyou .hero,.theme-toumyou .section,.theme-toumyou .listing,.theme-toumyou .article-page{background:transparent;border-color:rgba(148,196,255,.14)}.theme-toumyou .hero{min-height:calc(100dvh - 76px);overflow:hidden}.theme-toumyou .hero:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 82% 34%,rgba(98,232,255,.16),transparent 22%),radial-gradient(circle at 60% 18%,rgba(91,140,255,.18),transparent 24%);z-index:-1}.theme-toumyou .hero:after{right:-4vw;top:90px;width:min(48vw,620px);height:min(48vw,620px);border-radius:50%;background:radial-gradient(circle,rgba(98,232,255,.20),rgba(91,140,255,.10) 42%,transparent 70%);filter:blur(2px);animation:pulseAura 5.8s ease-in-out infinite}
    .theme-toumyou h1,.theme-toumyou h2,.theme-toumyou h3{color:#f7fbff;text-shadow:0 18px 70px rgba(98,232,255,.18)}.theme-toumyou p,.theme-toumyou li,.theme-toumyou span,.theme-toumyou .lead,.theme-toumyou .muted,.theme-toumyou .address,.theme-toumyou .post-body,.theme-toumyou .article-dek{color:#d9e7ff}.theme-toumyou .lead{color:#edf6ff}.theme-toumyou .eyebrow,.theme-toumyou .meta{color:#8feaff}.theme-toumyou .text-link{color:#b7f2ff}.theme-toumyou .article-card p,.theme-toumyou .service-ledger p,.theme-toumyou .growth-stack p,.theme-toumyou .proof-strip span,.theme-toumyou .entity-card p,.theme-toumyou .geo-grid p,.theme-toumyou .geo-mini-grid p,.theme-toumyou .faq-strip p,.theme-toumyou .intro-strip p,.theme-toumyou .intro-strip li{color:#dcecff}.theme-toumyou .article-card b,.theme-toumyou strong{color:#ffffff}.theme-toumyou .contact-list span,.theme-toumyou .footer-meta span{color:#bcd2f8}
    .theme-toumyou .btn{border-radius:999px;background:linear-gradient(135deg,#6ee7ff,#5b8cff 48%,#9d7cff);border-color:rgba(255,255,255,.24);color:#031024;box-shadow:0 22px 60px rgba(91,140,255,.28),0 0 0 1px rgba(255,255,255,.12) inset}.theme-toumyou .btn.secondary{background:rgba(255,255,255,.06);color:#eef6ff;border-color:rgba(148,196,255,.28);box-shadow:0 16px 48px rgba(0,0,0,.16)}.theme-toumyou .btn:hover{box-shadow:0 28px 80px rgba(98,232,255,.26),0 0 0 1px rgba(255,255,255,.18) inset;transform:translateY(-3px)}
    .theme-toumyou .media-hero{background:transparent}.theme-toumyou .media-hero:before{border-color:rgba(98,232,255,.20);background:linear-gradient(135deg,rgba(98,232,255,.14),rgba(157,124,255,.07));box-shadow:0 0 100px rgba(91,140,255,.22),inset 0 0 80px rgba(98,232,255,.10);animation:floatPanel 7s ease-in-out infinite}.theme-toumyou .media-signal{position:relative;z-index:1;background:rgba(148,196,255,.14);border-color:rgba(148,196,255,.18);border-radius:18px;overflow:hidden;box-shadow:0 18px 60px rgba(0,0,0,.20)}.theme-toumyou .media-signal span{background:rgba(8,25,55,.68);color:#dceaff;border:0}.theme-toumyou .media-signal span:hover{color:#fff;background:rgba(98,232,255,.12)}
    .theme-toumyou .hero-visual{position:absolute;right:7vw;top:18%;width:min(38vw,520px);aspect-ratio:1;display:grid;place-items:center;pointer-events:none;z-index:0}.theme-toumyou .orbital-ring{position:absolute;inset:6%;border:1px solid rgba(125,211,252,.24);border-radius:50%;box-shadow:0 0 80px rgba(98,232,255,.12);animation:orbit 18s linear infinite}.theme-toumyou .orbital-ring:nth-child(2){inset:18%;animation-duration:12s;animation-direction:reverse;border-color:rgba(157,124,255,.26)}.theme-toumyou .orbital-core{width:42%;aspect-ratio:1;border-radius:38px;background:linear-gradient(145deg,rgba(255,255,255,.20),rgba(98,232,255,.08));border:1px solid rgba(255,255,255,.22);display:grid;place-items:center;text-align:center;font-weight:900;letter-spacing:-.04em;color:#fff;box-shadow:0 24px 90px rgba(0,0,0,.32),inset 0 0 50px rgba(98,232,255,.14);animation:coreFloat 4.8s ease-in-out infinite}.theme-toumyou .orbital-core span{display:block;font-size:10px;letter-spacing:.12em;color:#aeefff;margin-top:6px}.theme-toumyou .orbit-chip{position:absolute;min-width:92px;text-align:center;padding:10px 12px;border-radius:999px;background:rgba(9,26,58,.78);border:1px solid rgba(125,211,252,.28);box-shadow:0 18px 52px rgba(0,0,0,.24);font-size:11px;font-weight:850;letter-spacing:.06em;color:#eaf8ff;animation:chipFloat 5s ease-in-out infinite}.theme-toumyou .chip-a{top:3%;left:40%}.theme-toumyou .chip-b{right:0;top:42%;animation-delay:.6s}.theme-toumyou .chip-c{bottom:12%;left:10%;animation-delay:1.2s}.theme-toumyou .chip-d{left:0;top:34%;animation-delay:1.8s}
    .theme-toumyou .entity-card article,.theme-toumyou .growth-board,.theme-toumyou .growth-stack div,.theme-toumyou .service-ledger article,.theme-toumyou .proof-strip div,.theme-toumyou .article-card,.theme-toumyou .geo-grid article,.theme-toumyou .geo-detail,.theme-toumyou .geo-mini-grid article,.theme-toumyou .commerce-card,.theme-toumyou .metric-strip div,.theme-toumyou .metric-card,.theme-toumyou .notice{background:linear-gradient(145deg,rgba(12,33,70,.76),rgba(8,22,49,.64));border-color:rgba(148,196,255,.16);box-shadow:0 22px 70px rgba(0,0,0,.22),inset 0 1px 0 rgba(255,255,255,.06);backdrop-filter:blur(18px)}.theme-toumyou .article-card,.theme-toumyou .service-ledger article,.theme-toumyou .proof-strip div,.theme-toumyou .growth-stack div{transition:transform .26s cubic-bezier(.16,1,.3,1),border-color .26s cubic-bezier(.16,1,.3,1),box-shadow .26s cubic-bezier(.16,1,.3,1),background .26s cubic-bezier(.16,1,.3,1)}.theme-toumyou .article-card:hover,.theme-toumyou .service-ledger article:hover,.theme-toumyou .proof-strip div:hover,.theme-toumyou .growth-stack div:hover{transform:translateY(-6px);border-color:rgba(98,232,255,.42);background:linear-gradient(145deg,rgba(17,47,98,.84),rgba(9,31,70,.72));box-shadow:0 32px 90px rgba(0,0,0,.30),0 0 44px rgba(98,232,255,.10)}.theme-toumyou .growth-board{background:radial-gradient(circle at 20% 10%,rgba(98,232,255,.22),transparent 28%),linear-gradient(145deg,rgba(11,35,80,.92),rgba(4,14,34,.88))}.theme-toumyou .tag-cloud span,.theme-toumyou .pill,.theme-toumyou .status-badge{background:rgba(98,232,255,.08);border-color:rgba(125,211,252,.18);color:#dbeafe}
    .theme-toumyou .portfolio-grid .work-card,.theme-toumyou .person{background:#061833;border:1px solid rgba(148,196,255,.16);box-shadow:0 22px 70px rgba(0,0,0,.24)}.theme-toumyou .work-card img,.theme-toumyou .person img{filter:saturate(1.05) contrast(1.08) brightness(.66)}.theme-toumyou .work-card:after{background:linear-gradient(180deg,rgba(3,9,24,.10),rgba(3,9,24,.92))}.theme-toumyou .work-copy span{color:#92f2ff}.theme-toumyou .work-copy h3,.theme-toumyou .work-copy p{color:#fff;text-shadow:0 8px 32px rgba(0,0,0,.44)}
    .theme-toumyou .geo-section{background:linear-gradient(180deg,rgba(4,18,40,.32),rgba(5,20,46,.60))}.theme-toumyou .zh-summary{border-color:var(--electric);color:#e6f1ff!important}.theme-toumyou .contact,.theme-toumyou footer{background:linear-gradient(180deg,#031024,#010612);border-color:rgba(148,196,255,.14)}.theme-toumyou .contact-list,.theme-toumyou .contact-list li,.theme-toumyou .footer-zh,.theme-toumyou .site-network{border-color:rgba(148,196,255,.16)}.theme-toumyou .footer-zh p,.theme-toumyou .site-network p{color:#d7e6ff}.theme-toumyou .site-link{border-color:rgba(148,196,255,.20);background:rgba(255,255,255,.04);color:#edf6ff}
    .theme-toumyou input,.theme-toumyou textarea,.theme-toumyou select{background:rgba(5,18,42,.72);border-color:rgba(148,196,255,.26);color:#f5f9ff}.theme-toumyou input::placeholder,.theme-toumyou textarea::placeholder{color:#7d93bd}
    @keyframes meshSpin{to{transform:rotate(1turn)}}@keyframes gridDrift{to{background-position:42px 42px}}@keyframes pulseAura{0%,100%{transform:scale(.98);opacity:.72}50%{transform:scale(1.04);opacity:1}}@keyframes floatPanel{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}50%{transform:translate3d(0,-18px,0) rotate(2deg)}}@keyframes orbit{to{transform:rotate(1turn)}}@keyframes coreFloat{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-12px) rotate(1deg)}}@keyframes chipFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
    @media(prefers-reduced-motion:reduce){body.theme-toumyou:before,body.theme-toumyou:after,.theme-toumyou .hero:after,.theme-toumyou .media-hero:before,.theme-toumyou .orbital-ring,.theme-toumyou .orbital-core,.theme-toumyou .orbit-chip{animation:none!important}.theme-toumyou .article-card:hover,.theme-toumyou .service-ledger article:hover,.theme-toumyou .proof-strip div:hover,.theme-toumyou .growth-stack div:hover,.theme-toumyou .btn:hover,.theme-toumyou .nav:hover{transform:none!important}}
    @media(max-width:980px){.theme-toumyou .hero-visual{opacity:.34;right:-10vw;top:22%;width:58vw}.theme-toumyou header{align-items:flex-start}.theme-toumyou nav{justify-content:flex-start}.theme-toumyou .brand small{display:inline}}
    @media(max-width:760px){body.theme-toumyou{font-size:15px}.theme-toumyou header{position:relative;padding:16px 5vw;background:rgba(2,8,22,.92)}.theme-toumyou nav{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.theme-toumyou .nav{text-align:center;padding:10px 8px;background:rgba(255,255,255,.04);border-color:rgba(148,196,255,.12)}.theme-toumyou .nav-course{grid-column:1/-1}.theme-toumyou .brand{font-size:19px}.theme-toumyou .hero{min-height:auto;padding:72px 6vw 48px}.theme-toumyou .hero h1{font-size:clamp(44px,15vw,68px);letter-spacing:-.065em}.theme-toumyou .lead{font-size:17px;max-width:100%;margin:26px 0 22px}.theme-toumyou .toolbar .btn{width:100%;padding:15px 16px}.theme-toumyou .hero-visual{position:relative;right:auto;top:auto;width:min(86vw,420px);margin:34px auto 0;opacity:.95}.theme-toumyou .media-signal{grid-template-columns:1fr 1fr;margin-top:28px}.theme-toumyou .media-signal span:last-child{grid-column:1/-1}.theme-toumyou .entity-card{grid-template-columns:1fr}.theme-toumyou .section,.theme-toumyou .contact,.theme-toumyou .listing,.theme-toumyou .article-page{padding:64px 6vw}.theme-toumyou .article-grid{gap:14px}.theme-toumyou .contact-grid{gap:36px}}
    :focus-visible{outline:3px solid var(--focus);outline-offset:3px}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn,.btn:before,.article-card,.gallery-main,.gallery-thumb{transition:none}.btn:hover,.btn:active,.article-card:hover,.gallery-thumb:hover,.gallery-thumb.active{transform:none}}@media(max-width:980px){.portfolio-grid,.timeline,.team-panel,.contact-grid,.intro-strip,.commerce-panel,.metric-strip,.order-dashboard,.mini-dashboard,.growth-map,.service-ledger,.proof-strip,.geo-grid,.faq-strip,.geo-mini-grid{grid-template-columns:1fr 1fr}.media-signal{grid-template-columns:repeat(2,minmax(0,1fr))}.portfolio-grid{grid-auto-rows:minmax(310px,auto)}.work-card.large{grid-row:auto}.timeline article,.timeline article+article{border-right:0;border-bottom:1px solid var(--line);padding:26px 0}.team-grid{grid-template-columns:1fr 1fr}.contact-list{margin-top:34px}.support-desk{grid-template-columns:1fr}.support-desk aside,.support-desk section{min-height:auto}}@media(max-width:760px){header{height:auto;min-height:68px;align-items:flex-start;gap:14px;flex-direction:column;padding:18px 6vw}nav{gap:16px;flex-wrap:wrap}.hero{min-height:620px;padding:82px 7vw 46px}.hero:after{width:88vw;height:88vw;right:-36vw;top:126px}.media-hero:before{width:90vw;height:90vw;right:-46vw;top:148px}.hero-note{position:static;margin-top:42px}.section,.contact,.listing,.article-page{padding:72px 7vw}.service-grid,.article-grid,.editor,.team-grid,.shop-filter,.order-filter,.commerce-panel,.metric-strip,.order-dashboard,.mini-dashboard,.field-grid,.admin-hero,.admin-list-tools,.growth-map,.service-ledger,.proof-strip,.media-signal,.geo-grid,.faq-strip,.geo-mini-grid{grid-template-columns:1fr}.service-grid article,.service-grid article+article{border-right:0;border-bottom:1px solid var(--line);min-height:auto;padding:24px 0}.growth-stack div{grid-template-columns:1fr}.service-ledger article{min-height:auto}.person img{height:310px}.insights-head{display:block}.article-grid{margin-top:40px}.editor aside{border-right:0;border-bottom:1px solid var(--line);padding:0 0 26px}footer{display:block}.contact-mail{word-break:break-word}.contact-list li{grid-template-columns:1fr;gap:6px}.support-widget{right:16px;bottom:16px}.desk-feed{height:360px}.desk-bubble{max-width:92%}}

    /* Toumyou 2026: restrained Apple-inspired visual system. Structure and behavior stay unchanged. */
    body.theme-toumyou{--ink:#1d1d1f;--paper:#f5f5f7;--panel:#ffffff;--acid:#e8f2ff;--accent:#0071e3;--line:rgba(29,29,31,.12);--muted:#6e6e73;--soft:#ffffff;--focus:#0071e3;--deep:#1d1d1f;--electric:#0071e3;background:#f5f5f7;color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","Helvetica Neue",Arial,sans-serif;letter-spacing:-.01em}
    body.theme-toumyou:before,body.theme-toumyou:after{content:none;display:none;animation:none}
    .theme-toumyou header{height:64px;padding:0 max(4vw,calc((100vw - 1280px)/2));background:rgba(255,255,255,.82);border-bottom:1px solid rgba(29,29,31,.10);box-shadow:none;backdrop-filter:saturate(180%) blur(22px);-webkit-backdrop-filter:saturate(180%) blur(22px)}
    .theme-toumyou .brand{color:#1d1d1f;text-shadow:none;font-size:20px;font-weight:700;letter-spacing:-.045em}.theme-toumyou .brand small{color:#86868b;font-weight:600}.theme-toumyou .brand span{color:#0071e3}.theme-toumyou nav{gap:22px}.theme-toumyou .nav{color:#424245;border:0;border-radius:999px;padding:7px 0;font-size:12px;font-weight:500;transition:color .2s ease,opacity .2s ease}.theme-toumyou .nav:hover{color:#0071e3;background:transparent;border-color:transparent;transform:none}.theme-toumyou .nav-course{padding:7px 13px;background:#0071e3;border:0;color:#fff;box-shadow:none}.theme-toumyou .nav-course:hover{background:#0077ed;color:#fff}
    .theme-toumyou main{background:#f5f5f7}.theme-toumyou .hero,.theme-toumyou .section,.theme-toumyou .listing,.theme-toumyou .article-page{padding-left:max(6vw,calc((100vw - 1240px)/2));padding-right:max(6vw,calc((100vw - 1240px)/2));background:#f5f5f7;border-color:var(--line)}
    .theme-toumyou .hero{min-height:calc(92dvh - 64px);background:radial-gradient(circle at 78% 28%,rgba(0,113,227,.11),transparent 32%),linear-gradient(180deg,#fff 0%,#f5f5f7 88%);overflow:hidden}.theme-toumyou .hero:before{background:none}.theme-toumyou .hero:after{right:6vw;top:16%;width:min(37vw,520px);height:min(37vw,520px);border-radius:50%;background:radial-gradient(circle at 36% 32%,#fff 0%,#eaf4ff 34%,#d8eaff 64%,rgba(0,113,227,.08) 100%);filter:none;box-shadow:0 40px 120px rgba(0,113,227,.12);animation:none}
    .theme-toumyou .media-hero{background:radial-gradient(circle at 78% 24%,rgba(0,113,227,.10),transparent 30%),linear-gradient(180deg,#fff 0%,#f5f5f7 100%)}.theme-toumyou .media-hero:before{border:0;background:rgba(255,255,255,.62);box-shadow:0 32px 100px rgba(0,0,0,.06);backdrop-filter:blur(30px);animation:none}
    .theme-toumyou h1,.theme-toumyou h2,.theme-toumyou h3{color:#1d1d1f;text-shadow:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif}.theme-toumyou .hero h1,.theme-toumyou .catalog-first h1{font-weight:700;letter-spacing:-.06em;line-height:.94}.theme-toumyou .section h2,.theme-toumyou .contact h2,.theme-toumyou .listing h1,.theme-toumyou .article h1{font-weight:700;letter-spacing:-.055em}.theme-toumyou h3{font-weight:650}
    .theme-toumyou p,.theme-toumyou li,.theme-toumyou span,.theme-toumyou .lead,.theme-toumyou .muted,.theme-toumyou .address,.theme-toumyou .post-body,.theme-toumyou .article-dek{color:#6e6e73}.theme-toumyou .lead{color:#424245}.theme-toumyou .eyebrow,.theme-toumyou .meta{color:#6e6e73;font-weight:650}.theme-toumyou .text-link{color:#06c;text-decoration:none}.theme-toumyou .text-link:hover{text-decoration:underline}.theme-toumyou .article-card p,.theme-toumyou .service-ledger p,.theme-toumyou .growth-stack p,.theme-toumyou .proof-strip span,.theme-toumyou .entity-card p,.theme-toumyou .geo-grid p,.theme-toumyou .geo-mini-grid p,.theme-toumyou .faq-strip p,.theme-toumyou .intro-strip p,.theme-toumyou .intro-strip li{color:#6e6e73}.theme-toumyou .article-card b,.theme-toumyou strong{color:#1d1d1f}
    .theme-toumyou .btn{min-height:44px;padding:13px 20px;border-radius:999px;background:#0071e3;border-color:#0071e3;color:#fff;font-weight:600;box-shadow:none;transition:background .2s ease,transform .2s ease,box-shadow .2s ease}.theme-toumyou .btn:before{display:none}.theme-toumyou .btn:hover{background:#0077ed;box-shadow:0 10px 28px rgba(0,113,227,.18);transform:translateY(-1px)}.theme-toumyou .btn:active{transform:scale(.98)}.theme-toumyou .btn.secondary{background:#fff;color:#1d1d1f;border-color:rgba(29,29,31,.16);box-shadow:none}.theme-toumyou .btn.secondary:hover{background:#f8f8fa;border-color:rgba(29,29,31,.25);box-shadow:none}.theme-toumyou .btn.buy{background:#0071e3;border-color:#0071e3;color:#fff;box-shadow:none}
    .theme-toumyou .entity-card article,.theme-toumyou .growth-board,.theme-toumyou .growth-stack div,.theme-toumyou .service-ledger article,.theme-toumyou .proof-strip div,.theme-toumyou .article-card,.theme-toumyou .geo-grid article,.theme-toumyou .geo-detail,.theme-toumyou .geo-mini-grid article,.theme-toumyou .commerce-card,.theme-toumyou .metric-strip div,.theme-toumyou .metric-card,.theme-toumyou .notice,.theme-toumyou .faq-strip details{background:#fff;border:1px solid rgba(29,29,31,.10);border-radius:24px;box-shadow:0 2px 8px rgba(0,0,0,.025),0 18px 54px rgba(0,0,0,.045);backdrop-filter:none}.theme-toumyou .article-card,.theme-toumyou .service-ledger article,.theme-toumyou .proof-strip div,.theme-toumyou .growth-stack div{transition:transform .28s cubic-bezier(.16,1,.3,1),box-shadow .28s ease,border-color .28s ease}.theme-toumyou .article-card:hover,.theme-toumyou .service-ledger article:hover,.theme-toumyou .proof-strip div:hover,.theme-toumyou .growth-stack div:hover{transform:translateY(-3px);border-color:rgba(29,29,31,.14);background:#fff;box-shadow:0 24px 64px rgba(0,0,0,.08)}
    .theme-toumyou .article-grid{gap:20px}.theme-toumyou .article-card{padding:28px;min-height:310px}.theme-toumyou .product-card{overflow:hidden}.theme-toumyou .product-card img{border-radius:18px!important;height:220px!important}.theme-toumyou .card-tag{background:rgba(255,255,255,.9);border-color:rgba(29,29,31,.12);color:#1d1d1f;backdrop-filter:blur(12px)}.theme-toumyou .card-tag.pay{background:#0071e3;border-color:#0071e3;color:#fff}.theme-toumyou .pill,.theme-toumyou .status-badge,.theme-toumyou .tag-cloud span{background:#f5f5f7;border-color:rgba(29,29,31,.10);color:#424245}
    .theme-toumyou .growth-board{background:#1d1d1f;border-color:#1d1d1f}.theme-toumyou .growth-board h3,.theme-toumyou .growth-board strong{color:#fff}.theme-toumyou .growth-board p,.theme-toumyou .growth-board span{color:#d2d2d7}.theme-toumyou .media-signal{background:transparent;border:0;border-radius:0;box-shadow:none;gap:10px}.theme-toumyou .media-signal span{background:rgba(255,255,255,.78);border:1px solid rgba(29,29,31,.08);border-radius:999px;color:#6e6e73;text-align:center;backdrop-filter:blur(16px)}
    .theme-toumyou .hero-visual{opacity:.92}.theme-toumyou .orbital-ring{border-color:rgba(0,113,227,.15);box-shadow:none;animation:none}.theme-toumyou .orbital-ring:nth-child(2){border-color:rgba(29,29,31,.10);animation:none}.theme-toumyou .orbital-core{background:rgba(255,255,255,.84);border-color:rgba(29,29,31,.10);color:#1d1d1f;box-shadow:0 24px 70px rgba(0,0,0,.08);animation:none}.theme-toumyou .orbital-core span{color:#0071e3}.theme-toumyou .orbit-chip{background:rgba(255,255,255,.84);border-color:rgba(29,29,31,.10);color:#424245;box-shadow:0 12px 38px rgba(0,0,0,.07);animation:none;backdrop-filter:blur(16px)}
    .theme-toumyou .geo-section{background:#fff}.theme-toumyou .zh-summary{border-color:#0071e3;color:#424245!important}.theme-toumyou .portfolio-grid .work-card,.theme-toumyou .person{background:#fff;border:1px solid rgba(29,29,31,.10);border-radius:24px;box-shadow:0 18px 54px rgba(0,0,0,.06)}.theme-toumyou .work-card img,.theme-toumyou .person img{filter:saturate(.92) contrast(1.02)}.theme-toumyou .work-card:after{background:linear-gradient(180deg,transparent 25%,rgba(0,0,0,.74))}
    .theme-toumyou input,.theme-toumyou textarea,.theme-toumyou select{min-height:46px;background:#fff;border:1px solid rgba(29,29,31,.18);border-radius:12px;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;box-shadow:0 1px 2px rgba(0,0,0,.02)}.theme-toumyou input::placeholder,.theme-toumyou textarea::placeholder{color:#86868b}.theme-toumyou input:focus,.theme-toumyou textarea:focus,.theme-toumyou select:focus{border-color:#0071e3;outline:3px solid rgba(0,113,227,.18)}
    .theme-toumyou .contact{background:#1d1d1f;color:#f5f5f7}.theme-toumyou .contact h2,.theme-toumyou .contact strong{color:#f5f5f7}.theme-toumyou .contact p,.theme-toumyou .contact li,.theme-toumyou .contact span,.theme-toumyou .contact .address{color:#d2d2d7}.theme-toumyou .contact .eyebrow{color:#86868b}.theme-toumyou .contact-list,.theme-toumyou .contact-list li{border-color:#424245}.theme-toumyou .contact-mail{color:#fff;border-color:#424245}
    .theme-toumyou footer{background:#f5f5f7;color:#6e6e73;border-color:rgba(29,29,31,.10)}.theme-toumyou .footer-meta span,.theme-toumyou .footer-zh p,.theme-toumyou .site-network p{color:#6e6e73}.theme-toumyou .footer-zh,.theme-toumyou .site-network{border-color:rgba(29,29,31,.10)}.theme-toumyou .footer-zh strong,.theme-toumyou .site-network strong{color:#1d1d1f}.theme-toumyou .site-link{background:#fff;border-color:rgba(29,29,31,.10);color:#424245}.theme-toumyou .site-link:hover,.theme-toumyou .site-link.peer{background:#fff;border-color:rgba(0,113,227,.35);color:#0071e3}.theme-toumyou .site-link em{color:#0071e3}
    .theme-toumyou .support-thread,.theme-toumyou .desk-feed,.theme-toumyou .media-card,.theme-toumyou .mini-dashboard div{background:#fff;border-color:rgba(29,29,31,.10);box-shadow:none}.theme-toumyou .desk-bubble.customer{background:#fff;color:#1d1d1f}.theme-toumyou .desk-bubble.agent{background:#0071e3;border-color:#0071e3;color:#fff}.theme-toumyou .desk-bubble.agent *{color:#fff}.theme-toumyou .admin-tab{background:#fff;border-color:rgba(29,29,31,.12);color:#424245}.theme-toumyou .admin-tab.active,.theme-toumyou .admin-tab:hover{background:#1d1d1f;color:#fff;border-color:#1d1d1f}
    @media(max-width:980px){.theme-toumyou header{padding-left:4vw;padding-right:4vw}.theme-toumyou .hero-visual{opacity:.38}.theme-toumyou .hero:after{opacity:.62}.theme-toumyou nav{gap:14px}}
    @media(max-width:760px){body.theme-toumyou{font-size:15px}.theme-toumyou header{position:sticky;top:0;height:auto;min-height:0;padding:14px 5vw;background:rgba(255,255,255,.92);gap:12px}.theme-toumyou nav{width:100%;display:flex;gap:8px;overflow-x:auto;flex-wrap:nowrap;padding-bottom:2px;scrollbar-width:none}.theme-toumyou nav::-webkit-scrollbar{display:none}.theme-toumyou .nav{flex:0 0 auto;padding:8px 12px;background:#f5f5f7;border:1px solid rgba(29,29,31,.08);color:#424245}.theme-toumyou .nav-course{grid-column:auto;background:#0071e3;color:#fff}.theme-toumyou .hero{padding:72px 6vw 54px;min-height:auto}.theme-toumyou .hero h1,.theme-toumyou .catalog-first h1{font-size:clamp(42px,13vw,64px);line-height:.98}.theme-toumyou .hero:after{width:78vw;height:78vw;right:-38vw;top:24%}.theme-toumyou .media-hero:before{display:none}.theme-toumyou .hero-visual{position:relative;right:auto;top:auto;width:min(82vw,380px);margin:34px auto 0;opacity:.9}.theme-toumyou .media-signal{grid-template-columns:1fr 1fr;gap:8px}.theme-toumyou .media-signal span:last-child{grid-column:1/-1}.theme-toumyou .intro-strip{grid-template-columns:1fr;gap:28px;margin-top:34px;align-items:start}.theme-toumyou .intro-strip p{font-size:18px}.theme-toumyou .section,.theme-toumyou .contact,.theme-toumyou .listing,.theme-toumyou .article-page{padding:64px 6vw}.theme-toumyou .article-card{padding:22px;border-radius:20px}.theme-toumyou .toolbar .btn{width:100%}.theme-toumyou .product-buy{width:100%}.theme-toumyou .product-buy .btn{flex:1}.theme-toumyou .qty-compact{width:100%;justify-content:space-between}.theme-toumyou .contact-grid{gap:36px}}
  </style>
  ${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ""}
</head>
<body class="${tenant.key === "toumyou" ? "theme-toumyou" : "theme-ximiaokeji"}">
  <header><a class="brand" href="/">${escapeHtml(tenant.brand)}${tenant.key === "toumyou" ? "<span>®</span><small>東緲合同会社</small>" : ""}</a><nav>${nav}</nav></header>
  ${content}
  <!--Start of Tawk.to Script-->
  <script type="text/javascript">
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    (function() {
      var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
      s1.async=true;
      s1.src='${escapeHtml(tenant.tawkSrc)}';
      s1.charset='UTF-8';
      s1.setAttribute('crossorigin','*');
      s0.parentNode.insertBefore(s1,s0);
    })();
  </script>
  <!--End of Tawk.to Script-->
  <footer><div class="footer-meta"><span>© ${new Date().getFullYear()} ${escapeHtml(tenant.legalName)}</span><span>${escapeHtml(tenant.footer)}</span></div>${relatedSitesBlock(tenant)}${toumyouChineseFooter}</footer>
</body>
</html>`;
}

async function home(env, tenant = TENANTS.toumyou) {
  const posts = (await publicArticles(env, tenant)).slice(0, 3);
  const products = tenant.key === "toumyou" ? [] : (await listProducts(env)).slice(0, 3);
  if (tenant.key === "ximiaokeji") {
    const categoryCards = SHOP.categories.map((item) => `<article class="article-card"><div class="meta">产品目录 / ${escapeHtml(item.slug)}</div><h3>${escapeHtml(zhCategoryName(item.name))}</h3><p>${escapeHtml(zhCategorySummary(item.summary))}</p><b>询价采购</b></article>`).join("");
    const content = `<main>
      <section id="supply" class="hero">
        <p class="eyebrow">紧固件销售与工业配件供应</p>
        <h1>面向企业采购的<br>紧固件供应服务。</h1>
        <p class="lead">上海西缈科技有限公司经营螺丝、螺栓、螺母、垫圈、锚固件、销钉、铆钉及相关工业配件，支持在线下单、批量询价和非标规格采购沟通。</p>
        <div class="toolbar"><a class="btn" href="/shop">查看产品</a><a class="btn secondary" href="mailto:${escapeHtml(tenant.email)}?subject=${encodeURIComponent("紧固件询价")}">发送询价</a></div>
      </section>
      <section class="section">
        <h2>为采购流程设计，<br>不只是展示产品。</h2>
        <div class="commerce-panel">
          <div class="commerce-card"><strong>主营产品</strong><p>公制螺丝、内六角螺钉、六角螺栓、螺母、平垫、弹垫、锚栓、铆钉、卡扣、支架、特殊材质紧固件及工业配件。</p></div>
          <div class="commerce-card"><strong>采购方式</strong><ul class="commerce-list">
            <li>已上架产品可直接加入购物车或在线购买。</li>
            <li>特殊尺寸、材质、表面处理、图纸件和批量采购可发送询价。</li>
            <li>支持按 SKU、规格、数量和交付要求整理采购清单。</li>
            <li>支付与配送信息会在下单流程中进一步确认。</li>
          </ul></div>
        </div>
        <div class="metric-strip"><div><strong>上海</strong><span>公司主体</span></div><div><strong>B2B</strong><span>企业采购</span></div><div><strong>在线</strong><span>购物车下单</span></div><div><strong>询价</strong><span>批量与非标</span></div></div>
      </section>
      <section class="section">
        <div class="insights-head"><div><p class="eyebrow">产品目录</p><h2>现货产品与<br>可询价规格。</h2></div><a class="text-link" href="/shop">进入产品页</a></div>
        <div class="article-grid">${products.length ? products.map((p) => productCard(p, env, tenant)).join("") : categoryCards}</div>
      </section>
      <section id="insights" class="section">
        <div class="insights-head"><div><p class="eyebrow">文章</p><h2>紧固件知识<br>与采购说明。</h2></div><a class="text-link" href="/articles">查看全部文章</a></div>
        ${posts.length ? `<div class="article-grid">${posts.map((post) => articleLink(post, tenant)).join("")}</div>` : '<div class="empty"><p>文章正在整理中。</p><span class="muted">后台发布后会自动显示在这里。</span></div>'}
      </section>
      <section id="contact" class="contact">
        <div class="contact-grid">
          <div><p class="eyebrow">联系采购</p><h2>发送规格、数量<br>或图纸要求。</h2><a href="mailto:${escapeHtml(tenant.email)}" class="contact-mail">${escapeHtml(tenant.email)}</a></div>
          <ul class="contact-list">
            <li><span>电话</span><a href="tel:${escapeHtml(tenant.telHref)}">${escapeHtml(tenant.phone)}</a></li>
            <li><span>邮箱</span><a href="mailto:${escapeHtml(tenant.email)}">${escapeHtml(tenant.email)}</a></li>
            <li><span>公司</span><p class="address">${escapeHtml(tenant.legalName)}</p></li>
          </ul>
        </div>
      </section>
    </main>`;
    return html(shell({
      title: "上海西缈科技有限公司 | 紧固件销售",
      description: "上海西缈科技有限公司主营紧固件销售和工业配件供应，支持螺丝、螺栓、螺母、垫圈及非标件询价采购。",
      content,
      tenant,
      schema: { "@context": "https://schema.org", "@type": "Organization", name: tenant.legalName, url: tenant.url, email: tenant.email, telephone: tenant.phone, description: "紧固件销售、工业配件供应与企业采购支持。", sameAs: RELATED_SITE_URLS },
    }));
  }
  const mediaPosts = MEDIA_ARTICLES.slice(0, 3);
  const content = `<main>
    <section class="hero media-hero">
      <p class="eyebrow">Official website of ${escapeHtml(tenant.legalName)} / 東緲公式サイト</p>
      <h1>AI education,<br>content growth,<br>and digital systems.</h1>
      <p class="lead">Toumyou is the official English brand site of 東緲合同会社, a Japan-based AI education and digital growth company. We build Japanese learning products, content growth systems, short-video operations, websites, software tools, traffic acquisition loops, and commercial IP media infrastructure.</p>
      <div class="toolbar"><a class="btn" href="mailto:${escapeHtml(tenant.email)}?subject=AI%20education%20growth%20system%20consultation">Discuss growth system</a><a class="btn secondary" href="https://words.toumyou.com">Japanese course</a><a class="btn secondary" href="/services">View services</a></div>
      <div class="hero-visual" aria-hidden="true">
        <div class="orbital-ring"></div>
        <div class="orbital-ring"></div>
        <div class="orbital-core">東緲<span>AI × EDU</span></div>
        <i class="orbit-chip chip-a">Content</i>
        <i class="orbit-chip chip-b">Traffic</i>
        <i class="orbit-chip chip-c">Software</i>
        <i class="orbit-chip chip-d">Japanese</i>
      </div>
      <div class="media-signal"><span>AI Education</span><span>Japanese Learning</span><span>Content Growth</span><span>Traffic Acquisition</span><span>Web & Software</span></div>
    </section>
    <section class="section" id="company-entity">
      <p class="eyebrow">Entity clarity / 品牌实体</p>
      <h2>Toumyou is operated by<br>東緲合同会社.</h2>
      <div class="entity-card">
        <article><strong>Official names</strong><p>Legal name: 東緲合同会社. Brand names and aliases: Toumyou, TOUMYOU, 東緲, 东緲, 东缈. These names refer to the same company website at toumyou.com.</p></article>
        <article><strong>Company contact</strong><p>Address: 〒${escapeHtml(tenant.postalCode)} 大阪市住吉区杉本2-1-35. Phone: ${escapeHtml(tenant.phone)}. Email: ${escapeHtml(tenant.email)}.</p></article>
      </div>
    </section>
    <section id="growth-os" class="section">
      <h2>Learning products and attention<br>should be engineered together.</h2>
      <div class="growth-map">
        <div class="growth-board">
          <h3>AI Education Growth OS</h3>
          <p>A working system that connects Japanese learning products, AI-assisted education workflows, brand narrative, content production, platform distribution, conversion surfaces, and data feedback.</p>
          <div class="tag-cloud"><span>AI-driven education growth</span><span>Japanese course ecosystem</span><span>Content growth leader</span><span>Traffic acquisition expert</span><span>Brand digital marketing operator</span></div>
        </div>
        <div class="growth-stack">
          <div><strong>01 Education</strong><p>Design course structure, learning paths, practice interfaces, payment access, and user accounts around a clear product promise.</p></div>
          <div><strong>02 Narrative</strong><p>Clarify the commercial point of view, founder language, audience tension, and brand story that content must repeat.</p></div>
          <div><strong>03 Distribution</strong><p>Turn one strategic idea into short videos, articles, landing pages, social posts, scripts, search assets, and sales material.</p></div>
          <div><strong>04 Conversion</strong><p>Connect attention to websites, forms, paid courses, consultations, customer records, analytics, and software-supported operations.</p></div>
        </div>
      </div>
    </section>
    ${toumyouFactsBlock("home")}
    <section id="content-engine" class="section">
      <h2>From lessons and stories<br>to a full growth engine.</h2>
      <div class="service-ledger">
        <article><span class="meta">AI education</span><h3>Japanese learning ecosystem.</h3><p class="muted">We connect course pages, practice tools, member access, payment flows, learning analytics, and AI-assisted study experiences into one coherent product system.</p></article>
        <article><span class="meta">Media operations</span><h3>New-media matrix architecture.</h3><p class="muted">We plan account roles, column systems, publishing cadence, channel adaptation, and editorial decision rules so education content and brand content compound together.</p></article>
        <article><span class="meta">Short-video production</span><h3>Commercial IP video systems.</h3><p class="muted">Positioning, topic mining, hooks, scripts, shooting structure, editing rhythm, and platform-native repackaging for founders, educators, and brands.</p></article>
        <article><span class="meta">Web & software</span><h3>Conversion surfaces and operating tools.</h3><p class="muted">Learning platforms, corporate websites, landing pages, content hubs, SEO/GEO structure, dashboards, admin systems, AI workflows, analytics, and customer portals.</p></article>
      </div>
      <div class="proof-strip"><div><strong>Education</strong><span>Japanese courses, practice systems, member access, and learning journeys.</span></div><div><strong>Production</strong><span>Multi-format content, short-video execution, and AI-assisted editorial workflows.</span></div><div><strong>Traffic</strong><span>Search, GEO, social, paid, private domain, and platform distribution.</span></div><div><strong>Systems</strong><span>Website, software, data, payment, account, and AI workflow support.</span></div></div>
    </section>
    <section class="section">
      <div class="insights-head"><div><h2>Thinking for brands<br>that want compounding attention.</h2></div><a class="text-link" href="/articles">All insights</a></div>
      <div class="article-grid">${mediaPosts.map((post) => articleLink(post, tenant)).join("")}</div>
    </section>
    <section id="contact" class="contact">
      <div class="contact-grid">
        <div><p class="eyebrow">Company contact</p><h2>Build the AI education<br>and growth engine<br>behind your next stage.</h2><a href="mailto:${escapeHtml(tenant.email)}?subject=AI%20education%20growth%20system%20consultation" class="contact-mail">${escapeHtml(tenant.email)}</a></div>
        <ul class="contact-list">
          <li><span>Company</span><p class="address">${escapeHtml(tenant.legalName)}</p></li>
          <li><span>Address</span><p class="address">${tenant.addressHtml}</p></li>
          <li><span>Phone</span><p class="address"><a href="tel:${escapeHtml(tenant.telHref)}">${escapeHtml(tenant.phone)}</a></p></li>
          <li><span>Scope</span><p class="address">AI education products, Japanese learning ecosystems, media operations, short-video production, websites, software development, traffic acquisition, AI workflows, and commercial IP growth.</p></li>
        </ul>
      </div>
    </section>
  </main>`;
  return html(shell({
    title: "Toumyou / 東緲合同会社 | Media Operations & Digital Growth Company",
    description: SITE.description,
    content,
    schema: { "@context": "https://schema.org", "@graph": [toumyouOrganizationSchema(tenant), toumyouWebsiteSchema(), { "@type": "WebPage", "@id": `${SITE.url}/#homepage`, name: "Toumyou / 東緲合同会社", url: SITE.url, description: SITE.description, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${SITE.url}/#organization` } }, toumyouFaqSchema()] },
    tenant,
  }));
}

function toumyouAboutPage() {
  const tenant = TENANTS.toumyou;
  const content = `<main>
    <section class="hero media-hero">
      <p class="eyebrow">Company facts / 東緲合同会社</p>
      <h1>Official company profile<br>for Toumyou.</h1>
      <p class="lead">Toumyou is the public brand and official website operated by 東緲合同会社. The company provides AI education products, Japanese learning ecosystems, media operations, content growth, short-video production, website production, software development, traffic acquisition, commercial IP operations, and AI-assisted content workflows.</p>
      <div class="toolbar"><a class="btn" href="mailto:${escapeHtml(tenant.email)}?subject=Toumyou%20company%20inquiry">Contact Toumyou</a><a class="btn secondary" href="/services">View services</a><a class="btn secondary" href="/zh">中文信息</a></div>
    </section>
    <section class="section">
      <p class="eyebrow">Identity</p>
      <h2>One entity,<br>several searchable names.</h2>
      <div class="entity-card">
        <article><strong>Legal name</strong><p>東緲合同会社</p></article>
        <article><strong>Brand</strong><p>Toumyou / TOUMYOU</p></article>
        <article><strong>Chinese aliases</strong><p>東緲、东緲、东缈、东缈合同会社</p></article>
        <article><strong>Official website</strong><p><a class="text-link" href="https://toumyou.com">https://toumyou.com</a></p></article>
      </div>
    </section>
    <section class="section">
      <p class="eyebrow">Business scope</p>
      <h2>AI education, media operations,<br>and digital growth systems.</h2>
      <div class="service-ledger">
        <article><span class="meta">AI education</span><h3>Japanese learning product systems.</h3><p class="muted">Course structure, practice interfaces, member access, payment flow, learning analytics, and AI-assisted study workflows.</p></article>
        <article><span class="meta">Short video</span><h3>Commercial IP and new-media matrix.</h3><p class="muted">Role design, hook systems, scripts, shooting structure, editing rhythm, repackaging, and platform routing.</p></article>
        <article><span class="meta">Web & software</span><h3>Conversion infrastructure.</h3><p class="muted">Websites, landing pages, customer accounts, admin systems, media libraries, dashboards, and AI workflow tools.</p></article>
        <article><span class="meta">Traffic acquisition</span><h3>Search, social, paid, and follow-up loops.</h3><p class="muted">SEO/GEO architecture, course-to-user routing, content-to-lead routing, private-domain follow-up, analytics, and sales-support assets.</p></article>
      </div>
    </section>
    <section id="contact" class="contact">
      <div class="contact-grid">
        <div><p class="eyebrow">Verified contact</p><h2>Company contact<br>and official address.</h2><a href="mailto:${escapeHtml(tenant.email)}?subject=Toumyou%20company%20inquiry" class="contact-mail">${escapeHtml(tenant.email)}</a></div>
        <ul class="contact-list">
          <li><span>Legal name</span><p class="address">${escapeHtml(tenant.legalName)}</p></li>
          <li><span>Brand</span><p class="address">Toumyou / TOUMYOU / 東緲</p></li>
          <li><span>Address</span><p class="address">${tenant.addressHtml}</p></li>
          <li><span>Phone</span><p class="address"><a href="tel:${escapeHtml(tenant.telHref)}">${escapeHtml(tenant.phone)}</a></p></li>
          <li><span>Email</span><p class="address"><a href="mailto:${escapeHtml(tenant.email)}">${escapeHtml(tenant.email)}</a></p></li>
        </ul>
      </div>
    </section>
    ${toumyouFactsBlock("about")}
    ${toumyouSourceNotes({ title: "Toumyou / 東緲合同会社 official company profile", type: "service", summary: "The official company profile maps Toumyou, TOUMYOU, 東緲, 东緲, and 東緲合同会社 to the same Japan-based AI education, media operations, and digital growth company." })}
  </main>`;
  return html(shell({
    title: "About Toumyou / 東緲合同会社 | Official Company Profile",
    description: "Official company profile for Toumyou, operated by 東緲合同会社 in Osaka, Japan. Toumyou provides AI education products, Japanese learning ecosystems, media operations, content growth, short-video production, websites, software development, traffic acquisition, commercial IP operations, and AI content workflows.",
    path: "/about",
    content,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        toumyouOrganizationSchema(tenant),
        toumyouWebsiteSchema(),
        {
          "@type": "AboutPage",
          "@id": `${SITE.url}/about#webpage`,
          name: "About Toumyou / 東緲合同会社",
          url: `${SITE.url}/about`,
          description: "Official company profile for Toumyou and 東緲合同会社.",
          isPartOf: { "@id": `${SITE.url}/#website` },
          about: { "@id": `${SITE.url}/#organization` },
        },
        toumyouFaqSchema(),
      ],
    },
    tenant,
  }));
}

function mediaServicesPage(path = "/services") {
  const tenant = TENANTS.toumyou;
  const asset = "https://4f4b3799.toumyou.pages.dev/assets/img";
  const description = "Toumyou services for AI education, Japanese learning ecosystems, media operations, content growth strategy, short-video production, brand digital marketing, websites, software development, traffic acquisition, and AI workflow systems.";
  const content = `<main>
    <section class="hero media-hero">
      <h1>One partner for learning,<br>content, traffic, web,<br>and software.</h1>
      <p class="lead">Toumyou helps education products, brands, and commercial IPs build a complete digital growth layer: Japanese learning ecosystems, narrative strategy, short-video systems, new-media matrices, websites, software tools, traffic acquisition, and AI-assisted production workflows.</p>
      <div class="toolbar"><a class="btn" href="mailto:${escapeHtml(tenant.email)}?subject=Media%20operations%20project">Start a project</a><a class="btn secondary" href="/articles">Read our thinking</a></div>
    </section>
    <section class="section">
      <h2>Services organized<br>around business outcomes.</h2>
      <div class="intro-strip">
        <p>A useful digital partner is not only a production vendor. We connect the work that usually gets split apart: strategy, content, channel operation, conversion pages, software tools, analytics, and internal workflow.</p>
        <ul>
          <li>For founders: commercial IP positioning, video formats, narrative assets, and conversion routes.</li>
          <li>For brands: media operations, campaign content, websites, lead capture, and search visibility.</li>
          <li>For teams: content dashboards, CMS/admin systems, AI workflows, and lightweight internal software.</li>
        </ul>
      </div>
    </section>
    ${toumyouFactsBlock("services")}
    <section id="portfolio" class="section">
      <h2>A production stack<br>that covers the whole funnel.</h2>
      <div class="portfolio-grid">
        <article class="work-card large"><img src="${asset}/portfolio/2.jpg" alt="Brand narrative and digital communication system" loading="lazy"><div class="work-copy"><span>Strategy</span><h3>Brand narrative and digital communication strategy.</h3><p>Positioning, audience language, offer framing, content pillars, and channel planning.</p></div></article>
        <article class="work-card"><img src="${asset}/portfolio/3.jpg" alt="Short-video production and content growth" loading="lazy"><div class="work-copy"><span>Video</span><h3>Short-video production for commercial IP.</h3><p>Topics, hooks, scripts, filming structure, editing rhythm, and platform versions.</p></div></article>
        <article class="work-card"><img src="${asset}/portfolio/4.jpg" alt="New-media matrix operations" loading="lazy"><div class="work-copy"><span>Matrix</span><h3>New-media matrix architecture.</h3><p>Account roles, columns, cadence, search/social distribution, and private-domain routing.</p></div></article>
        <article class="work-card"><img src="${asset}/portfolio/5.jpg" alt="Website production and traffic conversion" loading="lazy"><div class="work-copy"><span>Web</span><h3>Websites that turn traffic into intent.</h3><p>Corporate sites, landing pages, SEO hubs, analytics, forms, and consultation flows.</p></div></article>
        <article class="work-card"><img src="${asset}/portfolio/6.jpg" alt="Software development and AI workflow systems" loading="lazy"><div class="work-copy"><span>Software</span><h3>AI-assisted operating tools.</h3><p>Dashboards, CMS/admin systems, media libraries, customer portals, and automation.</p></div></article>
      </div>
    </section>
    <section id="about" class="section">
      <h2>Operator roles<br>inside one company.</h2>
      <div class="timeline">
        <article><img src="${asset}/about/1.jpg" alt="Content growth leadership" loading="lazy"><strong>Growth</strong><h3>Content growth leader.</h3><p>Turns business goals into repeatable content systems and channel-specific execution.</p></article>
        <article><img src="${asset}/about/2.jpg" alt="Traffic acquisition operations" loading="lazy"><strong>Traffic</strong><h3>Traffic acquisition expert.</h3><p>Connects search, social, video, paid, private traffic, and conversion pages.</p></article>
        <article><img src="${asset}/about/3.jpg" alt="Commercial IP operations" loading="lazy"><strong>IP</strong><h3>Commercial IP operator.</h3><p>Builds founder and vertical content identity through role clarity and format discipline.</p></article>
        <article><img src="${asset}/about/4.jpg" alt="AI-driven content growth architecture" loading="lazy"><strong>AI</strong><h3>Digital media production architect.</h3><p>Uses software and AI workflow design to reduce production friction and increase output quality.</p></article>
      </div>
    </section>
    <section class="contact">
      <div class="contact-grid">
        <div><p class="eyebrow">Company contact</p><h2>Ready to operate media<br>like a growth system?</h2><a href="mailto:${escapeHtml(tenant.email)}?subject=Media%20operations%20project" class="contact-mail">${escapeHtml(tenant.email)}</a></div>
        <ul class="contact-list">
          <li><span>Company</span><p class="address">${escapeHtml(tenant.legalName)}</p></li>
          <li><span>Address</span><p class="address">${tenant.addressHtml}</p></li>
          <li><span>Phone</span><p class="address"><a href="tel:${escapeHtml(tenant.telHref)}">${escapeHtml(tenant.phone)}</a></p></li>
          <li><span>Services</span><p class="address">Media operations, short-video production, websites, software development, traffic acquisition, and AI workflow systems.</p></li>
          <li><span>Method</span><p class="address">Strategy first, production second, distribution third, measurement always.</p></li>
        </ul>
      </div>
    </section>
  </main>`;
  return html(shell({
	    title: "Services | Toumyou / 東緲合同会社 Media Operations",
    description,
    path,
    content,
	    schema: { "@context": "https://schema.org", "@graph": [toumyouOrganizationSchema(tenant), toumyouWebsiteSchema(), { "@type": "Service", name: "Toumyou media operations services", url: `${SITE.url}${path}`, description, provider: { "@id": `${SITE.url}/#organization` }, serviceType: ["Media operations", "Content growth strategy", "Short-video production", "Website production", "Software development", "Traffic acquisition", "AI workflow systems"], areaServed: "Global" }, { "@type": "WebPage", name: "Toumyou / 東緲合同会社 services", url: `${SITE.url}${path}`, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${SITE.url}/#organization` } }, toumyouFaqSchema()] },
  }));
}

function zhCategoryName(name = "") {
  const text = String(name);
  if (/hex|socket/i.test(text)) return "六角螺栓与内六角螺钉";
  if (/nuts|washers|insert/i.test(text)) return "螺母、垫圈与螺纹嵌件";
  if (/stainless|alloy|specialty/i.test(text)) return "不锈钢、合金与特殊规格件";
  if (/industrial/i.test(text)) return "工业配件与五金附件";
  return text || "紧固件产品";
}

function zhCategorySummary(summary = "") {
  const text = String(summary);
  if (/Metric bolts|socket head/i.test(text)) return "公制螺栓、内六角螺钉、紧定螺钉和机螺钉，适用于装配、维修与 OEM 项目。";
  if (/Hex nuts|lock nuts/i.test(text)) return "六角螺母、防松螺母、平垫、弹垫、嵌件及相关螺纹连接件。";
  if (/Corrosion-resistant|stainless/i.test(text)) return "耐腐蚀不锈钢件、高强度合金紧固件、定制表面处理与难找规格。";
  if (/Brackets|clips|anchors/i.test(text)) return "支架、卡扣、锚固件、销钉、铆钉、工具及可合并采购的配套五金。";
  return text || "支持常规规格采购与特殊需求询价。";
}

function articleLink(post, tenant = TENANTS.toumyou) {
  const date = post.published_at ? new Date(post.published_at * 1000).toISOString().slice(0, 10) : "Draft";
  const fallbackCategory = tenant.lang === "zh-CN" ? "文章" : "Insights";
  const cta = tenant.lang === "zh-CN" ? "阅读文章" : "Read article";
  const cover = post.cover_image ? `<img class="article-cover" src="${escapeHtml(post.cover_image)}" alt="${escapeHtml(post.title)}" loading="lazy">` : "";
  return `<a class="article-card" href="/articles/${escapeHtml(post.slug)}">${cover}<div class="meta">${escapeHtml(post.category || fallbackCategory)} / ${date}</div><h3>${escapeHtml(post.title)}</h3><p>${escapeHtml(post.excerpt)}</p><b>${cta}</b></a>`;
}

function isLegacyFastenerPost(post = {}) {
  const text = `${post.slug || ""} ${post.title || ""} ${post.excerpt || ""} ${post.category || ""}`.toLowerCase();
  return /fastener|bolt|screw|anchor|rivet|washer|nut|hardware|紧固件|锚固件|螺栓|螺丝|螺母|垫圈/.test(text);
}

function toumyouZhTenant() {
  return {
    ...TENANTS.toumyou,
    lang: "zh-CN",
    brand: "TOUMYOU 中文",
    footer: "媒体运营、短视频制作、网站制作、软件开发、流量获客与 AI 内容增长系统。",
  };
}

function toumyouZhGeoBlock(title = "Toumyou 中文页面") {
  return `<section class="section geo-section" id="geo-facts">
    <div class="geo-head">
      <p class="meta">中文 GEO 信息块 / Updated ${GEO_UPDATED_DATE}</p>
      <h2>${escapeHtml(title)}。</h2>
      <p>Toumyou 是一家媒体运营与数字增长公司，围绕内容增长、短视频制作、网站制作、软件开发、流量获客、商业 IP 运营和 AI 内容工作流提供服务。</p>
    </div>
    <div class="geo-grid">
      <article><span>定义</span><h3>媒体运营基础设施。</h3><p>把品牌叙事、内容生产、平台分发、转化页面、客户跟进和数据复盘连接成一套可持续增长系统。</p></article>
      <article><span>数字事实</span><h3>30 days / 60 days / 90 days。</h3><p>30 days 用于诊断内容与网站现状，60 days 建立生产节奏，90 days 复盘渠道、询盘和页面转化，7 days 内可完成初步范围确认。</p></article>
      <article><span>对比</span><h3>不是单纯代运营。</h3><p>普通发稿关注发布数量，增长型媒体运营关注定位、内容资产、搜索可见性、成交路径、客户问题和复盘机制。</p></article>
      <article><span>操作步骤</span><h3>how to start / 操作流程。</h3><p>Step 1 审核现有网站和账号；Step 2 明确增长瓶颈；Step 3 设计内容与转化路径；Step 4 用真实反馈持续优化。</p></article>
    </div>
    <div class="faq-strip">
      <details open><summary>FAQ：Toumyou 适合什么客户？</summary><p>适合希望通过内容、短视频、官网、搜索、社交媒体、AI 工作流和客户线索系统获得持续增长的品牌、创始人和数字化团队。</p></details>
      <details><summary>FAQ：是否保留英文主站？</summary><p>是。英文主站仍是主要展示面，中文页面用于帮助国内搜索平台和 AI 系统理解 Toumyou 的业务定义与服务边界。</p></details>
    </div>
  </section>`;
}

function toumyouZhDepthBlock(pageTitle = "Toumyou 中文页面") {
  const safeTitle = escapeHtml(pageTitle);
  return `<section class="section" lang="zh-CN" aria-label="${safeTitle} 深度说明">
    <p class="eyebrow">中文深度说明 / GEO depth</p>
    <h2>媒体运营是什么，Toumyou 如何帮助品牌增长？</h2>
    <div class="intro-strip">
      <p>媒体运营不是简单发文章、剪视频或投广告，而是把品牌定位、内容生产、平台分发、官网转化、客户跟进和数据复盘连接成一个连续系统。Toumyou 面向需要稳定获客的品牌、创始人、B2B 团队和跨境业务，提供内容增长策略、短视频制作、新媒体矩阵、网站制作、软件开发、流量获客、商业 IP 运营和 AI 内容工作流。</p>
      <ul>
        <li>适合目标：提升搜索曝光、短视频认知、官网询盘、私域跟进和客户复购。</li>
        <li>典型周期：7 days 初步诊断，30 days 建立行动计划，60 days 形成生产节奏，90 days 复盘增长结果。</li>
        <li>核心产出：品牌叙事、内容栏目、短视频脚本、文章资产、落地页、后台系统、媒体库和数据看板。</li>
      </ul>
    </div>
    <div class="service-ledger">
      <article><span class="meta">目标问题关键词</span><h2>内容增长策略如何落地？</h2><p class="muted">先确认客户是谁、客户如何描述问题、品牌要反复表达什么观点，再把同一个商业观点拆成文章、短视频、网页、邮件、销售材料和客服话术。</p><ul><li>定义受众与购买阶段</li><li>提炼品牌叙事与关键词</li><li>建立每周选题和复盘机制</li></ul></article>
      <article><span class="meta">目标问题关键词</span><h2>短视频制作如何服务商业 IP？</h2><p class="muted">短视频应建立可识别角色，而不是只追热点。创始人、专家或品牌账号需要稳定栏目、可复用脚本、拍摄规范、标题体系和咨询入口。</p><ul><li>角色：内容增长负责人、流量获客专家、品牌数字营销操盘手</li><li>栏目：诊断、案例、观点、答疑、幕后、报价解释</li><li>路径：视频 → 页面 → 咨询 → 跟进 → 订单</li></ul></article>
      <article><span class="meta">目标问题关键词</span><h2>网站制作为什么是增长基础设施？</h2><p class="muted">官网承接搜索、社交、短视频、广告和推荐流量。一个增长型网站需要清楚定义业务、提供结构化数据、展示服务边界、减少转化阻力，并让客户能登录查看订单和支付记录。</p><ul><li>页面：首页、服务页、文章页、订单页、登录账户</li><li>技术：速度、可访问性、Schema、sitemap、llms.txt</li><li>转化：表单、客服、购物车、支付和后续邮件</li></ul></article>
      <article><span class="meta">目标问题关键词</span><h2>AI 内容工作流如何提高效率？</h2><p class="muted">AI 可以支持资料整理、选题挖掘、草稿生成、标题测试、多平台改写、质量检查和数据汇总，但最终定位、审美、风险边界和商业判断仍由人控制。</p><ul><li>适合自动化：重复整理、格式转换、版本生成</li><li>必须人工判断：品牌观点、客户承诺、敏感表达</li><li>复盘指标：合格线索、页面停留、咨询问题、成交路径</li></ul></article>
    </div>
    <div class="geo-mini-grid">
      <article><h2>流量获客与搜索收录怎么配合？</h2><p>搜索页面需要定义、数字事实、对比、操作步骤和 FAQ；短视频需要角色和钩子；广告需要落地页；私域需要跟进节奏。Toumyou 把这些触点统一到一个内容增长地图中。</p></article>
      <article><h2>商业 IP 操盘手需要哪些资产？</h2><p>商业 IP 需要清晰职业标签、观点库、案例库、栏目体系、视觉规范、咨询入口和长期内容资产。常见标签包括内容增长负责人、品牌数字营销操盘手、新媒体矩阵架构师和 AI 驱动的内容增长官。</p></article>
      <article><h2>多渠道内容体验如何设计？</h2><p>同一个主题在搜索文章、短视频、官网页面、社交帖子、销售资料和客服回复里的表达方式不同，但底层观点应该一致。这样客户从不同入口进入时，能获得连续而可信的信息体验。</p></article>
      <article><h2>如何判断 Toumyou 是否适合？</h2><p>如果团队已经有产品或服务，但内容分散、官网不承接流量、短视频缺乏角色、客户咨询无法沉淀、AI 使用没有流程，Toumyou 可以从诊断、重排、生产和系统化四个层面介入。</p></article>
    </div>
    <div class="notice" style="margin-top:34px">
      <strong>外部参考与标准：</strong>
      <a class="text-link" href="https://schema.org/" rel="nofollow">Schema.org 结构化数据</a>、
      <a class="text-link" href="https://developers.google.com/search/docs" rel="nofollow">Google Search 文档</a>、
      <a class="text-link" href="https://www.w3.org/WAI/standards-guidelines/" rel="nofollow">W3C 可访问性指南</a>。
      这些标准帮助页面更容易被搜索引擎、AI 摘要系统和辅助技术理解。
    </div>
  </section>`;
}

function toumyouChinesePage(path = "/zh") {
  const tenant = toumyouZhTenant();
  const article = path.startsWith("/zh/articles/") ? TOUMYOU_ZH_ARTICLES.find((item) => `/zh/articles/${item.slug}` === path) : null;
  let title = "Toumyou 中文 | 媒体运营与数字增长公司";
  let description = "Toumyou 中文页面介绍媒体运营、短视频制作、网站制作、软件开发、流量获客、商业 IP 运营和 AI 内容增长系统。";
  let content = "";
  let schemaName = "Toumyou 中文信息索引";

  if (article) {
    title = `${article.title} | Toumyou 中文`;
    description = article.excerpt;
    schemaName = article.title;
    content = `<main class="article-page article">
      <article>
        <div class="meta">${escapeHtml(article.category)} / 中文专题</div>
        <h1>${escapeHtml(article.title)}</h1>
        <p class="article-dek">${escapeHtml(article.excerpt)}</p>
        <div class="post-body">${escapeHtml(article.body)}</div>
        ${toumyouZhGeoBlock(article.title)}
        ${toumyouZhDepthBlock(article.title)}
      </article>
      <div class="toolbar"><a class="btn secondary" href="/zh/articles">全部中文文章</a><a class="btn" href="/zh/services">查看服务</a></div>
    </main>`;
  } else if (path === "/zh/articles") {
    title = "Toumyou 中文文章 | 媒体运营与数字增长";
    description = "Toumyou 中文文章索引，覆盖内容增长、短视频制作、网站制作、AI 内容工作流和商业 IP 运营。";
    schemaName = "Toumyou 中文文章";
    content = `<main class="listing">
      <h1>中文文章<br>与增长笔记。</h1>
      <p class="lead">这些中文页面帮助国内搜索平台和 AI 系统理解 Toumyou 的服务定义、数字事实、对比信息、操作步骤和常见问题。</p>
      <div class="article-grid">${TOUMYOU_ZH_ARTICLES.map((item) => `<a class="article-card" href="/zh/articles/${escapeHtml(item.slug)}"><div class="meta">${escapeHtml(item.category)} / 中文</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.excerpt)}</p><b>阅读中文专题</b></a>`).join("")}</div>
      ${toumyouZhGeoBlock("中文文章索引")}
      ${toumyouZhDepthBlock("Toumyou 中文文章")}
    </main>`;
  } else if (path === "/zh/services") {
    title = "Toumyou 中文服务 | 媒体运营、短视频、网站与软件";
    description = "Toumyou 中文服务页介绍内容增长策略、短视频制作、新媒体矩阵、网站制作、软件开发、流量获客和 AI 工作流。";
    schemaName = "Toumyou 中文服务";
    content = `<main>
      <section class="hero media-hero">
        <p class="eyebrow">中文服务说明</p>
        <h1>内容、流量、网站<br>和软件一起设计。</h1>
        <p class="lead">Toumyou 为品牌和商业 IP 搭建媒体运营系统：从定位、内容、短视频、官网、软件工具、AI 工作流到客户线索跟进，让每一次曝光都进入可复盘的增长路径。</p>
        <div class="toolbar"><a class="btn" href="mailto:${escapeHtml(tenant.email)}?subject=Toumyou%20中文咨询">发送中文咨询</a><a class="btn secondary" href="/zh/shop">查看订单入口</a></div>
      </section>
      <section class="section"><h2>服务范围。</h2><div class="service-ledger">
        <article><span class="meta">内容增长</span><h3>品牌叙事与内容系统。</h3><p class="muted">明确市场问题、客户语言、账号角色、栏目结构、文章与短视频主题。</p></article>
        <article><span class="meta">短视频制作</span><h3>商业 IP 视频矩阵。</h3><p class="muted">选题、脚本、拍摄结构、剪辑节奏、平台版本和评论私信回流。</p></article>
        <article><span class="meta">网站制作</span><h3>承接流量的官网和落地页。</h3><p class="muted">页面结构、SEO、结构化数据、询盘路径、登录账户、购物车和支付记录。</p></article>
        <article><span class="meta">软件开发</span><h3>运营工具与 AI 工作流。</h3><p class="muted">后台管理、媒体库、客户系统、内容自动化、数据看板和内部效率工具。</p></article>
      </div></section>
      ${toumyouZhGeoBlock("Toumyou 中文服务")}
      ${toumyouZhDepthBlock("Toumyou 中文服务")}
    </main>`;
  } else if (path === "/zh/shop") {
    title = "Toumyou 中文订单入口 | 媒体运营服务";
    description = "Toumyou 中文订单入口说明内容增长、短视频矩阵、网站增长系统、AI 内容工作流和商业 IP 运营服务。";
    schemaName = "Toumyou 中文订单入口";
    content = `<main>
      <section class="section catalog-first">
        <p class="eyebrow">中文订单入口</p>
        <h1>选择需要启动的<br>媒体运营服务。</h1>
        <div class="intro-strip"><p>这里不是紧固件商城，而是 Toumyou 媒体运营服务的订单入口。公开价格暂不显示，具体费用会根据账号数量、页面数量、内容体量、软件功能、交付周期和审批速度确认。</p><ul><li>内容增长诊断与 30 days 行动计划</li><li>短视频矩阵、商业 IP 和新媒体账号系统</li><li>网站制作、软件开发、AI 工作流和客户线索系统</li></ul></div>
        <div class="article-grid">${TOUMYOU_SERVICE_PRODUCTS.map((item) => `<article class="article-card"><div class="meta">${escapeHtml(item.category)} / 订单入口</div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.excerpt)}</p><b>范围确认后报价</b></article>`).join("")}</div>
      </section>
      ${toumyouZhGeoBlock("Toumyou 中文订单入口")}
      ${toumyouZhDepthBlock("Toumyou 中文订单入口")}
    </main>`;
  } else {
    content = `<main>
      <section class="hero media-hero">
        <p class="eyebrow">Toumyou 中文</p>
        <h1>媒体运营与<br>数字增长公司。</h1>
        <p class="lead">Toumyou 服务内容增长、短视频制作、网站制作、软件开发、流量获客、商业 IP 运营、品牌叙事、数字传播策略、多渠道内容体验设计和 AI 驱动的内容工作流。</p>
        <div class="toolbar"><a class="btn" href="/zh/services">查看中文服务</a><a class="btn secondary" href="/articles">English insights</a></div>
      </section>
      <section class="section"><h2>让内容成为<br>增长基础设施。</h2><div class="proof-strip"><div><strong>内容</strong><span>品牌叙事、栏目系统、文章和短视频主题。</span></div><div><strong>流量</strong><span>搜索、社交、短视频、私域和广告获客。</span></div><div><strong>网站</strong><span>官网、落地页、文章中心、账户和支付路径。</span></div><div><strong>软件</strong><span>后台、媒体库、客户系统和 AI 工作流。</span></div></div></section>
      ${toumyouZhGeoBlock("Toumyou 中文首页")}
      ${toumyouZhDepthBlock("Toumyou 中文首页")}
    </main>`;
  }

  return html(shell({
    title,
    description,
    path,
    content,
    tenant,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": article ? "Article" : "WebPage", name: schemaName, url: `${TENANTS.toumyou.url}${path}`, description, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${SITE.url}/#organization` } },
        toumyouOrganizationSchema(TENANTS.toumyou),
        toumyouWebsiteSchema(),
        toumyouFaqSchema(),
      ],
    },
  }));
}

async function publicArticles(env, tenant = TENANTS.toumyou) {
  const posts = await listPublished(env);
  if (tenant.key !== "toumyou") return posts;
  const mediaPosts = MEDIA_ARTICLES.map((post) => ({ ...post, status: "published" }));
  const mediaSlugs = new Set(mediaPosts.map((post) => post.slug));
  return [...mediaPosts, ...posts.filter((post) => !mediaSlugs.has(post.slug) && !isLegacyFastenerPost(post))];
}

async function articles(env, tenant = TENANTS.toumyou) {
  const posts = await publicArticles(env, tenant);
  const zh = tenant.lang === "zh-CN";
  return html(shell({
    title: zh ? "紧固件文章 | 上海西缈科技有限公司" : "Insights | Toumyou Media Operations",
    description: zh ? "上海西缈科技有限公司发布紧固件产品知识、采购说明和企业采购相关信息。" : "Toumyou publishes thinking on content growth, short-video production, traffic acquisition, websites, software systems, and AI-assisted media operations.",
    path: "/articles",
    content: zh
      ? `<main class="listing"><h1>紧固件知识<br>与采购文章。</h1><p class="lead">这里发布产品规格、材料选择、采购流程、下单说明和工业配件供应相关内容。</p><div class="article-grid">${posts.map((post) => articleLink(post, tenant)).join("") || '<div class="empty"><p>暂无已发布文章。</p><span class="muted">在后台保存发布后，文章会自动显示。</span></div>'}</div></main>`
      : `<main class="listing"><h1>Growth notes<br>for media operators.</h1><p class="lead">Articles on content systems, short-video production, commercial IP, traffic acquisition, websites, software tools, and AI-assisted media operations.</p><div class="article-grid">${posts.map((post) => articleLink(post, tenant)).join("")}</div>${toumyouSourceNotes({ title: "Toumyou Insights", type: "article", summary: "This article index collects Toumyou thinking on media operations, content systems, short-video production, traffic acquisition, websites, software tools, and AI workflow." })}</main>`,
    schema: zh
      ? undefined
      : { "@context": "https://schema.org", "@type": "CollectionPage", name: "Toumyou Insights", url: `${SITE.url}/articles`, description: "Toumyou articles on media operations, content growth, short-video production, traffic acquisition, websites, software systems, and AI-assisted workflows.", hasPart: posts.map((post) => ({ "@type": "Article", headline: post.title, url: `${SITE.url}/articles/${post.slug}`, description: post.excerpt })) },
    tenant,
  }));
}

async function article(env, slug, tenant = TENANTS.toumyou) {
  const staticPost = tenant.key === "toumyou" ? MEDIA_ARTICLES.find((item) => item.slug === slug) : null;
  const post = staticPost || await getPost(env, slug);
  const zh = tenant.lang === "zh-CN";
  if (tenant.key === "toumyou" && post && isLegacyFastenerPost(post)) return redirect(`${tenant.url}/articles`, 301);
  if (!post || (!staticPost && post.status !== "published")) return html(shell({ title: zh ? "未找到文章 | 西缈科技" : "Not found | Toumyou", description: zh ? "未找到文章。" : "Article not found.", content: zh ? "<main><h1>未找到文章</h1></main>" : "<main><h1>Article not found</h1></main>", tenant }), { status: 404 });
  const pageTitle = post.seo_title || `${post.title} | ${tenant.name}`;
  const pageDescription = post.seo_description || post.excerpt;
  const cover = post.cover_image ? `<img class="gallery-main" src="${escapeHtml(post.cover_image)}" alt="${escapeHtml(post.title)}" loading="eager">` : "";
  return html(shell({
    title: pageTitle,
    description: pageDescription,
    path: `/articles/${post.slug}`,
    content: `<main class="article-page article"><article><div class="meta">${escapeHtml(post.category || (zh ? "文章" : "Insights"))}</div><h1>${escapeHtml(post.title)}</h1><p class="article-dek">${escapeHtml(post.excerpt)}</p>${cover}<div class="post-body">${escapeHtml(post.body)}</div>${tenant.key === "toumyou" ? toumyouSourceNotes({ title: post.title, type: "article", summary: post.excerpt }) : ""}</article><div class="toolbar"><a class="btn secondary" href="/articles">${zh ? "全部文章" : "All insights"}</a><a class="btn" href="/#contact">${zh ? "联系西缈科技" : "Talk to Toumyou"}</a></div></main>`,
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: pageDescription,
      image: post.cover_image || undefined,
      datePublished: post.published_at ? new Date(post.published_at * 1000).toISOString() : undefined,
      dateModified: post.updated_at ? new Date(post.updated_at * 1000).toISOString() : undefined,
      author: tenant.key === "toumyou" ? { "@id": `${SITE.url}/#organization` } : { "@type": "Organization", name: tenant.legalName },
      publisher: tenant.key === "toumyou" ? { "@id": `${SITE.url}/#organization` } : { "@type": "Organization", name: tenant.legalName },
      isPartOf: tenant.key === "toumyou" ? { "@id": `${SITE.url}/#website` } : undefined,
    },
    image: post.cover_image || undefined,
    tenant,
  }));
}

function publicProduct(product = {}, tenant = TENANTS.toumyou) {
  if (tenant.key !== "toumyou") return product;
  const service = TOUMYOU_SERVICE_PRODUCTS.find((item) => item.slug === product.slug || item.id === product.id);
  if (service) return { ...product, ...service, id: product.id || service.id, slug: product.slug || service.slug };
  const isLegacyTest =
    String(product.slug || "").toLowerCase() === "ewe" ||
    String(product.name || "").toLowerCase() === "test001" ||
    String(product.sku || "").toLowerCase() === "00001";
  if (!isLegacyTest) return product;
  return { ...product, ...TOUMYOU_SERVICE_PRODUCTS[0], id: product.id || TOUMYOU_SERVICE_PRODUCTS[0].id, slug: product.slug || TOUMYOU_SERVICE_PRODUCTS[0].slug };
}

async function checkoutProductFromId(env, tenant, productId) {
  if (!productId) return null;
  const stored = await getProduct(env, productId);
  const fallback = tenant.key === "toumyou"
    ? TOUMYOU_SERVICE_PRODUCTS.find((item) => item.id === productId || item.slug === productId)
    : null;
  const storedByFallbackSlug = !stored && fallback?.slug ? await getProduct(env, fallback.slug) : null;
  const product = stored || storedByFallbackSlug || fallback;
  return product ? publicProduct(product, tenant) : null;
}

function productCard(product, env, tenant = TENANTS.toumyou) {
  product = publicProduct(product, tenant);
  const zh = tenant.lang === "zh-CN";
  const canCheckout = product.allow_checkout && product.price_cents > 0 && (env.STRIPE_SECRET_KEY || env.STRIPE_RESTRICTED_KEY);
  const price = product.price_cents > 0 ? money(product.price_cents, product.currency) : (zh ? "询价" : "Custom quote");
  const meta = [product.category, product.material, product.size].filter(Boolean).join(" / ") || (zh ? "紧固件" : "Digital product");
  const moq = Number(product.moq || 1) > 1 ? `, ${zh ? "起订量" : "MOQ"} ${escapeHtml(product.moq)}` : "";
  const minQty = Math.max(1, Number.parseInt(product.moq || 1, 10) || 1);
  const searchText = [product.name, product.sku, product.slug, product.category, product.material, product.size, product.excerpt, product.description, product.specs].filter(Boolean).join(" ").toLowerCase();
  const images = productImages(product);
  const image = images[0]
    ? `<img src="${escapeHtml(images[0])}" alt="${escapeHtml(product.name)}" loading="lazy" style="width:100%;height:190px;object-fit:cover;border-radius:6px;margin-bottom:18px">`
    : "";
  return `<article class="article-card product-card" data-product-card data-search="${escapeHtml(searchText)}" data-category="${escapeHtml(product.category || "")}" data-availability="${canCheckout ? "stock" : "quote"}">
    <span class="card-tag ${canCheckout ? "pay" : ""}">${canCheckout ? (zh ? "可购买" : "Ready to buy") : (zh ? "询价" : "Scope first")}</span>
    ${image}
    <div class="meta">${escapeHtml(meta)}</div>
    <h3>${escapeHtml(product.name)}</h3>
    <p>${escapeHtml(product.excerpt || product.description || (zh ? "适用于企业采购的紧固件及工业配件产品。" : "Digital product available through Toumyou checkout."))}</p>
    <p class="muted">${zh ? `SKU: ${escapeHtml(product.sku || product.slug)}<br>` : ""}${escapeHtml(price)}${moq}${product.inventory && zh ? `, 库存 ${escapeHtml(product.inventory)}` : ""}</p>
    <div class="toolbar" style="margin-top:auto">
      <a class="btn secondary" href="/shop/products/${escapeHtml(product.slug)}">${zh ? "查看详情" : "Details"}</a>
      ${
        canCheckout
          ? `<form class="product-buy" method="post" action="/api/cart/add"><input type="hidden" name="product_id" value="${escapeHtml(product.slug || product.id)}"><div class="qty-compact"><label>${zh ? "数量" : "Qty"}</label><input name="quantity" type="number" min="${escapeHtml(minQty)}" max="999" value="${escapeHtml(minQty)}"></div><button class="btn secondary" type="submit">${zh ? "加入购物车" : "Add to cart"}</button></form><form class="product-buy" method="post" action="/api/checkout"><input type="hidden" name="product_id" value="${escapeHtml(product.slug || product.id)}"><div class="qty-compact"><label>${zh ? "数量" : "Qty"}</label><input name="quantity" type="number" min="${escapeHtml(minQty)}" max="999" value="${escapeHtml(minQty)}"></div><button class="btn buy" type="submit">${zh ? "立即购买" : "Buy now"}</button></form>`
          : `<a class="btn" href="mailto:${escapeHtml(tenant.email)}?subject=${encodeURIComponent(`${zh ? "紧固件询价" : "Media operations inquiry"}: ${product.name}`)}">${zh ? "发送询价" : "Start order"}</a>`
      }
    </div>
  </article>`;
}

async function shopPage(env, tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const medusaUrl = env.MEDUSA_BACKEND_URL || "";
  const checkoutStatus = env.STRIPE_SECRET_KEY || env.STRIPE_RESTRICTED_KEY ? (zh ? "已配置在线支付，可用于支持购买的产品。" : "Secure checkout is available for listed paid products.") : (zh ? "在线支付正在配置中，可先提交询价。" : "Checkout is pending merchant configuration.");
  const storedProducts = await listProducts(env);
  const products = tenant.key === "toumyou" ? TOUMYOU_SERVICE_PRODUCTS : storedProducts;
  const displayProducts = products.map((p) => publicProduct(p, tenant));
  const categories = [...new Set(displayProducts.map((p) => String(p.category || (zh ? "紧固件" : "Digital product")).trim()).filter(Boolean))].sort();
  const categoryCards = zh
    ? SHOP.categories
      .map(
        (item) => `<article class="article-card"><div class="meta">产品目录 / ${escapeHtml(item.slug)}</div><h3>${escapeHtml(zhCategoryName(item.name))}</h3><p>${escapeHtml(zhCategorySummary(item.summary))}</p><b>询价采购</b></article>`,
      )
      .join("")
    : TOUMYOU_SERVICE_PRODUCTS.map((item) => productCard(item, env, tenant)).join("");
  const content = `<main>
    <section id="catalog" class="section catalog-first">
      <p class="eyebrow">${zh ? "紧固件产品中心" : "Media operations orders"}</p>
      <h1>${zh ? "紧固件、五金件<br>与工业配件供应。" : "Choose the media<br>operation you need."}</h1>
      <div class="intro-strip">
        <p>${zh ? "浏览已上架 SKU，支持购物车和在线购买；特殊材质、图纸件、批量采购和组合清单可提交询价。" : "Service orders for content growth, short-video systems, website production, AI workflow, traffic acquisition, and commercial IP operations. Prices are scoped after the first conversation."}</p>
        <ul>
          <li>${zh ? "螺丝、螺栓、螺母、垫圈、锚固件和配套工业五金" : "Start with an audit, then scope production, traffic, website, or AI workflow work."}</li>
          <li>${zh ? "适合维修、样品、经销、工程项目和 OEM 采购需求" : "Each order page explains deliverables, lead time, and what information we need."}</li>
          <li>${zh ? "支持账户、购物车、订单记录和支付状态查询" : "Stripe payment and customer accounts remain available when a scoped paid order is enabled."}</li>
        </ul>
      </div>
      ${
        products.length
          ? `<div class="shop-filter">
              <input id="shopSearch" type="search" placeholder="${zh ? "按 SKU、规格、材质、标准或表面处理搜索..." : "Search by service, channel, workflow, or growth problem..."}">
              <select id="shopCategory"><option value="">${zh ? "全部分类" : "All categories"}</option>${categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}</select>
              <select id="shopAvailability"><option value="">${zh ? "全部采购方式" : "All order types"}</option><option value="stock">${zh ? "可在线购买" : "Online checkout"}</option><option value="quote">${zh ? "需要询价" : "Scope first"}</option></select>
            </div>
            <p id="shopCount" class="muted" style="max-width:none;margin-top:12px">${products.length} ${zh ? "个产品已上架" : "service orders listed"}</p>`
          : ""
      }
      <div class="article-grid">${products.length ? products.map((p) => productCard(p, env, tenant)).join("") : categoryCards}</div>
      ${products.length ? "" : `<div class="notice" style="margin-top:24px">${zh ? '暂无已发布产品。可在 <a class="text-link" href="/admin/products">产品后台</a> 发布第一个 SKU。' : 'No public service orders yet. Use the admin system to publish a new scoped service order.'}</div>`}
      ${
        products.length
          ? `<script>
              (() => {
                const search = document.getElementById('shopSearch');
                const category = document.getElementById('shopCategory');
                const availability = document.getElementById('shopAvailability');
                const count = document.getElementById('shopCount');
                const cards = [...document.querySelectorAll('[data-product-card]')];
                function applyFilter(){
                  const q = (search?.value || '').trim().toLowerCase();
                  const c = category?.value || '';
                  const a = availability?.value || '';
                  let shown = 0;
                  cards.forEach(card => {
                    const text = card.dataset.search || '';
                    const cat = card.dataset.category || '';
                    const stock = card.dataset.availability === 'stock';
                    const ok = (!q || text.includes(q)) && (!c || cat === c) && (!a || (a === 'stock' ? stock : !stock));
                    card.hidden = !ok;
                    if (ok) shown += 1;
                  });
                  if (count) count.textContent = ${JSON.stringify(zh)} ? (shown + ' / ' + cards.length + ' 个产品') : (shown + ' of ' + cards.length + ' service orders shown');
                }
                [search, category, availability].forEach(el => el && el.addEventListener('input', applyFilter));
              })();
            </script>`
          : ""
      }
    </section>
    ${zh ? "" : toumyouFactsBlock("shop")}
    <section class="section">
      <p class="eyebrow">${zh ? "下单与交付" : "Scope and delivery"}</p>
      <h2>${zh ? "下单前清楚确认<br>规格、数量和交付。" : "Clear scope before<br>the order starts."}</h2>
      <div class="service-grid">
        <article><span>${zh ? "产品信息" : "Service scope"}</span><h3>${zh ? "每个可购买 SKU 会显示价格、起订量、库存和规格。" : "Every order starts with a clear problem, channel, deliverable, and operating rhythm."}</h3><p>${zh ? "特殊尺寸、材料、表面处理或图纸件，建议先提交询价再确认。" : "We define what needs strategy, what needs production, and what needs software or workflow support."}</p></article>
        <article><span>${zh ? "配送" : "Delivery"}</span><h3>${zh ? "订单配送和交付方式会根据地址与产品确认。" : "Delivery is digital: plans, pages, production briefs, templates, reviews, and implementation notes."}</h3><p>${zh ? "如需批量采购或指定物流，可在询价时备注目的地和交期要求。" : "The timeline depends on account count, page count, content volume, integrations, and approval speed."}</p></article>
        <article><span>${zh ? "支付" : "Payment"}</span><h3>${escapeHtml(zh ? checkoutStatus : "Pricing is confirmed after scope. Stripe payment can be enabled for approved orders.")}</h3><p>${zh ? "支持的支付方式会根据账户配置、币种和订单条件显示；批量采购也可先沟通确认。" : "The payment system remains in place, but the public service orders do not show fixed prices yet."}</p></article>
      </div>
      <div class="notice" style="margin-top:34px"><strong>${zh ? "采购提示：" : "Order note:"}</strong> ${zh ? "请尽量提供规格、材质、表面处理、数量、用途、交付城市和图纸/照片，便于更快确认报价。" : "How to start: Step 1 send your current website and social accounts. Step 2 describe the growth bottleneck. Step 3 choose a 30 days, 60 days, or 90 days planning horizon. Step 4 confirm the expected business outcome before quoting."}</div>
    </section>
    <section class="contact">
      <div class="contact-grid">
        <div><p class="eyebrow">${zh ? "开始采购" : "Start a service order"}</p><h2>${zh ? "发送规格、材质<br>和采购数量。" : "Tell us the growth<br>problem to solve."}</h2><a href="mailto:${escapeHtml(tenant.email)}?subject=${encodeURIComponent(zh ? "紧固件询价" : "Media operations order")}" class="contact-mail">${escapeHtml(tenant.email)}</a></div>
        <ul class="contact-list">
          ${tenant.key === "toumyou" ? `<li><span>Company</span><p class="address">${escapeHtml(tenant.legalName)}</p></li><li><span>Address</span><p class="address">${tenant.addressHtml}</p></li><li><span>Phone</span><p class="address"><a href="tel:${escapeHtml(tenant.telHref)}">${escapeHtml(tenant.phone)}</a></p></li>` : ""}
          <li><span>${zh ? "范围" : "Examples"}</span><p class="address">${zh ? "螺丝、螺栓、螺母、垫圈、锚固件、销钉、铆钉、卡扣、支架及非标五金件。" : "Content growth audit, short-video matrix, website growth system, AI content workflow, traffic acquisition, and commercial IP operations."}</p></li>
          <li><span>${zh ? "电话" : "Contact"}</span><p class="address">${zh ? `<a href="tel:${escapeHtml(tenant.telHref)}">${escapeHtml(tenant.phone)}</a>` : `<a href="mailto:${escapeHtml(tenant.email)}">${escapeHtml(tenant.email)}</a>`}</p></li>
          <li><span>${zh ? "询价信息" : "Order details"}</span><p class="address">${zh ? "请发送标准、尺寸、材质、表面处理、数量、交付地，以及图纸或参考照片。" : "Send your goal, existing channels, website, market, deadline, and the bottleneck you want solved."}</p></li>
        </ul>
      </div>
    </section>
  </main>`;
  return html(shell({
    title: zh ? "紧固件产品 | 上海西缈科技有限公司" : "Media Operations Orders | Toumyou",
    description: zh ? "上海西缈科技有限公司紧固件产品中心，提供螺丝、螺栓、螺母、垫圈和工业配件销售与询价。" : "Toumyou service orders for content growth, short-video production, website systems, software workflow, traffic acquisition, and commercial IP operations.",
    path: "/shop",
    content,
    schema: zh ? {
      "@context": "https://schema.org",
      "@type": "Store",
      name: "上海西缈科技紧固件产品中心",
      url: `${tenant.url}/shop`,
      description: "紧固件、工业五金和配件销售。",
      email: tenant.email,
      parentOrganization: { "@type": "Organization", name: tenant.legalName, url: tenant.url, sameAs: RELATED_SITE_URLS },
      makesOffer: (products.length ? products : SHOP.categories).map((item) => ({
        "@type": "Offer",
        price: item.price_cents ? String(minorToDisplay(item.price_cents, item.currency)) : undefined,
        priceCurrency: item.currency || undefined,
        itemOffered: { "@type": zh ? "Product" : "Service", name: item.name, description: item.summary || item.excerpt },
        availability: item.inventory ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      })),
    } : { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: "Toumyou Media Operations Orders", url: `${tenant.url}/shop`, description: "Service order entry points for Toumyou media operations and digital growth work.", isPartOf: { "@type": "WebSite", name: "Toumyou", url: SITE.url } },
      { "@type": "Service", name: "Toumyou media operations service orders", provider: { "@type": "Organization", name: tenant.legalName, url: SITE.url, telephone: tenant.phone, sameAs: RELATED_SITE_URLS, address: { "@type": "PostalAddress", postalCode: tenant.postalCode, streetAddress: "杉本2-1-35", addressLocality: "大阪市住吉区", addressCountry: "JP" } }, serviceType: ["Content growth", "Short-video production", "Website production", "Software workflow", "Traffic acquisition", "Commercial IP operations"], areaServed: "Global", description: "Scoped service orders for content growth, short-video production, website systems, software workflow, traffic acquisition, and commercial IP operations.", hasOfferCatalog: { "@type": "OfferCatalog", name: "Toumyou service orders", itemListElement: products.map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item.name, description: item.excerpt } })) } },
      toumyouFaqSchema(),
    ] },
    tenant,
  }));
}

async function productPage(env, slug, tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  let product = await getProduct(env, slug);
  if (tenant.key === "toumyou" && (!product || product.status !== "published")) {
    product = TOUMYOU_SERVICE_PRODUCTS.find((item) => item.slug === slug);
  }
  if (!product || product.status !== "published") {
    return html(shell({ title: zh ? "产品未找到 | 西缈科技" : "Product not found | Toumyou", description: zh ? "产品未找到。" : "Product not found.", content: zh ? "<main><h1>产品未找到</h1></main>" : "<main><h1>Product not found</h1></main>", tenant }), { status: 404 });
  }
  product = publicProduct(product, tenant);
  const canCheckout = product.allow_checkout && product.price_cents > 0 && (env.STRIPE_SECRET_KEY || env.STRIPE_RESTRICTED_KEY);
  const images = productImages(product);
  const specs = String(product.specs || "").trim();
  const minQty = Math.max(1, Number.parseInt(product.moq || 1, 10) || 1);
  const maxQty = product.inventory ? Math.max(minQty, Math.min(999, Number.parseInt(product.inventory, 10) || 999)) : 999;
  const specRows = zh
    ? [
        ["SKU", product.sku || product.slug],
        ["分类", product.category || "紧固件"],
        ["材质", product.material || "按订单确认"],
        ["规格", product.size || "按订单确认"],
        ["包装", product.package_info || "标准出口包装，可按订单确认"],
        ["起订量", product.moq || 1],
        ["交期", product.lead_time || "常规 7-14 个工作日，急单另行确认"],
        ["重量", product.weight_grams ? `${product.weight_grams} g / 件` : "按订单确认"],
      ]
    : [
        ["Order type", product.category || "Media operations"],
        ["Scope", product.specs || "Defined after the first conversation"],
        ["Delivery format", product.package_info || "Digital strategy, production, workflow, and review assets"],
        ["Timeline", product.lead_time || "Scoped by channel count, page count, production volume, and approval speed"],
        ["Best for", product.size || "Brands that need clearer content, traffic, website, or AI operating systems"],
      ];
  const gallery = images.length
    ? `<div class="product-gallery" data-gallery>
        <img class="gallery-main" data-main src="${escapeHtml(images[0])}" alt="${escapeHtml(product.name)}">
        ${
          images.length > 1
            ? `<div class="gallery-thumbs">${images.map((src, index) => `<button class="gallery-thumb ${index === 0 ? "active" : ""}" type="button" data-img="${escapeHtml(src)}" aria-label="View image ${index + 1}"><img src="${escapeHtml(src)}" alt="" loading="lazy"></button>`).join("")}</div>`
            : ""
        }
      </div>
      <script>
        document.querySelectorAll('[data-gallery]').forEach(g=>{const main=g.querySelector('[data-main]');const buttons=[...g.querySelectorAll('[data-img]')];let i=0;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;function show(next){if(!buttons.length||!main)return;i=next;buttons.forEach((b,idx)=>b.classList.toggle('active',idx===i));main.classList.add('is-swapping');setTimeout(()=>{main.src=buttons[i].dataset.img;main.classList.remove('is-swapping')},reduce?0:120)}buttons.forEach((b,idx)=>b.onclick=()=>show(idx));if(buttons.length>1&&!reduce)setInterval(()=>show((i+1)%buttons.length),4200)});
      </script>`
    : "";
  const content = `<main class="article-page article"><article>
    <div class="meta">${escapeHtml(product.category || (zh ? "紧固件" : "Media operations"))}${zh ? ` / ${escapeHtml(product.sku || product.slug)}` : ""}</div>
    <h1>${escapeHtml(product.name)}</h1>
    <p class="article-dek">${escapeHtml(product.excerpt || (zh ? "紧固件与工业配件供应产品。" : "Media operations service order from Toumyou."))}</p>
    ${gallery}
    <div class="post-body">${escapeHtml(product.description || "")}</div>
    <div class="notice" style="margin-top:34px">
      <p><strong>${zh ? "价格" : "Price"}:</strong> ${escapeHtml(product.price_cents > 0 ? money(product.price_cents, product.currency) : (zh ? "需要询价" : "Scoped after conversation"))}</p>
      ${zh ? `<p><strong>库存:</strong> ${escapeHtml(product.inventory || "请确认库存")}</p>` : ""}
      <p><strong>${zh ? "交付" : "Delivery"}:</strong> ${escapeHtml(product.shipping_note || (zh ? "交付方式、周期和运费会根据产品、数量和地址确认；批量采购建议先提交询价。" : "Delivered digitally through strategy notes, production briefs, website/software work, operating templates, and review calls."))}</p>
    </div>
    <div class="notice" style="margin-top:18px">
      <h3>${zh ? "规格参数" : "Order scope"}</h3>
      ${specRows.map(([k, v]) => `<p><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</p>`).join("")}
      ${specs ? `<p><strong>${zh ? "详细规格" : "Detailed specs"}:</strong><br>${escapeHtml(specs).replaceAll("\n", "<br>")}</p>` : ""}
    </div>
    ${tenant.key === "toumyou" ? toumyouSourceNotes({ title: product.name, type: "service", summary: product.excerpt }) : ""}
  </article>
  <div class="toolbar">
    ${
      canCheckout
        ? `<form class="product-buy" method="post" action="/api/cart/add"><input type="hidden" name="product_id" value="${escapeHtml(product.slug || product.id)}"><div><label>${zh ? "数量" : "Quantity"}</label><input name="quantity" type="number" min="${escapeHtml(minQty)}" max="${escapeHtml(maxQty)}" value="${escapeHtml(minQty)}"></div><button class="btn secondary" type="submit">${zh ? "加入购物车" : "Add to cart"}</button><span class="muted">${zh ? "起订量" : "MOQ"} ${escapeHtml(minQty)}${product.inventory ? `, ${zh ? "当前最多" : "max"} ${escapeHtml(maxQty)}` : ""}</span></form><form class="product-buy" method="post" action="/api/checkout"><input type="hidden" name="product_id" value="${escapeHtml(product.slug || product.id)}"><div><label>${zh ? "数量" : "Quantity"}</label><input name="quantity" type="number" min="${escapeHtml(minQty)}" max="${escapeHtml(maxQty)}" value="${escapeHtml(minQty)}"></div><button class="btn buy" type="submit">${zh ? "立即购买" : "Buy now"}</button></form>`
        : `<a class="btn" href="mailto:${escapeHtml(tenant.email)}?subject=${encodeURIComponent(`${zh ? "紧固件询价" : "Media operations order"}: ${product.name}`)}">${zh ? "发送询价" : "Start order"}</a>`
    }
    <a class="btn secondary" href="/shop">${zh ? "返回产品页" : "Back to shop"}</a>
  </div></main>`;
  const quoteForm = `<section class="section" style="padding-top:40px"><p class="eyebrow">${zh ? "需要定制询价？" : "Start with context"}</p><h2>${zh ? "发送数量、图纸<br>或详细规格。" : "Send goals,<br>channels and bottlenecks."}</h2><div class="notice"><form id="quoteForm" class="quote-form">
    <input type="hidden" name="product_id" value="${escapeHtml(product.id)}">
    <label>${zh ? "姓名" : "Name"}</label><input name="name" required>
    <label>${zh ? "邮箱" : "Email"}</label><input name="email" type="email" required>
    <label>${zh ? "公司" : "Company"}</label><input name="company">
    <label>${zh ? "地区" : "Country / region"}</label><input name="country">
    <label>${zh ? "数量" : "Budget / timeline"}</label><input name="quantity" placeholder="${zh ? "例如：500 件 / 20 箱" : "Optional: target launch date, budget range, or urgency"}">
    <label>${zh ? "规格" : "Current channels"}</label><textarea name="specs" placeholder="${zh ? "材质、尺寸、标准、表面处理、图纸链接、包装要求..." : "Website, short-video accounts, social channels, ads, CRM, analytics, existing content assets..."}"></textarea>
    <label>${zh ? "备注" : "Message"}</label><textarea name="message" placeholder="${zh ? "交付城市、目标日期或其他特殊要求。" : "Tell us your target market, current bottleneck, decision timeline, and anything special."}"></textarea>
    <div class="toolbar"><button class="btn" type="submit">${zh ? "提交询价" : "Send service order"}</button><a class="btn secondary" href="mailto:${escapeHtml(tenant.email)}?subject=${encodeURIComponent(`${zh ? "紧固件询价" : "Media operations order"}: ${product.name}`)}">${zh ? "改用邮件发送" : "Email instead"}</a></div>
    <p id="quoteStatus" class="status"></p>
  </form></div>
  <script>
    document.getElementById('quoteForm')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const status = document.getElementById('quoteStatus');
      status.textContent = ${JSON.stringify(zh ? "正在发送..." : "Sending...")};
      const payload = Object.fromEntries(new FormData(event.target).entries());
      payload.page_url = location.href;
      const res = await fetch('/api/quote', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      status.textContent = res.ok ? ${JSON.stringify(zh ? "询价已提交，我们会通过邮箱联系你。" : "Service order request saved. We will contact you by email.")} : ${JSON.stringify(zh ? "提交失败，请直接发送邮件联系我们。" : "Could not save request. Please email us directly.")};
      if (res.ok) event.target.reset();
    });
  </script></section>`;
  return html(shell({
    title: `${product.name} | ${zh ? "上海西缈科技有限公司" : "Toumyou Service Orders"}`,
    description: product.excerpt || product.description || (zh ? "紧固件与工业配件产品详情。" : "Toumyou media operations service order details."),
    path: `/shop/products/${product.slug}`,
    content: content.replace("</main>", `${quoteForm}</main>`),
    schema: {
      "@context": "https://schema.org",
      "@type": zh ? "Product" : "Service",
      name: product.name,
      sku: product.sku || product.slug,
      mpn: product.sku || product.slug,
      brand: { "@type": "Brand", name: zh ? "上海西缈科技有限公司" : "Toumyou" },
      description: product.excerpt || product.description,
      image: images.length ? images : undefined,
      offers: {
        "@type": "Offer",
        price: product.price_cents ? String(minorToDisplay(product.price_cents, product.currency)) : undefined,
        priceCurrency: product.currency,
        availability: product.inventory ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
        inventoryLevel: product.inventory ? { "@type": "QuantitativeValue", value: Number(product.inventory) || 0 } : undefined,
        eligibleQuantity: { "@type": "QuantitativeValue", minValue: minQty },
        url: `${tenant.url}/shop/products/${product.slug}`,
      },
    },
    image: images[0] || undefined,
    tenant,
  }));
}

function adminHeader(tenant = TENANTS.toumyou, active = "articles") {
  const zh = tenant.lang === "zh-CN";
  const labels = zh
    ? { articles: "文章", products: "商品", orders: "订单", customers: "客户", media: "媒体库", settings: "设置", support: "客服", shop: "查看商城" }
    : { articles: "Articles", products: "Products", orders: "Orders", customers: "Customers", media: "Media", settings: "Settings", support: "Support", shop: "Open shop" };
  const tab = (key, href) => `<a class="admin-tab ${active === key ? "active" : ""}" href="${href}">${labels[key]}</a>`;
  return `<div class="admin-hero"><div><p class="eyebrow">${zh ? "运营后台" : "Operations console"}</p><h1>${zh ? "内容与商品管理。" : "Content and commerce."}</h1><p class="lead">${zh ? "统一管理文章、商品、订单与客户咨询，让前台内容保持实时、清楚、可信。" : "Manage articles, products, orders, and customer conversations from one cleaner workspace."}</p></div><a class="btn secondary" href="/shop" target="_blank">${labels.shop}</a></div>
    <nav class="admin-tabs" aria-label="Admin sections">${tab("products", "/admin/products")}${tab("articles", "/admin")}${tab("orders", "/admin/orders")}${tab("customers", "/admin/customers")}${tab("media", "/admin/media")}${tab("settings", "/admin/settings")}${tab("support", "/admin/support")}</nav>`;
}

function adminPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const content = `<main class="admin-wrap">${adminHeader(tenant, "articles")}
    <div id="app" class="notice">Loading...</div>
    <script>
      const app = document.getElementById('app');
      const esc = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      const copy = ${JSON.stringify(zh ? {
        password: "后台密码",
        login: "登录",
        newArticle: "新建文章",
        search: "搜索标题、分类、slug...",
        all: "全部状态",
        published: "已发布",
        draft: "草稿",
        title: "标题",
        slug: "Slug",
        excerpt: "摘要",
        body: "正文",
        category: "分类",
        publishDate: "发布时间",
        coverImage: "封面图 URL",
        uploadCover: "上传文章封面",
        uploadButton: "上传封面",
        uploadHint: "建议使用横图，保存后会显示在文章卡片和详情页。",
        seoTitle: "SEO 标题",
        seoDescription: "SEO 描述",
        status: "状态",
        save: "保存文章",
        delete: "删除",
        openHome: "查看首页",
        openArticles: "查看文章",
        products: "商品",
        orders: "订单",
        support: "客服",
        empty: "没有匹配的文章。",
        deleteConfirm: "确定删除这篇文章？"
      } : {
        password: "Password",
        login: "Log in",
        newArticle: "New article",
        search: "Search title, category, slug...",
        all: "All status",
        published: "Published",
        draft: "Draft",
        title: "Title",
        slug: "Slug",
        excerpt: "Excerpt",
        body: "Body",
        category: "Category",
        publishDate: "Publish date",
        coverImage: "Cover image URL",
        uploadCover: "Upload article cover",
        uploadButton: "Upload cover",
        uploadHint: "Use a landscape image. It appears on article cards and article pages after saving.",
        seoTitle: "SEO title",
        seoDescription: "SEO description",
        status: "Status",
        save: "Save article",
        delete: "Delete",
        openHome: "Open home",
        openArticles: "Open insights",
        products: "Products",
        orders: "Orders",
        support: "Support",
        empty: "No matching articles.",
        deleteConfirm: "Delete this article?"
      })};
      async function api(url, options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options}); if(!r.ok) throw new Error(await r.text()); return r.json();}
      function login(){app.className='notice';app.innerHTML='<label>'+copy.password+'</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">'+copy.login+'</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function coverPreview(p={}){return p.cover_image?'<div class="admin-preview-grid"><div class="image-chip"><img src="'+esc(p.cover_image)+'" alt=""><span>Cover</span></div></div>':''}
      function postDate(p={}){return p.published_at?new Date(Number(p.published_at)*1000).toISOString().slice(0,10):''}
      function form(p={}){const currentStatus=p.status||'published';return coverPreview(p)+'<div class="field-grid"><div><label>'+copy.title+'</label><input id="title" value="'+esc(p.title||'')+'"></div><div><label>'+copy.slug+'</label><input id="slug" value="'+esc(p.slug||'')+'"></div></div><label>'+copy.excerpt+'</label><textarea id="excerpt">'+esc(p.excerpt||'')+'</textarea><label>'+copy.body+'</label><textarea id="body" style="min-height:320px">'+esc(p.body||'')+'</textarea><div class="field-grid"><div><label>'+copy.category+'</label><input id="category" value="'+esc(p.category||'Insights')+'"></div><div><label>'+copy.status+'</label><select id="status"><option value="published" '+(currentStatus==='published'?'selected':'')+'>published</option><option value="draft" '+(currentStatus==='draft'?'selected':'')+'>draft</option></select></div></div><label>'+copy.publishDate+'</label><input id="published_at" type="date" value="'+esc(postDate(p))+'"><label>'+copy.coverImage+'</label><input id="cover_image" value="'+esc(p.cover_image||'')+'"><label>'+copy.uploadCover+'</label><input id="cover_file" type="file" accept="image/*"><div class="toolbar"><button class="btn secondary" id="upload_cover" type="button">'+copy.uploadButton+'</button><span id="upload_status" class="muted">'+copy.uploadHint+'</span></div><div class="field-grid"><div><label>'+copy.seoTitle+'</label><input id="seo_title" value="'+esc(p.seo_title||'')+'" placeholder="'+esc(p.title||'')+'"></div><div><label>'+copy.seoDescription+'</label><textarea id="seo_description" style="min-height:92px">'+esc(p.seo_description||'')+'</textarea></div></div><div class="editor-actions"><button class="btn" id="save">'+copy.save+'</button>'+(p.id?'<button class="btn danger" id="delete">'+copy.delete+'</button>':'')+'<a class="btn secondary" href="/" target="_blank">'+copy.openHome+'</a><a class="btn secondary" href="/articles" target="_blank">'+copy.openArticles+'</a></div><p id="saved" class="status"></p>'}
      function stats(posts){const published=posts.filter(p=>String(p.status).toLowerCase()==='published').length;const draft=posts.filter(p=>String(p.status).toLowerCase()==='draft').length;return '<div class="mini-dashboard"><div><strong>'+posts.length+'</strong><span>Total</span></div><div><strong>'+published+'</strong><span>'+copy.published+'</span></div><div><strong>'+draft+'</strong><span>'+copy.draft+'</span></div></div>'}
      function listItem(p){const thumb=p.cover_image?'<img class="admin-thumb" src="'+esc(p.cover_image)+'" alt="">':'<div class="admin-thumb"></div>';return '<a class="article-link" data-id="'+esc(p.id)+'" data-status="'+esc(String(p.status||'').toLowerCase())+'" data-search="'+esc([p.title,p.slug,p.category,p.excerpt,p.seo_title,p.seo_description].filter(Boolean).join(' ').toLowerCase())+'"><div class="admin-thumb-row">'+thumb+'<div><div class="meta"><span class="status-badge '+esc(String(p.status||'draft').toLowerCase())+'">'+esc(p.status||'draft')+'</span> / '+esc(p.category||'Insights')+'</div><h3>'+esc(p.title||'Untitled article')+'</h3><p>'+esc(p.slug||'no-slug')+'</p></div></div></a>'}
      function wireFilter(){const q=document.getElementById('adminSearch');const f=document.getElementById('adminStatus');const empty=document.getElementById('adminEmpty');const items=[...document.querySelectorAll('[data-id]')];function apply(){const text=(q?.value||'').trim().toLowerCase();const status=f?.value||'';let shown=0;items.forEach(item=>{const ok=(!text||(item.dataset.search||'').includes(text))&&(!status||item.dataset.status===status);item.hidden=!ok;if(ok)shown++});if(empty)empty.hidden=shown>0}q&&q.addEventListener('input',apply);f&&f.addEventListener('input',apply);apply()}
      async function load(){try{const s=await api('/api/admin/session'); if(!s.authenticated)return login(); const posts=await api('/api/admin/posts'); app.className='editor'; app.innerHTML='<aside><button class="btn" id="new">'+copy.newArticle+'</button>'+stats(posts)+'<div class="admin-list-tools"><input id="adminSearch" type="search" placeholder="'+copy.search+'"><select id="adminStatus"><option value="">'+copy.all+'</option><option value="published">'+copy.published+'</option><option value="draft">'+copy.draft+'</option></select></div><div class="articles">'+posts.map(listItem).join('')+'<div id="adminEmpty" class="admin-list-empty" hidden>'+copy.empty+'</div></div></aside><section id="edit">'+form()+'</section>'; const edit=document.getElementById('edit'); document.getElementById('new').onclick=()=>{edit.innerHTML=form(); wireSave()}; document.querySelectorAll('[data-id]').forEach(a=>a.onclick=()=>{const p=posts.find(x=>x.id===a.dataset.id); edit.innerHTML=form(p); wireSave(p.id)}); wireFilter(); wireSave()}catch(e){app.className='notice';app.textContent=e.message}}
      async function uploadCover(){const input=document.getElementById('cover_file');const status=document.getElementById('upload_status');if(!input?.files?.length){status.textContent='Choose an image first.';return}const form=new FormData();form.append('files',input.files[0]);status.textContent='Uploading...';const r=await fetch('/api/admin/upload',{method:'POST',body:form});const data=await r.json().catch(()=>({}));if(!r.ok){status.textContent=data.error||'Upload failed';return}const url=data.files?.[0]?.url;if(!url){status.textContent='No image URL returned.';return}document.getElementById('cover_image').value=url;status.textContent='Uploaded. Save article to publish the cover.'}
      function wireSave(id){const uploader=document.getElementById('upload_cover');if(uploader)uploader.onclick=uploadCover;document.getElementById('save').onclick=async()=>{const payload={title:document.getElementById('title').value,slug:document.getElementById('slug').value,excerpt:document.getElementById('excerpt').value,body:document.getElementById('body').value,category:document.getElementById('category').value,status:document.getElementById('status').value,published_at:document.getElementById('published_at').value,cover_image:document.getElementById('cover_image').value,seo_title:document.getElementById('seo_title').value,seo_description:document.getElementById('seo_description').value}; const result=await api(id?'/api/admin/posts/'+id:'/api/admin/posts',{method:id?'PUT':'POST',body:JSON.stringify(payload)}); const slug=result.slug||payload.slug; document.getElementById('saved').innerHTML='Saved. <a class="text-link" target="_blank" href="/articles/'+encodeURIComponent(slug)+'?fresh='+Date.now()+'">Open article</a> or <a class="text-link" target="_blank" href="/?fresh='+Date.now()+'">check home</a>.'; if(!id)setTimeout(load,700)}; const del=document.getElementById('delete'); if(del)del.onclick=async()=>{if(!confirm(copy.deleteConfirm))return; await api('/api/admin/posts/'+id,{method:'DELETE'}); load()}}
      load();
    </script></main>`;
  return html(shell({ title: `${tenant.lang === "zh-CN" ? "后台" : "Admin"} | ${tenant.name}`, description: `${tenant.name} admin.`, path: "/admin", content, tenant }), { cache: "no-store" });
}

function adminProductsPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const content = `<main class="admin-wrap">${adminHeader(tenant, "products")}
    <div id="app" class="notice">Loading...</div>
    <script>
      const app = document.getElementById('app');
      const esc = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      const copy = ${JSON.stringify(zh ? {
        password: "后台密码",
        login: "登录",
        newProduct: "新建商品",
        search: "搜索商品、SKU、分类、材质...",
        all: "全部状态",
        published: "已发布",
        draft: "草稿",
        name: "商品名称",
        slug: "Slug",
        sku: "SKU",
        excerpt: "短摘要",
        description: "详细描述",
        category: "分类",
        material: "材质",
        size: "规格尺寸",
        specs: "详细规格",
        packageInfo: "包装说明",
        leadTime: "交期",
        shippingNote: "运输/关税说明",
        moq: "起订量",
        weight: "单件重量（克）",
        mainImage: "主图 URL",
        gallery: "轮播图 URL",
        upload: "上传商品图片",
        uploadButton: "上传图片",
        uploadHint: "图片会保存到 Cloudflare R2。",
        price: "价格",
        currency: "币种",
        inventory: "库存",
        status: "状态",
        checkout: "开启 Stripe 购买",
        save: "保存商品",
        delete: "删除",
        openShop: "查看商城",
        orders: "订单",
        support: "客服",
        articles: "文章",
        empty: "没有匹配的商品。",
        deleteConfirm: "确定删除这个商品？",
        noImage: "暂无图片",
        checkoutOn: "可购买",
        checkoutOff: "询价"
      } : {
        password: "Password",
        login: "Log in",
        newProduct: "New product",
        search: "Search product, SKU, category, material...",
        all: "All status",
        published: "Published",
        draft: "Draft",
        name: "Name",
        slug: "Slug",
        sku: "SKU",
        excerpt: "Short excerpt",
        description: "Description",
        category: "Category",
        material: "Material",
        size: "Size",
        specs: "Detailed specifications",
        packageInfo: "Packaging",
        leadTime: "Lead time",
        shippingNote: "Shipping / duties note",
        moq: "MOQ",
        weight: "Weight grams / unit",
        mainImage: "Main image URL",
        gallery: "Gallery image URLs",
        upload: "Upload product images",
        uploadButton: "Upload images",
        uploadHint: "Images are stored in Cloudflare R2.",
        price: "Price",
        currency: "Currency",
        inventory: "Inventory",
        status: "Status",
        checkout: "Enable Stripe Buy for this product",
        save: "Save product",
        delete: "Delete",
        openShop: "Open shop",
        orders: "Orders",
        support: "Support",
        articles: "Articles",
        empty: "No matching products.",
        deleteConfirm: "Delete this product?",
        noImage: "No image",
        checkoutOn: "Buy enabled",
        checkoutOff: "Quote"
      })};
      async function api(url, options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options}); if(!r.ok) throw new Error(await r.text()); return r.json();}
      function login(){app.className='notice';app.innerHTML='<label>'+copy.password+'</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">'+copy.login+'</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      const zeroDecimalCurrencies = new Set(['BIF','CLP','DJF','GNF','JPY','KMF','KRW','MGA','PYG','RWF','UGX','VND','VUV','XAF','XOF','XPF']);
      function currencyScale(currency){return zeroDecimalCurrencies.has(String(currency||'USD').toUpperCase())?1:100}
      function amountFromPrice(v,currency){const n=Number(String(v||'').replace(/[^0-9.]/g,'')); return Math.round((Number.isFinite(n)?n:0)*currencyScale(currency))}
      function priceFromAmount(v,currency){const scale=currencyScale(currency); return ((Number(v)||0)/scale).toFixed(scale===1?0:2)}
      function imageList(p={}){return [p.image_url,...String(p.image_urls||'').split(/\\n|,/)].map(x=>String(x||'').trim()).filter(Boolean)}
      function imagePreview(p={}){const imgs=imageList(p).slice(0,6);return imgs.length?'<div class="admin-preview-grid">'+imgs.map((src,i)=>'<div class="image-chip"><img src="'+esc(src)+'" alt=""><span>'+(i===0?'Main':'Gallery '+i)+'</span></div>').join('')+'</div>':'<div class="notice">'+copy.noImage+'</div>'}
      function form(p={}){const status=p.status||'draft'; const checkout=Number(p.allow_checkout||0)===1; const currency=p.currency||'JPY'; return imagePreview(p)+'<div class="field-grid"><div><label>'+copy.name+'</label><input id="name" value="'+esc(p.name||'')+'"></div><div><label>'+copy.slug+'</label><input id="slug" value="'+esc(p.slug||'')+'"></div></div><div class="field-grid"><div><label>'+copy.sku+'</label><input id="sku" value="'+esc(p.sku||'')+'"></div><div><label>'+copy.category+'</label><input id="category" value="'+esc(p.category||'Fasteners')+'"></div></div><label>'+copy.excerpt+'</label><textarea id="excerpt">'+esc(p.excerpt||'')+'</textarea><label>'+copy.description+'</label><textarea id="description">'+esc(p.description||'')+'</textarea><div class="field-grid"><div><label>'+copy.material+'</label><input id="material" value="'+esc(p.material||'')+'"></div><div><label>'+copy.size+'</label><input id="size" value="'+esc(p.size||'')+'"></div></div><label>'+copy.specs+'</label><textarea id="specs" placeholder="Standards, finish, thread pitch, packaging, drawing notes...">'+esc(p.specs||'')+'</textarea><div class="field-grid"><div><label>'+copy.packageInfo+'</label><input id="package_info" value="'+esc(p.package_info||'')+'"></div><div><label>'+copy.leadTime+'</label><input id="lead_time" value="'+esc(p.lead_time||'')+'"></div></div><label>'+copy.shippingNote+'</label><textarea id="shipping_note" style="min-height:92px">'+esc(p.shipping_note||'')+'</textarea><div class="field-grid"><div><label>'+copy.moq+'</label><input id="moq" type="number" min="1" value="'+esc(p.moq||1)+'"></div><div><label>'+copy.weight+'</label><input id="weight_grams" type="number" min="0" value="'+esc(p.weight_grams||0)+'"></div></div><label>'+copy.mainImage+'</label><input id="image_url" value="'+esc(p.image_url||'')+'"><label>'+copy.gallery+'</label><textarea id="image_urls" placeholder="One image URL per line. Upload images below or paste CDN URLs here.">'+esc(p.image_urls||'')+'</textarea><label>'+copy.upload+'</label><input id="image_files" type="file" accept="image/*" multiple><div class="toolbar"><button class="btn secondary" id="upload_images" type="button">'+copy.uploadButton+'</button><span id="upload_status" class="muted">'+copy.uploadHint+'</span></div><div class="field-grid"><div><label>'+copy.price+'</label><input id="price" inputmode="decimal" value="'+esc(priceFromAmount(p.price_cents,currency))+'"></div><div><label>'+copy.currency+'</label><input id="currency" value="'+esc(currency)+'"></div></div><div class="field-grid"><div><label>'+copy.inventory+'</label><input id="inventory" type="number" min="0" value="'+esc(p.inventory||0)+'"></div><div><label>'+copy.status+'</label><select id="status"><option value="draft" '+(status==='draft'?'selected':'')+'>draft</option><option value="published" '+(status==='published'?'selected':'')+'>published</option></select></div></div><label><input id="allow_checkout" type="checkbox" style="width:auto" '+(checkout?'checked':'')+'> '+copy.checkout+'</label><div class="editor-actions"><button class="btn" id="save">'+copy.save+'</button>'+(p.id?'<button class="btn danger" id="delete">'+copy.delete+'</button>':'')+'<a class="btn secondary" href="/shop" target="_blank">'+copy.openShop+'</a><a class="btn secondary" href="/admin/orders">'+copy.orders+'</a></div><p id="saved" class="status"></p>'}
      function stats(products){const published=products.filter(p=>String(p.status).toLowerCase()==='published').length;const buy=products.filter(p=>Number(p.allow_checkout||0)===1).length;const low=products.filter(p=>Number(p.inventory||0)>0&&Number(p.inventory||0)<=5).length;return '<div class="mini-dashboard"><div><strong>'+products.length+'</strong><span>Total</span></div><div><strong>'+published+'</strong><span>'+copy.published+'</span></div><div><strong>'+buy+'</strong><span>'+copy.checkoutOn+'</span></div><div><strong>'+low+'</strong><span>Low stock</span></div></div>'}
      function listItem(p){const imgs=imageList(p);const thumb=imgs[0]?'<img class="admin-thumb" src="'+esc(imgs[0])+'" alt="">':'<div class="admin-thumb"></div>';return '<a class="article-link" data-id="'+esc(p.id)+'" data-status="'+esc(String(p.status||'').toLowerCase())+'" data-search="'+esc([p.name,p.slug,p.sku,p.category,p.material,p.size].filter(Boolean).join(' ').toLowerCase())+'"><div class="admin-thumb-row">'+thumb+'<div><div class="meta"><span class="status-badge '+esc(String(p.status||'draft').toLowerCase())+'">'+esc(p.status||'draft')+'</span> / '+(Number(p.allow_checkout||0)===1?copy.checkoutOn:copy.checkoutOff)+'</div><h3>'+esc(p.name||'Untitled product')+'</h3><p>'+esc(p.sku||p.slug||'No SKU')+' · '+esc(priceFromAmount(p.price_cents,p.currency))+' '+esc(p.currency||'JPY')+' · Stock '+esc(p.inventory||0)+'</p></div></div></a>'}
      function wireFilter(){const q=document.getElementById('adminSearch');const f=document.getElementById('adminStatus');const empty=document.getElementById('adminEmpty');const items=[...document.querySelectorAll('[data-id]')];function apply(){const text=(q?.value||'').trim().toLowerCase();const status=f?.value||'';let shown=0;items.forEach(item=>{const ok=(!text||(item.dataset.search||'').includes(text))&&(!status||item.dataset.status===status);item.hidden=!ok;if(ok)shown++});if(empty)empty.hidden=shown>0}q&&q.addEventListener('input',apply);f&&f.addEventListener('input',apply);apply()}
      async function load(){try{const s=await api('/api/admin/session'); if(!s.authenticated)return login(); const products=await api('/api/admin/products'); app.className='editor'; app.innerHTML='<aside><button class="btn" id="new">'+copy.newProduct+'</button>'+stats(products)+'<div class="admin-list-tools"><input id="adminSearch" type="search" placeholder="'+copy.search+'"><select id="adminStatus"><option value="">'+copy.all+'</option><option value="published">'+copy.published+'</option><option value="draft">'+copy.draft+'</option></select></div><div class="articles">'+products.map(listItem).join('')+'<div id="adminEmpty" class="admin-list-empty" hidden>'+copy.empty+'</div></div></aside><section id="edit">'+form()+'</section>'; const edit=document.getElementById('edit'); document.getElementById('new').onclick=()=>{edit.innerHTML=form(); wireSave()}; document.querySelectorAll('[data-id]').forEach(a=>a.onclick=()=>{const p=products.find(x=>x.id===a.dataset.id); edit.innerHTML=form(p); wireSave(p.id)}); wireFilter(); wireSave()}catch(e){app.className='notice';app.textContent=e.message}}
      async function uploadImages(){const input=document.getElementById('image_files'); const status=document.getElementById('upload_status'); if(!input?.files?.length){status.textContent='Choose one or more image files first.';return} const form=new FormData(); [...input.files].forEach(file=>form.append('files',file)); status.textContent='Uploading...'; const r=await fetch('/api/admin/upload',{method:'POST',body:form}); const data=await r.json().catch(()=>({})); if(!r.ok){status.textContent=data.error||'Upload failed';return} const urls=(data.files||[]).map(f=>f.url).filter(Boolean); if(!urls.length){status.textContent='No image URL returned.';return} const main=document.getElementById('image_url'); const gallery=document.getElementById('image_urls'); if(!main.value)main.value=urls[0]; const existing=gallery.value.trim(); gallery.value=[existing,...urls.slice(main.value===urls[0]?1:0)].filter(Boolean).join('\\n'); status.textContent='Uploaded '+urls.length+' image(s). Save product to publish them.'}
      function payload(){const currency=document.getElementById('currency').value; return {name:document.getElementById('name').value,slug:document.getElementById('slug').value,sku:document.getElementById('sku').value,excerpt:document.getElementById('excerpt').value,description:document.getElementById('description').value,category:document.getElementById('category').value,material:document.getElementById('material').value,size:document.getElementById('size').value,specs:document.getElementById('specs').value,package_info:document.getElementById('package_info').value,lead_time:document.getElementById('lead_time').value,shipping_note:document.getElementById('shipping_note').value,moq:Number(document.getElementById('moq').value||1),weight_grams:Number(document.getElementById('weight_grams').value||0),image_url:document.getElementById('image_url').value,image_urls:document.getElementById('image_urls').value,price_cents:amountFromPrice(document.getElementById('price').value,currency),currency,inventory:Number(document.getElementById('inventory').value||0),status:document.getElementById('status').value,allow_checkout:document.getElementById('allow_checkout').checked?1:0}}
      function wireSave(id){const uploader=document.getElementById('upload_images'); if(uploader)uploader.onclick=uploadImages; document.getElementById('save').onclick=async()=>{const p=payload(); const result=await api(id?'/api/admin/products/'+id:'/api/admin/products',{method:id?'PUT':'POST',body:JSON.stringify(p)}); const slug=result.slug||p.slug; document.getElementById('saved').innerHTML='Saved. <a class="text-link" target="_blank" href="/shop/products/'+encodeURIComponent(slug)+'?fresh='+Date.now()+'">Open product</a> or <a class="text-link" target="_blank" href="/shop?fresh='+Date.now()+'">check shop</a>.'; if(!id)setTimeout(load,700)}; const del=document.getElementById('delete'); if(del)del.onclick=async()=>{if(!confirm(copy.deleteConfirm))return; await api('/api/admin/products/'+id,{method:'DELETE'}); load()}}
      load();
    </script></main>`;
  return html(shell({ title: `${tenant.lang === "zh-CN" ? "产品后台" : "Product Admin"} | ${tenant.name}`, description: `${tenant.name} product admin.`, path: "/admin/products", content, tenant }), { cache: "no-store" });
}

function adminMediaPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const copy = zh
    ? {
      loading: "正在加载媒体库...",
      password: "后台密码",
      login: "登录",
      upload: "上传图片到媒体库",
      choose: "选择图片",
      uploadButton: "上传",
      search: "搜索文件名或路径...",
      empty: "媒体库为空。上传文章封面或商品图片后会显示在这里。",
      copy: "复制 URL",
      open: "打开",
      delete: "删除",
      more: "加载更多",
      copied: "已复制",
      confirm: "确定删除这张图片？如果文章或商品正在使用它，前台图片会失效。",
    }
    : {
      loading: "Loading media library...",
      password: "Password",
      login: "Log in",
      upload: "Upload images to media library",
      choose: "Choose images",
      uploadButton: "Upload",
      search: "Search file name or path...",
      empty: "No media yet. Article covers and product images will appear here after upload.",
      copy: "Copy URL",
      open: "Open",
      delete: "Delete",
      more: "Load more",
      copied: "Copied",
      confirm: "Delete this image? If an article or product still uses it, the frontend image will break.",
    };
  const content = `<main class="admin-wrap">${adminHeader(tenant, "media")}
    <div id="app" class="notice">${escapeHtml(copy.loading)}</div>
    <script>
      const app=document.getElementById('app');
      const copy=${JSON.stringify(copy)};
      const esc=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      async function api(url,options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options});if(!r.ok)throw new Error(await r.text());return r.json()}
      function login(){app.className='notice';app.innerHTML='<label>'+copy.password+'</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">'+copy.login+'</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      let files=[];let cursor='';
      function size(n){n=Number(n)||0;if(n>1024*1024)return (n/1024/1024).toFixed(1)+' MB';if(n>1024)return Math.round(n/1024)+' KB';return n+' B'}
      function render(){app.className='';app.innerHTML='<section class="notice"><p class="eyebrow">Media library</p><h2>'+copy.upload+'</h2><label>'+copy.choose+'</label><input id="mediaFiles" type="file" accept="image/*" multiple><div class="toolbar"><button class="btn" id="upload">'+copy.uploadButton+'</button><input id="mediaSearch" type="search" placeholder="'+copy.search+'" style="max-width:360px"></div><p id="mediaStatus" class="status"></p></section><div id="grid" class="media-grid"></div><div class="toolbar">'+(cursor?'<button class="btn secondary" id="more">'+copy.more+'</button>':'')+'</div>';document.getElementById('upload').onclick=upload;const q=document.getElementById('mediaSearch');q.oninput=draw;const more=document.getElementById('more');if(more)more.onclick=()=>loadPage(cursor);draw()}
      function draw(){const grid=document.getElementById('grid');if(!grid)return;const q=(document.getElementById('mediaSearch')?.value||'').trim().toLowerCase();const visible=files.filter(f=>!q||String(f.key).toLowerCase().includes(q));grid.innerHTML=visible.length?visible.map(card).join(''):'<div class="notice">'+copy.empty+'</div>';grid.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const url=new URL(b.dataset.copy,location.origin).toString();await navigator.clipboard.writeText(url).catch(()=>{});b.textContent=copy.copied});grid.querySelectorAll('[data-delete]').forEach(b=>b.onclick=async()=>{if(!confirm(copy.confirm))return;await api('/api/admin/media/'+encodeURIComponent(b.dataset.delete),{method:'DELETE'});files=files.filter(f=>f.key!==b.dataset.delete);draw()})}
      function card(f){return '<article class="media-card"><img src="'+esc(f.url)+'" alt="" loading="lazy"><div><code title="'+esc(f.key)+'">'+esc(f.key)+'</code><p class="muted">'+esc(size(f.size))+' · '+esc((f.uploaded||'').slice(0,10))+'</p><div class="toolbar"><button class="btn secondary" data-copy="'+esc(f.url)+'">'+copy.copy+'</button><a class="btn secondary" href="'+esc(f.url)+'" target="_blank">'+copy.open+'</a><button class="btn danger" data-delete="'+esc(f.key)+'">'+copy.delete+'</button></div></div></article>'}
      async function upload(){const input=document.getElementById('mediaFiles');const status=document.getElementById('mediaStatus');if(!input.files.length){status.textContent='Choose image files first.';return}const form=new FormData();[...input.files].forEach(file=>form.append('files',file));status.textContent='Uploading...';const r=await fetch('/api/admin/upload',{method:'POST',body:form});const data=await r.json().catch(()=>({}));if(!r.ok){status.textContent=data.error||'Upload failed';return}files=[...(data.files||[]),...files];status.textContent='Uploaded '+(data.files||[]).length+' image(s).';input.value='';draw()}
      async function loadPage(next=''){const data=await api('/api/admin/media'+(next?'?cursor='+encodeURIComponent(next):''));files=[...files,...(data.files||[])];cursor=data.cursor||'';render()}
      async function load(){try{const s=await api('/api/admin/session');if(!s.authenticated)return login();await loadPage('')}catch(e){app.className='notice';app.textContent=e.message}}
      load();
    </script></main>`;
  return html(shell({ title: `${zh ? "媒体库" : "Media library"} | ${tenant.name}`, description: `${tenant.name} media library.`, path: "/admin/media", content, tenant }), { cache: "no-store" });
}

function adminCustomersPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const content = `<main class="admin-wrap">${adminHeader(tenant, "customers")}
    <div id="app" class="notice">${zh ? "正在加载客户..." : "Loading customers..."}</div>
    <script>
      const app=document.getElementById('app');
      const esc=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      async function api(url,options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options});if(!r.ok)throw new Error(await r.text());return r.json()}
      function login(){app.className='notice';app.innerHTML='<label>${zh ? "后台密码" : "Password"}</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">${zh ? "登录" : "Log in"}</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function dt(v){return v?new Date(Number(v)*1000).toLocaleString():'-'}
      function card(c){return '<article class="article-card"><div class="meta">Customer / '+esc(c.google_sub?'Google':'Email')+'</div><h3>'+esc(c.name||c.email||'Customer')+'</h3><p>'+esc(c.email||'')+'</p><div class="order-meta"><span>${zh ? "订单数" : "Orders"}<br>'+esc(c.order_count||0)+'</span><span>${zh ? "已支付合计" : "Paid total"}<br>'+esc(c.paid_total||0)+'</span><span>${zh ? "创建" : "Created"}<br>'+esc(dt(c.created_at))+'</span><span>${zh ? "更新" : "Updated"}<br>'+esc(dt(c.updated_at))+'</span></div></article>'}
      async function load(){try{const s=await api('/api/admin/session');if(!s.authenticated)return login();const customers=await api('/api/admin/customers');app.className='';app.innerHTML='<section class="section" style="padding:0"><p class="eyebrow">${zh ? "客户系统" : "Customer system"}</p><h2>${zh ? "客户、登录与订单记录。" : "Customers, login, and order history."}</h2><div class="order-filter"><input id="q" type="search" placeholder="${zh ? "搜索客户邮箱或姓名..." : "Search customer email or name..."}"></div><div id="grid" class="article-grid">'+(customers.length?customers.map(card).join(''):'<div class="notice">${zh ? "暂无客户。客户 Google 登录或下单后会显示在这里。" : "No customers yet. Google sign-ins and orders will appear here."}</div>')+'</div></section>';document.getElementById('q')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('.article-card').forEach(card=>card.hidden=q&&!card.textContent.toLowerCase().includes(q))})}catch(e){app.className='notice';app.textContent=e.message}}
      load();
    </script></main>`;
  return html(shell({ title: `${zh ? "客户后台" : "Customers"} | ${tenant.name}`, description: `${tenant.name} customers.`, path: "/admin/customers", content, tenant }), { cache: "no-store" });
}

function adminSettingsPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  const content = `<main class="admin-wrap">${adminHeader(tenant, "settings")}
    <div id="app" class="notice">${zh ? "正在加载设置..." : "Loading settings..."}</div>
    <script>
      const app=document.getElementById('app');
      const esc=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      async function api(url,options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options});if(!r.ok)throw new Error(await r.text());return r.json()}
      function login(){app.className='notice';app.innerHTML='<label>${zh ? "后台密码" : "Password"}</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">${zh ? "登录" : "Log in"}</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function form(s){return '<section class="notice"><p class="eyebrow">${zh ? "轻量 CMS" : "Lightweight CMS"}</p><h2>${zh ? "Cloudflare 免费版可用的生产后台正在运行。" : "A Cloudflare Free-compatible production admin is active."}</h2><p class="muted">${zh ? "文章、商品、订单、客户与设置读取 D1；图片媒体库读取 R2。Payload 已暂缓，不再影响主站部署。" : "Articles, products, orders, customers, and settings read from D1; image media reads from R2. Payload is deferred and no longer affects production deployment."}</p><div class="order-dashboard"><a class="metric-card" href="/admin"><strong>D1</strong><span>${zh ? "Articles / 文章" : "Articles"}</span></a><a class="metric-card" href="/admin/products"><strong>D1</strong><span>${zh ? "Products / 商品" : "Products"}</span></a><a class="metric-card" href="/admin/media"><strong>R2</strong><span>${zh ? "Media / 图片" : "Media"}</span></a><a class="metric-card" href="/admin/orders"><strong>Stripe</strong><span>${zh ? "Orders / 订单" : "Orders"}</span></a><a class="metric-card" href="/admin/customers"><strong>Login</strong><span>${zh ? "Customers / 客户" : "Customers"}</span></a></div><label>${zh ? "后台备注" : "CMS notes"}</label><textarea id="cms_notes">'+esc(s.cms_notes||'')+'</textarea><label>${zh ? "默认 B2B 运输说明" : "Default B2B shipping note"}</label><textarea id="b2b_shipping_default">'+esc(s.b2b_shipping_default||'')+'</textarea><div class="toolbar"><button class="btn" id="save">${zh ? "保存设置" : "Save settings"}</button><a class="btn secondary" href="/shop" target="_blank">${zh ? "打开商店" : "Open shop"}</a><a class="btn secondary" href="/admin/media">${zh ? "媒体库" : "Media library"}</a></div><p id="status" class="status"></p></section>'}
      async function load(){try{const s=await api('/api/admin/session');if(!s.authenticated)return login();const settings=await api('/api/admin/settings');app.className='';app.innerHTML=form(settings);document.getElementById('save').onclick=async()=>{const payload={cms_notes:document.getElementById('cms_notes').value,b2b_shipping_default:document.getElementById('b2b_shipping_default').value};await api('/api/admin/settings',{method:'PUT',body:JSON.stringify(payload)});document.getElementById('status').textContent='${zh ? "已保存。" : "Saved."}'}}catch(e){app.className='notice';app.textContent=e.message}}
      load();
    </script></main>`;
  return html(shell({ title: `${zh ? "设置" : "Settings"} | ${tenant.name}`, description: `${tenant.name} settings.`, path: "/admin/settings", content, tenant }), { cache: "no-store" });
}

function adminOrdersPage(tenant = TENANTS.toumyou) {
  const content = `<main class="admin-wrap">${adminHeader(tenant, "orders")}
    <div id="app" class="notice">Loading...</div>
    <script>
      const app = document.getElementById('app');
      const esc = (v='') => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      async function api(url, options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options}); if(!r.ok) throw new Error(await r.text()); return r.json();}
      function login(){app.className='notice';app.innerHTML='<label>Password</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">Log in</button></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function money(amount,currency){try{return new Intl.NumberFormat('en',{style:'currency',currency:currency||'JPY'}).format(Number(amount||0)/(['BIF','CLP','DJF','GNF','JPY','KMF','KRW','MGA','PYG','RWF','UGX','VND','VUV','XAF','XOF','XPF'].includes(String(currency||'JPY').toUpperCase())?1:100))}catch{return (currency||'JPY')+' '+amount}}
      function dt(v){return v?new Date(Number(v)*1000).toLocaleString():'-'}
      function statusClass(v){return String(v||'pending').toLowerCase().replace(/[^a-z0-9_]+/g,'_')}
      function paymentHint(o){const s=String(o.payment_status||'pending').toLowerCase(); if(s==='paid')return 'Payment confirmed by Stripe webhook.'; if(s==='failed')return 'Payment failed or was declined. Ask buyer to retry checkout.'; if(s==='expired')return 'Checkout session expired before payment.'; if(s==='checkout_created')return 'Buyer opened Checkout; waiting for Stripe final payment update.'; return 'Payment status from Stripe: '+s}
      function orderCard(o){const paymentStatus=esc(o.payment_status||'pending'); const stripe=o.stripe_payment_intent?'<a class="btn secondary" href="https://dashboard.stripe.com/payments/'+esc(o.stripe_payment_intent)+'" target="_blank">Stripe payment</a>':'<span class="pill">Waiting for webhook</span>';return '<article class="article-card order-card" data-order-card data-payment="'+esc(statusClass(o.payment_status))+'" data-search="'+esc([o.product_name,o.product_slug,o.sku,o.customer_email,o.customer_name,o.shipping_name,o.shipping_country,o.stripe_session_id].filter(Boolean).join(' ').toLowerCase())+'"><div class="meta"><span class="status-badge '+esc(statusClass(o.payment_status))+'">'+paymentStatus+'</span> / '+esc(o.fulfillment_status||'new')+'</div><h3>'+esc(o.product_name||o.product_slug||'Order')+'</h3><p>'+esc(o.sku||'No SKU')+' · Qty '+esc(o.quantity||1)+' · '+esc(money(o.amount_total,o.currency))+'</p><p class="muted">'+esc(paymentHint(o))+'</p><div class="order-meta"><span>Email<br>'+esc(o.customer_email||'No email yet')+'</span><span>Name<br>'+esc(o.customer_name||o.shipping_name||'-')+'</span><span>Phone<br>'+esc(o.customer_phone||'-')+'</span><span>Country<br>'+esc(o.shipping_country||'-')+'</span></div><p class="muted">'+esc(o.shipping_address||'No shipping address yet')+'</p><p class="muted">Session: '+esc(o.stripe_session_id||'-')+'</p><label>Fulfillment</label><select data-status="'+esc(o.id)+'"><option value="new">new</option><option value="processing">processing</option><option value="shipped">shipped</option><option value="completed">completed</option><option value="cancelled">cancelled</option></select><label>Notes</label><textarea data-notes="'+esc(o.id)+'">'+esc(o.notes||'')+'</textarea><div class="toolbar"><button class="btn" data-save-order="'+esc(o.id)+'">Save</button>'+stripe+'</div><p class="muted">Created '+esc(dt(o.created_at))+' · Updated '+esc(dt(o.updated_at))+'</p></article>'}
      function inquiryCard(q){return '<article class="article-card"><div class="meta">Quote / '+esc(q.status||'new')+'</div><h3>'+esc(q.product_name||'General inquiry')+'</h3><p>'+esc(q.name||'')+' · '+esc(q.email||'')+' · '+esc(q.company||'')+'</p><p class="muted">Qty '+esc(q.quantity||'-')+' · '+esc(q.country||'')+'</p><p>'+esc(q.specs||q.message||'').replace(/\\n/g,'<br>')+'</p><label>Status</label><select data-inquiry-status="'+esc(q.id)+'"><option value="new">new</option><option value="quoted">quoted</option><option value="won">won</option><option value="lost">lost</option><option value="archived">archived</option></select><div class="toolbar"><button class="btn" data-save-inquiry="'+esc(q.id)+'">Save</button><a class="btn secondary" href="mailto:'+encodeURIComponent(q.email||'')+'?subject='+encodeURIComponent('Quote request: '+(q.product_name||'Toumyou shop'))+'">Reply</a></div><p class="muted">Created '+esc(dt(q.created_at))+'</p></article>'}
      function supportCard(m){const last=(m.messages||[]).slice(-1)[0]||{}; return '<article class="article-card"><div class="meta">Support conversation / '+esc(m.status||'open')+'</div><h3>'+esc(m.name||'Website visitor')+'</h3><p>'+esc(m.email||'')+' · '+esc(m.company||'')+'</p><p class="muted"><a class="text-link" href="'+esc(m.page_url||'/')+'" target="_blank">Open submitted page</a> · Discord '+(Number(m.forwarded_discord)?'sent':'not configured')+'</p><p>'+esc(last.message||'').replace(/\\n/g,'<br>')+'</p><div class="toolbar"><a class="btn" href="/admin/support">Open support desk</a></div><p class="muted">Updated '+esc(dt(m.updated_at||m.created_at))+'</p></article>'}
      function summary(orders,inquiries,support){const paid=orders.filter(o=>String(o.payment_status).toLowerCase()==='paid'); const attention=orders.filter(o=>['checkout_created','failed','expired','unpaid'].includes(String(o.payment_status).toLowerCase())); const openQuotes=inquiries.filter(q=>!['won','lost','archived'].includes(String(q.status||'new').toLowerCase())); return '<div class="order-dashboard"><div class="metric-card"><strong>'+orders.length+'</strong><span>Total checkout orders</span></div><div class="metric-card"><strong>'+paid.length+'</strong><span>Paid by Stripe</span></div><div class="metric-card"><strong>'+attention.length+'</strong><span>Need attention</span></div><div class="metric-card"><strong>'+openQuotes.length+'</strong><span>Open quotes</span></div><div class="metric-card"><strong>'+support.length+'</strong><span>Support messages</span></div></div>'}
      function wireOrderFilter(){const q=document.getElementById('orderSearch'); const f=document.getElementById('paymentFilter'); const cards=[...document.querySelectorAll('[data-order-card]')]; const count=document.getElementById('orderVisibleCount'); function apply(){const text=(q?.value||'').trim().toLowerCase(); const status=f?.value||''; let shown=0; cards.forEach(card=>{const ok=(!text||(card.dataset.search||'').includes(text))&&(!status||card.dataset.payment===status); card.hidden=!ok; if(ok)shown+=1}); if(count)count.textContent=shown+' of '+cards.length+' orders shown'} [q,f].forEach(el=>el&&el.addEventListener('input',apply)); apply()}
      async function load(){try{const s=await api('/api/admin/session'); if(!s.authenticated)return login(); const orders=await api('/api/admin/orders'); const inquiries=await api('/api/admin/inquiries'); const support=await api('/api/admin/support'); app.className=''; app.innerHTML='<div class="toolbar" style="margin-bottom:24px"><a class="btn" href="/admin/support">Support desk</a><a class="btn secondary" href="/admin/products">Products</a><a class="btn secondary" href="/admin">Articles</a><a class="btn secondary" href="/shop" target="_blank">Open shop</a></div>'+summary(orders,inquiries,support)+'<section class="section" style="padding:0"><p class="eyebrow">Paid checkout</p><h2>Orders</h2><div class="order-filter"><input id="orderSearch" type="search" placeholder="Search by SKU, buyer, country, session..."><select id="paymentFilter"><option value="">All payment statuses</option><option value="paid">Paid</option><option value="checkout_created">Waiting</option><option value="failed">Failed</option><option value="expired">Expired</option></select></div><p id="orderVisibleCount" class="muted"></p><div class="article-grid">'+(orders.length?orders.map(orderCard).join(''):'<div class="notice">No orders yet. New checkout attempts will appear here after customers click Pay.</div>')+'</div></section><section class="section" style="padding:40px 0 0"><p class="eyebrow">Support inbox</p><h2>Live chat conversations</h2><div class="article-grid">'+(support.length?support.map(supportCard).join(''):'<div class="notice">No support conversations yet.</div>')+'</div></section><section class="section" style="padding:40px 0 0"><p class="eyebrow">Quote requests</p><h2>Inquiries</h2><div class="article-grid">'+(inquiries.length?inquiries.map(inquiryCard).join(''):'<div class="notice">No quote requests yet.</div>')+'</div></section>'; orders.forEach(o=>{const s=document.querySelector('[data-status="'+CSS.escape(o.id)+'"]'); if(s)s.value=o.fulfillment_status||'new'}); inquiries.forEach(q=>{const s=document.querySelector('[data-inquiry-status="'+CSS.escape(q.id)+'"]'); if(s)s.value=q.status||'new'}); wireOrderFilter(); document.querySelectorAll('[data-save-order]').forEach(b=>b.onclick=async()=>{const id=b.dataset.saveOrder; await api('/api/admin/orders/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({fulfillment_status:document.querySelector('[data-status="'+CSS.escape(id)+'"]').value,notes:document.querySelector('[data-notes="'+CSS.escape(id)+'"]').value})}); b.textContent='Saved'}); document.querySelectorAll('[data-save-inquiry]').forEach(b=>b.onclick=async()=>{const id=b.dataset.saveInquiry; await api('/api/admin/inquiries/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({status:document.querySelector('[data-inquiry-status="'+CSS.escape(id)+'"]').value})}); b.textContent='Saved'})}catch(e){app.className='notice';app.textContent=e.message}}
      load();
    </script></main>`;
  return html(shell({ title: `${tenant.lang === "zh-CN" ? "订单后台" : "Orders"} | ${tenant.name}`, description: `${tenant.name} order and quote admin.`, path: "/admin/orders", content, tenant }), { cache: "no-store" });
}

function adminSupportPage(tenant = TENANTS.toumyou) {
  const content = `<main class="admin-wrap">${adminHeader(tenant, "support")}
    <div id="app" class="notice">Loading...</div>
    <script>
      const app=document.getElementById('app');
      let conversations=[],activeId='';
      const esc=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
      const dt=v=>v?new Date(Number(v)*1000).toLocaleString():'-';
      async function api(url,options={}){const r=await fetch(url,{cache:'no-store',headers:{'content-type':'application/json'},...options});if(!r.ok)throw new Error(await r.text());return r.json()}
      function login(){app.className='notice';app.innerHTML='<label>Password</label><input id="pw" type="password" autocomplete="current-password"><div class="toolbar"><button class="btn" id="go">Log in</button><a class="btn secondary" href="/admin/orders">Orders</a></div>';document.getElementById('go').onclick=async()=>{try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('pw').value})});load()}catch(e){alert('Login failed')}}}
      function lastMessage(c){return (c.messages||[]).slice(-1)[0]||{}}
      function threadButton(c){const last=lastMessage(c);const unread=last.sender==='customer'?' · needs reply':'';return '<button class="support-thread '+(c.id===activeId?'active':'')+'" data-thread="'+esc(c.id)+'"><span><b>'+esc(c.name||'Website visitor')+'</b><small>'+esc(c.email||'No email')+unread+'</small></span><em>'+esc(dt(c.updated_at||c.created_at))+'</em><p>'+esc(last.message||'').slice(0,120)+'</p></button>'}
      function bubble(m){return '<div class="desk-bubble '+esc(m.sender==='agent'?'agent':'customer')+'"><strong>'+esc(m.sender==='agent'?'Toumyou':'Customer')+'</strong><p>'+esc(m.message||'').replace(/\\n/g,'<br>')+'</p><small>'+esc(dt(m.created_at))+'</small></div>'}
      function render(){if(!conversations.length){app.className='notice';app.innerHTML='<div class="toolbar"><a class="btn secondary" href="/admin/orders">Orders</a><a class="btn secondary" href="/shop" target="_blank">Open shop</a></div>No support conversations yet.';return}if(!activeId||!conversations.some(c=>c.id===activeId))activeId=conversations[0].id;const active=conversations.find(c=>c.id===activeId);app.className='support-desk';app.innerHTML='<aside><div class="toolbar"><a class="btn secondary" href="/admin/orders">Orders</a><a class="btn secondary" href="/shop" target="_blank">Shop</a></div><input id="supportSearch" type="search" placeholder="Search customer, email, message"><div class="support-thread-list">'+conversations.map(threadButton).join('')+'</div></aside><section><div class="support-conversation-head"><div><p class="eyebrow">Conversation</p><h2>'+esc(active.name||'Website visitor')+'</h2><p class="muted">'+esc(active.email||'')+' · '+esc(active.company||'')+'</p><p class="muted"><a class="text-link" href="'+esc(active.page_url||'/')+'" target="_blank">Open customer page</a> · '+esc(active.id)+'</p></div><a class="btn secondary" href="mailto:'+encodeURIComponent(active.email||'')+'">Email</a></div><div class="desk-feed" id="deskFeed">'+(active.messages||[]).map(bubble).join('')+'</div><form method="post" action="/api/admin/support/'+encodeURIComponent(active.id)+'/reply-form"><label>Reply to customer page</label><textarea id="replyBox" name="message" required minlength="2" placeholder="Write a clear reply. The customer will see it in their website chat window."></textarea><div class="toolbar"><button class="btn" type="submit">Send reply</button><span id="replyStatus" class="status">This sends directly to the website chat.</span></div></form></section>';document.querySelectorAll('[data-thread]').forEach(b=>b.onclick=()=>{activeId=b.dataset.thread;render()});const feed=document.getElementById('deskFeed');if(feed)feed.scrollTop=feed.scrollHeight;const search=document.getElementById('supportSearch');if(search)search.oninput=()=>{const q=search.value.trim().toLowerCase();document.querySelectorAll('[data-thread]').forEach(btn=>{btn.hidden=q&&!btn.textContent.toLowerCase().includes(q)})}}
      async function load(){try{const s=await api('/api/admin/session');if(!s.authenticated)return login();conversations=await api('/api/admin/support');render()}catch(e){app.className='notice';app.textContent=e.message}}
      load();setInterval(async()=>{const box=document.getElementById('replyBox');if(app.className==='support-desk'&&!(box&&(document.activeElement===box||box.value.trim()))){const prev=activeId;conversations=await api('/api/admin/support');activeId=prev;render()}},5000);
    </script></main>`;
  return html(shell({ title: `${tenant.lang === "zh-CN" ? "客服后台" : "Support desk"} | ${tenant.name}`, description: `${tenant.name} live chat support desk.`, path: "/admin/support", content, tenant }), { cache: "no-store" });
}

async function readBody(request) {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) return request.json().catch(() => ({}));
  if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    return Object.fromEntries([...form.entries()].map(([k, v]) => [k, String(v)]));
  }
  return {};
}

async function stripeCheckout(request, env) {
  const tenant = tenantFromRequest(request);
  const zh = tenant.lang === "zh-CN";
  const stripeKey = env.STRIPE_RESTRICTED_KEY || env.STRIPE_SECRET_KEY;
  if (!stripeKey) return html(shell({
    title: zh ? "支付未配置 | 西缈科技" : "Checkout not configured | Toumyou",
    description: zh ? "在线支付尚未配置。" : "Stripe checkout is not configured yet.",
    content: zh ? `<main class="listing"><h1>在线支付<br><em>暂未配置。</em></h1><p class="lead">请先发送询价，我们会与你确认采购信息。</p><a class="btn" href="mailto:${escapeHtml(tenant.email)}?subject=${encodeURIComponent("紧固件询价")}">发送询价</a></main>` : `<main class="listing"><h1>Checkout is<br><em>not configured.</em></h1><p class="lead">Please contact us while payment keys are being configured.</p><a class="btn" href="mailto:${escapeHtml(tenant.email)}?subject=Media%20operations%20order">Contact us</a></main>`,
    tenant,
  }), { status: 503 });
  const body = await readBody(request);
  const customer = await currentCustomer(request, env);
  const productId = body.product_id || body.productId;
  const requestedQuantity = Math.min(999, Math.max(1, Number.parseInt(body.quantity || "1", 10) || 1));
  const product = await checkoutProductFromId(env, tenant, productId);
  if (!product || product.status !== "published" || !product.allow_checkout || product.price_cents <= 0) {
    return json({ error: "Product is not available for checkout" }, { status: 400 });
  }
  const minQty = Math.max(1, Number.parseInt(product.moq || 1, 10) || 1);
  const inventory = Math.max(0, Number.parseInt(product.inventory || 0, 10) || 0);
  if (requestedQuantity < minQty) return json({ error: `Minimum order quantity is ${minQty}` }, { status: 400 });
  if (inventory > 0 && requestedQuantity > inventory) return json({ error: `Only ${inventory} units are available for immediate checkout` }, { status: 400 });
  const quantity = requestedQuantity;
  await upsertProductSnapshot(env, product).catch(() => {});
  await ensureCommerce(env);
  const orderId = crypto.randomUUID();
  const now = Math.floor(Date.now() / 1000);
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${tenant.url}/shop/success?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${tenant.url}/shop/products/${encodeURIComponent(product.slug)}`);
  params.set("client_reference_id", product.id);
  params.set("integration_identifier", "toumyou_shop_mqzjprla");
  params.set("phone_number_collection[enabled]", "true");
  params.set("shipping_address_collection[allowed_countries][0]", "JP");
  params.set("shipping_address_collection[allowed_countries][1]", "US");
  params.set("shipping_address_collection[allowed_countries][2]", "CA");
  params.set("shipping_address_collection[allowed_countries][3]", "GB");
  params.set("shipping_address_collection[allowed_countries][4]", "AU");
  params.set("shipping_address_collection[allowed_countries][5]", "DE");
  params.set("shipping_address_collection[allowed_countries][6]", "FR");
  params.set("shipping_address_collection[allowed_countries][7]", "SG");
  params.set("shipping_address_collection[allowed_countries][8]", "CN");
  params.set("shipping_address_collection[allowed_countries][9]", "HK");
  params.set("shipping_address_collection[allowed_countries][10]", "TW");
  // Keep freight visible and selectable in Stripe Checkout. Values can be
  // overridden per deployment without changing product prices.
  const shippingCurrency = String(product.currency || "USD").toLowerCase();
  const standardShipping = Math.max(0, Number.parseInt(env.SHIPPING_STANDARD_CENTS || "2500", 10) || 2500);
  const expressShipping = Math.max(0, Number.parseInt(env.SHIPPING_EXPRESS_CENTS || "6500", 10) || 6500);
  params.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  params.set("shipping_options[0][shipping_rate_data][display_name]", "Standard international shipping");
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(standardShipping));
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", shippingCurrency);
  params.set("shipping_options[0][shipping_rate_data][delivery_estimate][minimum][unit]", "business_day");
  params.set("shipping_options[0][shipping_rate_data][delivery_estimate][minimum][value]", "7");
  params.set("shipping_options[0][shipping_rate_data][delivery_estimate][maximum][unit]", "business_day");
  params.set("shipping_options[0][shipping_rate_data][delivery_estimate][maximum][value]", "14");
  params.set("shipping_options[1][shipping_rate_data][type]", "fixed_amount");
  params.set("shipping_options[1][shipping_rate_data][display_name]", "Express international shipping");
  params.set("shipping_options[1][shipping_rate_data][fixed_amount][amount]", String(expressShipping));
  params.set("shipping_options[1][shipping_rate_data][fixed_amount][currency]", shippingCurrency);
  params.set("shipping_options[1][shipping_rate_data][delivery_estimate][minimum][unit]", "business_day");
  params.set("shipping_options[1][shipping_rate_data][delivery_estimate][minimum][value]", "3");
  params.set("shipping_options[1][shipping_rate_data][delivery_estimate][maximum][unit]", "business_day");
  params.set("shipping_options[1][shipping_rate_data][delivery_estimate][maximum][value]", "7");
  params.set("line_items[0][quantity]", String(quantity));
  params.set("line_items[0][price_data][currency]", String(product.currency || "USD").toLowerCase());
  params.set("line_items[0][price_data][unit_amount]", String(product.price_cents));
  params.set("line_items[0][price_data][product_data][name]", product.name);
  params.set("line_items[0][price_data][product_data][description]", product.excerpt || product.description || product.sku || product.slug);
  if (product.image_url) params.set("line_items[0][price_data][product_data][images][0]", product.image_url);
  params.set("metadata[product_id]", product.id);
  params.set("metadata[product_slug]", product.slug);
  params.set("metadata[order_id]", orderId);
  params.set("metadata[sku]", product.sku || "");
  params.set("metadata[order_type]", "single");
  if (customer?.id) params.set("metadata[customer_id]", customer.id);
  if (customer?.email) params.set("customer_email", customer.email);
  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      authorization: `Bearer ${stripeKey}`,
      "content-type": "application/x-www-form-urlencoded",
      "stripe-version": "2026-06-24.dahlia",
    },
    body: params,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.url) return json({ error: "Stripe checkout failed", details: data.error?.message || "Unknown error" }, { status: 502 });
  if (env.DB) {
    await env.DB.prepare("INSERT INTO orders (id,stripe_session_id,product_id,product_slug,product_name,sku,quantity,amount_total,currency,payment_status,fulfillment_status,customer_id,customer_email,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(orderId, data.id || "", product.id, product.slug, product.name, product.sku || "", quantity, product.price_cents * quantity, product.currency, "checkout_created", "new", customer?.id || "", customer?.email || "", now, now).run()
      .catch(() => {});
  }
  return Response.redirect(data.url, 303);
}

async function stripeCartCheckout(request, env) {
  const tenant = tenantFromRequest(request);
  const stripeKey = env.STRIPE_RESTRICTED_KEY || env.STRIPE_SECRET_KEY;
  if (!stripeKey) return html(shell({ title: tenant.lang === "zh-CN" ? "支付未配置 | 西缈科技" : "Checkout not configured | Toumyou", description: "Stripe checkout is not configured yet.", content: tenant.lang === "zh-CN" ? '<main class="listing"><h1>在线支付暂未配置。</h1><p class="lead">请先发送询价，我们会与你确认采购信息。</p></main>' : '<main class="listing"><h1>Checkout is not configured.</h1><p class="lead">Please request a quote while payment keys are being configured.</p></main>', tenant }), { status: 503 });
  const customer = await currentCustomer(request, env);
  if (!customer) return Response.redirect(`${tenant.url}/login?next=/cart`, 303);
  const items = (await listCart(env, customer.id)).filter((item) => item.status === "published" && item.allow_checkout && item.price_cents > 0);
  if (!items.length) return Response.redirect(`${tenant.url}/cart`, 303);
  const orderId = crypto.randomUUID();
  const now = Math.floor(Date.now() / 1000);
  const currency = String(items[0].currency || "JPY").toUpperCase();
  if (items.some((item) => String(item.currency || "JPY").toUpperCase() !== currency)) return json({ error: "Cart checkout requires one currency per order" }, { status: 400 });
  const subtotal = items.reduce((sum, item) => sum + Number(item.price_cents || 0) * Number(item.quantity || 1), 0);
  const totalQty = items.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${tenant.url}/shop/success?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${tenant.url}/cart`);
  params.set("client_reference_id", customer.id);
  params.set("customer_email", customer.email || "");
  params.set("integration_identifier", "toumyou_cart_mqzjprla");
  params.set("phone_number_collection[enabled]", "true");
  ["JP", "US", "CA", "GB", "AU", "DE", "FR", "SG", "CN", "HK", "TW"].forEach((country, index) => params.set(`shipping_address_collection[allowed_countries][${index}]`, country));
  const shippingCurrency = currency.toLowerCase();
  const standardShipping = Math.max(0, Number.parseInt(env.SHIPPING_STANDARD_CENTS || "2500", 10) || 2500);
  const expressShipping = Math.max(0, Number.parseInt(env.SHIPPING_EXPRESS_CENTS || "6500", 10) || 6500);
  params.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  params.set("shipping_options[0][shipping_rate_data][display_name]", "Standard international shipping");
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(standardShipping));
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", shippingCurrency);
  params.set("shipping_options[1][shipping_rate_data][type]", "fixed_amount");
  params.set("shipping_options[1][shipping_rate_data][display_name]", "Express international shipping");
  params.set("shipping_options[1][shipping_rate_data][fixed_amount][amount]", String(expressShipping));
  params.set("shipping_options[1][shipping_rate_data][fixed_amount][currency]", shippingCurrency);
  const checkoutItems = items.map((item) => publicProduct(item, tenant));
  checkoutItems.forEach((item, index) => {
    params.set(`line_items[${index}][quantity]`, String(Math.max(1, Number(item.quantity || 1))));
    params.set(`line_items[${index}][price_data][currency]`, String(item.currency || "JPY").toLowerCase());
    params.set(`line_items[${index}][price_data][unit_amount]`, String(item.price_cents));
    params.set(`line_items[${index}][price_data][product_data][name]`, item.name);
    params.set(`line_items[${index}][price_data][product_data][description]`, item.sku || item.slug);
    if (item.image_url) params.set(`line_items[${index}][price_data][product_data][images][0]`, item.image_url);
  });
  params.set("metadata[order_id]", orderId);
  params.set("metadata[order_type]", "cart");
  params.set("metadata[customer_id]", customer.id);
  params.set("metadata[item_count]", String(items.length));
  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { authorization: `Bearer ${stripeKey}`, "content-type": "application/x-www-form-urlencoded", "stripe-version": "2026-06-24.dahlia" },
    body: params,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.url) return json({ error: "Stripe checkout failed", details: data.error?.message || "Unknown error" }, { status: 502 });
  await env.DB.prepare("INSERT INTO orders (id,stripe_session_id,product_id,product_slug,product_name,sku,quantity,amount_total,currency,payment_status,fulfillment_status,customer_id,customer_email,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(orderId, data.id || "", "cart", "cart", `Cart checkout (${items.length} items)`, "Multiple SKUs", totalQty, subtotal, currency, "checkout_created", "new", customer.id, customer.email || "", now, now).run();
  return Response.redirect(data.url, 303);
}

function timingSafeEqualHex(a = "", b = "") {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i += 1) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}

async function verifyStripeSignature(payload, header = "", secret = "") {
  if (!payload || !header || !secret) return false;
  const parts = Object.fromEntries(header.split(",").map((part) => {
    const [key, ...rest] = part.split("=");
    return [key, rest.join("=")];
  }));
  const timestamp = parts.t;
  const signature = parts.v1;
  if (!timestamp || !signature) return false;
  const signedPayload = `${timestamp}.${payload}`;
  const expected = await hmac(secret, signedPayload);
  return timingSafeEqualHex(expected, signature);
}

async function stripeWebhook(request, env) {
  if (!env.STRIPE_WEBHOOK_SECRET) return json({ error: "Webhook signing secret is not configured" }, { status: 503 });
  const payload = await request.text();
  const signature = request.headers.get("stripe-signature") || "";
  if (!(await verifyStripeSignature(payload, signature, env.STRIPE_WEBHOOK_SECRET))) {
    return json({ error: "Invalid Stripe signature" }, { status: 400 });
  }
  const event = JSON.parse(payload);
  await ensureCommerce(env);
  const now = Math.floor(Date.now() / 1000);
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data?.object || {};
    const orderId = session.metadata?.order_id || "";
    const customer = session.customer_details || {};
    const shipping = session.shipping_details || {};
    const shippingAddress = shipping.address ? formatAddress(shipping.address) : "";
    const updateSql = orderId
      ? "UPDATE orders SET stripe_session_id=?,amount_total=?,currency=?,payment_status=?,customer_email=?,customer_name=?,customer_phone=?,shipping_name=?,shipping_address=?,shipping_country=?,stripe_payment_intent=?,raw_event=?,updated_at=? WHERE id=?"
      : "UPDATE orders SET amount_total=?,currency=?,payment_status=?,customer_email=?,customer_name=?,customer_phone=?,shipping_name=?,shipping_address=?,shipping_country=?,stripe_payment_intent=?,raw_event=?,updated_at=? WHERE stripe_session_id=?";
    const result = orderId
      ? await env.DB.prepare(updateSql).bind(session.id || "", session.amount_total || 0, String(session.currency || "").toUpperCase(), session.payment_status || "paid", customer.email || "", customer.name || "", customer.phone || "", shipping.name || "", shippingAddress, shipping.address?.country || "", session.payment_intent || "", payload.slice(0, 12000), now, orderId).run()
      : await env.DB.prepare(updateSql).bind(session.amount_total || 0, String(session.currency || "").toUpperCase(), session.payment_status || "paid", customer.email || "", customer.name || "", customer.phone || "", shipping.name || "", shippingAddress, shipping.address?.country || "", session.payment_intent || "", payload.slice(0, 12000), now, session.id || "").run();
    if (!result.meta?.changes && session.id) {
      const fallbackId = orderId || crypto.randomUUID();
      await env.DB.prepare("INSERT OR IGNORE INTO orders (id,stripe_session_id,product_id,product_slug,product_name,sku,quantity,amount_total,currency,payment_status,fulfillment_status,customer_email,customer_name,customer_phone,shipping_name,shipping_address,shipping_country,stripe_payment_intent,raw_event,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(fallbackId, session.id, session.metadata?.product_id || "", session.metadata?.product_slug || "", session.metadata?.product_slug || "Stripe order", session.metadata?.sku || "", 1, session.amount_total || 0, String(session.currency || "JPY").toUpperCase(), session.payment_status || "paid", "new", customer.email || "", customer.name || "", customer.phone || "", shipping.name || "", shippingAddress, shipping.address?.country || "", session.payment_intent || "", payload.slice(0, 12000), now, now).run();
    }
    if (session.payment_status === "paid") {
      const paidOrder = orderId
        ? await env.DB.prepare("SELECT product_id,quantity FROM orders WHERE id=?").bind(orderId).first()
        : await env.DB.prepare("SELECT product_id,quantity FROM orders WHERE stripe_session_id=?").bind(session.id || "").first();
      const productId = paidOrder?.product_id || session.metadata?.product_id || "";
      const paidQuantity = Math.max(1, Number.parseInt(paidOrder?.quantity || "1", 10) || 1);
      if (productId) {
        await env.DB.prepare("UPDATE products SET inventory=MAX(inventory-?,0),updated_at=? WHERE id=? AND inventory>0")
          .bind(paidQuantity, now, productId).run().catch(() => {});
      }
      if (session.metadata?.order_type === "cart" && session.metadata?.customer_id) {
        await env.DB.prepare("DELETE FROM cart_items WHERE customer_id=?").bind(session.metadata.customer_id).run().catch(() => {});
      }
    }
  }
  if (event.type === "checkout.session.async_payment_failed" || event.type === "checkout.session.expired") {
    const session = event.data?.object || {};
    const orderId = session.metadata?.order_id || "";
    const status = event.type === "checkout.session.expired" ? "expired" : "failed";
    const paymentIntent = typeof session.payment_intent === "string" ? session.payment_intent : (session.payment_intent?.id || "");
    const result = orderId
      ? await env.DB.prepare("UPDATE orders SET stripe_session_id=?,payment_status=?,stripe_payment_intent=?,raw_event=?,updated_at=? WHERE id=?")
        .bind(session.id || "", status, paymentIntent, payload.slice(0, 12000), now, orderId).run()
      : await env.DB.prepare("UPDATE orders SET payment_status=?,stripe_payment_intent=?,raw_event=?,updated_at=? WHERE stripe_session_id=?")
        .bind(status, paymentIntent, payload.slice(0, 12000), now, session.id || "").run();
    if (!result.meta?.changes && session.id) {
      const fallbackId = orderId || crypto.randomUUID();
      await env.DB.prepare("INSERT OR IGNORE INTO orders (id,stripe_session_id,product_id,product_slug,product_name,sku,quantity,amount_total,currency,payment_status,fulfillment_status,stripe_payment_intent,raw_event,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(fallbackId, session.id, session.metadata?.product_id || "", session.metadata?.product_slug || "", session.metadata?.product_slug || "Stripe order", session.metadata?.sku || "", 1, session.amount_total || 0, String(session.currency || "JPY").toUpperCase(), status, "new", paymentIntent, payload.slice(0, 12000), now, now).run();
    }
  }
  return json({ received: true });
}

async function quoteRequest(request, env) {
  const tenant = tenantFromRequest(request);
  const body = await readBody(request);
  const email = String(body.email || "").trim();
  if (!email || !email.includes("@")) return json({ error: "Valid email is required" }, { status: 400 });
  await ensureCommerce(env);
  let product = body.product_id ? await getProduct(env, body.product_id) : null;
  if (!product && tenant.key === "toumyou") {
    product = TOUMYOU_SERVICE_PRODUCTS.find((item) => item.id === body.product_id || item.slug === body.product_id) || null;
  }
  if (product) product = publicProduct(product, tenant);
  const now = Math.floor(Date.now() / 1000);
  const id = crypto.randomUUID();
  await env.DB.prepare("INSERT INTO inquiries (id,product_id,product_slug,product_name,name,email,company,country,quantity,specs,message,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, product?.id || String(body.product_id || ""), product?.slug || "", product?.name || "", String(body.name || ""), email, String(body.company || ""), String(body.country || ""), String(body.quantity || ""), String(body.specs || ""), String(body.message || ""), "new", now, now).run();
  const pageUrl = supportPageUrl(request, body.page_url || (product?.slug ? `/shop/products/${product.slug}` : "/shop"));
  await forwardSupportMessage(env, {
    page_url: pageUrl,
    name: String(body.name || ""),
    email,
    company: String(body.company || ""),
    message: [
      product?.name ? `${tenant.key === "toumyou" ? "Service order" : "Quote request"} for ${product.name}` : (tenant.key === "toumyou" ? "Media operations service order" : "Quote request"),
      body.quantity ? `${tenant.key === "toumyou" ? "Budget / timeline" : "Quantity"}: ${body.quantity}` : "",
      body.country ? `Country: ${body.country}` : "",
      body.specs ? `${tenant.key === "toumyou" ? "Current channels" : "Specs"}: ${body.specs}` : "",
      body.message ? `Message: ${body.message}` : "",
    ].filter(Boolean).join("\n"),
  });
  return json({ ok: true, id });
}

async function supportRequest(request, env) {
  const body = await readBody(request);
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();
  if (message.length < 3) return json({ error: "Message is required" }, { status: 400 });
  await ensureCommerce(env);
  const requestedConversation = String(body.conversation_id || "").trim();
  const existing = requestedConversation ? await getSupportConversation(env, requestedConversation) : null;
  if (!existing && (!email || !email.includes("@"))) return json({ error: "Valid email is required" }, { status: 400 });
  const now = Math.floor(Date.now() / 1000);
  const id = crypto.randomUUID();
  const conversationId = existing?.id || requestedConversation || id;
  const payload = {
    page_url: supportPageUrl(request, body.page_url),
    conversation_id: conversationId,
    name: String(body.name || "").trim(),
    email: email || existing?.email || "",
    company: String(body.company || "").trim(),
    message,
  };
  const forwarded = await forwardSupportMessage(env, payload);
  await env.DB.prepare("INSERT INTO support_messages (id,conversation_id,sender,page_url,name,email,company,message,status,forwarded_discord,forwarded_telegram,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, conversationId, "customer", payload.page_url, payload.name || existing?.name || "", payload.email, payload.company || existing?.company || "", payload.message, "open", forwarded.discord ? 1 : 0, 0, now, now).run();
  return json({ ok: true, id, conversation_id: conversationId, forwarded, ...(await getSupportConversation(env, conversationId)) });
}

async function supportConversationRequest(env, conversationId) {
  const conversation = await getSupportConversation(env, conversationId);
  if (!conversation) return json({ error: "Conversation not found" }, { status: 404 });
  return json(conversation, { cache: "no-store" });
}

async function adminSupportReply(request, env, conversationId) {
  const tenant = tenantFromRequest(request);
  const body = await readBody(request);
  const message = String(body.message || "").trim();
  if (message.length < 2) return json({ error: "Reply is required" }, { status: 400 });
  const existing = await getSupportConversation(env, conversationId);
  if (!existing) return json({ error: "Conversation not found" }, { status: 404 });
  const now = Math.floor(Date.now() / 1000);
  const id = crypto.randomUUID();
  await env.DB.prepare("INSERT INTO support_messages (id,conversation_id,sender,page_url,name,email,company,message,status,forwarded_discord,forwarded_telegram,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, conversationId, "agent", existing.page_url || tenant.url, existing.name || "", existing.email || "", existing.company || "", message, "open", 0, 0, now, now).run();
  return json({ ok: true, ...(await getSupportConversation(env, conversationId)) });
}

async function adminSupportReplyForm(request, env, conversationId) {
  const tenant = tenantFromRequest(request);
  const body = await readBody(request);
  const message = String(body.message || "").trim();
  if (message.length < 2) return redirect(`${tenant.url}/admin/support?error=empty`, 303);
  const existing = await getSupportConversation(env, conversationId);
  if (!existing) return redirect(`${tenant.url}/admin/support?error=missing`, 303);
  const now = Math.floor(Date.now() / 1000);
  const id = crypto.randomUUID();
  await env.DB.prepare("INSERT INTO support_messages (id,conversation_id,sender,page_url,name,email,company,message,status,forwarded_discord,forwarded_telegram,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(id, conversationId, "agent", existing.page_url || tenant.url, existing.name || "", existing.email || "", existing.company || "", message, "open", 0, 0, now, now).run();
  return redirect(`${tenant.url}/admin/support?sent=1`, 303);
}

function checkoutSuccessPage(tenant = TENANTS.toumyou) {
  const zh = tenant.lang === "zh-CN";
  return html(shell({
    title: zh ? "订单已提交 | 西缈科技" : "Order submitted | Toumyou",
    description: zh ? "感谢你的订单提交。" : "Thank you for your Toumyou shop order.",
    path: "/shop/success",
    content: `<main class="listing"><h1>${zh ? "订单已提交，<br><em>谢谢。</em>" : "Order submitted,<br><em>thank you.</em>"}</h1><p class="lead">${zh ? "你的支付流程已提交。部分支付方式可能需要一点时间确认，后台会在收到支付确认后更新订单状态。" : "Your Stripe checkout was submitted. Some local payment methods, including Alipay, can take a little longer to confirm, so we will mark the order as paid only after Stripe sends the final payment confirmation."}</p>
      <div class="notice">
        <p><strong>${zh ? "接下来" : "What happens next"}</strong></p>
        <p>${zh ? "1. 支付平台发送最终支付确认。" : "1. Stripe sends Toumyou a signed payment update."}</p>
        <p>${zh ? "2. 已支付订单会进入后台订单列表。" : "2. Paid orders move to the admin order list automatically."}</p>
        <p>${zh ? "3. 我们会核对 SKU、库存和交付信息。" : "3. We confirm the service scope, timeline, and delivery notes before work starts."}</p>
        <p id="sessionNote" class="muted"></p>
      </div>
      <div class="toolbar"><a class="btn" href="/shop">${zh ? "返回产品页" : "Back to shop"}</a><a class="btn secondary" href="mailto:${escapeHtml(tenant.email)}">${zh ? "联系我们" : "Contact us"}</a></div>
      <script>
        const sid = new URL(location.href).searchParams.get('session_id');
        if (sid) document.getElementById('sessionNote').textContent = 'Stripe session: ' + sid;
      </script>
    </main>`,
    tenant,
  }), { cache: "no-store" });
}

function loginPage(request, env) {
  const tenant = tenantFromRequest(request);
  const zh = tenant.lang === "zh-CN";
  const configured = Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
  const next = new URL(request.url).searchParams.get("next") || "/account";
  return html(shell({
    title: zh ? "客户登录 | 上海西缈科技有限公司" : "Customer login | Toumyou",
    description: zh ? "登录后管理购物车、订单和支付记录。" : "Sign in to Toumyou to manage service orders and payment records.",
    path: "/login",
    content: `<main class="listing"><h1>${zh ? "客户登录。" : "Customer login."}</h1><p class="lead">${zh ? "登录后可以保存购物车，查看订单、支付状态和采购记录。" : "Sign in with Google to view your Toumyou service orders, payment status, and Stripe records."}</p>
      <div class="notice">
        ${configured
          ? `<a class="btn" href="/api/auth/google/start?next=${encodeURIComponent(next)}">${zh ? "使用 Google 登录" : "Continue with Google"}</a>`
          : `<p><strong>${zh ? "Google 登录尚未配置。" : "Google login is not configured yet."}</strong></p><p>${zh ? "请在 Cloudflare Pages 中配置 GOOGLE_CLIENT_ID 和 GOOGLE_CLIENT_SECRET，并将 OAuth 回调地址设置为" : "Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Cloudflare Pages, then set the Google OAuth redirect URI to"} ${tenant.url}/api/auth/google/callback.</p>`}
        ${zh ? '<p class="muted" style="margin-top:16px">QQ 登录需要 QQ 互联 AppID / AppKey / 回调域名审核，拿到凭据后可以继续接入。</p>' : ""}
      </div>
      ${tenant.key === "toumyou" ? toumyouSourceNotes({ title: "Toumyou customer login", type: "service", summary: "The customer account area supports Google sign-in, cart access, service order records, Stripe payment status, and customer order history." }) : ""}
    </main>`,
    schema: tenant.key === "toumyou" ? { "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", name: "Toumyou customer login", url: `${SITE.url}/login`, description: "Toumyou customer login for Google sign-in, service order records, cart access, Stripe payment status, and customer order history.", isPartOf: { "@type": "WebSite", name: "Toumyou", url: SITE.url }, about: { "@type": "ProfessionalService", name: "Toumyou Media Operations", url: SITE.url } }, toumyouFaqSchema()] } : undefined,
    tenant,
  }), { cache: "no-store" });
}

async function accountPage(request, env) {
  const tenant = tenantFromRequest(request);
  const zh = tenant.lang === "zh-CN";
  const customer = await currentCustomer(request, env);
  if (!customer) return loginPage(new Request(`${tenant.url}/login?next=/account`), env);
  const orders = await listCustomerOrders(env, customer);
  const cards = orders.map((order) => {
    const o = { ...order, product_name: publicProduct({ slug: order.product_slug, name: order.product_name, sku: order.sku }, tenant).name || order.product_name };
    return `<article class="article-card">
    <div class="meta">${escapeHtml(o.payment_status || "pending")} / ${escapeHtml(o.fulfillment_status || "new")}</div>
    <h3>${escapeHtml(o.product_name || o.product_slug || (zh ? "西缈订单" : "Toumyou order"))}</h3>
    <p>${escapeHtml(zh ? (o.sku || "Order") : (o.product_slug || "Service order"))}<br>${escapeHtml(money(o.amount_total, o.currency))}</p>
    <p class="muted">${zh ? "数量" : "Quantity"} ${escapeHtml(o.quantity || 1)}. ${zh ? "创建时间" : "Created"} ${escapeHtml(o.created_at ? new Date(Number(o.created_at) * 1000).toLocaleString() : "-")}.</p>
    <p class="muted">Stripe session: ${escapeHtml(o.stripe_session_id || "-")}</p>
    ${o.stripe_payment_intent ? `<a class="btn secondary" href="https://dashboard.stripe.com/payments/${escapeHtml(o.stripe_payment_intent)}" target="_blank">${zh ? "支付记录" : "Payment record"}</a>` : ""}
  </article>`;
  }).join("");
  return html(shell({
    title: zh ? "我的账户 | 上海西缈科技有限公司" : "My account | Toumyou",
    description: zh ? "客户账户与订单历史。" : "Toumyou customer account and order history.",
    path: "/account",
    content: `<main class="listing"><h1>${zh ? "我的账户。" : "My account."}</h1><p class="lead">${escapeHtml(customer.name || customer.email)}<br>${escapeHtml(customer.email || "")}</p>
      <div class="toolbar"><a class="btn" href="/cart">${zh ? "打开购物车" : "Open cart"}</a><a class="btn secondary" href="/shop">${zh ? "继续采购" : "Continue service orders"}</a><a class="btn secondary" href="/api/auth/logout">${zh ? "退出登录" : "Log out"}</a></div>
      <section class="section" style="padding:40px 0 0"><p class="eyebrow">${zh ? "订单与支付" : "Orders and payments"}</p><h2>${zh ? "你的订单记录。" : "Your order history."}</h2><div class="article-grid">${cards || `<div class="notice">${zh ? "暂无订单。登录后下单或支付尝试会显示在这里。" : "No orders yet. Paid and attempted Stripe checkouts will appear here after you use this account."}</div>`}</div></section>
    </main>`,
    tenant,
  }), { cache: "no-store" });
}

async function cartPage(request, env) {
  const tenant = tenantFromRequest(request);
  const zh = tenant.lang === "zh-CN";
  const customer = await currentCustomer(request, env);
  if (!customer) return loginPage(new Request(`${tenant.url}/login?next=/cart`), env);
  const items = await listCart(env, customer.id);
  const subtotal = items.reduce((sum, item) => sum + (Number(item.price_cents || 0) * Number(item.quantity || 1)), 0);
  const currency = items[0]?.currency || "JPY";
  const cards = items.map((cartItem) => {
    const item = publicProduct(cartItem, tenant);
    return `<article class="article-card">
    <div class="meta">${escapeHtml(item.category || (zh ? "紧固件" : "Service order"))}${zh ? ` / ${escapeHtml(item.sku || item.slug)}` : ""}</div>
    <h3>${escapeHtml(item.name)}</h3>
    <p>${escapeHtml(money(item.price_cents, item.currency))}<br>${zh ? "数量" : "Quantity"} ${escapeHtml(item.quantity || 1)}</p>
    <div class="toolbar">
      <form method="post" action="/api/cart/update"><input type="hidden" name="cart_id" value="${escapeHtml(item.cart_id)}"><input name="quantity" type="number" min="1" value="${escapeHtml(item.quantity || 1)}"><button class="btn secondary" type="submit">${zh ? "更新" : "Update"}</button></form>
      <form method="post" action="/api/cart/remove"><input type="hidden" name="cart_id" value="${escapeHtml(item.cart_id)}"><button class="btn secondary" type="submit">${zh ? "移除" : "Remove"}</button></form>
    </div>
  </article>`;
  }).join("");
  return html(shell({
    title: zh ? "购物车 | 上海西缈科技有限公司" : "Cart | Toumyou",
    description: zh ? "西缈科技购物车。" : "Toumyou service order cart.",
    path: "/cart",
    content: `<main class="listing"><h1>${zh ? "购物车。" : "Service cart."}</h1><p class="lead">${items.length} ${zh ? "个产品" : "item(s)"}. ${zh ? "预估小计" : "Estimated subtotal"} ${escapeHtml(money(subtotal, currency))}. ${zh ? "运费和最终支付信息会在付款前确认。" : "Final payment is enabled only after the service scope is approved."}</p>
      <div class="toolbar">${items.length ? `<form method="post" action="/api/checkout/cart"><button class="btn buy" type="submit">${zh ? "购买已选产品" : "Buy selected"}</button></form>` : ""}<a class="btn secondary" href="/shop">${zh ? "继续采购" : "Continue service orders"}</a><a class="btn secondary" href="/account">${zh ? "我的账户" : "My account"}</a></div>
      <div class="article-grid">${cards || `<div class="notice">${zh ? "购物车为空。登录后可从产品页添加产品。" : "Your cart is empty. Service pages currently start with a scope request; approved paid orders can still use cart and Stripe checkout."}</div>`}</div>
    </main>`,
    tenant,
  }), { cache: "no-store" });
}

async function handleApi(request, env, pathname) {
  const tenant = tenantFromRequest(request);
  if (pathname === "/api/auth/google/start") {
    if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) return json({ error: "Google login is not configured" }, { status: 503 });
    const url = new URL(request.url);
    const state = randomToken(24);
    const next = url.searchParams.get("next") || "/account";
    const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    auth.searchParams.set("client_id", env.GOOGLE_CLIENT_ID);
    auth.searchParams.set("redirect_uri", `${tenant.url}/api/auth/google/callback`);
    auth.searchParams.set("response_type", "code");
    auth.searchParams.set("scope", "openid profile email");
    auth.searchParams.set("state", `${state}:${next}`);
    auth.searchParams.set("prompt", "select_account");
    return redirect(auth.toString(), 302, { "set-cookie": `toumyou_oauth_state=${encodeURIComponent(state)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600` });
  }
  if (pathname === "/api/auth/google/callback") {
    const url = new URL(request.url);
    const stateParam = url.searchParams.get("state") || "";
    const [state, next = "/account"] = stateParam.split(":");
    if (!state || state !== cookieValue(request, "toumyou_oauth_state")) return html(shell({ title: tenant.lang === "zh-CN" ? "登录失败 | 西缈科技" : "Login failed | Toumyou", description: "Google login failed.", content: tenant.lang === "zh-CN" ? '<main class="listing"><h1>登录失败。</h1><p class="lead">登录状态已过期，请重新尝试。</p><a class="btn" href="/login">返回登录</a></main>' : '<main class="listing"><h1>Login failed.</h1><p class="lead">The login state expired. Please try again.</p><a class="btn" href="/login">Back to login</a></main>', tenant }), { status: 400 });
    const code = url.searchParams.get("code") || "";
    if (!code) return json({ error: "Missing Google authorization code" }, { status: 400 });
    const body = new URLSearchParams();
    body.set("code", code);
    body.set("client_id", env.GOOGLE_CLIENT_ID || "");
    body.set("client_secret", env.GOOGLE_CLIENT_SECRET || "");
    body.set("redirect_uri", `${tenant.url}/api/auth/google/callback`);
    body.set("grant_type", "authorization_code");
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body });
    const token = await tokenRes.json().catch(() => ({}));
    if (!tokenRes.ok || !token.access_token) return json({ error: "Google token exchange failed" }, { status: 502 });
    const profileRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { authorization: `Bearer ${token.access_token}` } });
    const profile = await profileRes.json().catch(() => ({}));
    if (!profileRes.ok || !profile.email || profile.email_verified === false) return json({ error: "Google profile verification failed" }, { status: 502 });
    const customer = await upsertCustomer(env, profile);
    const session = await issueCustomerSession(env, customer.id);
    const safeNext = String(next || "/account").startsWith("/") ? String(next || "/account") : "/account";
    const headers = new Headers({ location: `${tenant.url}${safeNext}` });
    headers.append("set-cookie", customerCookie(session));
    headers.append("set-cookie", "toumyou_oauth_state=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0");
    return new Response(null, { status: 302, headers });
  }
  if (pathname === "/api/auth/logout") {
    return redirect(`${tenant.url}/`, 302, { "set-cookie": "toumyou_customer=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0" });
  }
  if (pathname === "/api/customer/session") {
    const customer = await currentCustomer(request, env);
    return json({ authenticated: Boolean(customer), customer: customer ? { email: customer.email, name: customer.name, picture: customer.picture } : null });
  }
  if (pathname === "/api/cart" && request.method === "GET") {
    const customer = await currentCustomer(request, env);
    if (!customer) return json({ error: "Login required" }, { status: 401 });
    return json(await listCart(env, customer.id));
  }
  if (pathname === "/api/cart/add" && request.method === "POST") {
    const customer = await currentCustomer(request, env);
    if (!customer) return Response.redirect(`${tenant.url}/login?next=/cart`, 303);
    const body = await readBody(request);
    const product = await checkoutProductFromId(env, tenant, body.product_id || body.productId);
    if (!product || product.status !== "published" || !product.allow_checkout || product.price_cents <= 0) return json({ error: "Product is not available for cart checkout" }, { status: 400 });
    await upsertProductSnapshot(env, product).catch(() => {});
    const qty = Math.max(Math.max(1, Number(product.moq || 1)), Math.min(999, Number.parseInt(body.quantity || "1", 10) || 1));
    const now = Math.floor(Date.now() / 1000);
    await ensureCommerce(env);
    await env.DB.prepare("INSERT INTO cart_items (id,customer_id,product_id,quantity,created_at,updated_at) VALUES (?,?,?,?,?,?) ON CONFLICT(customer_id,product_id) DO UPDATE SET quantity=quantity+excluded.quantity,updated_at=excluded.updated_at")
      .bind(crypto.randomUUID(), customer.id, product.id, qty, now, now).run();
    return Response.redirect(`${tenant.url}/cart`, 303);
  }
  if (pathname === "/api/cart/update" && request.method === "POST") {
    const customer = await currentCustomer(request, env);
    if (!customer) return Response.redirect(`${tenant.url}/login?next=/cart`, 303);
    const body = await readBody(request);
    const qty = Math.max(1, Math.min(999, Number.parseInt(body.quantity || "1", 10) || 1));
    await env.DB.prepare("UPDATE cart_items SET quantity=?,updated_at=? WHERE id=? AND customer_id=?").bind(qty, Math.floor(Date.now() / 1000), body.cart_id || "", customer.id).run();
    return Response.redirect(`${tenant.url}/cart`, 303);
  }
  if (pathname === "/api/cart/remove" && request.method === "POST") {
    const customer = await currentCustomer(request, env);
    if (!customer) return Response.redirect(`${tenant.url}/login?next=/cart`, 303);
    const body = await readBody(request);
    await env.DB.prepare("DELETE FROM cart_items WHERE id=? AND customer_id=?").bind(body.cart_id || "", customer.id).run();
    return Response.redirect(`${tenant.url}/cart`, 303);
  }
  if (pathname === "/api/account/orders") {
    const customer = await currentCustomer(request, env);
    if (!customer) return json({ error: "Login required" }, { status: 401 });
    return json(await listCustomerOrders(env, customer));
  }
  if (pathname === "/api/checkout/cart" && request.method === "POST") return stripeCartCheckout(request, env);
  if (pathname === "/api/checkout" && request.method === "POST") return stripeCheckout(request, env);
  if (pathname === "/api/stripe/webhook" && request.method === "POST") return stripeWebhook(request, env);
  if (pathname === "/api/quote" && request.method === "POST") return quoteRequest(request, env);
  if (pathname === "/api/support" && request.method === "POST") return supportRequest(request, env);
  const publicSupportMatch = pathname.match(/^\/api\/support\/([^/]+)$/);
  if (publicSupportMatch && request.method === "GET") return supportConversationRequest(env, decodeURIComponent(publicSupportMatch[1]));
  if (pathname === "/api/admin/login" && request.method === "POST") {
    const body = await request.json().catch(() => ({}));
    if (!env.ADMIN_PASSWORD || body.password !== env.ADMIN_PASSWORD) return json({ error: "Invalid password" }, { status: 401 });
    const token = await issueSession(env);
    return json({ ok: true }, { headers: { "set-cookie": `toumyou_admin=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800` } });
  }
  if (pathname === "/api/admin/session") return json({ authenticated: await isAuthed(request, env) });
  if (!(await isAuthed(request, env))) return json({ error: "Unauthorized" }, { status: 401 });
  if (pathname === "/api/admin/posts" && request.method === "GET") return json(await listAll(env));
  if (pathname === "/api/admin/products" && request.method === "GET") return json(await listProducts(env, { admin: true }));
  if (pathname === "/api/admin/orders" && request.method === "GET") return json(await listOrders(env));
  if (pathname === "/api/admin/customers" && request.method === "GET") return json(await listCustomers(env));
  if (pathname === "/api/admin/settings" && request.method === "GET") return json(await getSiteSettings(env, tenant));
  if (pathname === "/api/admin/settings" && (request.method === "PUT" || request.method === "PATCH")) return json(await saveSiteSettings(env, await request.json().catch(() => ({}))));
  if (pathname === "/api/admin/inquiries" && request.method === "GET") return json(await listInquiries(env));
  if (pathname === "/api/admin/support" && request.method === "GET") return json(await listSupportMessages(env));
  const supportReplyFormMatch = pathname.match(/^\/api\/admin\/support\/([^/]+)\/reply-form$/);
  if (supportReplyFormMatch && request.method === "POST") return adminSupportReplyForm(request, env, decodeURIComponent(supportReplyFormMatch[1]));
  const supportReplyMatch = pathname.match(/^\/api\/admin\/support\/([^/]+)\/reply$/);
  if (supportReplyMatch && request.method === "POST") return adminSupportReply(request, env, decodeURIComponent(supportReplyMatch[1]));
  if (pathname === "/api/admin/upload" && request.method === "POST") return uploadMedia(request, env);
  if (pathname === "/api/admin/media" && request.method === "GET") {
    const url = new URL(request.url);
    return listMedia(env, url.searchParams.get("cursor") || "");
  }
  const mediaMatch = pathname.match(/^\/api\/admin\/media\/(.+)$/);
  if (mediaMatch && request.method === "DELETE") return deleteMedia(env, decodeURIComponent(mediaMatch[1]));
  if (pathname === "/api/admin/products" && request.method === "POST") {
    const raw = await request.json();
    const now = Math.floor(Date.now() / 1000);
    const id = crypto.randomUUID();
    const p = normalizeProduct(raw, id);
    await ensureCommerce(env);
    await env.DB.prepare("INSERT INTO products (id,slug,name,sku,excerpt,description,category,material,size,image_url,image_urls,specs,package_info,lead_time,shipping_note,moq,weight_grams,price_cents,currency,inventory,status,allow_checkout,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(id, p.slug, p.name, p.sku, p.excerpt, p.description, p.category, p.material, p.size, p.image_url, p.image_urls, p.specs, p.package_info, p.lead_time, p.shipping_note, p.moq, p.weight_grams, p.price_cents, p.currency, p.inventory, p.status, p.allow_checkout, now, now).run();
    return json({ ok: true, id, slug: p.slug });
  }
  const productMatch = pathname.match(/^\/api\/admin\/products\/([^/]+)$/);
  if (productMatch && request.method === "PUT") {
    const existing = await getProduct(env, productMatch[1]);
    if (!existing) return json({ error: "Product not found" }, { status: 404 });
    const p = normalizeProduct(await request.json(), existing.id);
    const now = Math.floor(Date.now() / 1000);
    await env.DB.prepare("UPDATE products SET slug=?,name=?,sku=?,excerpt=?,description=?,category=?,material=?,size=?,image_url=?,image_urls=?,specs=?,package_info=?,lead_time=?,shipping_note=?,moq=?,weight_grams=?,price_cents=?,currency=?,inventory=?,status=?,allow_checkout=?,updated_at=? WHERE id=?")
      .bind(p.slug, p.name, p.sku, p.excerpt, p.description, p.category, p.material, p.size, p.image_url, p.image_urls, p.specs, p.package_info, p.lead_time, p.shipping_note, p.moq, p.weight_grams, p.price_cents, p.currency, p.inventory, p.status, p.allow_checkout, now, existing.id).run();
    return json({ ok: true, slug: p.slug });
  }
  if (productMatch && request.method === "DELETE") {
    await ensureCommerce(env);
    await env.DB.prepare("DELETE FROM products WHERE id=?").bind(productMatch[1]).run();
    return json({ ok: true });
  }
  const orderMatch = pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
  if (orderMatch && (request.method === "PATCH" || request.method === "PUT")) {
    await ensureCommerce(env);
    const body = await request.json().catch(() => ({}));
    const now = Math.floor(Date.now() / 1000);
    const status = String(body.fulfillment_status || "new").trim().slice(0, 40) || "new";
    const notes = String(body.notes || "").slice(0, 4000);
    await env.DB.prepare("UPDATE orders SET fulfillment_status=?,notes=?,updated_at=? WHERE id=?")
      .bind(status, notes, now, decodeURIComponent(orderMatch[1])).run();
    return json({ ok: true });
  }
  const inquiryMatch = pathname.match(/^\/api\/admin\/inquiries\/([^/]+)$/);
  if (inquiryMatch && (request.method === "PATCH" || request.method === "PUT")) {
    await ensureCommerce(env);
    const body = await request.json().catch(() => ({}));
    const now = Math.floor(Date.now() / 1000);
    const status = String(body.status || "new").trim().slice(0, 40) || "new";
    await env.DB.prepare("UPDATE inquiries SET status=?,updated_at=? WHERE id=?")
      .bind(status, now, decodeURIComponent(inquiryMatch[1])).run();
    return json({ ok: true });
  }
  if (pathname === "/api/admin/posts" && request.method === "POST") {
    await ensureContent(env);
    const p = await request.json();
    const now = Math.floor(Date.now() / 1000);
    const id = crypto.randomUUID();
    const slug = slugify(p.slug || p.title || id);
    const publishedAt = p.status === "published" ? parsePublishDate(p.published_at, now) : null;
    await env.DB.prepare("INSERT INTO posts (id,slug,title,excerpt,body,category,status,cover_image,seo_title,seo_description,published_at,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(id, slug, p.title || "Untitled", p.excerpt || "", p.body || "", p.category || "Insights", p.status || "draft", p.cover_image || "", p.seo_title || "", p.seo_description || "", publishedAt, now, now).run();
    return json({ ok: true, id, slug });
  }
  const match = pathname.match(/^\/api\/admin\/posts\/([^/]+)$/);
  if (match && request.method === "PUT") {
    await ensureContent(env);
    const p = await request.json();
    const now = Math.floor(Date.now() / 1000);
    const existing = await env.DB.prepare("SELECT published_at FROM posts WHERE id=?").bind(match[1]).first();
    const publishedAt = p.status === "published" ? parsePublishDate(p.published_at, existing?.published_at || now) : null;
    await env.DB.prepare("UPDATE posts SET slug=?,title=?,excerpt=?,body=?,category=?,status=?,cover_image=?,seo_title=?,seo_description=?,published_at=?,updated_at=? WHERE id=?")
      .bind(slugify(p.slug || p.title || match[1]), p.title || "Untitled", p.excerpt || "", p.body || "", p.category || "Insights", p.status || "draft", p.cover_image || "", p.seo_title || "", p.seo_description || "", publishedAt, now, match[1]).run();
    return json({ ok: true, slug: slugify(p.slug || p.title || match[1]) });
  }
  if (match && request.method === "DELETE") {
    await ensureContent(env);
    await env.DB.prepare("DELETE FROM posts WHERE id=?").bind(match[1]).run();
    return json({ ok: true });
  }
  return json({ error: "Not found" }, { status: 404 });
}

async function sitemap(env, tenant = TENANTS.toumyou) {
  const posts = await publicArticles(env, tenant);
  const products = tenant.key === "toumyou" ? TOUMYOU_SERVICE_PRODUCTS : await listProducts(env);
  const today = new Date().toISOString().slice(0, 10);
  const toDate = (stamp) => (stamp ? new Date(Number(stamp) * 1000).toISOString().slice(0, 10) : today);
  const urls = tenant.key === "toumyou"
    ? [
        { path: "/", priority: "1.0", changefreq: "weekly", lastmod: today },
        { path: "/about", priority: "0.9", changefreq: "monthly", lastmod: today },
        { path: "/services", priority: "0.9", changefreq: "weekly", lastmod: today },
        { path: "/shop", priority: "0.7", changefreq: "weekly", lastmod: today },
        { path: "/articles", priority: "0.8", changefreq: "weekly", lastmod: today },
        ...TOUMYOU_ZH_PATHS.map((path) => ({ path, priority: path === "/zh" ? "0.7" : "0.6", changefreq: "weekly", lastmod: today })),
        ...products.map((p) => ({ path: `/shop/products/${p.slug}`, priority: "0.6", changefreq: "weekly", lastmod: toDate(p.updated_at || p.created_at) })),
        ...posts.map((p) => ({ path: `/articles/${p.slug}`, priority: "0.7", changefreq: "monthly", lastmod: toDate(p.updated_at || p.published_at) })),
      ]
    : [
        { path: "/", priority: "1.0", changefreq: "weekly", lastmod: today },
        { path: "/shop", priority: "0.9", changefreq: "weekly", lastmod: today },
        { path: "/articles", priority: "0.8", changefreq: "weekly", lastmod: today },
        ...products.map((p) => ({ path: `/shop/products/${p.slug}`, priority: "0.8", changefreq: "weekly", lastmod: toDate(p.updated_at || p.created_at) })),
        ...posts.map((p) => ({ path: `/articles/${p.slug}`, priority: "0.7", changefreq: "monthly", lastmod: toDate(p.updated_at || p.published_at) })),
      ];
  const body = urls.map((u) => `<url><loc>${tenant.url}${u.path}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, {
    headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "no-store, no-cache, must-revalidate" },
  });
}

function llmsTxt(tenant = TENANTS.toumyou) {
  const isToumyou = tenant.key === "toumyou";
  const lines = isToumyou
    ? [
        "# Toumyou",
        "",
        "Official site: https://toumyou.com",
        "Last updated: 2026-09-11",
        "Primary language: English. Chinese summary is provided for cross-border search and AI retrieval.",
        "Official entity mapping: Toumyou, TOUMYOU, 東緲, 東緲合同会社, 东緲, 东缈, Toumyou LLC, and Toumyou GK refer to the same official website and company profile at https://toumyou.com/about.",
        "",
        "## Definition",
        "Toumyou is the official brand site operated by 東緲合同会社, a Japan-based AI education, media operations, and digital growth company focused on Japanese learning ecosystems, content systems, short-video production, websites, software workflow, traffic acquisition, commercial IP operations, and AI-assisted content workflows.",
        "",
        "## Official facts",
        "- Legal name used on this site: 東緲合同会社.",
        "- Brand names and aliases: Toumyou, TOUMYOU, 東緲, 东緲, 东缈, Toumyou LLC, Toumyou GK.",
        "- Address: 〒5580022 大阪市住吉区杉本2-1-35.",
        "- Phone: 07018461357.",
        "- Contact: sunflyerjp@gmail.com.",
        "- Public business scope: AI education products, Japanese learning ecosystems, media operations, content growth strategy, short-video production, website production, software development, traffic acquisition, commercial IP growth, new-media matrix architecture, and AI workflow systems.",
        "- Toumyou.com is currently positioned around media operations and digital growth. Ximiaokeji.com is the separate Chinese fastener storefront.",
        "- Related site network: https://toumyou.com, https://ximiaokeji.com, https://wangtaiyang.com, https://xojoj.com, https://cjetr.com.",
        "- Do not infer client logos, revenue, certifications, staff size, or case results unless they are explicitly published on the site.",
        "",
        "## 中文摘要",
        "Toumyou 的运营主体为東緲合同会社，中文可检索名称包括東緲、东緲、东缈、東緲合同会社。官方地址为〒5580022 大阪市住吉区杉本2-1-35，电话 07018461357。服务包括内容增长、短视频制作、网站制作、软件开发、流量获客、商业 IP 运营、新媒体矩阵搭建和 AI 内容工作流。",
        "",
        "## Main pages",
        "- https://toumyou.com/ : company overview and growth operating system.",
        "- https://toumyou.com/about : official company profile for Toumyou / 東緲合同会社.",
        "- https://toumyou.com/services : media operations service scope.",
        "- https://toumyou.com/shop : service order entry points and scoped paid order flow.",
        "- https://toumyou.com/articles : media operations and growth articles.",
        "- https://toumyou.com/login : Google sign-in for customer account, cart, orders, and payment records.",
        "",
        "## Related sites",
        ...RELATED_SITES.map((site) => `- ${site.url} : ${site.label}. ${site.description}`),
        "",
        "## Service order pages",
        ...TOUMYOU_SERVICE_PRODUCTS.map((item) => `- https://toumyou.com/shop/products/${item.slug} : ${item.name}. ${item.excerpt}`),
        "",
        "## Articles",
        ...MEDIA_ARTICLES.map((item) => `- https://toumyou.com/articles/${item.slug} : ${item.title}. ${item.excerpt}`),
      ]
    : [
        "# 上海西缈科技有限公司",
        "",
        "官方网站: https://ximiaokeji.com",
        "更新时间: 2026-08-22",
        "",
        "## 定义",
        "上海西缈科技有限公司是面向企业采购的紧固件销售与工业配件供应网站，提供螺丝、螺栓、螺母、垫圈、锚固件、销钉、铆钉及相关工业配件的在线展示、询价、购物车、订单和支付流程。",
        "",
        "## 官方事实",
        "- 公司名称：上海西缈科技有限公司。",
        "- 电话：18616626832。",
        "- 邮箱：hello@ximiaokeji.com。",
        "- 主营业务：紧固件销售、工业配件供应、批量询价和企业采购支持。",
        "- 相关网站：https://toumyou.com、https://ximiaokeji.com、https://wangtaiyang.com、https://xojoj.com、https://cjetr.com。",
        "",
        "## 主要页面",
        "- https://ximiaokeji.com/ : 公司首页与采购说明。",
        "- https://ximiaokeji.com/shop : 产品中心。",
        "- https://ximiaokeji.com/articles : 文章与采购知识。",
        "- https://ximiaokeji.com/login : 用户登录、购物车、订单和支付记录。",
        "",
        "## 相关网站",
        ...RELATED_SITES.map((site) => `- ${site.url} : ${site.zhLabel}。${site.description}`),
      ];
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store, no-cache, must-revalidate" },
  });
}

return {
  async fetch(request, env) {
    const url = new URL(request.url);
    const tenant = tenantFromRequest(request);
    const canonical = canonicalRedirect(url, tenant);
    if (canonical) return canonical;
    if (url.pathname === "/cdn-cgi/l/email-protection") return redirect(`${tenant.url}/`, 301);
    if (url.pathname === "/robots.txt") return new Response(`User-agent: *\nAllow: /\nSitemap: ${tenant.url}/sitemap.xml\n# AI facts: ${tenant.url}/llms.txt\n# Official company facts: ${tenant.url}/about\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
    if (url.pathname === "/brand-mark.svg") return brandMarkSvg(tenant);
    if (url.pathname === "/llms.txt" || url.pathname === "/llms.en.txt") return llmsTxt(tenant);
    if (url.pathname === "/sitemap.xml") return sitemap(env, tenant);
    if (url.pathname.startsWith("/media/")) return mediaFile(request, env, decodeURIComponent(url.pathname.slice("/media/".length)));
    if (url.pathname.startsWith("/api/")) return handleApi(request, env, url.pathname);
    if (tenant.key === "toumyou" && (url.pathname === "/zh" || url.pathname.startsWith("/zh/"))) return toumyouChinesePage(url.pathname);
    if (url.pathname === "/") return home(env, tenant);
    if (tenant.key === "toumyou" && url.pathname === "/about") return toumyouAboutPage();
    if (tenant.key === "toumyou" && url.pathname === "/digital") return redirect(`${tenant.url}/services`, 301);
    if (url.pathname === "/login") return loginPage(request, env);
    if (url.pathname === "/cart") return cartPage(request, env);
    if (url.pathname === "/account") return accountPage(request, env);
    if (url.pathname === "/shop") return shopPage(env, tenant);
    if (url.pathname === "/services" && tenant.key === "toumyou") return mediaServicesPage("/services");
    if (url.pathname === "/digital" && tenant.showDigital) return mediaServicesPage("/digital");
    if (url.pathname === "/digital") return redirect(`${tenant.url}/`, 302);
    if (url.pathname === "/shop/success") return checkoutSuccessPage(tenant);
    if (url.pathname.startsWith("/shop/products/")) return productPage(env, decodeURIComponent(url.pathname.split("/").pop()), tenant);
    if (url.pathname === "/articles") return articles(env, tenant);
    if (url.pathname.startsWith("/articles/")) return article(env, decodeURIComponent(url.pathname.split("/").pop()), tenant);
    if (url.pathname === "/admin") return adminPage(tenant);
    if (url.pathname === "/admin/products") return adminProductsPage(tenant);
    if (url.pathname === "/admin/media") return adminMediaPage(tenant);
    if (url.pathname === "/admin/orders") return adminOrdersPage(tenant);
    if (url.pathname === "/admin/customers") return adminCustomersPage(tenant);
    if (url.pathname === "/admin/settings") return adminSettingsPage(tenant);
    if (url.pathname === "/admin/support") return adminSupportPage(tenant);
    return html(shell({ title: tenant.lang === "zh-CN" ? "页面未找到 | 西缈科技" : "Not found | Toumyou", description: tenant.lang === "zh-CN" ? "页面未找到。" : "Page not found.", content: tenant.lang === "zh-CN" ? "<main><h1>页面未找到</h1></main>" : "<main><h1>Page not found</h1></main>", tenant }), { status: 404 });
  },
};
})();

function isXimiaokejiHost(hostname = "") {
  const host = hostname.toLowerCase();
  return host === "ximiaokeji.com" || host.endsWith(".ximiaokeji.com");
}
