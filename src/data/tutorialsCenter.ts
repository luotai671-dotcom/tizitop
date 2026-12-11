export interface PlatformNavItem {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  description: string;
  icon: string;
}

export interface ClientItem {
  slug: string;
  name: string;
  platform: 'windows' | 'macos' | 'ios' | 'android' | 'linux';
  platformLabel: string;
  categoryTags: string[];
  protocols: string[];
  maintenanceStatus: string;
  maintenanceTone: 'active' | 'caution' | 'check';
  pricingModel: string;
  storeStatus: string;
  downloadSource: string;
  summary: string;
  features: string[];
  suitableFor: string;
  installSteps: string[];
  subscriptionSteps: string[];
  configTips: string[];
  troubleshooting: { issue: string; solution: string }[];
  faqs: { question: string; answer: string }[];
  relatedHrefs: { label: string; href: string }[];
}

export interface PlatformChannel {
  slug: 'windows' | 'macos' | 'ios' | 'android' | 'linux' | 'clash' | 'shadowrocket' | 'troubleshooting' | 'advanced';
  title: string;
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  badge: string;
  targetUsers: string[];
  featureHighlights: { title: string; detail: string }[];
  clientSlugs: string[];
  installGuide: { title: string; summary: string; steps: string[] };
  configGuide: { title: string; summary: string; steps: string[] };
  subscriptionGuide: { title: string; summary: string; steps: string[] };
  troubleshootingSteps: { symptom: string; check: string }[];
  faqs: { question: string; answer: string }[];
  relatedLinks: { title: string; href: string; tag: string }[];
}

export interface AiToolItem {
  slug: string;
  name: string;
  vendor: string;
  category: string;
  officialUrl: string;
  officialStatus: string;
  summary: string;
  coreFeatures: string[];
  signupAndLogin: string[];
  windowsUsage: string[];
  iosUsage: string[];
  androidUsage: string[];
  browserUsage: string[];
  networkDiagnostics: { symptom: string; causeAndFix: string }[];
  supportedRegionsAndLimits: string[];
  securityAndPrivacy: string[];
  faqs: { question: string; answer: string }[];
}

export interface TutorialPortalEntry {
  title: string;
  href: string;
  category: 'hot' | 'latest' | 'beginner' | 'advanced' | 'troubleshooting';
  platform: string;
  summary: string;
  badge: string;
}

export const PLATFORM_SWITCHER_NAV: PlatformNavItem[] = [
  {
    id: 'windows',
    label: 'Windows',
    shortLabel: 'Windows',
    href: '/tutorials/windows/',
    description: 'Clash Verge Rev、v2rayN、Mihomo Party、sing-box 与 NekoRay 选型及配置',
    icon: 'globe',
  },
  {
    id: 'macos',
    label: 'macOS',
    shortLabel: 'macOS',
    href: '/tutorials/macos/',
    description: 'Apple Silicon 与 Intel Mac 桌面端代理配置、TUN 模式与系统代理说明',
    icon: 'cpu',
  },
  {
    id: 'ios',
    label: 'iOS',
    shortLabel: 'iOS',
    href: '/tutorials/ios/',
    description: 'Shadowrocket、Stash、Surge、Quantumult X 商店获取与规则配置',
    icon: 'smartphone',
  },
  {
    id: 'android',
    label: 'Android',
    shortLabel: 'Android',
    href: '/tutorials/android/',
    description: 'Clash Meta / Mihomo、v2rayNG、sing-box 与 NekoBox 安装与分流',
    icon: 'smartphone',
  },
  {
    id: 'linux',
    label: 'Linux',
    shortLabel: 'Linux',
    href: '/tutorials/linux/',
    description: 'sing-box、Mihomo 二进制部署、systemd 守护进程与终端代理配置',
    icon: 'terminal',
  },
  {
    id: 'ai-tools',
    label: 'AI工具',
    shortLabel: 'AI工具',
    href: '/tutorials/ai-tools/',
    description: 'ChatGPT、Claude、Gemini、Cursor 等 12 款 AI 工具合规网络配置与排错',
    icon: 'activity',
  },
  {
    id: 'clash',
    label: 'Clash专题',
    shortLabel: 'Clash专题',
    href: '/tutorials/clash/',
    description: 'Mihomo 内核演进、YAML 配置结构、规则分流与 Clash 系列客户端汇总',
    icon: 'network',
  },
  {
    id: 'troubleshooting',
    label: '网络排错',
    shortLabel: '网络排错',
    href: '/tutorials/troubleshooting/',
    description: 'DNS 泄漏、TUN 冲突、时间同步偏差、订阅拉取失败与延迟丢包排查',
    icon: 'help-circle',
  },
];

export const ALL_TEN_CHANNELS: PlatformNavItem[] = [
  ...PLATFORM_SWITCHER_NAV,
  {
    id: 'shadowrocket',
    label: 'Shadowrocket小火箭',
    shortLabel: '小火箭专题',
    href: '/tutorials/shadowrocket/',
    description: 'iOS 小火箭订阅导入、本地分流规则、DNS 与连通性测试全指南',
    icon: 'compass',
  },
  {
    id: 'advanced',
    label: '进阶配置与使用',
    shortLabel: '进阶配置',
    href: '/tutorials/advanced/',
    description: 'TUN 虚拟网卡、自定义分流规则、链式代理与多设备协同管理',
    icon: 'shield-check',
  },
];

