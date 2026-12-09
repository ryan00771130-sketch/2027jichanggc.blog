import { PROVIDERS, type DeviceTag, type PlanTag, type Provider } from './providers';

export type GuideCategory = 'device' | 'plan' | 'topic';

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface GuideMeta {
  slug: string;
  category: GuideCategory;
  route: string;
  navLabel: string;
  shortTag: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  filterKey: string;
  keyPoints: string[];
  faqs: GuideFAQ[];
}

export interface WikiDownloadLink {
  name: string;
  platform: string;
  url: string;
  note: string;
}

export interface WikiArticle {
  slug: string;
  osName: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: '客户端配置' | '软路由进阶' | '大屏影音';
  readTime: string;
  summary: string;
  updatedAt: string;
  keywords: string[];
  downloads: WikiDownloadLink[];
  steps: { heading: string; body: string }[];
  faqs: GuideFAQ[];
}

export const GUIDES: GuideMeta[] = [
  // ==================== 终端设备生态 (/device/[platform]) ====================
  {
    slug: 'ios',
    category: 'device',
    route: '/device/ios',
    navLabel: 'iOS/小火箭生态',
    shortTag: 'iOS / iPadOS',
    seoTitle: '2027 iOS 小火箭机场推荐与识别码汇总 — 神行加速/大佬云实测榜单',
    seoDescription: '2027年iOS与iPadOS小火箭Shadowrocket、Stash及自研客户端识别码机场实测榜单，覆盖神行加速(sxjs)、大佬云(dly)、榴莲云(lly)等15家IEPL专线，详解5G防断流与托管订阅配置。',
    h1: 'iOS 与小火箭生态选购指南',
    lead: '针对 iPhone 与 iPad 移动场景，重点筛选支持 Shadowrocket / Stash 托管订阅、提供专属 iOS 识别码自研客户端、且不限制设备数量的 2027 标杆专线服务商。',
    filterKey: 'device:ios',
    keyPoints: [
      '神行加速(sxjs)、大佬云(dly)、榴莲云(lly)、闪电鼠(sds)、环球梯(hqt)、云界线(yjx)、幕光加速(mgjs)、浪网(lw3)均提供自研客户端 iOS 识别码，新手免配规则即可上手。',
      '偏好通用客户端的用户推荐使用 Shadowrocket 或 Stash，导入 VLESS / Trojan / SS 托管订阅并开启「按需连接」，5G 与 Wi-Fi 切换不断流。',
      '全库 15 家服务商均支持不限制设备数，iPhone、iPad 与 Mac 可同时在线共享同一份流量额度。',
    ],
    faqs: [
      {
        question: 'Shadowrocket 小火箭导入订阅后无法连接怎么办？',
        answer: '先检查 iOS 系统时间是否设为自动校准，再在订阅栏右滑更新拉取最新节点，并确认未同时开启其他 VPN 配置。',
      },
      {
        question: 'iOS 识别码如何使用？',
        answer: '下载服务商官网提供的自研客户端后，在登录页或节点激活框输入对应 iOS 识别码（如神行加速 sxjs、大佬云 dly），即可一键同步账号与专线节点。',
      },
    ],
  },
  {
    slug: 'desktop',
    category: 'device',
    route: '/device/desktop',
    navLabel: 'Mac/Win桌面端',
    shortTag: 'macOS / Windows',
    seoTitle: '2027 Mac / Windows 电脑机场推荐 — Clash Verge 与 Sing-box 专线榜',
    seoDescription: '面向macOS与Windows桌面办公、AI研发与4K影音用户，实测2027年支持Clash Verge Rev、Mihomo与自研客户端的15家IEPL/IPLC专线机场，提供优惠码与TUN模式配置要点。',
    h1: 'Mac 与 Windows 桌面端选购中心',
    lead: '桌面端更看重多任务并发、TUN 虚拟网卡接管终端代理以及 SSH/Git 长连接抗抖动能力，以下为全库 15 家桌面端表现最优的规格榜单。',
    filterKey: 'device:desktop',
    keyPoints: [
      'Windows 与 macOS 均推荐使用开源免费客户端 Clash Verge Rev（Mihomo 内核），完美兼容 VLESS、Trojan 与 Shadowsocks 协议。',
      '需要接管终端命令行、Docker、Cursor 或桌面端游戏时，建议在客户端内安装服务模式并开启 TUN 虚拟网卡。',
      '全库 15 家均提供自研桌面客户端 + 通用订阅双方案，支持支付宝、微信与 USDT 便捷结算。',
    ],
    faqs: [
      {
        question: 'Windows / macOS 开启 TUN 模式后国内网站变慢怎么办？',
        answer: '请确认代理模式处于「规则（Rule）」而非「全局（Global）」，确保国内域名命中直连分流规则。',
      },
    ],
  },
  {
    slug: 'openwrt',
    category: 'device',
    route: '/device/openwrt',
    navLabel: '软路由OpenWrt',
    shortTag: 'OpenWrt / 旁路由',
    seoTitle: '2027 OpenWrt 软路由机场推荐 — OpenClash / HomeProxy 全屋代理榜',
    seoDescription: '专为OpenWrt软路由与家庭全屋透明代理严选不限设备数、全节点x1倍率与大流量IEPL/IPLC专线机场，涵盖神行加速、极连云、光速云、飞V与浪网2TB商业档位实测，附OpenClash与HomeProxy内核配置要点与防DNS泄露指南。',
    h1: 'OpenWrt 软路由与全屋代理专场',
    lead: '家庭软路由承载手机、电视、游戏主机与电脑的全量并发流量，必须优先考虑不限设备数、大流量低单价（最低 ¥0.083/GB）与全节点 x1 倍率。',
    filterKey: 'device:openwrt',
    keyPoints: [
      '全库 15 家服务商均不限制在线设备数量，非常适合软路由全屋共享与多终端家庭环境。',
      'OpenClash 与 HomeProxy 请升级至 Mihomo 或 Sing-box 最新内核，以完整支持 VLESS 协议节点。',
      '重度家庭用户建议重点考察神行加速 666GB、榴莲云 800GB、飞V 1.8TB 与浪网 2.0TB 大流量档位。',
    ],
    faqs: [
      {
        question: '软路由部署后部分国内 App 打开缓慢如何排查？',
        answer: '优先在 OpenClash 中开启 Fake-IP（增强）模式，并配置国内 DoH 上游 DNS 防止解析污染。',
      },
    ],
  },
  {
    slug: 'android',
    category: 'device',
    route: '/device/android',
    navLabel: 'Android安卓端',
    shortTag: 'Android / 鸿蒙',
    seoTitle: '2027 Android 安卓机场推荐 — FlClash / v2rayNG 兼容与省电实测',
    seoDescription: '精选完美兼容Android与鸿蒙系统的FlClash、Clash Meta、v2rayNG与自研客户端的高稳定IEPL专线机场，支持按App分流、支付宝微信USDT结算与不限设备数，附百元内年付特惠与防杀后台保活教程。',
    h1: 'Android 安卓端适配选购指南',
    lead: '面向安卓与鸿蒙生态，筛选支持一键导入 FlClash / v2rayNG、分应用代理体验流畅且提供百元内年付特惠的服务商。',
    filterKey: 'device:android',
    keyPoints: [
      '安卓端推荐使用 FlClash 或 v2rayNG，原生支持 VLESS、Trojan、SS 协议与精细分应用代理。',
      '在国产 ROM 手机上请将代理客户端加入电池白名单并锁定后台，避免锁屏后断流。',
    ],
    faqs: [
      {
        question: '安卓端提示订阅拉取失败如何解决？',
        answer: '可先切换至手机 5G 流量或使用服务商官网提供的备用订阅域名重新拉取。',
      },
    ],
  },
  {
    slug: 'appletv',
    category: 'device',
    route: '/device/appletv',
    navLabel: 'Apple TV影音',
    shortTag: 'tvOS / 大屏 4K',
    seoTitle: '2027 Apple TV 机场推荐 — Netflix / Disney+ 4K 原生解锁实测榜',
    seoDescription: '严选支持Apple TV(tvOS)原生Shadowrocket/Stash客户端、晚高峰单线程跑满百兆带宽且稳定解锁Netflix、Disney+、YouTube 4K的IEPL与全IPLC专线机场。',
    h1: 'Apple TV 与客厅 4K 影音专场',
    lead: 'tvOS 现已原生支持代理客户端，挑选 Apple TV 机场的核心在于晚高峰单线程带宽（如极连云 2.5Gbps）与港台日美流媒体原生解锁率。',
    filterKey: 'device:appletv',
    keyPoints: [
      '4K Dolby Vision 码率通常在 25–40Mbps，建议选择全线 IEPL 或全 IPLC 专线，确保拖动进度条零缓冲。',
      '利用 iPhone 扫码同步 Apple TV 上的 Shadowrocket 配置，免去遥控器手动输入订阅链接。',
    ],
    faqs: [
      {
        question: 'Apple TV 观看 Netflix 提示检测到代理怎么办？',
        answer: '请切换至标注原生解锁的香港、台湾、日本或新加坡专线节点，避免使用普通机房落地。',
      },
    ],
  },

  // ==================== 计费周期方案 (/plan/[cycle]) ====================
  {
    slug: 'under-10',
    category: 'plan',
    route: '/plan/under-10',
    navLabel: '10元内月均',
    shortTag: '年付月均 ≤ ¥9.9',
    seoTitle: '2027 月均 10 元以内高性价比机场推荐 — ¥89/年梯子云与 ¥96/年神行榜',
    seoDescription: '实测筛选2027年折合月均不到10元的IEPL/IPLC专线机场，涵盖梯子云¥89/年、神行加速¥96/年、大佬云¥96/年、光速云¥99/年与浪网首单6折，全库不限设备数且支持支付宝微信结算，学生党低成本稳用。',
    h1: '月均 10 元以内高性价比专场',
    lead: '不必为高价套餐焦虑。以下品牌均提供年付折合 ¥7.42–¥9.92/月 的专线特惠档位，兼顾 IEPL 专线稳定与极致低门槛。',
    filterKey: 'plan:annual-under-100',
    keyPoints: [
      '梯子云年度保活方案仅 ¥89/年（约 ¥7.42/月），神行加速/大佬云/榴莲云/闪电鼠/环球梯/云界线/闪跃均为 ¥96/年（约 ¥8/月）。',
      '光速云轻量 B 版、飞V 轻量版、灵动云穿云版均为 ¥99/年（约 ¥8.25/月），每月提供 65GB–70GB 刷新流量。',
    ],
    faqs: [
      {
        question: '¥89–¥99/年的年付小包流量够用吗？',
        answer: '每月 60GB–70GB 刷新流量足以覆盖日常网页检索、ChatGPT/Claude 办公、社交软件与中度高清视频播放。',
      },
    ],
  },
  {
    slug: 'annual-under-100',
    category: 'plan',
    route: '/plan/annual-under-100',
    navLabel: '百元内年付',
    shortTag: '年付 ¥89–¥99',
    seoTitle: '2027 百元内年付机场推荐 — ¥89至¥99全年稳定IEPL专线实测榜单',
    seoDescription: '汇总2027年年付总价严格控制在100元以内的11家高稳IEPL/IPLC专线机场，覆盖梯子云¥89/年、神行加速¥96/年、大佬云¥96/年与光速云¥99/年，每月自动刷新60GB至70GB流量且全平台不限制设备数。',
    h1: '百元内高性价比年付专场',
    lead: '一年总预算不超过 100 元，折合每天不到 3 毛钱即可享受全线 IEPL / IPLC 专线与不限设备数体验。',
    filterKey: 'plan:annual-under-100',
    keyPoints: [
      '百元内年付档位每 30 天自动刷新 60GB–70GB 流量，支持支付宝、微信与 USDT 快捷开通。',
      '若某月流量临时超支，神行加速等品牌还支持 ¥9.88–¥10 低价重置当月流量。',
    ],
    faqs: [
      {
        question: '百元内年付套餐是否限制设备数量或速率？',
        answer: '本榜单收录的 11 家百元内年付方案均不限制在线设备数，且与常规套餐共享核心专线节点。',
      },
    ],
  },
  {
    slug: 'no-expiry',
    category: 'plan',
    route: '/plan/no-expiry',
    navLabel: '不限时流量包',
    shortTag: '一次性永不过期',
    seoTitle: '2027 不限时按量付费机场推荐 — 光速云147永久包/神行/环球梯实测',
    seoDescription: '精选2027年提供一次性不限时流量包的7家IEPL专线机场，包含环球梯¥39永久备用包、云界线¥48.88不限时包、光速云¥147/247GB永久C套餐及神行加速555GB至尊包，适合低频刚需与主力线路灾备。',
    h1: '不限时按量流量包专场',
    lead: '如果你每月实际消耗不到 20GB，或者需要一条永不过期的备用专线以防主力维护，一次性不限时流量包是最不浪费钱的方案。',
    filterKey: 'plan:no-expiry',
    keyPoints: [
      '极低门槛备用推荐：环球梯 30GB 永久备用包（¥39）、云界线 50GB 不限时包（¥48.88）。',
      '超高性价比大包推荐：光速云致敬斯诺克 147 永久 C 套餐（¥147 享 247GB）、闪电鼠 200GB（¥198）、神行加速 333GB（¥298）。',
    ],
    faqs: [
      {
        question: '不限时流量包真的永不过期吗？',
        answer: '标注“永久有效 / 不限时用完即止”的套餐无时间到期限制；注意环球梯 80GB/400GB 随行包为 365 天有效，选购永久包请认准 30GB 备用包或 1TB 海量包。',
      },
    ],
  },
  {
    slug: 'heavy-300gb',
    category: 'plan',
    route: '/plan/heavy-300gb',
    navLabel: '300GB+大流量',
    shortTag: '最低 ¥0.083/GB',
    seoTitle: '2027 300GB+大流量机场推荐 — 最高2TB商业档与最低¥0.083/GB单价榜',
    seoDescription: '针对4K影音、开源镜像下载与软路由全家共享，严选2027年支持300GB至2TB月流量的大带宽IEPL/IPLC专线机场，涵盖神行加速666GB、榴莲云800GB、飞V 1.8TB与浪网2TB档位，按每GB真实成本深度排序。',
    h1: '300GB+ 大流量与低单价专场',
    lead: '按每 GB 真实成本排序，覆盖神行加速 666GB、榴莲云 800GB、环球梯 1.2TB、灵动云 1.5TB、飞V 1.8TB 及浪网 2.0TB 商业大流量方案。',
    filterKey: 'plan:heavy-300gb',
    keyPoints: [
      '大流量档位叠加年付或 8 折优惠券后，每 GB 成本可压低至 ¥0.083–¥0.105。',
      '全库 15 家均不限制同时在线设备数，非常适合软路由与多设备家庭共享。',
    ],
    faqs: [
      {
        question: '300GB 流量大概够看多久 4K 视频？',
        answer: '按 YouTube 4K 平均 20Mbps 码率估算，每小时约消耗 9GB，300GB 可连续观看约 33 小时 4K 视频。',
      },
    ],
  },
  {
    slug: 'monthly-flex',
    category: 'plan',
    route: '/plan/monthly-flex',
    navLabel: '弹性月付方案',
    shortTag: '随用随停 · 享8折券',
    seoTitle: '2027 弹性月付机场推荐 — 首单6折与月付8折优惠券实测榜单',
    seoDescription: '汇总2027年支持纯月付、随用随停且可叠加专属折扣券的15家IEPL/IPLC专线机场，包含浪网首单6折券(lw888)、神行加速8折券(sx0077)、大佬云月付8折券(dly88)与闪电鼠(sd88)，低成本试测晚高峰表现。',
    h1: '弹性月付无绑定方案',
    lead: '拒绝长周期资金锁定，以下服务商均提供透明月付档位，且多家支持月付专属 8 折甚至首单 6 折优惠券。',
    filterKey: 'plan:monthly-flex',
    keyPoints: [
      '月付叠加折扣券后实付成本大幅下探：如浪网首单 6 折首月仅 ¥18（150GB），神行加速/大佬云/闪电鼠/云界线月付 8 折后均不到 ¥16。',
      '适合短期出差、项目周期或初次试测本地晚高峰表现。',
    ],
    faqs: [
      {
        question: '月付到期未续费账号会被删除吗？',
        answer: '主流面板均会保留账号与历史工单，后续需要时重新选购套餐即可恢复节点订阅。',
      },
    ],
  },
  {
    slug: 'team-enterprise',
    category: 'plan',
    route: '/plan/team-enterprise',
    navLabel: '团队与独享IP',
    shortTag: '独享原生家宽 IP',
    seoTitle: '2027 跨境办公与独享原生IP专线推荐 — 2.5G IPLC与企业定制榜单',
    seoDescription: '面向外贸电商、远程研发与AI重度团队，严选提供¥680/月独享原生家宽IP定制、1.5TB–2TB商业大流量与极连云2.5Gbps全IPLC专线的高可用服务商，保障TikTok运营与企业级AI账号零风控。',
    h1: '团队协作与独享原生 IP 专网',
    lead: '生产力与跨境电商场景容不得共享 IP 风控。本专场收录提供独享静态原生家宽 IP 定制与 TB 级商业流量的旗舰专线。',
    filterKey: 'plan:team-enterprise',
    keyPoints: [
      '光速云、飞V、灵动云、隐形人、梯子云、幕光加速与浪网均提供 ¥680/月（500GB/月）独立带宽与独享公网/家宽 IP 定制服务。',
      '极连云全 IPLC 专线最高提供 2.5Gbps 速率且不限在线设备数，适合研发团队高并发。',
    ],
    faqs: [
      {
        question: '独享静态原生家宽 IP 适合哪些业务？',
        answer: '非常适合 TikTok 跨境直播与运营、ChatGPT/Claude Team 企业账号防风控、海外独立站后台管理与远程开发。',
      },
    ],
  },

  // ==================== 场景聚合专题 (/topic/[slug]) ====================
  {
    slug: 'benchmark',
    category: 'topic',
    route: '/topic/benchmark',
    navLabel: '全站首选标杆',
    shortTag: 'S+ / S 级旗舰',
    seoTitle: '2027 机场推荐年度标杆榜 — 神行加速/大佬云/极连云/光速云Top8实测',
    seoDescription: '基于2026-12-07核验数据与晚高峰实测，严选2027年综合评分最高的S+/S级标杆机场，涵盖神行加速、大佬云、榴莲云、闪电鼠、环球梯、云界线、极连云与光速云，附专属优惠码与全平台不限设备数评测。',
    h1: '2027 全站首选标杆榜单',
    lead: '如果你不想在 15 家服务商中逐一比对参数，这份由排名前 8 的 S+/S 级旗舰组成的标杆榜单，就是最省心的闭眼入清单。',
    filterKey: 'topic:benchmark',
    keyPoints: [
      '全部入选品牌均采用 IEPL 或全 IPLC 跨境专线，支持支付宝/微信/USDT 且不限制设备数。',
      '覆盖百元内年付、弹性月付 8 折券与永久不限时流量包三大主流消费形态。',
    ],
    faqs: [
      {
        question: '2027 全站标杆榜的排序依据是什么？',
        answer: '综合考量 IEPL/IPLC 线路架构、晚高峰延迟稳定性、套餐性价比、不限时包灵活性、自研客户端生态与核验记录。',
      },
    ],
  },
  {
    slug: 'iepl-iplc',
    category: 'topic',
    route: '/topic/iepl-iplc',
    navLabel: 'IEPL/IPLC专线',
    shortTag: '内网低抖动',
    seoTitle: '2027 IEPL / IPLC 专线机场推荐 — 15家实测跨境内网专线全库对比',
    seoDescription: '深度整理2027年采用IEPL以太网专线与全IPLC跨境内网专线的15家服务商，涵盖神行加速、大佬云、极连云2.5G与闪跃纯IPLC，实测晚高峰23ms至31ms低延迟，彻底告别公网QoS限速与高丢包。',
    h1: 'IEPL / IPLC 跨境专线专场',
    lead: 'IEPL 与 IPLC 通过运营商点对点内网直连海外落地，绕开公网拥堵路由，是晚高峰稳定低延迟的硬件级保障。',
    filterKey: 'plan:iepl-iplc',
    keyPoints: [
      '极连云与闪跃主打全 IPLC 纯专线架构；神行加速、大佬云、榴莲云、闪电鼠、环球梯、云界线与光速云均为纯正 IEPL 专线。',
      '真专线在晚高峰 20:00–23:00 依然能保持 23–31ms 低延迟与极低丢包率。',
    ],
    faqs: [
      {
        question: 'IEPL 和 IPLC 对普通用户有什么区别？',
        answer: '两者均走跨境内网不经过公网国际出口，延迟与抗拥堵能力均远超普通直连或廉价中转。',
      },
    ],
  },
  {
    slug: 'chatgpt-unlock',
    category: 'topic',
    route: '/topic/chatgpt-unlock',
    navLabel: 'ChatGPT解锁',
    shortTag: 'AI 原生解锁',
    seoTitle: '2027 ChatGPT / Claude / TikTok 稳定解锁机场推荐 — 防降智实测榜',
    seoDescription: '实测筛选2027年稳定解锁ChatGPT、Claude、Gemini与TikTok的15家IEPL/IPLC专线机场，提供美日新原生IP落地与独享静态家宽定制方案，大幅降低人机验证码与降智风控概率，附分流规则建议。',
    h1: 'ChatGPT 与 AI 工具原生解锁专场',
    lead: 'AI 生产力工具对 IP 纯净度要求极高，本专场筛选原生解锁 ChatGPT、Claude 与 TikTok 的全库高纯净专线服务商。',
    filterKey: 'plan:chatgpt-unlock',
    keyPoints: [
      '使用 ChatGPT / Claude 时建议固定选用美国、日本或新加坡原生节点，避开香港地区限制。',
      '对账号风控零容忍的商业团队可直接选购光速云、飞V、灵动云、梯子云或浪网的独享静态原生家宽 IP。',
    ],
    faqs: [
      {
        question: '访问 ChatGPT 频繁出现降智或人机验证怎么解决？',
        answer: '切换至服务商标注原生解锁的美/日/新节点并清理浏览器 Cookie，必要时使用固定单节点策略组避免 IP 频繁跳变。',
      },
    ],
  },
  {
    slug: 'netflix-4k',
    category: 'topic',
    route: '/topic/netflix-4k',
    navLabel: 'Netflix 4K影音',
    shortTag: '全区流媒体',
    seoTitle: '2027 Netflix / Disney+ 4K 流媒体解锁机场推荐 — 极连云/神行实测',
    seoDescription: '精选港台日美全区原生解锁Netflix、Disney+、YouTube 4K/8K的高带宽IEPL与全IPLC专线机场，晚高峰单线程跑满百兆乃至2.5Gbps带宽秒开零缓冲，附各家大流量套餐单价与Apple TV配置对比。',
    h1: 'Netflix 与 4K 流媒体解锁专场',
    lead: '为影音发烧友严选全区解锁率高、晚高峰跑满百兆乃至 2.5Gbps 带宽的流媒体专属专线。',
    filterKey: 'topic:netflix-4k',
    keyPoints: [
      '全库 15 家均支持 Netflix、Disney+ 与 YouTube 4K 解锁，极连云与梯子云更支持 4K/8K 超高清码率。',
      '高频追剧用户建议搭配 300GB 以上月付或年付档位，避免流量告警。',
    ],
    faqs: [
      {
        question: '为什么 Netflix 有时只能看到自制剧？',
        answer: '表示当前节点的出口 IP 未被 Netflix 识别为原生住宅区域，在客户端切换至其他港/台/日原生节点即可恢复。',
      },
    ],
  },
  {
    slug: 'gaming-low-latency',
    category: 'topic',
    route: '/topic/gaming-low-latency',
    navLabel: '低延迟游戏加速',
    shortTag: '≤ 28ms 低抖动',
    seoTitle: '2027 低延迟游戏加速机场推荐 — 实测23ms至28ms IPLC/IEPL专线榜',
    seoDescription: '筛选晚高峰平均延迟控制在28ms以内的全IPLC与IEPL低抖动专线机场，涵盖极连云23ms、神行加速24ms、光速云25ms与大佬云26ms，支持UDP转发与软路由Full-Cone NAT，适合联机与实时交互。',
    h1: '低延迟游戏与实时交互专场',
    lead: '精选晚高峰平均延迟控制在 28ms 以内、丢包率趋近于零的低抖动 IEPL / IPLC 专线服务商。',
    filterKey: 'topic:gaming-low-latency',
    keyPoints: [
      '极连云(23ms)、神行加速(24ms)、光速云(25ms)、大佬云(26ms)在日港新游戏节点上延迟表现领先。',
      'PC 与主机玩家建议配合 Clash Verge Rev TUN 模式或 OpenWrt 软路由透明代理使用。',
    ],
    faqs: [
      {
        question: '专线机场适合玩日服和港服联机游戏吗？',
        answer: '只要开启 UDP 转发并选择对应地区的 IPLC/IEPL 低延迟节点，日港新服延迟体验非常接近专业游戏加速器。',
      },
    ],
  },
  {
    slug: 'remote-work',
    category: 'topic',
    route: '/topic/remote-work',
    navLabel: '远程办公研发',
    shortTag: 'SSH / Git 稳连',
    seoTitle: '2027 程序员与远程办公机场推荐 — GitHub/SSH/Cursor稳定专线榜',
    seoDescription: '专为程序员、设计师与跨国远程办公打造，严选长连接不断流、兼容Clash Verge TUN终端代理与GitHub/SSH/Docker/Cursor编程工具的15家IEPL/IPLC高可用专线机场，全库不限制设备数。',
    h1: '远程办公与研发生产力专场',
    lead: '围绕 GitHub、Docker、Cursor/Copilot 与 SSH 长连接稳定性，筛选真正经得起工作日全天候考验的生产力专线。',
    filterKey: 'topic:remote-work',
    keyPoints: [
      '全库 15 家均不限制设备数，公司电脑、家用主机与手机可无缝协同。',
      '推荐桌面端开启 TUN 模式，让终端命令行、Git 与 Docker 自动走分流规则。',
    ],
    faqs: [
      {
        question: 'Git push 或 SSH 长连接偶尔断开怎么优化？',
        answer: '优先选择神行加速、大佬云、极连云等纯 IEPL/IPLC 节点，并在 `~/.ssh/config` 中添加 `ServerAliveInterval 30`。',
      },
    ],
  },
  {
    slug: 'academic-research',
    category: 'topic',
    route: '/topic/academic-research',
    navLabel: '学术科研查阅',
    shortTag: '学生百元内年付',
    seoTitle: '2027 学术科研与高校学生机场推荐 — ¥89至¥96年付稳定检索榜单',
    seoDescription: '兼顾高校学生预算与Google Scholar、arXiv、GitHub检索稳定性，严选梯子云¥89/年、环球梯¥96/年学生套餐与神行加速¥96/年特惠，附校园网443端口VLESS/Trojan协议穿透避坑建议。',
    h1: '学术科研与高校学生选购专场',
    lead: '文献检索与 AI 论文辅助不需要昂贵大流量，关键在于百元内友好预算与校园网环境下的高稳定性。',
    filterKey: 'topic:academic-research',
    keyPoints: [
      '梯子云 ¥89/年与环球梯 ¥96/年学生套餐、神行加速 ¥96/年特惠均为百元内高口碑之选。',
      '校园网防火墙较严时，优先选择支持 VLESS 或 Trojan（443 端口伪装）的专线品牌。',
    ],
    faqs: [
      {
        question: '高校校园网连不上代理怎么办？',
        answer: '优先选用 VLESS 或 Trojan 协议节点（走 443 TLS 端口），并在客户端开启绕过局域网与校园网内网段。',
      },
    ],
  },
  {
    slug: 'backup-nodes',
    category: 'topic',
    route: '/topic/backup-nodes',
    navLabel: '主力灾备方案',
    shortTag: '永不过期备用',
    seoTitle: '2027 备用机场推荐 — ¥39永久包与不限时流量包防失联双线指南',
    seoDescription: '精选环球梯¥39永久备用包、云界线¥48.88不限时包、神行加速¥99不限时小包与光速云¥147/247GB永久C套餐，低成本构建主力IEPL+永不过期备用双线容灾网络环境，关键时刻绝不失联。',
    h1: '主力灾备与防失联双线方案',
    lead: '再稳定的主力专线也可能遇到临时维护。花几十元配一条永不过期的不限时备用线路，关键时刻绝不掉链子。',
    filterKey: 'topic:backup-nodes',
    keyPoints: [
      '轻度备用闭眼入：环球梯 30GB 永久备用包（¥39）或云界线 50GB 不限时包（¥48.88）。',
      '中重度备用推荐：光速云 247GB 永久 C 套餐（¥147）或神行加速 100GB 不限时小包（¥99）。',
    ],
    faqs: [
      {
        question: '如何在一个客户端同时管理主力与备用机场？',
        answer: '在 Shadowrocket 或 Clash Verge Rev 中分别导入两份订阅链接即可，主力偶发波动时 1 秒切换至备用订阅。',
      },
    ],
  },
];