export const CLIENTS: ClientItem[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platform: 'windows',
    platformLabel: 'Windows',
    categoryTags: ['新手推荐', 'Clash专题', '开源免费'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: '未上架 Microsoft Store，仅通过 GitHub Releases 官方仓库发布',
    downloadSource: 'GitHub Releases (clash-verge-rev/clash-verge-rev)',
    summary: '基于 Tauri 与 Mihomo (Clash Meta) 内核的现代跨平台桌面客户端，界面清晰、内存占用低，支持 VLESS Reality 与 TUN 模式。',
    features: [
      '内置 Mihomo 内核，支持 VLESS、Trojan、Hysteria2 等主流新协议',
      '支持系统代理一键开关与 TUN 虚拟网卡全局接管',
      '支持订阅定时更新、规则覆写 (Script / Merge) 与本地延迟测试',
    ],
    suitableFor: '需要稳定桌面图形界面、希望一键导入订阅并兼顾规则微调的 Windows 日常用户。',
    installSteps: [
      '确认系统为 Windows 10/11 64 位（x64 或 ARM64），从官方 GitHub Releases 下载对应安装包。',
      '运行安装程序并完成安装，首次启动建议保持默认内核配置。',
      '如需开启 TUN 模式，请以管理员权限启动或安装内置服务模式 (Service Mode)。',
    ],
    subscriptionSteps: [
      '登录已购服务商面板，复制 Clash / Mihomo 通用订阅链接。',
      '在 Clash Verge Rev 左侧进入「订阅 (Profiles)」，粘贴链接并点击「导入」。',
      '导入成功后点击该配置文件使其激活，再于「代理 (Proxies)」页选择合适节点。',
    ],
    configTips: [
      '仅启用「系统代理」即可满足浏览器与多数桌面应用需求；游戏或终端工具不走系统代理时再开启 TUN 模式。',
      '若同时开启浏览器代理扩展，请停用扩展以避免端口冲突。',
    ],
    troubleshooting: [
      { issue: '导入订阅提示超时或格式错误', solution: '检查是否复制了纯 V2Ray 格式链接而非 Clash YAML 格式，或尝试在浏览器确认订阅地址可访问。' },
      { issue: '开启 TUN 后无法上网', solution: '确认已安装并启动 Service Mode 服务，检查是否存在第三方安全软件拦截虚拟网卡驱动。' },
    ],
    faqs: [
      { question: 'Clash Verge Rev 和原版 Clash Verge 有什么区别？', answer: '原版 Clash Verge 已归档停止更新，Clash Verge Rev 是社区接手并持续维护的活跃分支，内核与安全补丁均保持更新。' },
      { question: '在 Microsoft Store 能下载到吗？', answer: '目前未上架 Microsoft Store，请认准 GitHub 官方仓库发布页并核对文件校验值，避免第三方打包程序。' },
    ],
    relatedHrefs: [
      { label: 'Windows 客户端教程专题', href: '/tutorials/windows/' },
      { label: 'Clash 专题与内核说明', href: '/tutorials/clash/' },
      { label: '网络排错指南', href: '/tutorials/troubleshooting/' },
    ],
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    platform: 'windows',
    platformLabel: 'Windows',
    categoryTags: ['多内核', '轻量工具', '开源免费'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: '未上架 Microsoft Store，通过 GitHub Releases 官方仓库发布',
    downloadSource: 'GitHub Releases (2dust/v2rayN)',
    summary: '老牌 Windows 开源多内核客户端，支持 Xray-core、sing-box 与 Mihomo 内核切换，适合对协议兼容性与真连接测速有较高要求的用户。',
    features: [
      '支持 Xray-core 与 sing-box 双核心调度，完整兼容 VLESS + Reality / Vision',
      '提供真连接延迟测试与节点批量测速过滤',
      '支持自定义路由规则、分应用代理与自动配置系统代理',
    ],
    suitableFor: '熟悉基础网络参数、使用 VLESS/Xray 节点或需要灵活切换内核的 Windows 进阶与开发用户。',
    installSteps: [
      '从 GitHub Releases 下载带有完整内核的发行压缩包（如 v2rayN-windows-64-SelfContained.zip）。',
      '解压至非系统保护目录（如 D:\\Tools\\v2rayN），避免放在需要管理员权限的 Program Files 中。',
      '双击 v2rayN.exe 启动，任务栏右下角出现托盘图标即运行成功。',
    ],
    subscriptionSteps: [
      '在菜单栏选择「订阅分组 -> 订阅分组设置」，点击「添加」。',
      '填入备注名称与服务商提供的订阅 URL，保存后关闭窗口。',
      '点击「订阅分组 -> 更新全部订阅（不通过代理或通过代理）」，即可拉取节点列表。',
    ],
    configTips: [
      '底部状态栏「系统代理」选择「自动配置系统代理」，「路由」选择「绕过大陆」即可完成常规分流。',
      '若使用系统级终端（如 Git、Python pip），建议开启底部「Tun 模式」或配置本地 HTTP 端口。',
    ],
    troubleshooting: [
      { issue: '节点显示超时 (-1)', solution: '先核对 Windows 系统时间是否与互联网时间同步（偏差超过 90 秒会导致 VLESS/TLS 握手失败）。' },
      { issue: '双击无反应或提示缺少运行库', solution: '请下载包含 .NET 运行时的 SelfContained 版本，或安装微软官方 .NET 8 Desktop Runtime。' },
    ],
    faqs: [
      { question: 'v2rayN 可以直接导入 Clash 订阅吗？', answer: '建议优先使用通用订阅或 Base64 订阅链接；新版 v2rayN 配合 sing-box / mihomo 内核亦可解析部分多格式配置。' },
      { question: '为什么有时开启了还是打不开网页？', answer: '请检查底部「系统代理」是否处于红色「清除」状态，以及浏览器是否安装了其他代理插件抢占控制权。' },
    ],
    relatedHrefs: [
      { label: 'Windows 客户端教程专题', href: '/tutorials/windows/' },
      { label: '网络故障排查教程', href: '/tutorials/troubleshooting/' },
      { label: '进阶配置与 TUN 模式', href: '/tutorials/advanced/' },
    ],
  },
  {
    slug: 'mihomo-party',
    name: 'Mihomo Party',
    platform: 'windows',
    platformLabel: 'Windows',
    categoryTags: ['新手推荐', 'Clash专题', '开源免费'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: '未上架 Microsoft Store，通过 GitHub Releases 官方仓库发布',
    downloadSource: 'GitHub Releases (mihomo-party-org/mihomo-party)',
    summary: '围绕 Mihomo 内核设计的现代开源客户端，提供开箱即用的覆写模板、直观的流量连接监控与完善的虚拟网卡管理。',
    features: [
      '原生适配 Mihomo 内核全部新特性与内置 GeoIP/GeoSite 数据库',
      '内置常用分流覆写模板与自定义 DNS 配置面板',
      '支持流量监控、连接实时查看与多配置文件快速切换',
    ],
    suitableFor: '希望获得比传统客户端更简洁的覆写管理与可视化连接日志的 Windows 用户。',
    installSteps: [
      '前往官方 GitHub Releases 页面下载 Windows 安装包（setup.exe 或便携版）。',
      '按向导完成安装并允许防火墙放行本地回环通信。',
    ],
    subscriptionSteps: [
      '在「订阅管理」页签粘贴服务商提供的 Clash 订阅链接并点击导入。',
      '在「代理」面板按延迟测试结果选择低延迟节点。',
    ],
    configTips: [
      '启用「虚拟网卡 (TUN)」前，先在设置中确认内核授权状态正常。',
    ],
    troubleshooting: [
      { issue: '本地端口被占用', solution: '在「设置 -> Mihomo 设置」中修改混合端口（如从 7890 改为 7897），避免与其他代理软件冲突。' },
    ],
    faqs: [
      { question: 'Mihomo Party 和 Clash Verge Rev 如何二选一？', answer: '两者均基于同一 Mihomo 内核，代理能力一致；可根据界面交互习惯和各自覆写脚本生态自由选择。' },
    ],
    relatedHrefs: [
      { label: 'Windows 客户端教程专题', href: '/tutorials/windows/' },
      { label: 'Clash 专题教程', href: '/tutorials/clash/' },
    ],
  },
  {
    slug: 'sing-box-windows',
    name: 'sing-box (Windows)',
    platform: 'windows',
    platformLabel: 'Windows',
    categoryTags: ['通用内核', '进阶配置', '开源免费'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'WireGuard'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: '未上架 Microsoft Store，通过 GitHub Releases 发布二进制与命令行工具',
    downloadSource: 'GitHub Releases (SagerNet/sing-box)',
    summary: '新一代通用代理平台内核，具备极高的协议整合度与低内存开销，在 Windows 上常作为核心引擎或命令行服务运行。',
    features: [
      '统一 JSON 配置体系，单内核支持几乎全部现代传输协议与规则集 (rule-set)',
      '支持高性能 TUN 栈与精细化 DNS 路由',
      '可搭配图形外壳（如 v2rayN、NekoBox 等）或直接以 Windows 服务运行',
    ],
    suitableFor: '熟悉 JSON 配置、需要多端统一配置标准或搭建轻量后台服务的技术向用户。',
    installSteps: [
      '从 SagerNet/sing-box 官方 GitHub Releases 下载 windows-amd64 压缩包。',
      '解压出 sing-box.exe，配合有效 config.json 使用命令行 `sing-box run -c config.json` 启动。',
    ],
    subscriptionSteps: [
      'sing-box 原生核心仅读取标准 JSON 配置，不直接拉取 Clash YAML 订阅。',
      '日常用户建议通过支持 sing-box 内核的图形客户端（如 v2rayN）导入服务商订阅，由图形端自动完成格式转换。',
    ],
    configTips: [
      '上线前先执行 `sing-box check -c config.json` 校验语法与规则集路径。',
    ],
    troubleshooting: [
      { issue: '启动报错 config parse error', solution: 'sing-box 版本升级会调整部分弃用字段，请参照对应版本的官方文档检查 JSON 字段结构。' },
    ],
    faqs: [
      { question: '新手适合直接用原版 sing-box 命令行吗？', answer: '新手建议优先使用 Clash Verge Rev 或 v2rayN 等图形端，待熟悉订阅和规则后再接触原生 sing-box JSON 配置。' },
    ],
    relatedHrefs: [
      { label: 'Windows 客户端教程专题', href: '/tutorials/windows/' },
      { label: '进阶配置与使用教程', href: '/tutorials/advanced/' },
    ],
  },
  {
    slug: 'nekoray',
    name: 'NekoRay',
    platform: 'windows',
    platformLabel: 'Windows',
    categoryTags: ['状态核验', '多协议', '开源'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    maintenanceStatus: '原上游已归档停更，需核验社区维护分支来源',
    maintenanceTone: 'caution',
    pricingModel: '开源免费（GPL-3.0）',
    storeStatus: '未上架 Microsoft Store；原仓库 MatsuriDayo/nekoray 已归档',
    downloadSource: '原上游仓库已归档，如需使用请自行核验活跃社区分支仓库签名与发布说明',
    summary: '曾广受欢迎的 Qt 跨平台多内核代理客户端，支持 sing-box 内核；因原上游项目已停止维护，目前新用户更推荐优先选用持续维护的 Clash Verge Rev 或 v2rayN。',
    features: [
      '基于 Qt 的轻量化单文件夹便携式架构',
      '支持多种链接与订阅批量导入',
      '注意：使用前必须确认所下载分支的安全维护状态与内核版本',
    ],
    suitableFor: '仅推荐给有明确迁移需求或能够自行验证社区 Fork 安全性的老用户。',
    installSteps: [
      '切勿从非官方第三方下载站获取可执行文件，以免遭遇捆绑篡改程序。',
      '对于新装机用户，建议直接改用持续活跃更新的 Clash Verge Rev 或 v2rayN。',
    ],
    subscriptionSteps: [
      '在「首选项 -> 分组」中添加通用订阅链接并更新。',
    ],
    configTips: [
      '若发现内置内核版本过旧导致 VLESS 新特性无法连接，请及时迁移至仍在积极维护的客户端。',
    ],
    troubleshooting: [
      { issue: '部分新节点协议无法导入或报错', solution: '由于上游停更导致内核未同步最新协议规范，建议更换为支持最新 Mihomo / sing-box 内核的客户端。' },
    ],
    faqs: [
      { question: 'NekoRay 还能继续安全使用吗？', answer: '由于原上游项目已归档不再接收安全更新，长期使用存在内核兼容性与安全补丁滞后风险，新用户建议选择 Clash Verge Rev 或 v2rayN。' },
    ],
    relatedHrefs: [
      { label: 'Windows 客户端教程专题', href: '/tutorials/windows/' },
      { label: 'v2rayN 使用指南', href: '/tutorials/clients/v2rayn/' },
    ],
  },
  {
    slug: 'clash-verge-rev-macos',
    name: 'Clash Verge Rev (macOS)',
    platform: 'macos',
    platformLabel: 'macOS',
    categoryTags: ['Apple Silicon', '开源免费', 'Clash专题'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: '未上架 Mac App Store，通过 GitHub Releases 下载 .dmg 安装包',
    downloadSource: 'GitHub Releases (clash-verge-rev/clash-verge-rev)',
    summary: '原生支持 Apple Silicon (M 系列) 与 Intel Mac 的开源桌面代理端，支持一键开启系统代理与 macOS 授权 TUN 模式。',
    features: [
      '提供 aarch64 (Apple Silicon) 与 x64 (Intel) 原生安装包',
      '支持 macOS 菜单栏快速切换代理节点与出站模式',
      '支持 TUN 模式接管终端、Docker 与不支持系统代理的应用流量',
    ],
    suitableFor: '希望免费、开源且与 Windows 端保持一致操作体验的 macOS 用户。',
    installSteps: [
      '查看「关于本机」确认芯片架构（Apple 芯片选 aarch64，Intel 选 x64），从 GitHub Releases 下载对应 .dmg。',
      '将应用拖入「应用程序」文件夹；若系统提示无法验证开发者，请在「系统设置 -> 隐私与安全性」中核验来源后放行。',
    ],
    subscriptionSteps: [
      '复制服务商提供的 Clash 订阅地址，在「订阅」界面导入并激活。',
      '在状态栏点击图标启用「系统代理」。',
    ],
    configTips: [
      'Mac 终端默认不读取系统代理，开启 TUN 模式或在 `~/.zshrc` 中设置 `http_proxy` 环境变量即可解决。',
    ],
    troubleshooting: [
      { issue: '提示文件已损坏无法打开', solution: '请核验下载来源为官方 GitHub Releases 且校验值无误；部分未公证开源应用需在隐私与安全性设置中确认允许运行。' },
    ],
    faqs: [
      { question: 'Apple M 系列芯片需要安装 Rosetta 2 吗？', answer: '不需要，下载 aarch64 原生版本即可直接运行在 Apple Silicon 上。' },
    ],
    relatedHrefs: [
      { label: 'macOS 客户端教程专题', href: '/tutorials/macos/' },
      { label: 'Clash 专题教程', href: '/tutorials/clash/' },
    ],
  },
  {
    slug: 'mihomo-party-macos',
    name: 'Mihomo Party (macOS)',
    platform: 'macos',
    platformLabel: 'macOS',
    categoryTags: ['Apple Silicon', '开源免费', 'Clash专题'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: '未上架 Mac App Store，通过 GitHub Releases 发布',
    downloadSource: 'GitHub Releases (mihomo-party-org/mihomo-party)',
    summary: '提供原生 macOS 界面与内置覆写能力的 Mihomo 客户端，适合多订阅管理与可视化连接排查。',
    features: [
      '内置丰富 Mihomo 覆写模板与 DNS 管理界面',
      '支持 Apple Silicon 与 Intel 架构',
      '提供清晰的实时连接日志与分流命中查看',
    ],
    suitableFor: '偏好现代 UI 设计与频繁查看分流命中状态的 macOS 用户。',
    installSteps: [
      '从官方 GitHub Releases 下载对应架构的 `.dmg` 或 `.pkg` 安装包并拖入应用程序目录。',
    ],
    subscriptionSteps: [
      '进入订阅管理页面粘贴 Clash 订阅链接并刷新节点列表。',
    ],
    configTips: [
      '可在设置中一键安装辅助服务以启用免密 TUN 切换。',
    ],
    troubleshooting: [
      { issue: '系统代理关闭后网页依然断网', solution: '检查 macOS「网络 -> 代理」设置是否残留旧的 127.0.0.1 代理记录，手动取消勾选即可恢复。' },
    ],
    faqs: [
      { question: '支持在多台 Mac 间同步配置吗？', answer: '支持通过配置导出或内置 WebDAV 备份功能进行同步。' },
    ],
    relatedHrefs: [
      { label: 'macOS 客户端教程专题', href: '/tutorials/macos/' },
      { label: '网络排错教程', href: '/tutorials/troubleshooting/' },
    ],
  },
  {
    slug: 'stash-macos',
    name: 'Stash (macOS)',
    platform: 'macos',
    platformLabel: 'macOS',
    categoryTags: ['商业付费', 'Clash兼容', 'Apple生态'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'WireGuard'],
    maintenanceStatus: '持续维护（商业软件活跃更新）',
    maintenanceTone: 'active',
    pricingModel: '商业付费（具体售价以 Mac App Store / 官网实时标价为准）',
    storeStatus: '已上架 Mac App Store（及官方网站提供通用版，商店上架状态以 Apple 地区商店为准）',
    downloadSource: 'Mac App Store / Stash 官方文档页面',
    summary: '专为 Apple 生态设计的原生 Swift 客户端，全面兼容 Clash 配置文件格式，支持 iCloud 多端规则同步。',
    features: [
      '原生 macOS 性能表现，内存占用与耗电控制优秀',
      '完整支持 Clash YAML 订阅与 Stash 独有覆写 (Override) 机制',
      '支持与 iPhone / iPad 端 Stash 通过 iCloud 同步配置',
    ],
    suitableFor: '同时使用 iPhone 与 Mac、追求原生苹果系统集成度且愿意为正版软件付费的用户。',
    installSteps: [
      '在非中国大陆区 Mac App Store 搜索「Stash」或通过官方渠道获取安装包完成安装。',
    ],
    subscriptionSteps: [
      '打开 Stash 配置文件管理界面，粘贴支持 Clash/Stash 格式的订阅链接下载配置。',
    ],
    configTips: [
      '可通过覆写 (Override) 功能在不修改原机场订阅的前提下自定义 DNS 与分流规则。',
    ],
    troubleshooting: [
      { issue: 'iCloud 同步配置未生效', solution: '确认 Mac 与 iOS 登录了同一 Apple ID 且系统设置中已开启 Stash 的 iCloud Drive 权限。' },
    ],
    faqs: [
      { question: '买了 iOS 版 Stash 后 macOS 版需要单独购买吗？', answer: 'Stash 为独立平台或组合授权方案，具体授权方式请以购买时页面及 App Store 说明为准。' },
    ],
    relatedHrefs: [
      { label: 'macOS 客户端教程专题', href: '/tutorials/macos/' },
      { label: 'iOS Stash 客户端', href: '/tutorials/clients/stash-ios/' },
    ],
  },
  {
    slug: 'sing-box-macos',
    name: 'sing-box (macOS)',
    platform: 'macos',
    platformLabel: 'macOS',
    categoryTags: ['Apple生态', '开源免费', '通用内核'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（App Store 官方端 SFM 免费提供）',
    storeStatus: '官方客户端 sing-box (SFM) 已上架部分地区 Mac App Store，亦支持 Homebrew 安装',
    downloadSource: 'Mac App Store (SFM) / Homebrew / GitHub Releases (SagerNet/sing-box)',
    summary: '提供原生 Swift 图形外壳 (SFM) 与命令行双形态的开源方案，适合注重纯正开源生态与全苹果设备配置统一的进阶用户。',
    features: [
      'SFM 原生基于 Apple NetworkExtension 框架，稳定性高',
      '支持 iCloud 同步 JSON 配置文件至 iOS (SFI) 与 tvOS (SFT)',
      '可通过 Homebrew (`brew install sing-box`) 快速部署命令行服务',
    ],
    suitableFor: '熟悉 sing-box JSON 配置或由服务商直接提供 sing-box 专用订阅链接的 macOS 用户。',
    installSteps: [
      '通过官方支持的 App Store 搜索 sing-box (SFM) 安装，或使用 Homebrew 安装命令行版。',
    ],
    subscriptionSteps: [
      '在 SFM 中选择「Profiles -> New Profile」，类型选择 Remote，填入服务商提供的 sing-box 订阅 URL。',
    ],
    configTips: [
      '确保远端订阅返回的是标准 sing-box JSON 而非 Clash YAML，否则解析会失败。',
    ],
    troubleshooting: [
      { issue: '导入订阅提示格式不支持', solution: '确认服务商订阅是否支持 sing-box 格式，或使用支持多格式的客户端（如 Clash Verge Rev）。' },
    ],
    faqs: [
      { question: 'sing-box 在 macOS 上需要付费吗？', answer: '不需要，sing-box 及官方苹果端 SFM 均为开源免费软件。' },
    ],
    relatedHrefs: [
      { label: 'macOS 客户端教程专题', href: '/tutorials/macos/' },
      { label: 'Linux sing-box 部署', href: '/tutorials/clients/sing-box-linux/' },
    ],
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    platform: 'ios',
    platformLabel: 'iOS',
    categoryTags: ['新手推荐', '买断付费', '小火箭专题'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'WireGuard'],
    maintenanceStatus: '持续维护（长期高频迭代）',
    maintenanceTone: 'active',
    pricingModel: '一次性买断付费（通常约 2.99 美元，以 App Store 实时价格为准）',
    storeStatus: '仅限非中国大陆区 Apple App Store 购买下载',
    downloadSource: 'Apple App Store（外区 Apple ID，认准开发者 Shadow Launch Technology Limited）',
    summary: 'iOS 生态普及率最高的老牌网络工具客户端，支持几乎所有主流代理协议，兼顾新手扫码导入与进阶本地规则分流。',
    features: [
      '支持 VLESS (Reality/Vision)、VMess、Trojan、Hysteria2 等全协议',
      '支持一键导入订阅链接、二维码扫描及本地规则模块配置',
      '内置延迟测试、连通性检测与流量统计功能',
    ],
    suitableFor: '绝大多数 iPhone / iPad 用户，尤其是首次在 iOS 设备上配置代理服务的新手。',
    installSteps: [
      '准备一个有效的非中国大陆区 Apple ID（如美区、港区），在 App Store 切换账号登录。',
      '搜索「Shadowrocket」并核对开发者名称后完成付费下载，切勿使用来源不明的共享账号登录系统 iCloud。',
    ],
    subscriptionSteps: [
      '复制服务商提供的通用订阅链接，打开 Shadowrocket 后点击右上角「+」号。',
      '类型选择「Subscribe」，在 URL 栏粘贴订阅链接并点击右上角「完成」。',
      '等待节点列表拉取完毕，点击「连通性测试」选择延迟较低的节点并开启顶部连接开关。',
    ],
    configTips: [
      '全局路由建议设为「配置」，并启用可靠的内置或社区规则配置，避免国内网站绕行海外节点。',
      '可在设置 -> 订阅中开启「打开时更新」或自动更新，及时同步节点变动。',
    ],
    troubleshooting: [
      { issue: '开启开关后提示未配置或无网络', solution: '首次开启需在系统弹窗中点击「允许」添加 VPN 配置并输入锁屏密码；若仍无网络请重新测试节点连通性。' },
      { issue: '无法更新订阅节点', solution: '尝试在开启一个可用节点的状态下更新订阅，或检查订阅地址是否已在浏览器被拦截。' },
    ],
    faqs: [
      { question: 'Shadowrocket 必须花钱买吗？有免费正版吗？', answer: 'Shadowrocket 为 App Store 付费买断软件，没有官方免费版。若需完全免费方案，可查看开源的 sing-box (SFI) 等替代方案。' },
      { question: '可以用别人共享的 Apple ID 下载吗？', answer: '为保障设备隐私安全，绝对不要在手机「系统设置 - Apple ID (iCloud)」登录陌生共享账号；如必须切换商店下载，也仅限在 App Store 商店内操作且优先使用个人注册的外区账号。' },
    ],
    relatedHrefs: [
      { label: 'Shadowrocket 小火箭专题教程', href: '/tutorials/shadowrocket/' },
      { label: 'iOS 客户端教程汇总', href: '/tutorials/ios/' },
    ],
  },
  {
    slug: 'stash-ios',
    name: 'Stash (iOS)',
    platform: 'ios',
    platformLabel: 'iOS',
    categoryTags: ['Clash兼容', '商业付费', 'Apple生态'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'WireGuard'],
    maintenanceStatus: '持续维护（商业软件活跃更新）',
    maintenanceTone: 'active',
    pricingModel: '商业付费（买断或区域商店定价，以 App Store 实时售价为准）',
    storeStatus: '仅限非中国大陆区 Apple App Store 购买下载',
    downloadSource: 'Apple App Store（外区 Apple ID）',
    summary: '全面兼容 Clash YAML 配置的 iOS 原生网络工具，适合在桌面端使用 Clash 系列、希望移动端保持完全一致分流规则的用户。',
    features: [
      '直接导入 Clash 订阅配置文件，无需格式转换',
      '支持策略组自动测速切换 (url-test / fallback)',
      '支持 iCloud 同步与详细的请求抓包及规则调试视图',
    ],
    suitableFor: '已经拥有成熟 Clash 配置文件、跨设备使用 Mac/Windows 与 iPhone 的用户。',
    installSteps: [
      '使用非中国大陆区 Apple ID 登录 App Store，搜索「Stash」并购买下载。',
    ],
    subscriptionSteps: [
      '在 Stash 首页点击当前配置文件卡片 ->「从 URL 下载」，粘贴 Clash 订阅地址并保存。',
    ],
    configTips: [
      '可在「覆写」中叠加去广告或特定服务分流规则，而不破坏机场原有的订阅更新。',
    ],
    troubleshooting: [
      { issue: '导入 V2Ray 通用链接报错', solution: 'Stash 主要读取 Clash YAML 格式配置，请在服务商面板复制「Clash 订阅」专用链接。' },
    ],
    faqs: [
      { question: 'Stash 和 Shadowrocket 哪个更适合新手？', answer: '新手如果只追求简单导入通用订阅，Shadowrocket 上手更快；如果已经习惯 Clash 策略组与 YAML 规则，Stash 会更顺手。' },
    ],
    relatedHrefs: [
      { label: 'iOS 客户端教程汇总', href: '/tutorials/ios/' },
      { label: 'Clash 专题教程', href: '/tutorials/clash/' },
    ],
  },
  {
    slug: 'surge-ios',
    name: 'Surge (iOS)',
    platform: 'ios',
    platformLabel: 'iOS',
    categoryTags: ['进阶工具', '商业订阅', '抓包调试'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'WireGuard'],
    maintenanceStatus: '持续维护（高频率专业更新）',
    maintenanceTone: 'active',
    pricingModel: '商业付费（基础免费下载，核心代理与高级功能需内购或订阅授权）',
    storeStatus: '仅限非中国大陆区 Apple App Store 下载',
    downloadSource: 'Apple App Store（Surge 5）',
    summary: '面向开发者与资深网络用户的专业级 iOS 网络调试与代理工具，提供极其精细的策略组、脚本重写、MITM 抓包与网络诊断能力。',
    features: [
      '强大的本地 HTTPS 抓包、重写与脚本引擎',
      '支持智能策略组、并发测速与低功耗后台驻留',
      '完整的请求时间线诊断与 DNS 解析追踪',
    ],
    suitableFor: '移动应用开发者、测试工程师及对分流和网络分析有极高要求的高阶用户。',
    installSteps: [
      '通过非中国大陆区 App Store 下载 Surge 5，根据需要选择授权方案。',
    ],
    subscriptionSteps: [
      '服务商需提供 Surge 专用托管配置链接，或使用配置文件中的 `[Proxy]` 节点列表导入。',
    ],
    configTips: [
      '日常使用建议开启「增强模式」前先了解其虚拟网卡机制，避免与其他企业 VPN 工具冲突。',
    ],
    troubleshooting: [
      { issue: '机场没有 Surge 专用订阅怎么办？', solution: '部分机场支持通过订阅转换生成 Surge 托管配置，但需注意只使用可信的本地或官方转换服务，切勿将订阅暴露给来历不明的在线转换站点。' },
    ],
    faqs: [
      { question: '普通日常用户有必要买 Surge 吗？', answer: '如果只是日常浏览、使用 AI 工具和流媒体，Shadowrocket 或 Stash 已完全足够；Surge 更适合需要网络抓包和深度定制的专业用户。' },
    ],
    relatedHrefs: [
      { label: 'iOS 客户端教程汇总', href: '/tutorials/ios/' },
      { label: '进阶配置与使用教程', href: '/tutorials/advanced/' },
    ],
  },
  {
    slug: 'quantumult-x',
    name: 'Quantumult X',
    platform: 'ios',
    platformLabel: 'iOS',
    categoryTags: ['买断付费', '规则分流', '状态核验'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks'],
    maintenanceStatus: '商店在架，近期更新频率与最新协议支持需按版本核验',
    maintenanceTone: 'check',
    pricingModel: '一次性买断付费（以 App Store 实时价格为准）',
    storeStatus: '仅限非中国大陆区 Apple App Store 购买下载',
    downloadSource: 'Apple App Store',
    summary: '以高度可定制的界面主题、脚本重写与分流配置著称的 iOS 客户端；选购前建议核对所需协议（如 Hysteria2 / VLESS Reality）在当前版本中的实际支持情况。',
    features: [
      '支持高度自由的策略组图标、重写脚本与定时任务',
      '完善的流量统计与分流规则匹配日志',
    ],
    suitableFor: '偏好自定义规则脚本且主要使用 Shadowsocks、Trojan、VMess 或基础 VLESS 节点的 iOS 用户。',
    installSteps: [
      '通过非中国大陆区 Apple ID 在 App Store 搜索「Quantumult X」下载安装。',
    ],
    subscriptionSteps: [
      '进入右下角设置 ->「节点 -> 引用（订阅）」，点击右上角新增并粘贴 Quantumult X 格式订阅链接。',
    ],
    configTips: [
      '如果所使用的机场已全面转向 Hysteria2 或最新 VLESS Reality 特性，购买前务必先核验 Quantumult X 当前版本是否已兼容。',
    ],
    troubleshooting: [
      { issue: '订阅导入后节点数量为 0', solution: '检查所复制的订阅链接是否为 Quantumult X 兼容格式，部分面板需要手动切换订阅输出格式。' },
    ],
    faqs: [
      { question: 'Quantumult X 支持 VLESS 吗？', answer: '支持基础 VLESS 及常见 TLS 传输，但部分最新衍生传输特性（如最新 Reality/Hysteria2 组合）的支持度需结合当前实际发行版本核验。' },
    ],
    relatedHrefs: [
      { label: 'iOS 客户端教程汇总', href: '/tutorials/ios/' },
      { label: 'Shadowrocket 小火箭对比', href: '/tutorials/clients/shadowrocket/' },
    ],
  },
  {
    slug: 'clash-meta-android',
    name: 'Clash Meta / Mihomo Android',
    platform: 'android',
    platformLabel: 'Android',
    categoryTags: ['新手推荐', '开源免费', 'Clash专题'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    maintenanceStatus: '原 CMFA 已归档，衍生客户端（如 FlClash / Mihomo 分支）持续维护',
    maintenanceTone: 'caution',
    pricingModel: '完全免费（开源）',
    storeStatus: '请通过 GitHub Releases 官方仓库下载 APK，切勿从第三方聚合下载站安装',
    downloadSource: 'GitHub Releases（如 MetaCubeX/ClashMetaForAndroid 或活跃开源端 FlClash）',
    summary: 'Android 端 Clash 生态主力方案，兼容标准 Clash YAML 订阅；由于原版 Clash Meta for Android 仓库状态变动，下载时需核对当前活跃维护的开源分支。',
    features: [
      '兼容 Clash YAML 订阅与自动测速策略组',
      '支持按应用分流 (App Bypass / Only)，精准控制哪些 Android App 走代理',
      '支持本地持久化后台通知栏保活',
    ],
    suitableFor: '习惯使用 Clash 订阅、需要按 App 粒度控制分流的 Android 用户。',
    installSteps: [
      '确认手机 CPU 架构（主流设备为 arm64-v8a），从官方 GitHub Releases 下载对应 APK 并授权安装。',
    ],
    subscriptionSteps: [
      '打开应用进入「配置 (Profiles) -> 新建 -> 从 URL 导入」，填入 Clash 订阅链接并保存。',
      '选中导入的配置，回到首页点击启动开关并允许系统创建 VPN 连接。',
    ],
    configTips: [
      '在设置中将国产常用银行、政务或本地生活 App 加入「访问控制列表」白名单，可显著提升日常体验。',
    ],
    troubleshooting: [
      { issue: '锁屏一段时间后断网', solution: '在 Android 系统「电池优化」中将该客户端设为「无限制 / 允许后台高耗电」，并在多任务界面锁定。' },
    ],
    faqs: [
      { question: '为什么不要在百度或第三方应用市场搜 Clash 下载？', answer: '第三方网站充斥大量植入广告或恶意 SDK 的仿冒 APK，务必只通过开源项目 GitHub 官方 Releases 获取。' },
    ],
    relatedHrefs: [
      { label: 'Android 客户端教程专题', href: '/tutorials/android/' },
      { label: 'Clash 专题教程', href: '/tutorials/clash/' },
    ],
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    platform: 'android',
    platformLabel: 'Android',
    categoryTags: ['多协议', '开源免费', '轻量稳定'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    maintenanceStatus: '持续维护（开源高频更新）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: 'GitHub Releases 官方持续发布，Google Play 上架状态请核验开发者 2dust',
    downloadSource: 'GitHub Releases (2dust/v2rayNG)',
    summary: 'Android 端历史最悠久、稳定性极佳的开源多协议客户端，内置 Xray-core，极度省电且对 VLESS 协议支持非常完善。',
    features: [
      '原生内置 Xray-core，对 VLESS + Reality / XTLS 兼容性最佳',
      '支持扫码导入、剪贴板导入与多订阅分组管理',
      '支持分应用代理 (Per-app proxy) 与自定义本地路由规则',
    ],
    suitableFor: '追求极简轻量化、使用 VLESS 协议为主的 Android 手机与平板用户。',
    installSteps: [
      '前往 2dust/v2rayNG 的 GitHub Releases 页面，下载 `v2rayNG_x.x.x_arm64-v8a.apk` 安装。',
    ],
    subscriptionSteps: [
      '点击左上角菜单 ->「订阅分组设置」，点击右上角「+」填入订阅链接并保存。',
      '回到主界面点击右上角三点菜单 ->「更新订阅」，选定节点后点击右下角启动按钮。',
    ],
    configTips: [
      '在设置中开启「绕过局域网及中国大陆地址」路由模式，可避免国内应用加载变慢。',
    ],
    troubleshooting: [
      { issue: '真连接测试超时', solution: '检查手机系统时间是否设为自动同步网络时间，并切换移动网络或 Wi-Fi 排除本地路由拦截。' },
    ],
    faqs: [
      { question: 'v2rayNG 和 Clash 类客户端有什么不同？', answer: 'v2rayNG 以单节点切换和基础绕过大陆规则为主，界面简单省电；Clash 类端则支持复杂的 YAML 策略组自动切换。' },
    ],
    relatedHrefs: [
      { label: 'Android 客户端教程专题', href: '/tutorials/android/' },
      { label: 'Windows v2rayN 教程', href: '/tutorials/clients/v2rayn/' },
    ],
  },
  {
    slug: 'sing-box-android',
    name: 'sing-box (Android)',
    platform: 'android',
    platformLabel: 'Android',
    categoryTags: ['通用内核', '开源免费', '现代架构'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: 'GitHub Releases 与 Google Play 官方同步发布（需核验包名 io.nekohasekai.sfa）',
    downloadSource: 'GitHub Releases / Google Play (sing-box)',
    summary: '官方发布的 Android 原生应用 (SFA)，基于同一套 sing-box 核心构建，资源占用低且对新传输协议支持迅速。',
    features: [
      '直接支持远程 sing-box JSON 配置文件同步',
      '支持系统级按应用分流与统一规则集 (rule-set)',
      '日志监控与连接状态诊断界面简洁清晰',
    ],
    suitableFor: '使用 sing-box 生态或服务商直接提供 sing-box 专用订阅链接的 Android 用户。',
    installSteps: [
      '从 GitHub Releases 下载 SFA 官方 APK 或通过 Google Play 安装。',
    ],
    subscriptionSteps: [
      '进入 Profiles 页面新建远程配置 (Remote)，填入 sing-box 订阅链接并启用。',
    ],
    configTips: [
      '仅支持标准 sing-box JSON 格式；若服务商仅提供 Clash 链接，请使用 Clash Meta/Mihomo 或 v2rayNG。',
    ],
    troubleshooting: [
      { issue: '启动后立即断开', solution: '打开 Logs 查看具体错误，常见原因为远端规则集下载失败或配置文件 JSON 语法兼容问题。' },
    ],
    faqs: [
      { question: 'SFA 耗电高吗？', answer: '由于内核采用 Go 原生实现且无多余 UI 渲染，日常后台驻留功耗在 Android 客户端中属于较低水平。' },
    ],
    relatedHrefs: [
      { label: 'Android 客户端教程专题', href: '/tutorials/android/' },
      { label: 'Linux sing-box 部署', href: '/tutorials/clients/sing-box-linux/' },
    ],
  },
  {
    slug: 'nekobox-android',
    name: 'NekoBox for Android',
    platform: 'android',
    platformLabel: 'Android',
    categoryTags: ['多协议', '开源免费', '状态核验'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    maintenanceStatus: '开源社区维护（发布周期随分支更新，下载前请核验 GitHub Releases）',
    maintenanceTone: 'check',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: '未在主流国内商店上架，通过 GitHub Releases 官方仓库发布',
    downloadSource: 'GitHub Releases (MatsuriDayo/NekoBoxForAndroid)',
    summary: '功能丰富的 Android 多协议客户端，底层基于 sing-box，支持丰富协议与灵活的路由/分应用设置。',
    features: [
      '支持几乎全系列现代协议及通用订阅导入',
      '内置丰富的路由规则预设与真连接测速',
    ],
    suitableFor: '需要同时导入多种单节点分享链接与通用订阅的 Android 用户。',
    installSteps: [
      '从 GitHub Releases 下载对应架构 APK 并校验发布者签名。',
    ],
    subscriptionSteps: [
      '在分组页面右上角添加订阅 URL，更新后选择节点并启动底部按钮。',
    ],
    configTips: [
      '如遇部分新协议兼容性问题，可对比测试 v2rayNG 或官方 sing-box (SFA)。',
    ],
    troubleshooting: [
      { issue: '部分节点测速正常但网页无法加载', solution: '检查路由设置中的 DNS 配置是否与当前网络环境兼容，可尝试切换为直连或系统 DNS 测试。' },
    ],
    faqs: [
      { question: 'NekoBox 与 NekoRay 有什么关系？', answer: '两者均源自同一开源生态设计思路，NekoBox 专为 Android 平台开发；下载使用前均建议关注仓库最近提交记录。' },
    ],
    relatedHrefs: [
      { label: 'Android 客户端教程专题', href: '/tutorials/android/' },
      { label: 'v2rayNG 使用教程', href: '/tutorials/clients/v2rayng/' },
    ],
  },
  {
    slug: 'sing-box-linux',
    name: 'sing-box (Linux)',
    platform: 'linux',
    platformLabel: 'Linux',
    categoryTags: ['服务器/桌面', '开源免费', '命令行'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: '通过 GitHub Releases、官方 APT/YUM/AUR 仓库或二进制安装',
    downloadSource: 'GitHub Releases (SagerNet/sing-box)',
    summary: 'Linux 桌面与无头服务器环境下的主流通用代理核心，支持 systemd 守护进程与 TUN 透明代理。',
    features: [
      '支持 Debian/Ubuntu/Arch 官方包管理器安装与 systemd 服务管理',
      '支持 `sing-box check` 校验与 `journalctl` 实时日志排查',
      '支持原生 TUN 虚拟网卡，无需为每个 CLI 工具单独配置代理变量',
    ],
    suitableFor: 'Ubuntu / Arch / Fedora 桌面用户及需要稳定后台代理的 Linux 开发环境。',
    installSteps: [
      '通过发行版官方仓库或 GitHub Releases 下载对应架构二进制文件安装至 `/usr/local/bin/sing-box`。',
      '将配置文件放置于 `/etc/sing-box/config.json` 并通过 `sing-box check` 验证语法。',
    ],
    subscriptionSteps: [
      'Linux CLI 环境通常通过编写或定时脚本拉取合法 JSON 配置文件，重启 systemd 服务使其生效。',
    ],
    configTips: [
      '使用 `systemctl enable --now sing-box` 设为开机自启，并用 `journalctl -u sing-box -f` 观察实时连接日志。',
    ],
    troubleshooting: [
      { issue: 'TUN 模式启动报权限不足', solution: '确保 systemd 服务以具备 `CAP_NET_ADMIN` 能力的权限运行。' },
    ],
    faqs: [
      { question: 'Linux 桌面不想用命令行有图形端吗？', answer: 'Clash Verge Rev 与 Mihomo Party 均提供 Linux `.deb` / `.AppImage` / `.rpm` 图形安装包。' },
    ],
    relatedHrefs: [
      { label: 'Linux 客户端教程专题', href: '/tutorials/linux/' },
      { label: 'Linux 命令行配置教程', href: '/tutorials/clients/linux-cli-guide/' },
    ],
  },
  {
    slug: 'mihomo-linux',
    name: 'Clash Meta / Mihomo (Linux)',
    platform: 'linux',
    platformLabel: 'Linux',
    categoryTags: ['Clash专题', '开源免费', '命令行'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    maintenanceStatus: '持续维护（开源活跃）',
    maintenanceTone: 'active',
    pricingModel: '完全免费（GPL-3.0 开源）',
    storeStatus: 'GitHub Releases 官方发布',
    downloadSource: 'GitHub Releases (MetaCubeX/mihomo)',
    summary: '可直接以单二进制文件运行在 Linux 系统中的 Mihomo 内核，支持通过 Web UI (如 Metacubexd / Yacd) 进行远程可视化节点切换。',
    features: [
      '单文件零依赖运行，直接兼容服务商提供的 Clash YAML 配置',
      '支持开启 external-controller 本地端口，在浏览器中可视化管理节点',
      '支持 systemd 后台守护与开机自动拉取更新',
    ],
    suitableFor: '已有 Clash 订阅、希望在 Linux 服务器或轻量化桌面环境中稳定运行的开发者。',
    installSteps: [
      '从 MetaCubeX/mihomo Releases 下载对应 CPU 架构的压缩包并解压为 `/usr/local/bin/mihomo`。',
      '创建 `/etc/mihomo/config.yaml` 并配置 `systemctl` 服务文件。',
    ],
    subscriptionSteps: [
      '使用 `curl` 将服务商 Clash 订阅保存为 `config.yaml`（注意保留配置文件权限），再重载 mihomo 服务。',
    ],
    configTips: [
      '若开启 external-controller，务必设置强密码 `secret` 并仅监听 `127.0.0.1` 本地回环地址，防止控制面板暴露在公网。',
    ],
    troubleshooting: [
      { issue: 'GeoIP / GeoSite 数据库缺失导致启动失败', solution: '确保运行目录具备写入权限或提前下载标准 `geoip.metadb` 与 `geosite.dat` 放在工作目录中。' },
    ],
    faqs: [
      { question: 'Linux 下可以不用命令行直接点鼠标选节点吗？', answer: '可以。在 Linux 桌面推荐直接安装 Clash Verge Rev 图形版，或配合 Mihomo 的本地 Web 控制面板操作。' },
    ],
    relatedHrefs: [
      { label: 'Linux 客户端教程专题', href: '/tutorials/linux/' },
      { label: 'Clash 专题教程', href: '/tutorials/clash/' },
    ],
  },
  {
    slug: 'linux-cli-guide',
    name: 'Linux 命令行配置教程',
    platform: 'linux',
    platformLabel: 'Linux',
    categoryTags: ['命令行', '环境变量', '网络排错'],
    protocols: ['HTTP/SOCKS5 本地端口', 'TUN 虚拟网卡'],
    maintenanceStatus: '通用系统配置规范（长期适用）',
    maintenanceTone: 'active',
    pricingModel: '系统原生能力（免费）',
    storeStatus: '无需下载独立软件，基于 Linux Shell 与系统服务工具',
    downloadSource: '系统自带 bash/zsh、curl、systemd 与环境变量机制',
    summary: '系统讲解如何在 Linux 终端中正确配置 `http_proxy` / `https_proxy` / `all_proxy`、`no_proxy` 排除列表、Git 代理及 curl 连通性验证方法。',
    features: [
      '规范设置 `http_proxy`、`https_proxy` 与 `no_proxy` 防止内网服务误走代理',
      '提供快速开启/关闭终端代理的 Shell alias 函数示例',
      '讲解使用 `curl -I` 与 `systemctl status` 进行底层连接验证',
    ],
    suitableFor: '使用 WSL2、Ubuntu、Debian、Arch 等终端环境进行开发和拉取依赖包的用户。',
    installSteps: [
      '先确保本地代理核心（如 Clash Verge Rev、Mihomo 或 sing-box）已在 127.0.0.1 监听混合端口（例如 7890）。',
    ],
    subscriptionSteps: [
      '在 `~/.bashrc` 或 `~/.zshrc` 中加入按需启用的函数（例如 `proxy_on` 与 `proxy_off`），避免全局环境变量影响本地容器构建。',
    ],
    configTips: [
      '务必设置 `no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,192.168.0.0/16"`，避免本地微服务调用异常。',
    ],
    troubleshooting: [
      { issue: 'sudo 执行命令时代理不生效', solution: '默认 `sudo` 会重置环境变量，如需保留请使用 `sudo -E` 或直接在客户端开启 TUN 模式接管全局流量。' },
    ],
    faqs: [
      { question: '为什么设置了 http_proxy 后 ping 还是不通？', answer: '因为 ICMP (`ping`) 不走 HTTP/SOCKS5 应用层代理端口。请使用 `curl -I https://example.com` 来测试应用层代理是否真正连通。' },
    ],
    relatedHrefs: [
      { label: 'Linux 客户端教程专题', href: '/tutorials/linux/' },
      { label: '网络故障排查教程', href: '/tutorials/troubleshooting/' },
    ],
  },
];

export const PLATFORM_CHANNELS: PlatformChannel[] = [
  {
    slug: 'windows',
    title: 'Windows 客户端教程中心',
    navLabel: 'Windows',
    seoTitle: 'Windows 代理客户端下载与配置教程：Clash Verge Rev、v2rayN、Mihomo Party - 梯子TOP',
    seoDescription: '汇总 Windows 平台 Clash Verge Rev、v2rayN、Mihomo Party、sing-box 与 NekoRay 的官方来源核验、安装配置、订阅导入与常见故障排查。',
    intro: 'Windows 是桌面端代理客户端生态最成熟的平台，涵盖图形化一键订阅工具与多内核开发者工具。本页整理了当前 Windows 平台主流客户端的维护状态、官方下载渠道、安装流程、订阅导入方法及系统代理/TUN 模式排错要点。',
    badge: 'Windows 10 / 11 (x64 & ARM64)',
    targetUsers: [
      '希望开箱即用、可视化管理机场订阅的日常办公与网页浏览用户（优先 Clash Verge Rev / Mihomo Party）',
      '熟悉 Xray/sing-box 内核或需要精细化本地路由与真连接测速的技术用户（优先 v2rayN）',
      '使用 WSL2、Docker、终端 CLI 工具需要虚拟网卡全域接管的开发者',
    ],
    featureHighlights: [
      { title: '系统代理 vs TUN 模式', detail: '日常浏览器与常规桌面应用仅需开启「系统代理」；终端命令行、部分游戏或 UWP 应用需开启 TUN 虚拟网卡。' },
      { title: '内核协议覆盖', detail: '主流 Windows 客户端均已支持 VLESS (Reality/Vision)、VMess、Trojan、Shadowsocks 与 Hysteria2。' },
      { title: '官方来源核验', detail: '以上开源客户端均未上架 Microsoft Store，务必从 GitHub 官方 Releases 获取安装包，拒绝第三方下载站篡改包。' },
    ],
    clientSlugs: ['clash-verge-rev', 'v2rayn', 'mihomo-party', 'sing-box-windows', 'nekoray'],
    installGuide: {
      title: 'Windows 客户端安装通用流程',
      summary: '下载前核对系统架构与仓库归属，避免安全软件误报或安装路径权限受限。',
      steps: [
        '在「系统 -> 系统信息」确认处理器架构（常见为 64 位 x64）。',
        '前往对应客户端的官方 GitHub Releases 页面下载最新稳定版安装包或便携压缩包。',
        '若下载便携压缩包，建议解压至独立非系统盘目录（如 D:\\Apps\\），避免写入权限不足导致配置无法保存。',
      ],
    },
    configGuide: {
      title: '系统代理与分流规则配置要点',
      summary: '合理配置分流模式可兼顾国内访问速度与海外连接稳定性。',
      steps: [
        '出站模式建议保持「规则 (Rule)」模式，确保国内常见域名与 IP 直连。',
        '停用浏览器中多余的代理管理插件（如旧版 SwitchyOmega 冲突规则），由客户端统一接管系统代理。',
        '如需启用 TUN 模式，请先在设置中安装并启动后台 Service Mode 服务。',
      ],
    },
    subscriptionGuide: {
      title: '订阅链接导入与定时更新方法',
      summary: '区分 Clash YAML 订阅与通用 Base64 订阅格式，防止导入解析失败。',
      steps: [
        '登录机场用户中心，点击「一键导入」或复制与当前客户端匹配的订阅地址（Clash 系复制 Clash 链接，v2rayN 复制通用订阅）。',
        '在客户端订阅管理界面粘贴 URL 并执行更新，核对剩余流量与到期时间是否正常显示。',
        '建议开启每 24 小时自动更新或手动定期更新，以便及时获取服务商新调整的节点入口。',
      ],
    },
    troubleshootingSteps: [
      { symptom: '关闭客户端后浏览器彻底断网', check: 'Windows「设置 -> 网络和 Internet -> 代理」中的手动代理开关未能自动还原，手动关闭使用代理服务器即可恢复。' },
      { symptom: '节点全部超时或无法握手', check: '右键右下角时间 ->「调整日期和时间 -> 立即同步」，确保本地系统时间与标准时间误差不超过 1 分钟。' },
      { symptom: '开启 TUN 后仍部分应用无法连通', check: '排查是否同时开启了杀毒软件防火墙、公司内网 VPN 或旧版加速器，关闭冲突的虚拟网卡。' },
    ],
    faqs: [
      { question: 'Windows 客户端需要付费购买吗？', answer: 'Clash Verge Rev、v2rayN、Mihomo Party 与 sing-box 均为完全免费的开源软件，切勿向第三方付费购买开源客户端安装包。' },
      { question: '为什么从某些网站下载的安装包提示含病毒？', answer: '第三方非官方下载站常在开源软件中捆绑流氓程序或木马。请务必认准项目官方 GitHub Releases 仓库发布页。' },
      { question: 'NekoRay 还可以继续在 Windows 上使用吗？', answer: '原上游 NekoRay 仓库已归档停更，缺乏后续安全与新协议内核更新；新安装用户建议优先选择 Clash Verge Rev 或 v2rayN。' },
    ],
    relatedLinks: [
      { title: 'Clash 专题与内核说明', href: '/tutorials/clash/', tag: '专题' },
      { title: '网络故障排查教程', href: '/tutorials/troubleshooting/', tag: '排错' },
      { title: '机场订阅与客户端配置实操', href: '/guides/beginner-selection-guide/', tag: '指南' },
    ],
  },
  {
    slug: 'macos',
    title: 'macOS 客户端教程中心',
    navLabel: 'macOS',
    seoTitle: 'macOS 代理客户端教程：Clash Verge Rev、Mihomo Party、Stash、sing-box - 梯子TOP',
    seoDescription: '面向 Apple Silicon 与 Intel Mac 用户的代理客户端选型、权限放行、TUN 模式配置与终端环境变量指南。',
    intro: 'macOS 平台同时拥有活跃的开源跨平台方案（Clash Verge Rev、Mihomo Party、sing-box）以及深度整合苹果系统的商业客户端（Stash）。本页重点说明 Mac 架构选择、应用安全性放行、iCloud 配置同步以及终端 CLI 代理配置方法。',
    badge: 'macOS (Apple Silicon & Intel)',
    targetUsers: [
      '使用 M1/M2/M3/M4 或 Intel MacBook，希望免费稳定使用 Clash 订阅的用户（Clash Verge Rev / Mihomo Party）',
      '与 iPhone / iPad 协同使用 Stash、追求原生低功耗体验的用户（Stash）',
      '熟悉 sing-box JSON 规范或通过 Homebrew 管理后台服务的开发者（sing-box）',
    ],
    featureHighlights: [
      { title: '原生 Apple Silicon 支持', detail: '主流 Mac 客户端均提供 aarch64/arm64 原生构建版本，无需 Rosetta 转译即可低功耗运行。' },
      { title: 'Mac 终端代理补全', detail: 'macOS 终端默认不走系统 HTTP 代理，需要开启客户端 TUN 模式或在 shell 中配置代理环境变量。' },
      { title: '商店与非商店渠道区分', detail: 'Stash 与 sing-box (SFM) 可在对应地区 Mac App Store 获取；Clash Verge Rev 与 Mihomo Party 通过 GitHub Releases 安装。' },
    ],
    clientSlugs: ['clash-verge-rev-macos', 'mihomo-party-macos', 'stash-macos', 'sing-box-macos'],
    installGuide: {
      title: 'macOS 客户端下载与架构选择',
      summary: '安装前确认芯片架构，从正规渠道下载 `.dmg` 或通过 Mac App Store 安装。',
      steps: [
        '点击屏幕左上角苹果图标 ->「关于本机」，确认芯片类型是 Apple 芯片还是 Intel 处理器。',
        'Apple 芯片选择 `aarch64` / `arm64` 版本，Intel 选择 `x64` / `x86_64` 版本。',
        '将下载的 `.dmg` 中的应用图标拖入 Applications 文件夹即可。',
      ],
    },
    configGuide: {
      title: 'macOS 代理与辅助服务权限配置',
      summary: '妥善处理辅助工具权限与本地网络放行。',
      steps: [
        '启用系统代理时如弹出钥匙串或系统设置授权提示，按系统引导输入开机密码确认。',
        '若需让终端、Homebrew、Docker 等工具走代理，建议开启客户端的「增强模式 / TUN 模式」。',
      ],
    },
    subscriptionGuide: {
      title: 'macOS 订阅导入与跨端同步',
      summary: '导入服务商订阅并保持规则定期更新。',
      steps: [
        '从服务商后台复制对应格式的订阅链接（Clash YAML 或 sing-box JSON）。',
        '在客户端订阅列表中导入并切换至延迟正常的节点。',
      ],
    },
    troubleshootingSteps: [
      { symptom: '浏览器能上外网但终端 curl/git 超时', check: '开启 TUN 模式，或在 `~/.zshrc` 中临时导出 `http_proxy` 与 `https_proxy` 指向本地混合端口。' },
      { symptom: '退出应用后 Safari 无法打开网页', check: '前往「系统设置 -> 网络 -> 详细信息 -> 代理」，关闭残留的网页代理与安全网页代理开关。' },
    ],
    faqs: [
      { question: 'Stash 和 Clash Verge Rev 在 Mac 上怎么选？', answer: 'Stash 为付费原生 Swift 应用，资源占用更轻且支持 iCloud 同步；Clash Verge Rev 完全免费开源且功能全面，日常使用均能胜任。' },
      { question: 'Mac App Store 能直接搜到所有客户端吗？', answer: '中国大陆区 App Store 不提供此类网络代理工具；Clash Verge Rev 和 Mihomo Party 也未上架任何区 App Store，需从官方 GitHub Releases 下载。' },
    ],
    relatedLinks: [
      { title: 'iOS 客户端教程汇总', href: '/tutorials/ios/', tag: '同生态' },
      { title: 'Clash 专题与内核说明', href: '/tutorials/clash/', tag: '专题' },
      { title: 'AI 工具网络配置教程', href: '/tutorials/ai-tools/', tag: 'AI 专区' },
    ],
  },
  {
    slug: 'ios',
    title: 'iOS 客户端教程中心',
    navLabel: 'iOS',
    seoTitle: 'iOS 代理客户端教程：Shadowrocket 小火箭、Stash、Surge、Quantumult X - 梯子TOP',
    seoDescription: '详解 iOS 平台 Shadowrocket、Stash、Surge 与 Quantumult X 的 App Store 获取注意事项、订阅导入、规则分流与网络排错。',
    intro: 'iOS 系统的应用均依托 Apple App Store 分发与系统 NetworkExtension 框架运行，稳定性和后台能耗控制极佳。本页整理了四款主流 iOS 客户端的付费模式、商店获取合规提示、订阅导入流程与日常排错方法。',
    badge: 'iPhone / iPad (iOS / iPadOS)',
    targetUsers: [
      '初次在 iPhone/iPad 上配置订阅、追求简单稳定上手的用户（优先 Shadowrocket）',
      '熟悉 Clash YAML 配置文件、跨设备使用苹果生态的用户（优先 Stash）',
      '需要深度抓包调试、网络诊断或高度自定义规则的进阶及开发用户（Surge / Quantumult X）',
    ],
    featureHighlights: [
      { title: 'App Store 地区与付费说明', detail: '主流 iOS 代理客户端均上架于非中国大陆区 App Store，多为买断或订阅付费，购买前请核实当前区服实时售价。' },
      { title: '账号安全铁律', detail: '切换区服下载软件仅应在「App Store」商店内切换个人账号，切勿在手机「系统设置 - Apple ID」登录来历不明的共享账号，谨防设备被远程锁定。' },
      { title: '系统 VPN 权限机制', detail: 'iOS 仅允许同时激活一个 VPN 配置，开启新客户端前需确认系统设置中未与其他企业 VPN 冲突。' },
    ],
    clientSlugs: ['shadowrocket', 'stash-ios', 'surge-ios', 'quantumult-x'],
    installGuide: {
      title: 'iOS 客户端获取与安全注意事项',
      summary: '通过个人外区 Apple ID 在官方 App Store 下载正版应用。',
      steps: [
        '确保您拥有个人合法注册的非中国大陆区 Apple ID（切勿购买或登录陌生共享账号至系统 iCloud）。',
        '打开 App Store 点击右上角头像，退出当前商店账号并登录外区账号。',
        '搜索软件全称并核对开发者信息后购买下载；下载完成后可安全切回原常用商店账号。',
      ],
    },
    configGuide: {
      title: 'iOS 规则模式与自动切换配置',
      summary: '合理利用本地分流规则可大幅降低手机流量消耗并提升国内 App 响应速度。',
      steps: [
        '将全局路由设为「配置 / 规则 (Rule)」而非「全局代理」，让国内常用服务直连。',
        '开启「连通性测试」或策略组自动测速，避免长期连在已失效节点上导致耗电增加。',
      ],
    },
    subscriptionGuide: {
      title: 'iOS 订阅导入与自动更新设置',
      summary: '支持扫码、剪贴板识别或手动粘贴订阅链接。',
      steps: [
        '在 Safari 浏览器登录服务商面板，复制对应的客户端订阅链接或点击「一键导入」。',
        '打开客户端添加订阅后等待节点列表拉取完成，随后开启顶部连接开关并验证锁屏密码授权 VPN。',
      ],
    },
    troubleshootingSteps: [
      { symptom: '提示「无法更新订阅」或超时', check: '检查链接是否复制完整；如当前网络拦截订阅域名，可先开启一个可用节点再刷新订阅。' },
      { symptom: '锁屏或切换 Wi-Fi/5G 后断连', check: '确认未开启系统低电量模式限制后台，并在客户端设置中开启网络切换自适应选项。' },
    ],
    faqs: [
      { question: 'iPhone 上有没有完全免费的正版客户端？', answer: 'Shadowrocket、Stash 等主流商业软件均为付费应用；若需完全免费方案，可查看开源且已在部分外区 App Store 上架的 sing-box (SFI)。' },
      { question: '为什么手机设置里多了一个 VPN 图标？', answer: '所有 iOS 代理客户端都必须通过系统的 NetworkExtension VPN 框架接管网络请求，状态栏显示 VPN 属于正常机制。' },
    ],
    relatedLinks: [
      { title: 'Shadowrocket 小火箭专题', href: '/tutorials/shadowrocket/', tag: '热门专题' },
      { title: 'macOS 客户端教程', href: '/tutorials/macos/', tag: '桌面协同' },
      { title: 'AI 工具移动端配置指南', href: '/tutorials/ai-tools/', tag: 'AI 专区' },
    ],
  },
  {
    slug: 'android',
    title: 'Android 客户端教程中心',
    navLabel: 'Android',
    seoTitle: 'Android 代理客户端教程：Clash Meta/Mihomo、v2rayNG、sing-box、NekoBox - 梯子TOP',
    seoDescription: '详解 Android 平台 Clash Meta/Mihomo、v2rayNG、sing-box 与 NekoBox 的安全下载渠道、分应用代理与后台保活设置。',
    intro: 'Android 平台几乎所有主流代理客户端均为免费开源软件，支持高度自由的分应用代理 (Per-app Proxy)。但也正因为安装渠道开放，用户更需要警惕第三方下载站中的仿冒安装包，坚持只从 GitHub Releases 或 Google Play 官方发布页获取。',
    badge: 'Android 手机 / 平板',
    targetUsers: [
      '希望使用 Clash 策略组与 YAML 配置文件的 Android 用户（Clash Meta / Mihomo 分支）',
      '追求极简界面、低功耗及 VLESS 原生支持的日常用户（v2rayNG）',
      '使用 sing-box 生态或需要多格式订阅兼容的用户（sing-box / NekoBox）',
    ],
    featureHighlights: [
      { title: '分应用代理 (Per-app Proxy)', detail: '可指定仅让浏览器、AI 应用和海外软件走代理，国内日常软件完全直连，互不干扰。' },
      { title: 'APK 安全校验', detail: '国内应用商店不提供相关工具，务必认准开源项目 GitHub 官方仓库 Releases，核对 SHA256 或开发者签名。' },
      { title: '系统电池保活', detail: '国产定制 Android 系统（MIUI/HyperOS、ColorOS、HarmonyOS 等）需关闭该应用的电池优化以防后台被杀。' },
    ],
    clientSlugs: ['clash-meta-android', 'v2rayng', 'sing-box-android', 'nekobox-android'],
    installGuide: {
      title: 'Android APK 安全下载与安装步骤',
      summary: '核对设备 CPU 架构与 GitHub 官方发布源。',
      steps: [
        '现代 Android 手机绝大多数为 `arm64-v8a` 架构，下载时优先选择对应架构的 APK（或通用 `universal` 包）。',
        '仅通过 GitHub Releases 官方发布页或官方认可的 Google Play / F-Droid 链接下载。',
        '安装时如系统提示未知来源风险，确认文件源自官方仓库后再授权安装。',
      ],
    },
    configGuide: {
      title: 'Android 分应用代理与后台防断流设置',
      summary: '做好后台白名单与分应用控制，是 Android 端长期稳定的关键。',
      steps: [
        '在客户端设置中开启「分应用代理」，选择白名单模式绕过国内金融、支付与常用国产 App。',
        '前往手机「设置 -> 应用管理 -> 电池」，将该客户端设置为「无限制 / 允许后台运行」，并在近期任务中锁定卡片。',
      ],
    },
    subscriptionGuide: {
      title: 'Android 订阅导入流程',
      summary: '支持链接粘贴、剪贴板识别及二维码扫描。',
      steps: [
        '复制服务商提供的对应格式订阅 URL（v2rayNG 复制通用订阅，Clash 系复制 Clash 订阅）。',
        '在客户端订阅管理页面新增订阅并点击更新，随后在主界面启动服务并允许系统 VPN 授权弹窗。',
      ],
    },
    troubleshootingSteps: [
      { symptom: '提示无法建立 VPN 连接或按钮瞬间弹回', check: '检查手机是否同时开启了其他 VPN 应用或系统自带加速/广告过滤工具，同一时间仅能运行一个 VPN 服务。' },
      { symptom: '息屏几分钟后海外网站打不开', check: '关闭系统的「省电模式 / 智能后台清理」，确保客户端常驻通知栏通知不被屏蔽。' },
    ],
    faqs: [
      { question: 'Android 客户端有哪些是免费无广告的？', answer: 'v2rayNG、sing-box (SFA)、Clash Meta/Mihomo 开源分支与 NekoBox 均为开源免费软件，官方版本不含任何弹窗广告或内购。' },
      { question: 'arm64-v8a 和 armeabi-v7a 怎么选？', answer: '近六七年发布的主流 Android 手机均为 64 位处理器，选择 `arm64-v8a` 即可；仅极早期老旧设备需要 `armeabi-v7a`。' },
    ],
    relatedLinks: [
      { title: 'Clash 专题与内核说明', href: '/tutorials/clash/', tag: '专题' },
      { title: '网络故障排查教程', href: '/tutorials/troubleshooting/', tag: '排错' },
      { title: 'AI 工具 Android 使用指南', href: '/tutorials/ai-tools/', tag: 'AI 专区' },
    ],
  },
  {
    slug: 'linux',
    title: 'Linux 客户端与命令行教程中心',
    navLabel: 'Linux',
    seoTitle: 'Linux 代理客户端教程：sing-box、Mihomo 二进制与命令行代理配置 - 梯子TOP',
    seoDescription: '面向 Ubuntu、Debian、Arch 等 Linux 桌面与服务器用户的 sing-box、Mihomo 部署教程、systemd 守护及终端代理环境变量指南。',
    intro: 'Linux 环境下的代理方案高度灵活，既可以在 GNOME/KDE 桌面安装 Clash Verge Rev 或 Mihomo Party 图形端，也可以在无头服务器或 WSL2 中直接部署 sing-box / Mihomo 二进制配合 systemd 稳定运行。本页系统整理 Linux 核心配置与终端环境设置规范。',
    badge: 'Ubuntu / Debian / Arch / Fedora / WSL2',
    targetUsers: [
      '需要拉取海外包仓库（npm、pip、cargo、apt、docker）的 Linux 开发者',
      '使用 Ubuntu/Fedora 等 Linux 桌面的日常办公用户',
      '部署轻量网关或长期后台代理服务的系统管理员',
    ],
    featureHighlights: [
      { title: 'systemd 标准化守护', detail: '通过 systemd 托管 sing-box 或 Mihomo 进程，支持开机自启、崩溃自动拉起与 `journalctl` 日志查询。' },
      { title: '环境变量精准控制', detail: '合理设置 `http_proxy`、`https_proxy` 与 `no_proxy`，避免本地服务或内网构建被代理拦截。' },
      { title: 'TUN 透明接管', detail: '开启原生 TUN 模式后，无需为每个命令行工具单独设置代理参数即可实现全链路转发。' },
    ],
    clientSlugs: ['sing-box-linux', 'mihomo-linux', 'linux-cli-guide'],
    installGuide: {
      title: 'Linux 二进制与桌面客户端安装',
      summary: '根据使用场景选择桌面图形包或无头命令行核心。',
      steps: [
        '桌面用户可直接在 Clash Verge Rev 或 Mihomo Party 的 GitHub Releases 下载 `.deb`、`.rpm` 或 `.AppImage`。',
        '命令行用户建议通过包管理器（如 `apt` / `pacman` / 官方安装脚本）或 GitHub Releases 下载 `sing-box` / `mihomo` 二进制。',
      ],
    },
    configGuide: {
      title: 'Linux 终端环境变量与 TUN 配置',
      summary: '明确区分应用层环境变量代理与系统级 TUN 接管。',
      steps: [
        '若仅在终端临时使用，可执行 `export https_proxy=http://127.0.0.1:7890 http_proxy=http://127.0.0.1:7890`。',
        '长期使用建议配合 `no_proxy="localhost,127.0.0.1,::1"` 写入 shell 配置文件，或启用内核的 TUN 模式。',
      ],
    },
    subscriptionGuide: {
      title: 'Linux 无头环境配置同步方式',
      summary: '安全拉取并校验服务商配置文件。',
      steps: [
        '使用 `curl -fsSL -o config.yaml "<订阅URL>"` 拉取配置文件（注意给 URL 加引号防止 shell 解析特殊字符）。',
        '更新配置后先执行语法检查（如 `sing-box check`），确认无误后再 `systemctl restart` 重启服务。',
      ],
    },
    troubleshootingSteps: [
      { symptom: '终端设置了代理，但 ping google.com 仍然不通', check: '`ping` 使用 ICMP 协议，不经过 HTTP/SOCKS5 代理端口；请改用 `curl -I https://www.google.com` 验证代理连通性。' },
      { symptom: 'Docker 拉取镜像依然走直连超时', check: 'Docker daemon 独立于当前用户 shell 环境变量运行，需在 `/etc/systemd/system/docker.service.d/http-proxy.conf` 中单独配置代理。' },
    ],
    faqs: [
      { question: 'WSL2 下如何复用 Windows 主机上的代理？', answer: '开启 Windows 客户端的「允许局域网连接 (Allow LAN)」，然后在 WSL2 中将代理地址指向宿主机的虚拟网卡网关 IP（或开启 WSL2 mirrored 网络模式直接访问 127.0.0.1）。' },
    ],
    relatedLinks: [
      { title: '进阶配置与 TUN 模式', href: '/tutorials/advanced/', tag: '进阶' },
      { title: '网络故障排查教程', href: '/tutorials/troubleshooting/', tag: '排错' },
      { title: 'Windows 客户端教程', href: '/tutorials/windows/', tag: 'WSL2 协同' },
    ],
  },
  {
    slug: 'clash',
    title: 'Clash 系列与 Mihomo 内核专题教程',
    navLabel: 'Clash专题',
    seoTitle: 'Clash 系列教程：Mihomo 内核演进、YAML 配置结构与全平台客户端 - 梯子TOP',
    seoDescription: '深入解析 Clash 原版停更后的 Mihomo (Clash Meta) 内核生态、YAML 订阅结构、策略组与分流规则，以及全平台客户端选型建议。',
    intro: '随着原版 Clash 内核项目归档，社区已全面演进至兼容度更高、持续维护的 Mihomo（原 Clash Meta）内核。本专题集中说明 Clash 系客户端的跨平台生态、标准 YAML 配置文件结构、策略组选路逻辑以及覆写规则的正确用法。',
    badge: 'Mihomo (Clash Meta) 全平台生态',
    targetUsers: [
      '在 Windows、macOS、Android、iOS 多端都希望沿用同一套 YAML 规则的用户',
      '想看懂机场下发的 `config.yaml` 中 proxies、proxy-groups 与 rules 含义的学习者',
      '希望通过覆写脚本补充自定义域名分流或 DNS 策略的进阶用户',
    ],
    featureHighlights: [
      { title: '内核演进清晰化', detail: '目前 Clash Verge Rev、Mihomo Party、Stash 等主流端均以 Mihomo / 兼容核心为底层，支持 VLESS、Hysteria2 等现代协议。' },
      { title: '策略组自动化', detail: '通过 `url-test`（自动测速择优）与 `fallback`（故障自动切换）减少手动切节点的繁琐操作。' },
      { title: '覆写 (Override) 机制', detail: '无需手动修改每次都会被订阅覆盖的原文件，通过覆写规则即可持久保留个人自定义分流。' },
    ],
    clientSlugs: ['clash-verge-rev', 'mihomo-party', 'clash-verge-rev-macos', 'stash-ios', 'clash-meta-android'],
    installGuide: {
      title: 'Clash 系全平台客户端选择建议',
      summary: '避开已归档的老旧客户端，优先选择当前持续更新的活跃端。',
      steps: [
        'Windows / Linux 桌面首选 Clash Verge Rev 或 Mihomo Party。',
        'macOS 可在 Clash Verge Rev、Mihomo Party 与商业端 Stash 中按需选择。',
        'iOS 兼容 Clash 配置可选 Stash；Android 请认准官方开源仓库发布的 Mihomo/FlClash 等活跃客户端。',
      ],
    },
    configGuide: {
      title: '看懂 Clash YAML 核心三段结构',
      summary: '掌握 `proxies`、`proxy-groups` 与 `rules` 的协同方式。',
      steps: [
        '`proxies`：存放从机场订阅拉取到的具体服务器节点信息与协议参数。',
        '`proxy-groups`：将节点按地区或用途分组（如手动选择、自动测速、AI 专用组）。',
        '`rules`：按从上到下的顺序匹配域名或 IP，决定流量走哪一个策略组还是 `DIRECT` 直连。',
      ],
    },
    subscriptionGuide: {
      title: 'Clash 订阅更新与覆写使用原则',
      summary: '保持订阅地址隐私，避免使用不可信的第三方在线转换网站。',
      steps: [
        '优先直接使用机场后台原生提供的 Clash / Mihomo 专用订阅地址。',
        '如订阅包含自定义分流需求，尽量利用客户端本地的「覆写 (Merge/Script)」功能完成，不要随意把带有鉴权 Token 的链接粘贴给陌生转换站。',
      ],
    },
    troubleshootingSteps: [
      { symptom: '更新订阅提示 unsupported protocol 或字段报错', check: '通常是因为使用了内核版本过旧的老版 Clash 客户端，升级至基于最新 Mihomo 内核的客户端即可解决。' },
      { symptom: '部分国内网站突然变慢', check: '检查是否误开启了「全局 (Global)」模式，或规则列表未及时更新导致国内域名走到了海外策略组。' },
    ],
    faqs: [
      { question: '原版 Clash for Windows 还能用吗？', answer: '原版项目早已停更下线，不仅无法支持 VLESS Reality、Hysteria2 等新协议，且存在未修复的安全漏洞风险；建议尽快迁移至 Clash Verge Rev 或 Mihomo Party。' },
      { question: '「全局模式」和「规则模式」日常该开哪个？', answer: '日常使用强烈建议开启「规则模式 (Rule)」，仅在排查某特定站点是否被规则误直连时临时切到全局模式做对照测试。' },
    ],
    relatedLinks: [
      { title: 'Windows 客户端教程', href: '/tutorials/windows/', tag: 'Windows' },
      { title: '进阶配置与覆写规则', href: '/tutorials/advanced/', tag: '进阶' },
      { title: '网络故障排查指南', href: '/tutorials/troubleshooting/', tag: '排错' },
    ],
  },
  {
    slug: 'shadowrocket',
    title: 'Shadowrocket 小火箭专题教程',
    navLabel: '小火箭专题',
    seoTitle: 'Shadowrocket 小火箭完整使用教程：订阅导入、规则分流与连通性测试 - 梯子TOP',
    seoDescription: '从外区商店获取、订阅导入、全球路由设置、连通性测试到常见断连排错，一文掌握 iOS Shadowrocket 小火箭正确配置方法。',
    intro: 'Shadowrocket（俗称「小火箭」）是 iOS 平台上装机量最高、协议支持最全面的网络代理工具。本专题针对新手首次上手与日常高频问题，系统拆解订阅添加、规则分流配置、DNS 设置与节点连通性测试方法。',
    badge: 'iOS / iPadOS 热门专题',
    targetUsers: [
      '刚刚购买 Shadowrocket，需要完成首次订阅导入与开关连接的 iPhone 新手',
      '希望优化国内直连速度、减少手机流量和电量消耗的日常用户',
      '使用 VLESS、Hysteria2 等新协议节点需要核对兼容参数的 iOS 用户',
    ],
    featureHighlights: [
      { title: '全协议原生支持', detail: '持续跟进 VLESS Reality/Vision、Hysteria2、TUIC 等新协议，对主流机场兼容性极佳。' },
      { title: '一键连通性测试', detail: '支持针对所有节点执行真实 TLS/TCP 握手连通性测试，直观过滤掉已失效节点。' },
      { title: '模块与本地规则', detail: '可通过本地配置文件实现国内 IP/域名直连、按域名分流至指定地区节点。' },
    ],
    clientSlugs: ['shadowrocket', 'stash-ios', 'surge-ios'],
    installGuide: {
      title: '小火箭正版获取与防骗提醒',
      summary: '坚持使用个人外区 Apple ID 在 App Store 购买，保护设备隐私。',
      steps: [
        '在 App Store 内切换至已购买或自建的非中国大陆区 Apple ID 搜索「Shadowrocket」。',
        '认准开发者为 Shadow Launch Technology Limited，付费后点击下载安装。',
        '切勿在手机「设置」顶部的 iCloud 账户处登录网络上流传的共享 Apple ID，防止触发激活锁风险。',
      ],
    },
    configGuide: {
      title: '小火箭关键设置项推荐',
      summary: '合理调整「全局路由」与「订阅设置」即可长期稳定使用。',
      steps: [
        '首页「全局路由」建议设为「配置」，若仅临时测试所有流量走代理可切为「代理」。',
        '进入「设置 -> 订阅」，开启「打开时更新」与「自动后台更新」，确保节点变动及时同步。',
        '进入「配置」页检查当前激活配置中的分流规则是否为有效配置（如默认自带规则）。',
      ],
    },
    subscriptionGuide: {
      title: '小火箭导入订阅的两种快捷方式',
      summary: '支持复制 URL 手动添加，或直接在服务商页面一键跳转导入。',
      steps: [
        '方式一（手动）：复制订阅 URL -> 打开小火箭点右上角 `+` -> 类型选「Subscribe」-> 粘贴 URL 保存。',
        '方式二（一键）：在 Safari 打开机场用户中心，点击「一键导入 Shadowrocket」授权跳转即可。',
      ],
    },
    troubleshootingSteps: [
      { symptom: '连通性测试全超时，但刚导入时正常', check: '检查订阅是否已过期或流量用尽；在设置中尝试手动点击订阅右侧的更新图标拉取最新节点。' },
      { symptom: '连接成功但无法访问特定 AI 或网页', check: '切换其他地区节点并重新测试连通性；同时检查「全局路由」是否被误设为了「直连」。' },
    ],
    faqs: [
      { question: '小火箭里的数字延迟（如 120ms）和实际网速成正比吗？', answer: '连通性测试测的是本地到节点入口的握手延迟，延迟低说明入口响应快，但实际下载和晚高峰带宽还取决于中转专线负载情况。' },
      { question: '更换新 iPhone 后小火箭需要重新买吗？', answer: '不需要。只要在新设备上登录当时购买 Shadowrocket 的同一个外区 Apple ID，在 App Store 已购项目中即可免费重新下载。' },
    ],
    relatedLinks: [
      { title: 'Shadowrocket 客户端详情页', href: '/tutorials/clients/shadowrocket/', tag: '客户端' },
      { title: 'iOS 全平台客户端对比', href: '/tutorials/ios/', tag: 'iOS' },
      { title: 'AI 工具 iOS 使用配置', href: '/tutorials/ai-tools/', tag: 'AI 专区' },
    ],
  },
  {
    slug: 'troubleshooting',
    title: '网络故障排查教程中心',
    navLabel: '网络排错',
    seoTitle: '代理网络故障排查指南：断网、DNS 泄漏、时间同步与延迟丢包分析 - 梯子TOP',
    seoDescription: '系统梳理机场与代理客户端常见故障排查流程，涵盖订阅拉取失败、时间偏差握手错误、DNS 泄漏、TUN 冲突与晚高峰丢包诊断。',
    intro: '代理连接出现异常时，盲目重装软件或反复更换机场往往事半功半。本中心按照「本地环境 -> 客户端内核 -> 订阅与节点 -> 远端链路」的 OSI 排查顺序，提供可复现的故障定位方法，帮助快速恢复稳定连接。',
    badge: '系统化故障诊断与排错',
    targetUsers: [
      '遇到「能连上节点但打不开网页」「关闭软件后彻底断网」的桌面及移动端用户',
      '发现部分应用或命令行工具不走代理、出现 DNS 解析异常的开发者',
      '需要客观测试晚高峰节点丢包率与真实带宽、区分本地网络问题与节点问题的用户',
    ],
    featureHighlights: [
      { title: '四步定位法', detail: '先查系统时间与本机直连网络，再查系统代理/TUN 冲突，接着核对订阅有效性与节点握手，最后排查 DNS 与应用层规则。' },
      { title: '时间同步校准', detail: 'VLESS、VMess 与 TLS 证书均对本地时钟敏感，时间偏差超过 90 秒会直接导致节点全红超时。' },
      { title: 'DNS 泄漏与污染排查', detail: '了解如何检查域名解析是否走过代理 DNS，避免本地解析返回错误 IP 导致连接失败。' },
    ],
    clientSlugs: ['clash-verge-rev', 'v2rayn', 'shadowrocket', 'linux-cli-guide'],
    installGuide: {
      title: '排错前的基础环境核验',
      summary: '排除物理网络断线、系统时间偏差与多软件抢占端口。',
      steps: [
        '先彻底退出代理软件并确保关闭「系统代理」，测试本机访问国内常见网页是否完全正常。',
        '检查设备系统日期、时间与时区是否已设为「自动同步网络时间」。',
        '确认同一台设备上未同时运行多个代理客户端、游戏加速器或企业 VPN。',
      ],
    },
    configGuide: {
      title: 'DNS 与分流规则异常排查',
      summary: '大部分「连得上但网页打不开」源于 DNS 解析失败或浏览器缓存干扰。',
      steps: [
        '在浏览器中打开无痕/隐私窗口测试目标网站，排除旧 Cookie 或扩展插件冲突。',
        '暂时将客户端模式从「规则」切为「全局」做对照测试；若全局能通而规则不通，说明是分流规则遗漏了对应域名。',
        '检查客户端 DNS 设置中是否启用了有效的加密 DNS（如 DoH/DoT）或 Fake-IP 模式。',
      ],
    },
    subscriptionGuide: {
      title: '订阅无法拉取与节点失效排查',
      summary: '安全更新订阅地址并核验账号套餐状态。',
      steps: [
        '登录服务商官网确认套餐未过期且剩余流量大于 0。',
        '在「不走代理」和「通过现有可用节点」两种状态下分别尝试刷新订阅，排除订阅域名被本地网络阻断的情况。',
        '确认复制的订阅格式与当前客户端完全匹配（如 Clash YAML vs V2Ray Base64）。',
      ],
    },
    troubleshootingSteps: [
      { symptom: '所有节点测速都是 -1 / 超时', check: '1. 校准设备系统时间；2. 确认套餐流量未耗尽；3. 更换本地网络（如从公司 Wi-Fi 切到手机热点）排查端口封锁。' },
      { symptom: '浏览器正常，但桌面软件 / 终端无法联网', check: '这些应用未读取系统 HTTP 代理，请在客户端开启 TUN 模式，或在终端中手动配置代理环境变量。' },
      { symptom: '晚上特定时段突然卡顿或视频缓冲', check: '这通常属于晚高峰骨干网或入口拥堵，可切换同一服务商的其他地区或不同运营商入口节点对比测试。' },
      { symptom: '关闭软件后所有网页都打不开', check: '系统代理残留导致。Windows 前往系统代理设置关闭手动代理；macOS 前往网络代理取消勾选。' },
    ],
    faqs: [
      { question: '测速延迟很低，为什么打开网页还是很慢？', answer: 'TCP/ICMP 低延迟只代表到中转入口快，真实加载还受出口带宽、DNS 解析耗时及节点当前并发负载影响。' },
      { question: '如何判断是本地 Wi-Fi 问题还是机场节点问题？', answer: '用手机开启 4G/5G 蜂窝数据单独测试同一节点。若蜂窝网络下秒开而 Wi-Fi 下超时，通常说明该 Wi-Fi 网络存在防火墙拦截或 DNS 异常。' },
    ],
    relatedLinks: [
      { title: 'Windows 客户端教程', href: '/tutorials/windows/', tag: 'Windows' },
      { title: 'Linux 命令行配置与排错', href: '/tutorials/linux/', tag: 'Linux' },
      { title: '进阶配置与 TUN 模式', href: '/tutorials/advanced/', tag: '进阶' },
    ],
  },
  {
    slug: 'advanced',
    title: '进阶配置与高阶使用教程',
    navLabel: '进阶配置',
    seoTitle: '代理客户端进阶配置教程：TUN 虚拟网卡、自定义分流规则与多端管理 - 梯子TOP',
    seoDescription: '深入讲解桌面与移动端代理客户端的 TUN 虚拟网卡原理、Mihomo 覆写脚本、DNS Fake-IP 机制及多设备协同使用规范。',
    intro: '当基础的一键订阅无法满足开发工作流、特定 AI 服务分流或容器/终端全局接管需求时，就需要理解底层网络机制并合理运用进阶配置。本页重点解析 TUN 虚拟网卡、规则覆写与常见高阶配置注意事项。',
    badge: 'TUN 模式 / 规则覆写 / 多端协同',
    targetUsers: [
      '需要让命令行工具、IDE 插件、本地脚本稳定通过代理联网的研发人员',
      '希望在不破坏机场订阅自动更新的前提下，精细控制特定域名出口地区的进阶用户',
      '在多台电脑与手机间使用同一账号，关注并发设备数与连接稳定性的用户',
    ],
    featureHighlights: [
      { title: 'TUN 虚拟网卡原理', detail: '在操作系统网络层创建虚拟网卡拦截 IP 数据包，彻底解决不遵循系统代理环境变量的软件联网问题。' },
      { title: '非破坏性覆写 (Merge/Script)', detail: '每次订阅更新后自动重新注入个人规则或策略组调整，告别手动改 YAML 每次更新都被覆盖的烦恼。' },
      { title: 'Fake-IP vs Redir-Host', detail: '理解两种常见 DNS 处理模式的差异，合理权衡连接首包响应速度与局域网兼容性。' },
    ],
    clientSlugs: ['clash-verge-rev', 'sing-box-windows', 'surge-ios', 'sing-box-linux'],
    installGuide: {
      title: '启用 TUN 模式前的基础准备',
      summary: 'TUN 涉及系统内核网卡权限，配置前务必做好权限与防火墙检查。',
      steps: [
        'Windows 端在 Clash Verge Rev / Mihomo Party 中安装并启动后台 Service Mode 服务。',
        'macOS 与 Linux 端按提示授予管理员权限或 `CAP_NET_ADMIN` 能力，确保虚拟网卡可正常创建。',
      ],
    },
    configGuide: {
      title: 'Clash Verge Rev 规则覆写实操思路',
      summary: '利用 `prepend-rules` 在所有规则最前端插入自定义分流规则。',
      steps: [
        '在客户端「订阅」卡片右键选择「编辑规则 / 全局扩展配置 (Merge)」。',
        '使用 `prepend-rules` 将需要指定直连或指定走特定策略组的域名放在列表最前面（因为规则是从上到下首次匹配生效）。',
        '保存后查看客户端「连接」面板，验证目标域名是否已命中预期策略组。',
      ],
    },
    subscriptionGuide: {
      title: '多设备使用与订阅链接保护规范',
      summary: '避免账号因并发超限或订阅泄露导致流量异常消耗。',
      steps: [
        '核对所购机场套餐允许的同时在线设备数或 IP 限制说明，避免在超过上限的设备上同时高频并发。',
        '将订阅链接视为账号密码妥善保管，一旦怀疑泄露，立即在用户中心执行「重置订阅链接」。',
      ],
    },
    troubleshootingSteps: [
      { symptom: '开启 TUN 后局域网打印机或 NAS 无法访问', check: '确认配置文件中的 `skip-prefix` 或私有网段直连规则（192.168.0.0/16、10.0.0.0/8）已正确绕过虚拟网卡。' },
      { symptom: '覆写脚本保存后订阅直接报错无法启用', check: '检查 YAML 缩进格式（必须使用空格而非 Tab），并先用最小化规则测试验证语法。' },
    ],
    faqs: [
      { question: '应该一直开着 TUN 模式吗？', answer: '并非必须。如果日常只用浏览器和主流桌面软件，系统代理模式更轻量且不会影响局域网设备访问；仅在需要终端/IDE/游戏等工具走代理时再开启 TUN 模式。' },
      { question: 'Fake-IP 模式会导致内网域名解析异常吗？', answer: '若内部测试环境使用了自定义域名，建议将对应内网域名后缀加入 `fake-ip-filter` 列表中，使其恢复真实 IP 解析。' },
    ],
    relatedLinks: [
      { title: 'Clash 专题与内核说明', href: '/tutorials/clash/', tag: 'Clash' },
      { title: 'Linux 命令行配置教程', href: '/tutorials/linux/', tag: 'Linux' },
      { title: '网络故障排查教程', href: '/tutorials/troubleshooting/', tag: '排错' },
    ],
  },
];

export const AI_TOOLS: AiToolItem[] = [
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    vendor: 'OpenAI',
    category: '通用对话与多模态助手',
    officialUrl: 'https://chatgpt.com/',
    officialStatus: '网页端与桌面/移动端官方应用齐全',
    summary: 'OpenAI 推出的对话式人工智能平台，支持文本推理、代码辅助、图像生成、语音交互及联网检索。使用时需注意所在网络环境处于 OpenAI 官方支持地区，并保持出口 IP 稳定。',
    coreFeatures: ['多模态对话与深度推理模型', '文档/表格/代码解析与实时网页搜索', '支持桌面端（macOS/Windows）及 iOS/Android 官方 App'],
    signupAndLogin: [
      '访问官方入口 chatgpt.com 或下载官方客户端，选择 Sign up 创建账号（支持邮箱注册及 Google / Apple / Microsoft 账号联合登录）。',
      '完成邮箱验证后即可进入对话界面；订阅 Plus/Team 等付费方案需遵循官方支持的支付渠道规范。',
    ],
    windowsUsage: [
      '在 Windows 上可通过 Edge/Chrome 浏览器访问，或在 Microsoft Store 下载 OpenAI 官方 ChatGPT 桌面客户端。',
      '桌面端如需全局快捷键呼出并稳定联网，建议配合 Clash Verge Rev 或 v2rayN 开启规则分流（将 openai.com / chatgpt.com 指向稳定支持地区节点）。',
    ],
    iosUsage: [
      '在官方支持的 Apple App Store 区域搜索下载「ChatGPT」（认准开发者 OpenAI）。',
      '使用 Shadowrocket 或 Stash 时，建议在规则模式中为 OpenAI 相关域名指定单一固定地区策略组，避免频繁自动测速切换不同国家 IP 引发会话中断。',
    ],
    androidUsage: [
      '通过官方 Google Play 商店安装 ChatGPT 官方应用，确保设备具备完整 Google Play 服务基础环境。',
      '在 v2rayNG 或 Clash Meta 中勾选 ChatGPT 走固定地区节点即可。',
    ],
    browserUsage: [
      '使用主流现代浏览器（Chrome / Edge / Safari / Firefox）访问 chatgpt.com，建议避免频繁清除核心登录态 Cookie。',
      '若浏览器插件过多导致页面脚本异常，可先使用无痕窗口验证页面加载状态。',
    ],
    networkDiagnostics: [
      { symptom: '页面提示 Access denied / Something went wrong', causeAndFix: '通常因当前网络出口频繁变动、多人共享出口触发 Cloudflare 保护或当前节点地区不在官方支持列表所致。可尝试切换至官方支持地区的低负载节点并刷新页面。' },
      { symptom: '对话输出到一半中断或一直转圈', causeAndFix: '检查 WebSocket / SSE 流式响应是否被本地代理超时断开，或晚高峰链路丢包导致长连接中断。' },
    ],
    supportedRegionsAndLimits: [
      'ChatGPT 仅在 OpenAI 官方公布的受支持国家与地区提供服务，具体地区清单以 OpenAI Help Center 最新公告为准。',
      '不同套餐（Free / Plus / Pro / Team）在模型调用次数、上下文长度与并发速率上存在官方配额限制。',
    ],
    securityAndPrivacy: [
      '切勿在公共或共享代理节点下输入公司敏感源码、个人身份证件或隐私财务数据，建议开启两步验证 (MFA) 保护账号安全。',
      '可在官方设置 Data Controls 中按需管理对话是否用于模型训练。',
    ],
    faqs: [
      { question: '为什么有时候同一节点昨天能打开，今天网页报错？', answer: '可能是出口 IP 在不同服务商间被临时限流或网络路由抖动。建议保持使用稳定的正规支持地区线路，并避免频繁在多个国家节点间来回切换。' },
      { question: '桌面端客户端打不开登录页怎么办？', answer: '桌面端登录常调用系统默认浏览器或独立网络模块，若仅开了浏览器扩展代理而未开系统代理/TUN 模式，桌面端将无法完成登录握手。' },
    ],
  },
  {
    slug: 'claude',
    name: 'Claude',
    vendor: 'Anthropic',
    category: '长文本推理与编程助手',
    officialUrl: 'https://claude.ai/',
    officialStatus: '网页端、桌面端及移动端官方应用均已上线',
    summary: 'Anthropic 开发的 AI 助手，以严谨的长文本理解、结构化写作和高质量代码生成见长。Claude 对账号所在地区一致性及手机号/邮箱验证合规性要求较高。',
    coreFeatures: ['超长上下文窗口文档分析与 Artifacts 实时预览', '优秀的编程重构与技术文档撰写能力', '支持 Windows/macOS 桌面端及 iOS/Android 客户端'],
    signupAndLogin: [
      '访问 claude.ai 使用个人常用邮箱或 Google 账号注册，首次注册通常需要完成官方支持的短信验证码校验。',
      '登录过程中保持网络出口地区一致，避免登录跳转期间频繁更换节点。',
    ],
    windowsUsage: [
      '可通过浏览器访问网页版，或从官网下载 Claude Windows 桌面端；桌面端需依赖系统代理或 TUN 模式连接网络。',
    ],
    iosUsage: [
      '从官方支持地区的 App Store 下载「Claude by Anthropic」。使用小火箭/Stash 时，固定对应支持地区节点分流即可。',
    ],
    androidUsage: [
      '通过 Google Play 下载官方 Claude 应用，配合 v2rayNG 或 Clash Meta 分应用代理保持连接稳定。',
    ],
    browserUsage: [
      '直接使用现代浏览器访问 claude.ai，建议保持正常时区与浏览器语言环境一致。',
    ],
    networkDiagnostics: [
      { symptom: '访问 claude.ai 提示地区不可用或页面空白', causeAndFix: '检查当前节点所属国家/地区是否在 Anthropic 官方支持名单内，或清除该站点异常缓存后重试。' },
      { symptom: '上传大文件后响应超时', causeAndFix: '检查本地网络上传带宽稳定性，过大的单文件可拆分为多份文本提高成功率。' },
    ],
    supportedRegionsAndLimits: [
      'Anthropic 对服务可用国家和地区有明确清单，请以官方帮助文档公布的 Supported Countries 为准。',
      '免费版与 Pro/Team 版均设有动态窗口期消息配额限制，长对话会更快消耗窗口额度。',
    ],
    securityAndPrivacy: [
      '遵守 Anthropic 使用政策，切勿共享账号给他人异地同时登录，以免触发官方安全保护机制。',
    ],
    faqs: [
      { question: 'Claude 对出口地区稳定性要求高吗？', answer: '是的，建议为 Claude 配置专门的固定地区策略组，不要开启自动测速频繁跳动至不同国家。' },
    ],
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    vendor: 'Google',
    category: '多模态与 Google 生态集成 AI',
    officialUrl: 'https://gemini.google.com/',
    officialStatus: '网页端与移动端已集成至 Google 生态',
    summary: 'Google 推出的新一代多模态人工智能助手，深度联动 Gmail、Google Docs、Drive 与 Android 系统，支持超长上下文与多语言实时分析。',
    coreFeatures: ['原生多模态理解（文本、图片、音视频与代码）', '与 Google Workspace 套件及 NotebookLM 协同', 'Deep Research 深度研究报告生成'],
    signupAndLogin: [
      '使用标准 Google 账号登录 gemini.google.com 即可使用，无需额外独立注册体系。',
      '确保 Google 账号本身的年龄信息与服务地区设置符合官方要求。',
    ],
    windowsUsage: [
      '通过 Chrome/Edge 浏览器直接访问，配合 Clash Verge Rev 或 v2rayN 将 Google/Gemini 域名走官方支持地区节点。',
    ],
    iosUsage: [
      '在支持的 App Store 地区下载「Google Gemini」独立 App 或在 Google App 内切换使用。',
    ],
    androidUsage: [
      '通过 Google Play 更新或安装 Gemini 官方应用，部分设备可将其设为系统默认数字助理。',
    ],
    browserUsage: [
      '建议使用 Chrome 浏览器登录同一 Google 账号，方便同步历史记录与导出至 Google Docs。',
    ],
    networkDiagnostics: [
      { symptom: '提示 Gemini is not available in your country', causeAndFix: '检查代理节点当前所处地区是否在 Google Gemini 支持列表内（部分地区如香港等不在网页端支持范围，需核对官方最新支持地区）。' },
    ],
    supportedRegionsAndLimits: [
      '可用性与部分高级功能（如 Gemini Advanced / Workspace 集成）受 Google 账号归属地区及当地法规约束，以 Google 官方支持页为准。',
    ],
    securityAndPrivacy: [
      '建议开启 Google 账号两步验证，并在「Gemini 应用活动记录」中自主设置历史保留周期。',
    ],
    faqs: [
      { question: '为什么开了代理访问 Gemini 还是提示地区不支持？', answer: '除了检查当前出口节点是否属于官方支持地区外，还需确认 Google 账号本身的「服务地区设置」与浏览器未残留旧地区定位缓存。' },
    ],
  },
  {
    slug: 'perplexity',
    name: 'Perplexity',
    vendor: 'Perplexity AI',
    category: 'AI 实时搜索引擎',
    officialUrl: 'https://www.perplexity.ai/',
    officialStatus: '网页端、桌面端与移动端全平台可用',
    summary: '以实时联网检索和可追溯引用来源为核心的 AI 问答引擎，适合快速调研资料、核对事实出处及学术文献初筛。',
    coreFeatures: ['每次回答均附带可点击核验的原始网页引用来源', '支持 Pro Search 多步推理检索与专注模式切换', '支持切换多种底层模型开展对照分析'],
    signupAndLogin: [
      '支持免登录体验基础搜索；点击 Sign up 可通过邮箱验证码、Google 或 Apple ID 登录以保存历史线程 (Threads)。',
    ],
    windowsUsage: [
      '可直接在浏览器访问，或安装官方桌面客户端；网络配置上只需常规稳定的海外连通即可顺畅加载引用网页。',
    ],
    iosUsage: [
      '在 App Store 下载「Perplexity」官方应用，iOS 端在常规规则分流模式下即可正常使用。',
    ],
    androidUsage: [
      '通过 Google Play 获取官方应用，在 v2rayNG/Clash 中配置好常规规则即可。',
    ],
    browserUsage: [
      '网页端体验完整，也可将 Perplexity 设为浏览器默认搜索引擎之一以便快速调用。',
    ],
    networkDiagnostics: [
      { symptom: '人机验证循环或加载缓慢', causeAndFix: '通常因当前节点出口同时有大量自动化请求所致，更换一个相对安静的低负载节点并刷新页面即可。' },
    ],
    supportedRegionsAndLimits: [
      '免费版每日提供有限次数的 Pro Search，基础快速搜索无硬性次数限制；具体服务条款以官网说明为准。',
    ],
    securityAndPrivacy: [
      '可在设置中关闭 AI Data Retention，避免搜索提问用于改进模型。',
    ],
    faqs: [
      { question: 'Perplexity 的回答完全准确吗？', answer: '任何 AI 搜索都可能存在理解偏差，使用 Perplexity 的核心价值在于点击它列出的原始参考链接亲自核实来源。' },
    ],
  },
  {
    slug: 'deepseek',
    name: 'DeepSeek',
    vendor: '深度求索',
    category: '国产开源大模型与推理平台',
    officialUrl: 'https://chat.deepseek.com/',
    officialStatus: '国内可直接正常访问，无需海外代理',
    summary: '国内深度求索推出的高性能大语言模型与推理平台，在中文理解、数学推理与代码辅助方面表现突出。日常国内网络可直接高速访问，无需走海外代理节点。',
    coreFeatures: ['深度思考推理模式与联网搜索', '高性价比开放 API 与开源模型生态', '支持代码解析、文件上传与中文长文处理'],
    signupAndLogin: [
      '访问 chat.deepseek.com 支持国内手机号验证码、微信扫码或邮箱直接注册登录。',
    ],
    windowsUsage: [
      '通过浏览器直接打开即可；若电脑同时开启了代理软件，务必确保 `deepseek.com` 处于 `DIRECT`（直连）规则中，以免绕行海外反而变慢。',
    ],
    iosUsage: [
      '在中国大陆区 App Store 即可直接搜索下载官方「DeepSeek」应用，使用小火箭或 Stash 时保持规则模式直连即可。',
    ],
    androidUsage: [
      '通过各大国内正规应用商店或官网下载安装，并在代理软件分应用代理中将其设为直连/绕过。',
    ],
    browserUsage: [
      '国内网络直接打开响应极快；如遇连接缓慢，首先检查代理客户端是否误开启了「全局代理」导致流量绕远。',
    ],
    networkDiagnostics: [
      { symptom: '提示服务器繁忙，请稍后再试', causeAndFix: '多为官方算力高峰期并发排队，与本地代理网络无关，等待片刻重试或避开高峰即可。' },
    ],
    supportedRegionsAndLimits: [
      '面向全球多数地区开放访问，网页与官方 App 当前免费提供基础对话与深度思考功能。',
    ],
    securityAndPrivacy: [
      '注意不要在公开网页对话中上传企业保密协议或个人敏感隐私信息。',
    ],
    faqs: [
      { question: '用 DeepSeek 需要开梯子吗？', answer: '不需要！国内网络直连即可访问。如果开了梯子反而变慢或报错，请确认代理软件处于「规则模式」并让 DeepSeek 走直连。' },
    ],
  },
  {
    slug: 'cursor',
    name: 'Cursor',
    vendor: 'Anysphere',
    category: 'AI 原生代码编辑器',
    officialUrl: 'https://www.cursor.com/',
    officialStatus: 'Windows / macOS / Linux 全桌面平台可用',
    summary: '基于 VS Code 深度定制的 AI 原生集成开发环境，具备项目级代码索引、Tab 智能续写与多文件 Agent 协同编辑能力。由于其内置语言服务器与模型接口均需高频访问海外 API，对桌面端代理稳定性要求较高。',
    coreFeatures: ['Codebase 全库上下文检索与对话', 'Composer / Agent 多文件自动重构', '支持导入现有 VS Code 插件与快捷键配置'],
    signupAndLogin: [
      '下载安装 Cursor 后点击登录，在自动弹出的默认浏览器中完成账号注册（支持 GitHub / Google / 邮箱）。',
    ],
    windowsUsage: [
      'Cursor 内部存在多个独立后台进程（如 Node/Extension Host），仅靠浏览器扩展代理无法让编辑器联网。务必在 Clash Verge Rev 或 v2rayN 中开启「系统代理」，遇到终端或插件超时时建议开启「TUN 模式」。',
    ],
    iosUsage: [
      'Cursor 为桌面端 IDE，暂无 iOS 独立代码编辑应用。',
    ],
    androidUsage: [
      'Cursor 为桌面端 IDE，暂无 Android 独立应用。',
    ],
    browserUsage: [
      '账号计费、团队管理与 API 用量查看需通过浏览器访问 cursor.com 个人控制台完成。',
    ],
    networkDiagnostics: [
      { symptom: '编辑器右下角提示 Connection failed 或 Tab 补全卡死', causeAndFix: '检查 Cursor 设置中的 HTTP/2 支持状态：可在 Cursor Settings 搜索 `http2`，尝试勾选 `Disable HTTP/2`（回退 HTTP/1.1 常可解决部分代理链路的流式连接中断问题），同时确认客户端已开启 TUN 或系统代理。' },
    ],
    supportedRegionsAndLimits: [
      '遵循底层所选模型（如 Claude/OpenAI/Gemini）及 Cursor 官方订阅条款，部分地区访问底层模型可能受限于官方服务政策。',
    ],
    securityAndPrivacy: [
      '涉及商业核心代码库时，建议在 Cursor Settings 中启用「Privacy Mode」，确保代码片段不被保留用于模型训练。',
    ],
    faqs: [
      { question: '为什么浏览器能上外网，但 Cursor 里的对话一直报错？', answer: '常见原因有两个：一是桌面应用没有走代理（需开系统代理或 TUN）；二是 HTTP/2 兼容性问题，可在 Cursor 设置中开启 Disable HTTP/2 测试。' },
    ],
  },
  {
    slug: 'github-copilot',
    name: 'GitHub Copilot',
    vendor: 'GitHub / Microsoft',
    category: 'IDE 编程补全与开发助手',
    officialUrl: 'https://github.com/features/copilot',
    officialStatus: '支持 VS Code、JetBrains、Visual Studio 等主流 IDE',
    summary: 'GitHub 官方推出的 AI 编程助手，深度集成于主流代码编辑器及 GitHub 网页端，提供实时代码补全、单元测试生成与 Copilot Chat 问答。',
    coreFeatures: ['低延迟行内代码建议与多模型 Chat', '支持 VS Code、JetBrains 全家桶、Neovim 等', '支持企业级代码库合规策略管理'],
    signupAndLogin: [
      '需拥有 GitHub 账号，在 github.com 开通 Free/Pro 或企业版授权后，在 IDE 插件侧边栏完成 OAuth 授权登录。',
    ],
    windowsUsage: [
      '在 VS Code / JetBrains 设置中配置好代理，或在代理客户端（Clash Verge Rev / v2rayN）开启系统代理与 TUN 模式，确保 `api.githubcopilot.com` 连接畅通。',
    ],
    iosUsage: [
      '可在 GitHub 官方 iOS App 中结合支持的账户权限体验移动端代码讨论与 Copilot 功能。',
    ],
    androidUsage: [
      '可在 GitHub 官方 Android App 中使用对应的移动端集成功能。',
    ],
    browserUsage: [
      '支持在 GitHub.com 网页端直接调用 Copilot 对仓库 PR、Issue 进行总结与代码解释。',
    ],
    networkDiagnostics: [
      { symptom: 'IDE 插件提示无法连接 Copilot 服务器或证书校验失败', causeAndFix: '检查 IDE 自身的 Proxy Settings 是否填写了正确的本地端口（如 `http://127.0.0.1:7890`），若存在公司内网代理证书拦截需按企业 IT 规范配置 CA 证书。' },
    ],
    supportedRegionsAndLimits: [
      '可用性遵循 GitHub 官方服务条款与受限制地区合规清单，Free 计划每月有一定次数的代码补全和对话限额。',
    ],
    securityAndPrivacy: [
      '个人与企业用户可在 GitHub Copilot 设置中关闭「允许 GitHub 使用我的代码片段进行产品改进」及公共代码匹配过滤。',
    ],
    faqs: [
      { question: 'JetBrains IDE 开启系统代理后 Copilot 还是连不上怎么办？', answer: 'JetBrains 系列 IDE 拥有独立的 HTTP Proxy 设置面板（Appearance & Behavior -> System Settings -> HTTP Proxy），建议将其设为 Auto-detect proxy settings 或手动填入本地代理端口。' },
    ],
  },
  {
    slug: 'windsurf',
    name: 'Windsurf',
    vendor: 'Codeium (Exafunction)',
    category: 'Agentic AI 代码编辑器',
    officialUrl: 'https://codeium.com/windsurf',
    officialStatus: '支持 Windows / macOS / Linux 桌面端',
    summary: 'Codeium 推出的新一代 AI 原生 IDE，通过 Cascade 引擎实现深度的工程上下文感知、自动终端命令执行与代码修改协同。',
    coreFeatures: ['Cascade 多步骤编码与终端协同', '自动上下文追踪与跨文件精准编辑', '兼容 VS Code 插件生态'],
    signupAndLogin: [
      '前往官网下载安装对应系统版本，启动后使用 Codeium 账号登录授权。',
    ],
    windowsUsage: [
      '与 Cursor 类似，Windsurf 后台语言服务和终端联动强烈依赖系统代理或 TUN 虚拟网卡模式，建议使用 Clash Verge Rev 或 Mihomo Party 并开启 TUN 以获得完整连通性。',
    ],
    iosUsage: ['暂无独立 iOS 编辑器。'],
    androidUsage: ['暂无独立 Android 编辑器。'],
    browserUsage: ['账号套餐管理与用量查询可在官网个人中心通过浏览器完成。'],
    networkDiagnostics: [
      { symptom: 'Cascade 长时间处于 Thinking 或无响应', causeAndFix: '首先确认代理客户端未断开且系统代理/TUN 已接管 Windsurf 进程；检查网络延迟与是否存在本地防火墙拦截编辑器出站请求。' },
    ],
    supportedRegionsAndLimits: [
      '免费层与 Pro 层提供不同额度的 Flow Action Credits，具体条款以 Codeium 官方最新说明为准。',
    ],
    securityAndPrivacy: [
      '企业或敏感项目开发前，可在账户设置中核对零数据保留 (Zero Data Retention) 等隐私选项状态。',
    ],
    faqs: [
      { question: 'Windsurf 在 Linux 桌面端怎么配置网络？', answer: '可在 Linux 安装 Clash Verge Rev 桌面版并开启 TUN 模式，或在终端导出代理环境变量后直接从该终端输入 `windsurf` 启动编辑器。' },
    ],
  },
  {
    slug: 'midjourney',
    name: 'Midjourney',
    vendor: 'Midjourney, Inc.',
    category: 'AI 图像创作平台',
    officialUrl: 'https://www.midjourney.com/',
    officialStatus: '独立网页版与 Discord 频道双入口可用',
    summary: '全球知名的 AI 图像生成平台，现已全面支持独立网页端创作界面 (midjourney.com) 以及传统的 Discord Bot 交互模式。',
    coreFeatures: ['高审美水准的艺术与写实图像生成', '网页版可视化参数调节、局部重绘与图生图', '支持个人风格参考 (sref) 与角色一致性控制'],
    signupAndLogin: [
      '网页版支持通过 Google 账号或 Discord 账号登录 midjourney.com；使用前需了解官方当前付费订阅政策。',
    ],
    windowsUsage: [
      '使用浏览器直接访问网页版，或使用 Discord Windows 桌面端；由于涉及大量高清图片预览与上传，建议代理带宽稳定。',
    ],
    iosUsage: [
      '可通过 Safari 访问网页版，或在非大陆区 App Store 下载官方 Discord 客户端进行操作。',
    ],
    androidUsage: [
      '通过 Chrome 访问网页版或使用 Discord Android 客户端。',
    ],
    browserUsage: [
      '官方网页版界面操作直观、加载速度快，是目前最推荐的日常使用入口。',
    ],
    networkDiagnostics: [
      { symptom: '图片一直处于模糊加载状态或 Discord 语音/图片卡顿', causeAndFix: '图片资源通常托管在海外 CDN，建议检查代理规则中是否将相关图片 CDN 域名纳入代理，并选择带宽充裕的节点。' },
    ],
    supportedRegionsAndLimits: [
      'Midjourney 目前主要面向付费订阅用户开放生成额度（具体试用政策以官方公告为准），同时需遵守其社区内容安全规范。',
    ],
    securityAndPrivacy: [
      '标准基础套餐生成的图像默认会在社区画廊公开展示，如需私有隐身生成需核对官方对应高阶套餐说明。',
    ],
    faqs: [
      { question: '现在用 Midjourney 还必须注册 Discord 吗？', answer: '目前官方网页端已向广大用户开放，并支持使用 Google 账号直接登录创作，不再强制仅限 Discord 操作。' },
    ],
  },
  {
    slug: 'runway',
    name: 'Runway',
    vendor: 'Runway AI',
    category: 'AI 视频生成与创意剪辑',
    officialUrl: 'https://runwayml.com/',
    officialStatus: '网页端与 iOS 官方应用可用',
    summary: '专注于 AI 视频生成（Gen-3 Alpha 等模型）与智能视频编辑的创意平台，适合影视后期、广告预览与短视频视觉创作。',
    coreFeatures: ['文本/图片生成高画质动态视频', '智能抠像、运动笔刷与镜头语言控制', '云端渲染队列与多格式导出'],
    signupAndLogin: [
      '访问 runwayml.com 注册个人账号（支持邮箱、Google 或 Apple ID），新账号通常附带少量体验点数 (Credits)。',
    ],
    windowsUsage: [
      '主要通过现代桌面浏览器（Chrome / Edge）运行网页端工作台；由于需要上传高清参考素材与下载视频成片，建议选择上传/下载稳定的节点。',
    ],
    iosUsage: [
      '可在支持的 App Store 区域搜索下载「RunwayML」iOS 官方应用。',
    ],
    androidUsage: [
      'Android 端目前建议通过手机浏览器访问网页版管理任务与预览成品。',
    ],
    browserUsage: [
      '建议使用开启硬件加速的 Chrome 或 Edge 浏览器以获得流畅的时间线预览体验。',
    ],
    networkDiagnostics: [
      { symptom: '上传参考图片或视频素材失败', causeAndFix: '上传大体积素材对代理上行链路稳定性要求较高，可先压缩素材体积并切换低丢包节点重试。' },
    ],
    supportedRegionsAndLimits: [
      '生成视频消耗账户 Credits 积分，免费体验积分有限且不可商用，商业使用条款以官方定价页为准。',
    ],
    securityAndPrivacy: [
      '上传原创素材前请阅读 Runway 服务条款中关于用户内容授权与隐私存储的说明。',
    ],
    faqs: [
      { question: 'Runway 生成视频特别慢是什么原因？', answer: '视频渲染完全在 Runway 云端 GPU 集群完成，排队耗时取决于当前全网算力负载与账户套餐优先级，与本地网速关系不大；本地网络主要影响素材上传和成片下载速度。' },
    ],
  },
  {
    slug: 'grok',
    name: 'Grok',
    vendor: 'xAI',
    category: '实时社交信息流 AI 助手',
    officialUrl: 'https://grok.com/',
    officialStatus: '独立网页端、iOS/Android 应用及 X 平台集成可用',
    summary: 'xAI 开发的对话与图像生成助手，具备实时检索 X (原 Twitter) 公开讨论流与网页信息的能力，拥有独立入口 grok.com 及移动端应用。',
    coreFeatures: ['实时热点追踪与公开信息流分析', 'Think 深度推理与 DeepSearch 检索模式', '内置图像生成与文档解析功能'],
    signupAndLogin: [
      '可通过 grok.com 或 X 平台账号体系登录使用，部分高级调用额度关联 X Premium 或 SuperGrok 订阅。',
    ],
    windowsUsage: [
      '通过浏览器访问 grok.com，在代理规则中将 `grok.com`、`x.ai` 及 `x.com` 统一分配至同一稳定海外节点。',
    ],
    iosUsage: [
      '在官方支持的 App Store 地区下载独立「Grok」应用或通过 X 客户端内置入口使用。',
    ],
    androidUsage: [
      '通过 Google Play 获取官方「Grok」应用或使用网页版。',
    ],
    browserUsage: [
      '浏览器直接访问 grok.com 体验流畅，注意保持 X 平台关联域名的代理规则一致。',
    ],
    networkDiagnostics: [
      { symptom: '登录后界面一直加载或图像无法显示', causeAndFix: '检查是否遗漏了 `x.ai` 或图片静态资源域名的分流规则，导致主页面走代理而静态资源直连超时。' },
    ],
    supportedRegionsAndLimits: [
      '具体地区可用性与免费对话频率限制以 xAI / X 官方实时政策为准。',
    ],
    securityAndPrivacy: [
      '使用前可在隐私设置中查看对话数据是否用于模型训练的开关选项。',
    ],
    faqs: [
      { question: '用 Grok 必须购买 X 会员吗？', answer: 'xAI 已在部分支持地区向免费用户开放基础体验额度，但高频调用或高阶功能仍需相应订阅计划。' },
    ],
  },
  {
    slug: 'notebooklm',
    name: 'NotebookLM',
    vendor: 'Google',
    category: '基于个人资料库的 AI 研究笔记本',
    officialUrl: 'https://notebooklm.google.com/',
    officialStatus: '网页端与官方移动端应用均已推出',
    summary: 'Google 推出的个人知识库与研究助手，严格围绕用户上传的 PDF、网页、Google Docs、音视频资料进行归纳、问答与双人播客音频摘要 (Audio Overviews) 生成。',
    coreFeatures: ['基于指定来源回答并精准标注原文引用出处，减少幻觉', '一键生成双人对话式音频播客概览与思维导图', '支持单笔记本导入多份大型文献与网页链接'],
    signupAndLogin: [
      '使用标准 Google 账号访问 notebooklm.google.com 即可创建个人笔记本。',
    ],
    windowsUsage: [
      '通过 Chrome/Edge 浏览器访问网页版，在代理软件中与 Google/Gemini 共用同一支持的海外节点。',
    ],
    iosUsage: [
      '支持通过 Safari 网页版使用，亦可在支持的 App Store 地区下载「NotebookLM」官方移动应用。',
    ],
    androidUsage: [
      '可通过 Google Play 下载官方「NotebookLM」应用或使用手机浏览器访问。',
    ],
    browserUsage: [
      '桌面端大屏浏览器最适合多源文献对照阅读，点击回答中的数字角标可直接定位原文段落。',
    ],
    networkDiagnostics: [
      { symptom: '导入外部网页 URL 失败', causeAndFix: '目标网页自身设置了反爬屏蔽或需要登录后才能查看，可改为手动复制文本或导出 PDF 后再上传。' },
    ],
    supportedRegionsAndLimits: [
      '服务可用地区与 Google Gemini 基本一致，需使用受支持地区网络与符合年龄要求的 Google 账号。',
    ],
    securityAndPrivacy: [
      'Google 官方说明个人版及企业版上传至 NotebookLM 的资料默认不会用于训练通用基础模型，但仍建议遵循所在机构的数据安全规范。',
    ],
    faqs: [
      { question: 'NotebookLM 支持中文资料和中文音频概览吗？', answer: '支持上传中文 PDF 与网页资料，并且官方已逐步支持包括中文在内的多语言音频概览输出。' },
    ],
  },
];

export const TUTORIAL_PORTAL_ENTRIES: TutorialPortalEntry[] = [
  {
    title: 'Windows 客户端完整选型与配置教程',
    href: '/tutorials/windows/',
    category: 'hot',
    platform: 'Windows',
    summary: 'Clash Verge Rev、v2rayN、Mihomo Party、sing-box 与 NekoRay 维护状态与导入实操。',
    badge: '热门',
  },
  {
    title: 'Shadowrocket 小火箭从获取到规则配置',
    href: '/tutorials/shadowrocket/',
    category: 'hot',
    platform: 'iOS',
    summary: '外区商店合规获取提醒、订阅添加、全局路由「配置」模式与连通性测试。',
    badge: '热门',
  },
  {
    title: 'ChatGPT 合规网络配置与常见报错排查',
    href: '/tutorials/ai-tools/chatgpt/',
    category: 'hot',
    platform: 'AI 工具',
    summary: '覆盖网页端与桌面/移动端连接诊断、地区支持说明及账号安全规范。',
    badge: '热门',
  },
  {
    title: 'macOS Apple Silicon 代理与终端协同指南',
    href: '/tutorials/macos/',
    category: 'latest',
    platform: 'macOS',
    summary: '详解 M 系列芯片客户端选择、Stash iCloud 同步与 Terminal 代理补全。',
    badge: '最新',
  },
  {
    title: 'Cursor 与 Windsurf AI IDE 联网排错教程',
    href: '/tutorials/ai-tools/cursor/',
    category: 'latest',
    platform: 'AI 工具',
    summary: '解决浏览器能通但 IDE 对话超时、HTTP/2 断开及 TUN 虚拟网卡接管问题。',
    badge: '最新',
  },
  {
    title: 'Android 客户端防后台被杀与分应用代理',
    href: '/tutorials/android/',
    category: 'latest',
    platform: 'Android',
    summary: 'v2rayNG 与 Clash Meta 安全下载源核对、电池白名单与国内 App 绕过配置。',
    badge: '最新',
  },
  {
    title: '新手入门：订阅链接导入与基础分流原理',
    href: '/tutorials/clash/',
    category: 'beginner',
    platform: '全平台',
    summary: '看懂节点、订阅、规则模式与全局模式的区别，避免常见误操作。',
    badge: '入门',
  },
  {
    title: '机场选购与使用入门指南',
    href: '/guides/beginner-selection-guide/',
    category: 'beginner',
    platform: '基础指南',
    summary: '结合客户端兼容、月付试错与价格核验方法，完成首次安全配置。',
    badge: '入门',
  },
  {
    title: 'TUN 虚拟网卡、规则覆写与多设备协同',
    href: '/tutorials/advanced/',
    category: 'advanced',
    platform: '进阶专题',
    summary: '面向开发者与多端用户的非破坏性 YAML 覆写与私有网段绕过配置。',
    badge: '进阶',
  },
  {
    title: 'Linux sing-box / Mihomo 与 CLI 代理配置',
    href: '/tutorials/linux/',
    category: 'advanced',
    platform: 'Linux',
    summary: 'systemd 守护进程托管、journalctl 日志排查与环境变量规范。',
    badge: '进阶',
  },
  {
    title: '网络故障排查四步定位法',
    href: '/tutorials/troubleshooting/',
    category: 'troubleshooting',
    platform: '网络排错',
    summary: '快速排查节点全红超时、系统时间偏差、DNS 异常与关闭软件后断网问题。',
    badge: '排错',
  },
  {
    title: 'Claude / Gemini 官方支持地区与连接诊断',
    href: '/tutorials/ai-tools/claude/',
    category: 'troubleshooting',
    platform: 'AI 工具',
    summary: '保持出口地区一致性、区分官方地区限制与本地链路故障的方法。',
    badge: '排错',
  },
];

export const PHASE_2_PENDING_ARTICLES = [
  { channel: 'Windows 客户端教程', title: 'Clash Verge Rev 覆写脚本与 DNS 精细化配置实战', plannedRoute: '/guides/clash-verge-rev-script-guide/' },
  { channel: 'Windows 客户端教程', title: 'v2rayN 双内核切换（Xray 与 sing-box）对比实测教程', plannedRoute: '/guides/v2rayn-core-switch-guide/' },
  { channel: 'macOS 客户端教程', title: 'macOS 终端、Homebrew 与 Docker 代理环境配置详解', plannedRoute: '/guides/macos-terminal-proxy-guide/' },
  { channel: 'iOS 客户端教程', title: 'Stash 与 Shadowrocket 规则配置及电池续航对比说明', plannedRoute: '/guides/ios-stash-vs-shadowrocket/' },
  { channel: 'Android 客户端教程', title: 'Android 分应用代理白名单与国产系统保活清单', plannedRoute: '/guides/android-per-app-proxy-guide/' },
  { channel: 'Linux 客户端教程', title: 'Ubuntu / Debian 下 sing-box TUN 透明代理部署笔记', plannedRoute: '/guides/linux-sing-box-systemd/' },
  { channel: 'Clash 专题教程', title: 'Mihomo 内核 YAML 配置文件结构与常见规则集解析', plannedRoute: '/guides/mihomo-yaml-structure-guide/' },
  { channel: 'Shadowrocket 小火箭教程', title: 'Shadowrocket 本地配置模块编写与连通性排错手册', plannedRoute: '/guides/shadowrocket-module-guide/' },
  { channel: '网络故障排查教程', title: '代理环境 DNS 泄漏检测原理与本地修复方法', plannedRoute: '/guides/dns-leak-check-and-fix/' },
  { channel: '进阶配置与使用教程', title: 'WSL2 镜像网络模式与宿主机代理协同配置指南', plannedRoute: '/guides/wsl2-proxy-integration/' },
  { channel: 'AI 工具网络配置教程', title: 'AI 编程工具（Cursor / Copilot / Windsurf）代理稳定性优化清单', plannedRoute: '/guides/ai-ide-network-optimization/' },
];

export function getClientBySlug(slug: string): ClientItem | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}

export function getClientsByPlatform(platform: ClientItem['platform']): ClientItem[] {
  return CLIENTS.filter((c) => c.platform === platform);
}

export function getChannelBySlug(slug: string): PlatformChannel | undefined {
  return PLATFORM_CHANNELS.find((ch) => ch.slug === slug);
}

export function getAiToolBySlug(slug: string): AiToolItem | undefined {
  return AI_TOOLS.find((t) => t.slug === slug);
}