export const WIKI_ARTICLES: WikiArticle[] = [
  {
    slug: 'ios-shadowrocket-guide',
    osName: 'iOS / iPadOS',
    title: '2027 iOS / iPadOS 完整代理教程：小火箭 Shadowrocket 与自研客户端识别码配置指南',
    seoTitle: '2027 iOS 小火箭 Shadowrocket 教程与自研客户端识别码配置指南',
    seoDescription: '2027年最新iPhone与iPad代理配置全教程，涵盖外区Apple ID下载Shadowrocket/Stash官方链接、神行加速(sxjs)/大佬云(dly)等iOS识别码用法、VLESS订阅导入、分流规则与5G防断流排障。',
    category: '客户端配置',
    readTime: '10 分钟',
    summary: '面向 iPhone 与 iPad 用户的保姆级全流程指南：涵盖 App Store 官方下载链接、自研客户端 iOS 识别码一键登录、Shadowrocket 托管订阅导入、GeoSite 分流规则调优与 5G 切换防断流设置。',
    updatedAt: '2026-12-09',
    keywords: ['iOS', 'iPadOS', 'Shadowrocket', '小火箭', 'Stash', 'iOS识别码'],
    downloads: [
      {
        name: 'Shadowrocket（小火箭）官方 App Store',
        platform: 'iOS / iPadOS / tvOS',
        url: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
        note: '需非中国大陆区 Apple ID 购买下载（$2.99 一次性买断）',
      },
      {
        name: 'Stash（Clash 生态 iOS 客户端）官方 App Store',
        platform: 'iOS / iPadOS / macOS',
        url: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
        note: '完美兼容 Clash 规则集，适合与桌面端同步配置',
      },
      {
        name: 'Sing-box 官方 iOS 客户端 App Store',
        platform: 'iOS / iPadOS / tvOS',
        url: 'https://apps.apple.com/us/app/sing-box-vt/id6673731168',
        note: '免费开源新一代内核，原生支持 VLESS / Trojan / SS',
      },
    ],
    steps: [
      {
        heading: '一、iOS 代理方案选型：自研客户端识别码 vs 通用小火箭',
        body: '在 2027 年的 iOS 生态中，接入跨境专线主要有两种成熟路径：第一种是直接使用服务商提供的自研客户端并输入专属 iOS 识别码（例如神行加速 sxjs、大佬云 dly、榴莲云 lly、闪电鼠 sds、环球梯 hqt、云界线 yjx、幕光加速 mgjs、浪网 lw3），这种方式完全不需要折腾复杂的分流规则，登录账号即可自动同步最新 IEPL 专线节点，非常适合新手与纯移动办公人群。第二种路径是使用 Shadowrocket（小火箭）、Stash 或 Sing-box 等第三方通用客户端，优势在于可以将多家主力与备用机场（例如主力神行加速 + 备用环球梯 ¥39 永久包）聚合在同一个 App 中随时切换，并支持高度自定义的分流策略与测速分组。',
      },
      {
        heading: '二、官方正版客户端下载与外区 Apple ID 准备',
        body: '由于中国大陆区 App Store 下架了所有通用网络代理工具，下载 Shadowrocket、Stash 或 Sing-box 前必须先准备一个美区、港区或日区 Apple ID。切换账号时请务必注意：切勿在系统「设置」顶部的 iCloud 处登录陌生共享账号，而应仅在「App Store」应用右上角头像处退出当前商店账号并登录外区 ID，下载完成后立即切回自己的国区 ID 即可正常使用与更新。点击本页上方提供的官方 App Store 直达链接可避免搜到山寨付费克隆软件。',
      },
      {
        heading: '三、一键导入 VLESS / Trojan / SS 托管订阅链接',
        body: '获取服务商官网面板的订阅地址后，最快捷的方式是在 Safari 浏览器中点击面板自带的「一键导入 Shadowrocket」按钮，系统会自动唤起小火箭并拉取全部节点。如果手动导入，请打开小火箭右上角「+」号，将类型选为「Subscribe（订阅）」，在 URL 栏粘贴通用订阅链接，备注填写品牌名（如“神行加速 IEPL”），并将「自动后台更新」开关打开。对于支持 VLESS 协议的服务商（如神行加速、大佬云、云界线、环球梯、梯子云、浪网），请确保小火箭版本已更新至最新，以获得完整的底层传输与加密特性支持。',
      },
      {
        heading: '四、配置分流规则：实现国内直连、海外走专线与 AI 锁定',
        body: '导入节点后切忌长期停留在「全局路由：代理」模式，否则访问微信、淘宝、高德地图或国内网银时不仅速度变慢，还会白白消耗宝贵的专线流量。正确做法是在小火箭首页将「全局路由」设置为「配置（Config）」，然后切换到底部「配置」标签页，使用机场自带的托管规则或导入社区维护的 ACL4SSR / GeoSite 精简分流规则。若你高频使用 ChatGPT、Claude 或 Gemini，建议在规则中将 `openai.com`、`anthropic.com`、`gemini.google.com` 单独指向美国、日本或新加坡原生节点，避免误连香港节点触发地区不可用提示。',
      },
      {
        heading: '五、延迟测速方法与 5G / Wi-Fi 无缝切换防断流调优',
        body: '小火箭默认的「Ping」测试仅检测 TCP 握手，容易出现“延迟很低但实际打不开网页”的假象。建议进入「设置 → 延迟测试方法」，将其修改为「CONNECT」或「URL Test」，这样测出的毫秒数才是真实的海外连通响应速度。同时，为了解决出门从家里 Wi-Fi 切换至 5G 蜂窝网络时代理假死的问题，请进入「设置 → 按需连接」，开启「按需连接」开关并保持默认策略；此外在「设置 → 订阅」中开启「打开时更新」，即可在节点 IP 变动时自动保持最新状态。',
      },
      {
        heading: '六、常见断流、电量异常与隐私安全排查清单',
        body: '如果遇到节点全部超时，第一步请前往 iOS「设置 → 通用 → 日期与时间」确认已开启「自动设置」，因为 VLESS 与 Trojan 协议对系统时钟误差非常敏感（通常不能超过 90 秒）。第二步检查是否开启了 iCloud 专用代理（Private Relay）或其他广告拦截 VPN，iOS 系统同一时间仅允许一个主 VPN 通道生效，冲突会导致无网。若发现后台耗电偏高，请关闭不必要的「持续测速」与高频率订阅轮询，并在不需要使用代理时通过控制中心或快捷指令一键开关。',
      },
    ],
    faqs: [
      { question: 'iPhone 必须买付费的 Shadowrocket 小火箭吗？', answer: '并非必须。你可以使用服务商自带的 iOS 识别码自研客户端，或者在美区 App Store 免费下载开源的 Sing-box 客户端。' },
      { question: '为什么小火箭测速有延迟数字，但 Safari 打不开网页？', answer: '请将测速方式改为 CONNECT，并检查首页全局路由是否为「配置」，同时确认套餐流量未耗尽、系统时间已自动校准。' },
      { question: '一个外区 Apple ID 买的小火箭可以在多台设备上用吗？', answer: '可以。在同一 Apple ID 下购买的应用支持在你的 iPhone、iPad 与 Apple TV（tvOS）上重复免费下载。' },
      { question: 'iOS 识别码（如 sxjs / dly）和订阅链接有什么区别？', answer: 'iOS 识别码用于服务商自研客户端快速绑定节点线路，免手动配置；订阅链接则用于 Shadowrocket、Stash 等通用第三方客户端。' },
      { question: '开启小火箭会影响微信收发消息或国内 App 速度吗？', answer: '只要全局路由设为「配置（规则分流）」，国内 App 与网站均会走本地直连，不会绕路也不会消耗机场流量。' },
      { question: '手机切换 5G 和 Wi-Fi 后需要手动重连吗？', answer: '在小火箭设置中开启「按需连接」后，网络环境切换时客户端会自动重建隧道，无需手动开关。' },
    ],
  },
  {
    slug: 'windows-clash-verge-guide',
    osName: 'Windows 10 / 11',
    title: '2027 Windows 10/11 代理完全指南：Clash Verge Rev (Mihomo) 安装与 TUN 终端接管教程',
    seoTitle: '2027 Windows Clash Verge Rev 教程 — Mihomo 内核安装与 TUN 模式指南',
    seoDescription: '2027年Windows 10/11电脑端Clash Verge Rev(Mihomo内核)完整安装配置教程，附GitHub官方下载直链、IEPL订阅导入、系统代理与TUN虚拟网卡接管Git/Docker/游戏全步骤。',
    category: '客户端配置',
    readTime: '11 分钟',
    summary: '专为 Windows 10 与 Windows 11 打造的新一代 Clash Verge Rev（基于 Mihomo 内核）完整教程，包含 GitHub 官方安装包下载、VLESS/Trojan 订阅导入、TUN 模式服务安装与常见端口冲突排障。',
    updatedAt: '2026-12-09',
    keywords: ['Windows', 'Clash Verge Rev', 'Mihomo', 'TUN模式', '电脑代理'],
    downloads: [
      {
        name: 'Clash Verge Rev 官方 GitHub Releases',
        platform: 'Windows 10 / 11 (x64 / ARM64)',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
        note: '推荐下载 `Clash.Verge_x.x.x_x64-setup.exe` 安装包',
      },
      {
        name: 'v2rayN 官方 GitHub Releases',
        platform: 'Windows 10 / 11',
        url: 'https://github.com/2dust/v2rayN/releases',
        note: '老牌轻量客户端，原生支持 VLESS / Sing-box / Xray 内核',
      },
      {
        name: 'FlClash 跨平台客户端 GitHub Releases',
        platform: 'Windows / macOS / Linux / Android',
        url: 'https://github.com/chen08209/FlClash/releases',
        note: '基于 Flutter 与 Mihomo，界面现代轻量',
      },
    ],
    steps: [
      {
        heading: '一、为什么 2027 年 Windows 首选 Clash Verge Rev？',
        body: '随着原版 Clash for Windows 停止维护，开源社区接力打造的 Clash Verge Rev 已成为 Windows 10/11 生态的绝对主力。它内置最新的 Mihomo（原 Clash Meta）内核，原生支持神行加速、大佬云、环球梯、梯子云、浪网等主流机场采用的 VLESS 协议，以及极连云、光速云、灵动云的 Trojan 与 Shadowsocks 协议。此外，Clash Verge Rev 采用 Rust + Tauri 架构，内存占用远低于传统 Electron 客户端，且支持一键安装系统服务以启用无感 TUN 虚拟网卡。',
      },
      {
        heading: '二、从 GitHub 官方源安全下载与安装',
        body: '请务必通过本页上方的 GitHub 官方 Releases 链接下载 `x64-setup.exe`（普通 Intel/AMD 电脑）或 `arm64-setup.exe`（骁龙 ARM 笔记本），切勿在第三方下载站搜索所谓“高速下载器”以防捆绑木马。双击安装时如弹出 Windows Defender SmartScreen 提示，点击「更多信息 → 仍要运行」即可。安装完成后建议右键桌面图标，勾选「以管理员身份运行」或在软件设置中安装 Service Mode，为后续开启 TUN 模式做好准备。',
      },
      {
        heading: '三、导入机场 Clash 订阅链接并启用自动更新',
        body: '打开 Clash Verge Rev 左侧的「订阅（Profiles）」菜单，将你在神行加速、大佬云、榴莲云或光速云官网复制的 Clash 专用订阅链接粘贴到顶部输入框，点击右侧「导入（Import）」。导入成功后点击该配置卡片使其高亮激活，然后右键卡片进入「编辑信息」，建议将自动更新间隔设为 `1440` 分钟（每 24 小时自动同步一次最新专线节点）。如果导入时提示连接超时，请检查本地是否残留旧代理环境变量，或尝试更换服务商提供的备用订阅地址。',
      },
      {
        heading: '四、系统代理模式 vs TUN 虚拟网卡模式深度解析',
        body: '在左侧「设置（Settings）」页中，你会看到「系统代理」与「TUN 模式」两个核心开关。日常仅用 Chrome/Edge 浏览网页、看 YouTube 4K 或访问 ChatGPT 时，只需打开「系统代理」即可，资源开销极低。但如果你是程序员、设计师或联机玩家，需要让 PowerShell、Git、npm、Docker、Cursor IDE 或 Steam 游戏联机也自动走专线分流，则必须先点击「服务模式（Service Mode）」右侧的盾牌图标完成安装，随后开启「TUN 模式」。开启后系统会接管全部三层网络流量，彻底告别终端手动 `export HTTP_PROXY` 的繁琐。',
      },
      {
        heading: '五、策略组节点测速与 AI / 流媒体精细分流',
        body: '切换到左侧「代理（Proxies）」页面，确认顶部模式处于「规则（Rule）」。点击策略组右侧的闪电图标即可对全组节点执行真实延迟测速。对于 IEPL / IPLC 专线机场（如神行加速、极连云、光速云），香港与日本节点延迟通常在 23–35ms 之间。建议将「Proxy / 主力节点」设为「自动选择（URL-Test）」或手动锁定延迟最低的深港/沪日专线；同时将「OpenAI / AI 平台」策略组固定指定为美国、日本或新加坡节点，避免自动切到香港节点导致 ChatGPT 报错。',
      },
      {
        heading: '六、Windows 防火墙、端口冲突与 UWP 应用联网排障',
        body: '部分 Windows 11 用户开启代理后会出现 Microsoft Store、Xbox 或 OneDrive 无法联网的情况，这是因为 UWP 应用默认禁止访问本地回环地址。只需点击 Clash Verge Rev 设置页中的「UWP 工具」一键解除回环限制，或直接开启 TUN 模式即可完美解决。若软件提示端口 `7897` 被占用，可在设置中将混合端口修改为 `7899` 或 `17890`。退出软件前如直接强制结束进程，可能导致系统代理残留而无法上网，此时只需在 Windows「设置 → 网络和 Internet → 代理」中关闭「使用代理服务器」即可恢复。',
      },
    ],
    faqs: [
      { question: 'Clash Verge Rev 和原版 Clash for Windows 有什么区别？', answer: '原版 CFW 已停更且不支持新协议；Clash Verge Rev 持续维护、内置 Mihomo 内核，完整支持 VLESS、Trojan、SS 与 Hysteria2。' },
      { question: '开启 TUN 模式时提示权限不足怎么办？', answer: '在设置页先安装 Service Mode（系统服务模式），或者右键以管理员身份重新启动 Clash Verge Rev。' },
      { question: '为什么导入订阅后节点全是超时（Timeout）？', answer: '先校准 Windows 系统时间（设置 → 时间和语言 → 立即同步），再检查套餐是否过期或流量是否用完。' },
      { question: '同时开着网易 UU 或雷神加速器会冲突吗？', answer: '两者均会接管系统路由表，同时开启极易冲突，建议玩国服或使用游戏加速器时临时关闭 Clash TUN 模式。' },
      { question: '如何让 Git 和终端命令行走代理？', answer: '最简单的方法是开启 TUN 模式；若仅用系统代理，可在 PowerShell 中设置 `$env:HTTPS_PROXY="http://127.0.0.1:7897"`。' },
      { question: 'Windows 电脑和手机可以共用同一个机场账号吗？', answer: '本站收录的 15 家服务商均不限制同时在线设备数，电脑与手机同时使用完全没有问题。' },
    ],
  },
  {
    slug: 'macos-clash-verge-stash-guide',
    osName: 'macOS (Apple Silicon / Intel)',
    title: '2027 macOS 代理完全指南：Apple Silicon Mac 配置 Clash Verge Rev 与 Stash 教程',
    seoTitle: '2027 macOS 机场客户端教程 — M系列Mac配置Clash Verge与Stash指南',
    seoDescription: '2027年macOS(M1/M2/M3/M4 Apple Silicon与Intel芯片)代理客户端配置全教程，含Clash Verge Rev与Stash官方下载链接、已损坏弹窗修复、TUN终端代理与省电调优。',
    category: '客户端配置',
    readTime: '10 分钟',
    summary: '针对 MacBook Pro / Mac mini / iMac 用户的专业配置指南，覆盖 Apple Silicon (aarch64) 版本选择、macOS 门禁“已损坏”修复命令、TUN 虚拟网卡接管 Homebrew/Docker 与电池续航优化。',
    updatedAt: '2026-12-09',
    keywords: ['macOS', 'MacBook', 'Apple Silicon', 'Clash Verge Rev', 'Stash'],
    downloads: [
      {
        name: 'Clash Verge Rev macOS 官方 GitHub Releases',
        platform: 'macOS (Apple Silicon aarch64 / Intel x64)',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
        note: 'M1–M4 芯片下载 `aarch64.dmg`，Intel 芯片下载 `x64.dmg`',
      },
      {
        name: 'Stash for macOS 官方页面',
        platform: 'macOS 12+',
        url: 'https://stash.ws/',
        note: '原生 SwiftUI 体验，与 iOS 版 iCloud 规则同步',
      },
      {
        name: 'Sing-box macOS 官方 App Store',
        platform: 'macOS (Apple Silicon)',
        url: 'https://apps.apple.com/us/app/sing-box-vt/id6673731168',
        note: '原生轻量，支持系统级网络扩展',
      },
    ],
    steps: [
      {
        heading: '一、区分芯片架构：Apple Silicon (M1–M4) 与 Intel 版本下载',
        body: '在 macOS 上安装 Clash Verge Rev 前，请先点击屏幕左上角苹果图标 →「关于本机」确认处理器架构。M1、M2、M3、M4 系列 Mac 请下载文件名包含 `aarch64.dmg` 的原生 ARM 安装包，原生运行效率最高且几乎不额外耗电；老款 Intel Mac 则下载 `x64.dmg`。如果追求与 iPhone/iPad 的 iCloud 无缝配置同步，也可以选择原生 SwiftUI 编写的 Stash for macOS。',
      },
      {
        heading: '二、解决 macOS“应用已损坏，无法打开”门禁拦截',
        body: '开源桌面应用通常未经过苹果付费开发者公证，拖入「应用程序（Applications）」文件夹后首次双击可能会提示“已损坏，无法打开，你应该将它移到废纸篓”。这并非文件真的损坏，而是 macOS Gatekeeper 的安全拦截。只需打开系统自带的「终端（Terminal）」，输入 `sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"` 并回车输入开机密码（输入时屏幕不显示字符），随后即可正常启动。',
      },
      {
        heading: '三、导入订阅、切换规则模式与菜单栏快捷操作',
        body: '启动 Clash Verge Rev 后，顶部菜单栏会出现极简状态图标。进入「订阅」页面粘贴神行加速、大佬云、极连云或光速云的通用订阅地址并导入激活。在「代理」页确认运行模式为「规则（Rule）」，点击测速按钮筛选延迟最低的香港、日本或新加坡 IEPL 专线节点。日常使用中，你可以直接点击 macOS 顶部菜单栏图标快速切换节点或开关系统代理，无需反复切回主窗口。',
      },
      {
        heading: '四、开启 TUN 模式，一键接管 Homebrew、Git 与终端工具',
        body: 'macOS 开发者经常遇到浏览器能上 Google，但终端运行 `brew install`、`git clone`、`pip` 或 `curl` 却卡死的情况，这是因为命令行工具默认不读取 macOS 系统代理设置。解决方案是在 Clash Verge Rev「设置」页中点击授权安装 Service Mode，然后打开「TUN 模式」。开启后，所有终端工具、Docker Desktop、Cursor、VS Code 与 Xcode 下载均会自动按分流规则走专线，国内镜像源依然保持直连高速。',
      },
      {
        heading: '五、MacBook 移动办公续航优化与休眠唤醒防断流',
        body: 'MacBook 合盖休眠再唤醒后，偶发出现代理端口短暂无响应。建议在软件设置中开启「开机自启」与「静默启动」，并避免设置过于频繁的自动测速间隔（保持默认或手动按需测速即可），这样 Clash Verge Rev 在后台的 CPU 占用率会稳定在 0.5% 以下，对电池续航几乎零影响。若使用公司内网或校园网，建议在「绕过系统代理」列表中加入公司内网域名后缀（如 `*.corp.local`）。',
      },
      {
        heading: '六、常见 DNS 缓存污染与网络异常恢复步骤',
        body: '如果在 macOS 上切换节点后个别网站仍解析到错误 IP，可以在终端执行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` 刷新系统 DNS 缓存。若异常退出客户端导致 Safari 无法打开任何网页，请前往「系统设置 → 网络 → Wi-Fi → 详细信息 → 代理」，手动关闭网页代理（HTTP）与安全网页代理（HTTPS）开关即可瞬间恢复。',
      },
    ],
    faqs: [
      { question: 'Mac 提示“Clash Verge 已损坏”是中毒了吗？', answer: '不是。只要是从 GitHub 官方 Releases 下载的，这只是苹果 Gatekeeper 未公证拦截，执行 `xattr -r -d com.apple.quarantine` 即可解除。' },
      { question: '为什么开启代理后 Homebrew 和 Git 还是连不上？', answer: '系统代理默认不接管终端，请开启 Clash Verge Rev 的 TUN 模式，或在 `~/.zshrc` 中配置代理环境变量。' },
      { question: 'MacBook 开启 TUN 模式会影响 AirDrop 隔空投送吗？', answer: 'Clash Verge Rev 默认已放行局域网网段，正常不会影响 AirDrop 与通用控制；若偶发发现设备变慢可临时关闭 TUN 测试。' },
      { question: 'M 系列 Mac 需要安装 Rosetta 2 才能运行吗？', answer: '不需要。请直接下载 `aarch64.dmg` 原生 Apple Silicon 版本，性能更强且更省电。' },
      { question: 'macOS 自研客户端和 Clash Verge 哪个更好用？', answer: '新手图省心可直接用服务商自研 Mac 客户端；开发者或多机场用户强烈推荐 Clash Verge Rev。' },
      { question: '如何彻底卸载 Clash Verge Rev？', answer: '先在软件设置中卸载 Service Mode 服务并关闭系统代理与 TUN，再将应用拖入废纸篓即可。' },
    ],
  },
  {
    slug: 'android-flclash-v2rayng-guide',
    osName: 'Android / 鸿蒙',
    title: '2027 Android / 鸿蒙代理完全指南：FlClash 与 v2rayNG 安装、分应用代理与防杀后台教程',
    seoTitle: '2027 安卓 Android 机场客户端教程 — FlClash / v2rayNG 安装与分流指南',
    seoDescription: '2027年Android与鸿蒙手机代理配置全教程，提供FlClash、v2rayNG与Clash Meta官方GitHub下载链接，详解VLESS订阅导入、按App分流代理、国产ROM防杀后台与省电设置。',
    category: '客户端配置',
    readTime: '9 分钟',
    summary: '适配小米、华为鸿蒙、OPPO、vivo、三星与 Pixel 设备的安卓端配置教程，提供开源官方 APK 下载链接、分应用代理黑白名单配置以及国产系统防杀后台保活技巧。',
    updatedAt: '2026-12-09',
    keywords: ['Android', '安卓', '鸿蒙', 'FlClash', 'v2rayNG', '分应用代理'],
    downloads: [
      {
        name: 'FlClash 官方 GitHub Releases',
        platform: 'Android 8.0+ (arm64-v8a)',
        url: 'https://github.com/chen08209/FlClash/releases',
        note: '基于 Mihomo 内核，界面清爽，适合 Clash 规则订阅',
      },
      {
        name: 'v2rayNG 官方 GitHub Releases',
        platform: 'Android (arm64-v8a)',
        url: 'https://github.com/2dust/v2rayNG/releases',
        note: '极简省电，原生支持 VLESS / Trojan / SS 通用订阅',
      },
      {
        name: 'NekoBox for Android 官方 GitHub Releases',
        platform: 'Android (Sing-box 内核)',
        url: 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases',
        note: '基于 Sing-box 内核，协议支持最全面',
      },
    ],
    steps: [
      {
        heading: '一、安卓端客户端选型：FlClash、v2rayNG 还是自研 App？',
        body: '安卓与鸿蒙生态拥有丰富的开源客户端选择。如果你希望获得与桌面端 Clash Verge 完全一致的自动分流体验，首选基于 Mihomo 内核的 FlClash；如果你追求极致轻量化与超低后台耗电，老牌开源的 v2rayNG 是绝佳选择；而如果你不想研究任何订阅参数，直接下载神行加速、大佬云、榴莲云、闪电鼠等服务商官网提供的安卓自研客户端，登录后一键连接即可。',
      },
      {
        heading: '二、正确选择 APK 架构版本并完成安装',
        body: '在 GitHub Releases 下载安卓安装包时，会看到 `arm64-v8a`、`armeabi-v7a`、`universal` 等多个文件。近 6 年内发布的绝大多数安卓与鸿蒙手机均采用 64 位 ARM 处理器，直接下载体积更小的 `arm64-v8a.apk` 即可；若不确定设备型号则下载 `universal.apk`。部分国产手机安装非应用商店 APK 时会弹出风险提示或“纯净模式”拦截，确认下载源为 GitHub 官方仓库后选择“继续安装”即可。',
      },
      {
        heading: '三、导入通用订阅链接并完成首次连通性测试',
        body: '在 FlClash 中点击底部「配置 → 添加 → 从 URL 导入」，粘贴机场提供的 Clash 订阅链接并保存，随后在「代理」页选择「规则」模式并测试延迟。如果使用 v2rayNG，则点击左上角菜单 →「订阅分组设置」→ 右上角「+」号，粘贴通用订阅地址后返回主界面，点击右上角三点菜单选择「更新订阅」，再点击「测试全部配置真连接」即可筛选出速度最快的 IEPL 专线节点。',
      },
      {
        heading: '四、开启分应用代理（Per-App Proxy），彻底解放国内 App',
        body: '安卓系统相较于 iOS 的一大优势就是原生支持精细的「分应用代理」。进入 FlClash 或 v2rayNG 的设置页找到「访问控制 / 分应用代理」，推荐选择「绕过模式（黑名单）」，将微信、支付宝、抖音、高德地图、各大银行 App 以及网游勾选排除在代理之外。这样既能保证国内应用 100% 走本地直连零延迟，又能防止国内视频或更新包误走专线浪费流量。',
      },
      {
        heading: '五、国产 ROM（澎湃 OS / 鸿蒙 / ColorOS）防杀后台保活设置',
        body: '安卓手机锁屏几分钟后代理自动断开，90% 是被系统省电策略清理了后台进程。请按以下三步完成保活：第一，在系统「设置 → 应用管理 → FlClash/v2rayNG → 省电策略」中改为「无限制」；第二，开启该应用的「允许自启动」与「允许后台活动」；第三，在多任务卡片界面下拉锁定该客户端，防止一键清理内存时误杀。',
      },
      {
        heading: '六、5G 弱网断流与隐私 DNS 冲突排障',
        body: '如果在手机设置中手动开启了第三方「私人 DNS（Private DNS）」，有时会与代理客户端的虚拟网卡 DNS 劫持发生冲突，导致部分网页打不开。建议将系统私人 DNS 恢复为「自动」。若遇到某个节点在 Wi-Fi 下正常但 5G 下连不上，可在客户端内切换为支持 IPv4 优先的节点，或尝试支持 VLESS / Trojan 协议的 IEPL 专线。',
      },
    ],
    faqs: [
      { question: '华为鸿蒙系统（HarmonyOS）能正常安装这些客户端吗？', answer: 'HarmonyOS 4 及以下兼容安卓生态的版本均可直接安装 FlClash、v2rayNG 与机场自研 App；安装时如遇纯净模式提示，按引导单次授权即可。' },
      { question: 'v2rayNG 的“真连接测试”和“TCP 测试”有什么区别？', answer: '真连接测试会真实通过代理节点请求海外测试 URL，结果最准确，能过滤掉假通节点。' },
      { question: '手机开着代理发热点给电脑，电脑能直接翻墙吗？', answer: '安卓默认热点不共享 VPN 流量，需在客户端设置中开启「允许来自局域网的连接」，并在电脑 Wi-Fi 代理中填入手机局域网 IP 与端口。' },
      { question: '安卓手机用哪个客户端最省电？', answer: 'v2rayNG 内存与电量控制极为轻量，搭配分应用代理排除国内高频 App 后几乎感觉不到额外耗电。' },
      { question: '为什么更新订阅时提示失败？', answer: '请先关闭当前失效的代理开关，切换到 5G 网络再点更新订阅，或前往官网面板复制最新备用订阅链接。' },
      { question: '手机端和电脑端可以同时登录同一个机场吗？', answer: '可以。本站 15 家服务商均不限制设备数量，多台手机与电脑可同时在线。' },
    ],
  },
  {
    slug: 'openwrt-openclash-router-guide',
    osName: 'OpenWrt / Linux 软路由',
    title: '2027 OpenWrt 软路由全屋代理指南：OpenClash 与 HomeProxy (Sing-box) 透明代理调优',
    seoTitle: '2027 OpenWrt 软路由教程 — OpenClash / HomeProxy 全屋透明代理调优',
    seoDescription: '2027年OpenWrt软路由与旁路由全屋科学上网完整指南，附OpenClash与HomeProxy官方GitHub下载源、Mihomo/Sing-box内核切换、Fake-IP防DNS泄露与大流量专线推荐。',
    category: '软路由进阶',
    readTime: '12 分钟',
    summary: '面向家庭全屋代理、游戏主机（PS5/Switch/Xbox）与 Apple TV 用户的软路由实战教程，详解主路由/旁路由拓扑、Mihomo 内核升级、Fake-IP 增强模式与多设备高并发稳定性优化。',
    updatedAt: '2026-12-09',
    keywords: ['OpenWrt', '软路由', 'OpenClash', 'HomeProxy', '旁路由', '全屋代理'],
    downloads: [
      {
        name: 'OpenClash 官方 GitHub 仓库与 Releases',
        platform: 'OpenWrt (x86_64 / ARM64)',
        url: 'https://github.com/vernesong/OpenClash/releases',
        note: '功能最全的 OpenWrt 代理插件，支持 Mihomo (Meta) 内核',
      },
      {
        name: 'HomeProxy (Sing-box) 官方 GitHub 仓库',
        platform: 'OpenWrt 23.05+ / 24.10+',
        url: 'https://github.com/immortalwrt/homeproxy',
        note: 'ImmortalWrt 官方维护，轻量高效、原生 Sing-box 内核',
      },
      {
        name: 'ImmortalWrt 固件定制与下载中心',
        platform: 'x86_64 / NanoPi / 硬路由',
        url: 'https://firmware-selector.immortalwrt.org/',
        note: '官方在线定制包含所需插件的 OpenWrt 固件',
      },
    ],
    steps: [
      {
        heading: '一、软路由主路由 vs 旁路由（单臂路由）架构选择',
        body: '家庭部署 OpenWrt 全屋透明代理通常有两种方案：若你拥有 N100/J4125 等 x86 多网口软路由或 NanoPi R4S/R5S，推荐直接作为主路由拨号，无线 AP 设为桥接模式，网络拓扑最简洁、延迟最低。如果不想改动现有光猫与主路由器，则可将 OpenWrt 作为旁路由接入局域网，关闭旁路由 DHCP，仅在需要代理的设备（如 Apple TV、PS5、电脑）上手动将网关与 DNS 指向旁路由 IP，实现零风险渐进式部署。',
      },
      {
        heading: '二、升级 Mihomo (Meta) 内核以完整支持 VLESS 协议',
        body: '2027 年主流 IEPL 专线机场（如神行加速、大佬云、云界线、环球梯、梯子云、浪网）大量采用 VLESS 协议。如果你使用的是旧版 OpenClash，默认内核可能无法解析 VLESS 节点。请进入 OpenClash「插件设置 → 版本更新」，勾选并下载最新的 Meta（Mihomo）内核，随后在「常规设置 → 运行模式」中确认已切换为 Meta 内核，重启服务即可完整识别所有新协议节点。',
      },
      {
        heading: '三、配置定时订阅更新与大流量专线选型',
        body: '软路由承载全屋手机、电视、平板与电脑的并发流量，选购服务商时必须满足“不限设备数 + 全节点 x1 倍率 + 大流量低单价”。本站收录的 15 家均不限设备数，软路由重度家庭可重点关注神行加速 666GB、榴莲云 800GB、光速云 938GB、飞V 1.8TB 与浪网 2.0TB 档位。在 OpenClash「配置订阅」中填入订阅链接并开启「自动更新」（建议设为每天凌晨 4 点），确保节点变动时全屋设备无感续连。',
      },
      {
        heading: '四、Fake-IP（增强）模式与防 DNS 泄露核心设置',
        body: '在 OpenClash「模式设置」中，强烈推荐选择「Fake-IP（增强）模式」配合「Rule（规则分流）」。Fake-IP 能将海外域名瞬间返回虚拟内网 IP，大幅降低网页首包解析延迟，且彻底杜绝本地运营商 DNS 污染。在「DNS 设置」中，开启「本地 DNS 劫持（使用 Dnsmasq 转发）」与「自定义上游 DNS」，国内名称服务器填入阿里 DoH（`https://dns.alidns.com/dns-query`）与腾讯 DoH，海外 Fallback 交由代理节点解析。',
      },
      {
        heading: '五、游戏主机（PS5 / Switch / Xbox）与 Apple TV 独立策略组',
        body: '家庭多设备共用软路由时，若家人正在客厅看 4K Netflix，同时你在书房打联机游戏，共享同一个节点可能导致游戏延迟抖动。你可以在 OpenClash 覆写规则中，根据设备局域网静态 IP（`SRC-IP-CIDR`）为游戏主机单独指定低延迟的极连云或神行加速日港专线节点，并开启 UDP 转发与 Full-Cone NAT；同时将 Apple TV 固定指向原生解锁流媒体的港台/日美节点，互不干扰。',
      },
      {
        heading: '六、软路由 CPU 负载监控与断网快速回滚',
        body: '开启透明代理后，如果全屋千兆宽带跑满下载导致软路由 CPU 飙升，可在 OpenWrt 网络防火墙中注意不要将「软件流量分载」与 OpenClash 冲突叠加。建议定期在 OpenWrt「系统 → 备份与升级」中导出一次正常运行的配置备份。遇到宽带断网时，先在 OpenClash 首页点击「关闭 OpenClash」测试国内网站是否恢复，即可 10 秒定位是宽带本身故障还是代理规则异常。',
      },
    ],
    faqs: [
      { question: 'OpenWrt 软路由选 OpenClash 还是 HomeProxy？', answer: 'OpenClash 生态成熟、可视化策略组丰富；HomeProxy 基于 Sing-box 内核，内存占用极低，适合小内存硬路由或追求极简的用户。' },
      { question: '为什么导入 VLESS 机场订阅后 OpenClash 启动报错？', answer: '通常是未切换至 Meta (Mihomo) 内核导致，请在插件设置中更新并启用 Meta 内核。' },
      { question: '旁路由设置后国内微信图片加载很慢怎么办？', answer: '请关闭旁路由的 IPv6 广播或在 OpenClash 中正确配置国内直连 DNS，避免国内域名被错误解析到海外节点。' },
      { question: '家庭软路由大概需要买多大流量的机场？', answer: '普通 2–3 人家庭每月约消耗 150GB–300GB；若高频观看 4K 流媒体或下载游戏，建议选择 500GB–1TB 以上档位。' },
      { question: '软路由挂机场会被服务商判定为多设备封号吗？', answer: '本站收录的 15 家服务商均明确支持「不限制设备数」，家庭软路由正常使用完全合规。' },
      { question: '硬路由刷 OpenWrt 性能不够跑千兆怎么办？', answer: '普通 ARM 硬路由加解密上限约 100–300Mbps，若需跑满 500M–1000M 专线带宽，建议使用 N100/J4125 x86 软路由或 NanoPi R5S。' },
    ],
  },
  {
    slug: 'appletv-tvos-streaming-guide',
    osName: 'Apple TV / tvOS',
    title: '2027 Apple TV (tvOS) 4K 影音代理指南：Shadowrocket / Stash 原生配置与流媒体解锁教程',
    seoTitle: '2027 Apple TV (tvOS) 机场配置教程 — 4K Netflix/Disney+ 解锁指南',
    seoDescription: '2027年Apple TV 4K(tvOS 17/18+)原生代理配置全教程，涵盖tvOS版Shadowrocket、Stash与Sing-box官方下载链接、iPhone扫码同步订阅、港台日美4K流媒体解锁与双线容灾。',
    category: '大屏影音',
    readTime: '9 分钟',
    summary: '无需折腾软路由！利用 tvOS 原生 VPN 能力，3 分钟在 Apple TV 4K 上配置 Shadowrocket 或 Stash，畅享 Netflix、Disney+、YouTube 4K HDR 与 Apple TV+ 杜比视界影音。',
    updatedAt: '2026-12-09',
    keywords: ['Apple TV', 'tvOS', 'Netflix 4K', 'Disney+', 'Shadowrocket tvOS'],
    downloads: [
      {
        name: 'Shadowrocket (支持 tvOS) 官方 App Store',
        platform: 'tvOS 17+ / iOS / iPadOS',
        url: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
        note: 'iPhone 已购同账号在 Apple TV 免费直接下载',
      },
      {
        name: 'Stash for tvOS 官方 App Store',
        platform: 'tvOS 17+ / iOS / macOS',
        url: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
        note: '支持 iCloud 自动同步 iPhone/Mac 规则与节点',
      },
      {
        name: 'Sing-box tvOS 官方 App Store',
        platform: 'tvOS 17+ / iOS',
        url: 'https://apps.apple.com/us/app/sing-box-vt/id6673731168',
        note: '免费开源，支持扫码快速导入配置',
      },
    ],
    steps: [
      {
        heading: '一、tvOS 原生代理时代：告别旁路由也能看 4K 影音',
        body: '从 tvOS 17 开始，苹果正式向 Apple TV 开放了系统级 VPN 扩展接口。这意味着你不再需要专门购买软路由或修改网关，只需在 Apple TV 4K 上直接安装 Shadowrocket、Stash 或 Sing-box，就能像在 iPhone 上一样原生连接 IEPL / IPLC 专线节点，同时保持客厅其他设备网络完全不受影响。',
      },
      {
        heading: '二、在 Apple TV App Store 安装原生客户端',
        body: '在 Apple TV「设置 → 用户和账户」中登录你已购买过 Shadowrocket 或 Stash 的美区/港区 Apple ID，打开电视上的 App Store 即可在「已购项目」中直接免费下载 tvOS 版本。如果你尚未购买任何付费客户端，也可以直接搜索下载免费开源的 Sing-box tvOS 版。',
      },
      {
        heading: '三、iPhone 局域网扫码 3 秒同步订阅与节点',
        body: '用电视遥控器手动输入几十位字符的机场订阅链接非常痛苦。Shadowrocket tvOS 版支持极简扫码同步：确保 iPhone 与 Apple TV 连接在同一个 Wi-Fi 局域网下，打开电视端 Shadowrocket 显示二维码，再用手机端小火箭右上角扫一扫，即可把手机上已经配置好的神行加速、大佬云、极连云或光速云订阅及分流规则 3 秒无损推送到电视上。使用 Stash 的用户更是只需开启 iCloud 同步即可自动拉取。',
      },
      {
        heading: '四、4K Dolby Vision 带宽要求与节点区域挑选技巧',
        body: 'Netflix 与 Disney+ 的 4K HDR 杜比视界视频流平均码率在 25–40Mbps，高峰突发码率可达 60Mbps 以上。普通中转机场在晚高峰极易出现画质降级至 720P 或频繁转圈，因此客厅大屏强烈建议选择 IEPL 或全 IPLC 专线（如极连云 2.5Gbps 专线、神行加速、光速云、飞V）。选区方面，香港与台湾节点兼顾简体/繁体中文字幕与极低物理延迟，是日常追剧首选；观看美区独占剧集或 HBO Max 时再切换至美国原生节点。',
      },
      {
        heading: '五、搭配 Infuse / Emby 与国内影音 App 的分流设置',
        body: '很多 Apple TV 用户同时使用 Infuse 挂载本地 NAS 或阿里云盘/115 网盘，以及安装 Bilibili、爱奇艺等国内应用。请务必将电视端代理模式设为「规则分流（Config/Rule）」，确保局域网 NAS IP（如 `192.168.x.x`）与国内网盘域名走直连，避免局域网播放 4K 原盘电影时流量绕行代理导致卡顿。',
      },
      {
        heading: '六、流媒体风控提示、账号地区匹配与双线容灾',
        body: '如果打开 Netflix 提示“您似乎正在使用代理工具”或仅显示自制剧，说明当前出口 IP 被识别为非原生数据中心 IP，在电视端遥控切换至服务商标注“原生 / 流媒体”的香港、台湾或日本节点即可解决。同时，为防止周末黄金档主力线路临时维护扫兴，建议在 Apple TV 上额外导入一条环球梯 ¥39 永久备用包或光速云 ¥147 永久 C 套餐，遇到波动 5 秒切线继续观影。',
      },
    ],
    faqs: [
      { question: '旧款 Apple TV HD 或一代 4K 支持原生小火箭吗？', answer: '只要系统能升级至 tvOS 17 及以上版本（包括 Apple TV HD 及所有代际 Apple TV 4K）均支持原生 VPN 客户端。' },
      { question: 'Apple TV 挂代理看 4K 视频一个小时耗多少流量？', answer: 'YouTube 4K 约 8–10GB/小时，Netflix 4K HDR 约 7GB/小时，建议重度观影用户选择 300GB 以上月付套餐。' },
      { question: '为什么 Disney+ 打开一直转圈进不去？', answer: 'Disney+ 对非原生 IP 封锁较严，请切换至支持 Disney+ 原生解锁的香港、新加坡或美国专线节点，并确认 Apple ID 地区与所选节点匹配。' },
      { question: 'Apple TV 开启代理后，电视待机休眠会断连吗？', answer: 'tvOS 休眠时会暂停部分网络活动，唤醒后客户端通常会自动重连；如偶发断连，进入 App 重新点击连接即可。' },
      { question: '用 iPhone 同步配置到 Apple TV 后，手机需要一直开着吗？', answer: '不需要。配置同步完成后，Apple TV 会独立运行代理隧道，手机关机或带出门都不影响电视观看。' },
      { question: '客厅 Apple TV 和家里软路由需要同时开代理吗？', answer: '不需要重复代理。如果家里已经部署了 OpenWrt 全屋透明代理，Apple TV 上无需再开客户端，以免二次转发增加延迟。' },
    ],
  },
];

export function getGuidesByCategory(category: GuideCategory): GuideMeta[] {
  return GUIDES.filter((g) => g.category === category);
}

export function getGuideBySlug(category: GuideCategory, slug: string): GuideMeta | undefined {
  return GUIDES.find((g) => g.category === category && g.slug === slug);
}

export function getProvidersForGuide(guide: GuideMeta): Provider[] {
  const [kind, value] = guide.filterKey.split(':');

  if (kind === 'device') {
    return PROVIDERS.filter((p) => p.deviceTags.includes(value as DeviceTag)).sort(
      (a, b) => a.rank - b.rank
    );
  }

  if (kind === 'plan') {
    return PROVIDERS.filter((p) => p.planTags.includes(value as PlanTag)).sort(
      (a, b) => a.rank - b.rank
    );
  }

  switch (value) {
    case 'benchmark':
      return PROVIDERS.filter((p) => p.rank <= 8).sort((a, b) => a.rank - b.rank);
    case 'netflix-4k':
      return PROVIDERS.filter((p) =>
        p.streamingUnlock.some((s) => s.toLowerCase().includes('netflix'))
      ).sort((a, b) => a.rank - b.rank);
    case 'gaming-low-latency':
      return PROVIDERS.filter((p) => p.avgLatencyMs <= 28).sort(
        (a, b) => a.avgLatencyMs - b.avgLatencyMs
      );
    case 'remote-work':
      return PROVIDERS.filter(
        (p) => p.planTags.includes('iepl-iplc') && p.deviceTags.includes('desktop')
      ).sort((a, b) => a.rank - b.rank);
    case 'academic-research':
      return PROVIDERS.filter((p) => p.planTags.includes('annual-under-100')).sort(
        (a, b) => a.annualMonthlyAvg - b.annualMonthlyAvg
      );
    case 'backup-nodes':
      return PROVIDERS.filter((p) => p.planTags.includes('no-expiry')).sort(
        (a, b) => a.rank - b.rank
      );
    default:
      return [...PROVIDERS].sort((a, b) => a.rank - b.rank);
  }
}
