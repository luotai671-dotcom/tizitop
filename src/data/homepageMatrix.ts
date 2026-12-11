export type MatrixGroup = 'recommend' | 'network' | 'pricing' | 'scenario' | 'tutorial';

export interface MatrixSection {
  id: string;
  order: number;
  title: string;
  group: MatrixGroup;
  groupLabel: string;
  targetHref: string;
  targetLabel: string;
  intro: string;
  points: string[];
  analysis: string;
  layoutVariant: 'highlight' | 'table' | 'split' | 'guide' | 'card-grid';
}

export const MATRIX_GROUPS: Array<{ id: 'all' | MatrixGroup; label: string }> = [
  { id: 'all', label: '全部 20 大板块' },
  { id: 'recommend', label: '推荐与榜单' },
  { id: 'network', label: '线路与晚高峰' },
  { id: 'pricing', label: '价格与计费' },
  { id: 'scenario', label: '场景与应用' },
  { id: 'tutorial', label: '客户端与避坑' },
];

export const TWENTY_SECTIONS: MatrixSection[] = [
  {
    id: 'sec-1',
    order: 1,
    title: '2027机场推荐总览',
    group: 'recommend',
    groupLabel: '推荐与榜单',
    targetHref: '/airport-recommendation/',
    targetLabel: '进入机场推荐总览页',
    intro:
      '机场推荐总览板块聚焦不同网络环境下的基础选型逻辑。用户在挑选梯子时，通常需要在预算区间、线路传输方式、客户端兼容性与售后透明度之间取得平衡，而非单纯追逐宣传速率。',
    points: [
      '明确自身核心用途：网页查阅、AI 工具交互、高清流媒体或远程开发',
      '核对传输协议支持：优先考虑 Trojan、VLESS Reality 或 Hysteria2',
      '确认设备并发规则：区分限制在线 IP 数与不限设备数的套餐差异',
      '先月付试用再做长期决策，降低未知网络波动带来的试错成本',
    ],
    analysis:
      '梯子TOP在总览中坚持公开资料可核验原则：对尚未完成实测或品牌方未公开的参数统一标注“待核验”或“资料未提供”，帮助读者建立客观的横向参考基准。',
    layoutVariant: 'highlight',
  },
  {
    id: 'sec-2',
    order: 2,
    title: '2027机场排行榜',
    group: 'recommend',
    groupLabel: '推荐与榜单',
    targetHref: '/rankings/',
    targetLabel: '查看完整机场排行榜',
    intro:
      '机场排行榜并非简单的单一分数排序，而是将线路架构、协议栈完整度、套餐价格透明度与资料更新时间拆分为独立维度的结构化榜单，便于用户按自身优先级筛选。',
    points: [
      '架构维度：区分 IEPL/IPLC 跨境专线、BGP 多线中转与普通直连节点',
      '透明度维度：核对官网是否写明流量重置周期、倍率规则与设备限制',
      '协议维度：评估主流开源客户端订阅链接的开箱即用程度',
      '更新状态：标注信息核验时间，未确认的数据列为待核验',
    ],
    analysis:
      '以下为排行榜核心评估维度结构表（具体品牌入库数据随第二、三阶段核验进度持续补充，不预设虚假跑分）：',
    layoutVariant: 'table',
  },
  {
    id: 'sec-3',
    order: 3,
    title: '新手机场推荐',
    group: 'recommend',
    groupLabel: '推荐与榜单',
    targetHref: '/beginner-airports/',
    targetLabel: '进入新手机场推荐专题',
    intro:
      '初次接触机场与代理客户端的新手用户，最容易在复杂术语和订阅格式中迷失。新手机场推荐重点关注引导文档是否清晰、一键导入兼容性以及小额月付门槛。',
    points: [
      '优先选择提供图文教程与常见报错说明的服务商',
      '确认支持 Clash Verge、Shadowrocket 等主流客户端的一键订阅导入',
      '避开仅支持年付或强制绑定专用闭源客户端的方案',
      '从 100GB 以内的小额月付套餐开始验证本地宽带兼容性',
    ],
    analysis:
      '新手阶段无需盲目追求高价专线或超大流量包，先跑通本地网络分流规则与日常订阅更新流程，比单纯购买高配置套餐更重要。',
    layoutVariant: 'guide',
  },
  {
    id: 'sec-4',
    order: 4,
    title: '稳定机场推荐',
    group: 'recommend',
    groupLabel: '推荐与榜单',
    targetHref: '/stable-airports/',
    targetLabel: '进入稳定机场推荐专题',
    intro:
      '长期主力使用场景下，连接的连续性与跨时段可用率远比峰值下载速度更关键。稳定机场推荐关注多入口冗余设计、异常节点自动切换机制以及运维团队的响应透明度。',
    points: [
      '多地域入口冗余：同时具备电信、联通、移动优化入口以分散单线故障',
      '公告与状态页机制：节点维护或线路调整时是否及时发布说明',
      '落地机房分散度：避免所有节点集中于单一上游供应商导致连带失效',
      '合理的负载控制：通过透明的流量配额防止少数用户长期占满共享带宽',
    ],
    analysis:
      '需要说明的是，任何跨国网络服务都无法承诺绝对零波动，因此建议主力用户准备一套不同线路架构的按量计费方案作为备用。',
    layoutVariant: 'split',
  },
  {
    id: 'sec-5',
    order: 5,
    title: '高性价比机场推荐',
    group: 'pricing',
    groupLabel: '价格与计费',
    targetHref: '/cost-effective-airports/',
    targetLabel: '进入高性价比机场专题',
    intro:
      '高性价比并不等同于绝对低价，而是在中等预算区间内获得合理的流量配额、可用的中转接入以及稳定的日常浏览体验。本板块拆解单位流量成本与实际可用率的平衡点。',
    points: [
      '对比每 100GB 有效流量的月均费用，同时计入节点倍率系数',
      '中转机场通常在 20 元至 40 元档位提供较均衡的带宽与稳定性',
      '检查是否包含实用地区节点（香港、日本、新加坡、美国等）',
      '关注节假日或常规续费政策，避免首月低价而续费大幅涨价',
    ],
    analysis:
      '评估性价比时应以三个月为观察周期，综合计算实际消耗流量与断连排查时间成本，避免陷入低价频繁换机场的隐性消耗。',
    layoutVariant: 'card-grid',
  },
  {
    id: 'sec-6',
    order: 6,
    title: '便宜机场推荐',
    group: 'pricing',
    groupLabel: '价格与计费',
    targetHref: '/cheap-airports/',
    targetLabel: '进入便宜机场推荐专题',
    intro:
      '针对轻量网页检索、偶尔查阅海外文档或作为备用线路的用户，便宜机场与小额入门套餐能够有效控制月度支出。但低价方案在带宽余量与线路成本上存在客观物理限制。',
    points: [
      '低价套餐多采用公网直连或普通单线中转，晚高峰可能出现波动',
      '重点核实是否存在隐形限速、高倍率扣费或过低的同时在线设备数限制',
      '不建议在超低价服务中一次性购买年付或多年付长期合约',
      '适合作为主用专线的应急备份，或用于低带宽需求的文本类应用',
    ],
    analysis:
      '上游服务器与跨境带宽具有刚性成本，对于明显低于市场常规成本却宣传“无限流量不限速”的方案应保持审慎态度，相关参数以待核验状态对待。',
    layoutVariant: 'guide',
  },
  {
    id: 'sec-7',
    order: 7,
    title: 'IEPL专线机场推荐',
    group: 'network',
    groupLabel: '线路与晚高峰',
    targetHref: '/iepl-airports/',
    targetLabel: '进入IEPL专线专题',
    intro:
      'IEPL（国际以太网专线）通过二层以太网通道连接国内入口与海外落地机房，跨境段绕开拥塞的公共国际出口，在低抖动与抗干扰方面具有明显结构优势。',
    points: [
      '传输路径可控：数据帧经私有链路转发，受公网国际出口拥塞影响较小',
      '低延迟与低丢包：适合实时语音、远程桌面及对响应速度敏感的场景',
      '入口多搭配国内 BGP 多线机房，兼顾三大运营商的本地接入质量',
      '带宽采购成本高于普通公网中转，套餐定价通常处于中高区间',
    ],
    analysis:
      '在挑选标称 IEPL 的机场时，需注意区分“全节点专线”与“仅核心地区专线 + 其余地区中转”的混合架构，相关节点属性应在具体评测中逐一核验。',
    layoutVariant: 'split',
  },
  {
    id: 'sec-8',
    order: 8,
    title: 'IPLC机场推荐',
    group: 'network',
    groupLabel: '线路与晚高峰',
    targetHref: '/iplc-airports/',
    targetLabel: '进入IPLC机场专题',
    intro:
      'IPLC（国际私有租用线路）是传统的点对点跨境专线形态，与 IEPL 同属私有跨境传输通道，但在底层协议封装、扩展灵活性与运营商计费方式上存在一定技术差异。',
    points: [
      '点对点专线特性：具备独立传输通道，跨境段不经过公共互联网路由',
      '与 IEPL 的主要区别在于底层链路形态与多点组网扩展能力',
      '实际体验同样取决于国内入口机房质量与海外落地机器的负载情况',
      '部分服务商会将 IPLC 与 IEPL 统称为专线节点，需结合具体资料核对',
    ],
    analysis:
      '对于终端用户而言，IPLC 与 IEPL 在理想状态下的延迟表现接近，选型时更应关注国内接入节点是否靠近自身所在省份及运营商匹配度。',
    layoutVariant: 'guide',
  },
  {
    id: 'sec-9',
    order: 9,
    title: '大流量机场推荐',
    group: 'pricing',
    groupLabel: '价格与计费',
    targetHref: '/high-traffic-airports/',
    targetLabel: '进入大流量机场专题',
    intro:
      '对于经常观看 4K 流媒体、同步大型海外代码仓库或团队多人共享网络的用户，常规 100GB 月流量往往捉襟见肘，大流量套餐成为更务实的选择。',
    points: [
      '关注月度 500GB 至 1TB 以上档位的实际单价与重置日期规则',
      '核对大流量节点是否被赋予 1.5x 或 2x 以上的高扣费倍率',
      '合理配置客户端分流规则，将国内直连流量与下载任务排除在代理之外',
      '确认是否存在触发风控的短期突发带宽限制说明',
    ],
    analysis:
      '购买大流量套餐前建议先统计过去一个月的真实代理流量消耗，往往通过优化 Clash 或 Sing-box 分流规则即可节省 30% 以上的无效流量支出。',
    layoutVariant: 'card-grid',
  },
  {
    id: 'sec-10',
    order: 10,
    title: '月付机场推荐',
    group: 'pricing',
    groupLabel: '价格与计费',
    targetHref: '/monthly-airports/',
    targetLabel: '进入月付机场专题',
    intro:
      '月付模式是代理服务消费中最稳妥的资金风控方式。尽管月付单价通常略高于年付均价，但它保留了用户随时根据网络变化切换服务商的主动权。',
    points: [
      '资金风险可控：单次投入仅覆盖 30 天使用周期',
      '灵活应对当地宽带路由调整或工作出差地点的网络变化',
      '便于在多款服务之间进行横向对比后再决定是否续费',
      '注意查看部分机场是否对月付和年付设置不同的节点权限等级',
    ],
    analysis:
      '梯子TOP建议所有新评估品牌的用户在前 1 至 2 个周期均采用月付或按量方式，待观察服务稳定性与更新频率后再评估其他周期方案。',
    layoutVariant: 'guide',
  },
  {
    id: 'sec-11',
    order: 11,
    title: '年付机场对比',
    group: 'pricing',
    groupLabel: '价格与计费',
    targetHref: '/yearly-airports/',
    targetLabel: '进入年付机场对比专题',
    intro:
      '部分服务商为长期年付套餐提供 7 折至 8 折不等的折扣，或在特定节点上给予更高流量配额。年付机场对比旨在帮助用户理性权衡折扣收益与长期不确定性风险。',
    points: [
      '计算年付折算月均成本与标准月付之间的真实差价比例',
      '评估服务商公开资料完整性、域名稳定性与历史维护记录',
      '确认年付流量是按月重置还是一次性发放全年总额度',
      '避免因贪图极低年付折扣而忽略服务可能停止更新的潜在风险',
    ],
    analysis:
      '下表梳理了按量、月付、季付与年付四种常见计费模式的核心权衡维度：',
    layoutVariant: 'table',
  },
  {
    id: 'sec-12',
    order: 12,
    title: '机场品牌深度评测',
    group: 'recommend',
    groupLabel: '推荐与榜单',
    targetHref: '/brand-reviews/',
    targetLabel: '进入品牌深度评测专题',
    intro:
      '机场品牌深度评测频道以单品牌为独立档案，系统记录其公开定价、支持协议、入口架构、客户端兼容性及常见问题解答，杜绝模板化复制粘贴。',
    points: [
      '固定核验清单：协议栈、加密方式、订阅格式与倍率标注',
      '公开状态标注：未提供的运营商入口或带宽细节明确标为资料未提供',
      '版本与时间追踪：每篇评测均附带发布日期与最后核验更新时间',
      '商业合作披露：若包含推广链接将在页面显著位置明示合作关系',
    ],
    analysis:
      '目前已上线评测方法论样板文档，后续新增品牌评测将严格沿用同一套结构化字段入库，确保不同时期文章可横向对照。',
    layoutVariant: 'highlight',
  },
  {
    id: 'sec-13',
    order: 13,
    title: '23家机场横向对比',
    group: 'recommend',
    groupLabel: '推荐与榜单',
    targetHref: '/airport-comparison/',
    targetLabel: '进入23家机场横向对比专题',
    intro:
      '在面对市面上数量众多的机场品牌时，单看宣传文案往往难以分辨差异。23家机场横向对比矩阵通过统一字段结构，将品牌类型、线路方案、计费方式与核验状态集中呈现。',
    points: [
      '横向覆盖入门中转型、IEPL/IPLC 专线型、按量备用型与多协议技术型',
      '统一比对月付起步门槛、支持协议及流媒体/AI 适用说明',
      '严格执行真实性准则：未核验品牌的细项数据统一标注为待核验',
      '支持跳转至对应分类频道进一步查看细节与评测记录',
    ],
    analysis:
      '以下为第一批纳入横向对比观察框架的类别代表结构（具体品牌未公开或尚未完成核验的指标统一标注“待核验”或“资料未提供”）：',
    layoutVariant: 'table',
  },
  {
    id: 'sec-14',
    order: 14,
    title: '机场晚高峰表现',
    group: 'network',
    groupLabel: '线路与晚高峰',
    targetHref: '/peak-hour-performance/',
    targetLabel: '进入晚高峰表现专题',
    intro:
      '每天 20:00 至 23:30 是家庭宽带跨境流量最集中的时段，也是检验机场真实承载能力的关键窗口。本板块从网络传输机制角度解析晚高峰卡顿的常见诱因。',
    points: [
      '国际出口拥塞：公网直连与普通中转在晚高峰易受骨干网丢包影响',
      '入口机房超售：部分机场国内入口带宽不足，导致同一时段整体排队',
      '本地运营商 QoS：部分地区家庭宽带在晚间对特定海外 UDP 流量存在限速策略',
      '应对思路：尝试切换不同地区中转入口，或在 TCP/Reality 与 Hysteria2 间切换测试',
    ],
    analysis:
      '在未提供客观连续采样日志前，梯子TOP不编造任何“晚高峰跑满千兆”的虚构数据，而是提供可自行排查路由与协议切换的实用方法。',
    layoutVariant: 'split',
  },
  {
    id: 'sec-15',
    order: 15,
    title: 'ChatGPT与AI工具专用机场',
    group: 'scenario',
    groupLabel: '场景与应用',
    targetHref: '/ai-airports/',
    targetLabel: '进入AI工具专用机场专题',
    intro:
      '使用 ChatGPT、Claude、Gemini 等主流生成式 AI 服务时，服务端对出口 IP 的纯净度、地理位置归属与连续会话稳定性要求远高于普通网页浏览。',
    points: [
      '出口 IP 质量：高频率共用的数据中心 IP 更容易触发人机验证或风控拦截',
      '地区合规性：需选择明确支持目标 AI 服务开放地区的落地节点（如美、日、新、欧）',
      '会话稳定性：避免频繁自动切换不同国家节点导致账号登录态异常',
      '分流建议：在客户端规则中为 AI 相关域名单独指定固定地区策略组',
    ],
    analysis:
      '很多时候 AI 服务报错并非机场速率慢，而是分流规则将请求分配到了不支持的地区或高风险出口 IP，配置好独立策略组即可显著改善。',
    layoutVariant: 'guide',
  },
  {
    id: 'sec-16',
    order: 16,
    title: 'Netflix与流媒体使用指南',
    group: 'scenario',
    groupLabel: '场景与应用',
    targetHref: '/streaming-airports/',
    targetLabel: '进入Netflix流媒体专题',
    intro:
      '流媒体平台（如 Netflix、Disney+、YouTube Premium）会持续更新版权区域识别库，判定当前访问 IP 是否属于原生住宅网络或被标记为代理机房。',
    points: [
      '区分原生解锁与 DNS 解锁：后者通常通过特定媒体转发服务器实现跨区观看',
      '关注节点标注：部分机场仅在特定“流媒体专用”或高倍率节点提供完整片库',
      '4K 缓冲不仅取决于峰值速度，更依赖连续 15 分钟以上的低丢包稳定性',
      '若仅能观看自制剧集，说明当前落地 IP 已被识别为常规数据中心 IP',
    ],
    analysis:
      '流媒体解锁状态具有动态变化特性，品牌方宣传的“全节点解锁”可能随时因上游 IP 变更而失效，建议结合最新核验状态选择。',
    layoutVariant: 'card-grid',
  },
  {
    id: 'sec-17',
    order: 17,
    title: '跨境办公与远程连接场景',
    group: 'scenario',
    groupLabel: '场景与应用',
    targetHref: '/cross-border-office/',
    targetLabel: '进入跨境办公场景专题',
    intro:
      '外贸团队、跨境电商运营与远程软件开发者对网络的核心诉求在于 SSH 连接不中断、海外 SaaS 后台响应稳定以及视频会议低延迟。',
    points: [
      '优先选择支持 TCP 长连接稳定的 Trojan 或 VLESS Reality 协议',
      '固定出口节点：跨境店铺后台或企业邮箱登录应避免频繁变更出口国家',
      '关注延迟抖动（Jitter）而非单次测速带宽，低抖动更能保障语音与 SSH 流畅',
      '配置客户端分流规则，确保公司内网与国内办公协同工具直连不绕行',
    ],
    analysis:
      '对于高并发远程开发或关键业务会议，建议同时保留一条专线主力线路与一条不同架构的按量备份线路，确保极端情况下的业务连续性。',
    layoutVariant: 'split',
  },
  {
    id: 'sec-18',
    order: 18,
    title: 'Clash、小火箭与v2rayN客户端',
    group: 'tutorial',
    groupLabel: '客户端与避坑',
    targetHref: '/client-tutorials/',
    targetLabel: '进入客户端教程专题',
    intro:
      '再优质的机场线路也需要配合正确的客户端才能发挥稳定性能。目前主流生态集中在基于 Mihomo 内核的 Clash Verge Rev、iOS 端 Shadowrocket（小火箭）以及 Windows 端的 v2rayN。',
    points: [
      'Windows / macOS 桌面端：推荐开源跨平台的 Clash Verge Rev 或 v2rayN',
      'iOS / iPadOS 移动端：主流选择为 Shadowrocket、Stash 或 Sing-box',
      'Android 移动端：常用 Clash Meta for Android 或 v2rayNG',
      '订阅导入后务必开启合理的规则模式（Rule）而非长期全局代理（Global）',
    ],
    analysis:
      '建议始终从项目官方 GitHub 仓库或官方应用商店渠道下载客户端，切勿使用来源不明的第三方修改版安装包，以防本地网络配置被篡改。',
    layoutVariant: 'card-grid',
  },
  {
    id: 'sec-19',
    order: 19,
    title: '机场套餐价格与流量倍率',
    group: 'pricing',
    groupLabel: '价格与计费',
    targetHref: '/airport-pricing/',
    targetLabel: '进入套餐价格与倍率专题',
    intro:
      '看懂机场套餐定价不仅要看标价和总流量，还必须留意流量倍率、重置周期与设备数限制。相同标称 200GB 的套餐，在不同倍率规则下的实际可用额度可能相差数倍。',
    points: [
      '倍率计算公式：实际扣除流量 = 真实消耗流量 × 节点标注倍率（如 1x、1.5x、3x）',
      '重置周期差异：区分“按自然月 1 号重置”与“按购买日起每 30 天重置”',
      '按量计费优势：不限时间过期（或超长有效期），适合低频备用用户',
      '留意特殊节点加权：部分冷门原生 IP 或高成本专线可能设置更高倍率',
    ],
    analysis:
      '在横向比较两家机场价格时，应将套餐月费除以“常用节点的折算有效流量”，才能得出真实准确的每 GB 使用成本。',
    layoutVariant: 'guide',
  },
  {
    id: 'sec-20',
    order: 20,
    title: '机场选购与避坑指南',
    group: 'tutorial',
    groupLabel: '客户端与避坑',
    targetHref: '/buying-guide/',
    targetLabel: '进入选购与避坑指南专题',
    intro:
      '代理服务市场信息透明度参差不齐，部分推广文案存在夸大带宽、伪造测速截图或隐藏限制条款的情况。掌握基础的辨别与避坑方法能够有效保护个人资金与账号安全。',
    points: [
      '警惕“永久套餐”、“无限流量低价年付”等违背带宽成本规律的宣传',
      '查看评测内容时注意辨别是否标注了核验时间、测试局限性与合作披露',
      '不要在代理订阅账号中使用与个人重要邮箱、网银相同的密码',
      '定期备份本地分流规则，并避免将个人订阅链接泄露至公共平台或截图之中',
    ],
    analysis:
      '梯子TOP将持续维护公开、可核验的知识库与品牌档案，帮助用户用理性的技术视角而非焦虑营销来做网络服务决策。',
    layoutVariant: 'highlight',
  },
];

export const COMPARISON_MATRIX_ROWS = [
  {
    category: 'IPLC / IEPL 专线参考档',
    brandStatus: '样板档案：LadderLab（更多品牌待核验）',
    lineType: 'IEPL 专线 + BGP 多线入口',
    protocols: 'Trojan / VLESS Reality / Hysteria2',
    priceRef: '¥20 - ¥60 / 月（参考区间）',
    billing: '月付 / 季付（建议先月付）',
    verifyState: '方法论已核验 · 商业品牌待核验',
    href: '/reviews/ladder-lab-sample/',
  },
  {
    category: '中转均衡参考档（第1-8号观察位）',
    brandStatus: '资料整理中（待核验）',
    lineType: 'BGP 多线中转',
    protocols: 'Trojan / Shadowsocks / VLESS（待核验）',
    priceRef: '资料未提供',
    billing: '月付 / 按量（待核验）',
    verifyState: '待核验 · 更新时间未知',
    href: '/rankings/',
  },
  {
    category: '入门轻量参考档（第9-16号观察位）',
    brandStatus: '资料整理中（待核验）',
    lineType: '公网优化 / 单线中转（待核验）',
    protocols: '主流协议（待核验）',
    priceRef: '资料未提供',
    billing: '月付 / 小额体验（待核验）',
    verifyState: '待核验 · 更新时间未知',
    href: '/pricing/',
  },
  {
    category: '按量备用与流媒体参考档（第17-23号观察位）',
    brandStatus: '资料整理中（待核验）',
    lineType: '混合中转 / DNS 解锁（待核验）',
    protocols: 'Mihomo / Sing-box 兼容（待核验）',
    priceRef: '资料未提供',
    billing: '按量不限时 / 月付（待核验）',
    verifyState: '待核验 · 更新时间未知',
    href: '/airport-recommendation/',
  },
];

export const BILLING_CYCLE_COMPARISON = [
  {
    cycle: '按量计费（不限时）',
    costLevel: '单 GB 成本略高',
    riskLevel: '低（按需消耗）',
    suitableFor: '低频备用、出差应急、已有主力机场的用户',
    note: '需核实是否真无有效期限制及最低充值门槛',
  },
  {
    cycle: '月付方案',
    costLevel: '标准基准价',
    riskLevel: '低（单周期 30 天）',
    suitableFor: '新手初次试用、评估新品牌稳定性、短期使用',
    note: '梯子TOP优先推荐的验证周期',
  },
  {
    cycle: '季付方案',
    costLevel: '通常享 9 折左右',
    riskLevel: '中（90 天周期）',
    suitableFor: '已完成 1-2 个月试用且体验稳定的个人用户',
    note: '兼顾小幅折扣与周期灵活性',
  },
  {
    cycle: '年付方案',
    costLevel: '折算单价最低（通常 7-8 折）',
    riskLevel: '较高（需承担长期变动风险）',
    suitableFor: '长期稳定需求且充分了解服务商背景的进阶用户',
    note: '切勿仅因低价折扣在未试用前直接年付',
  },
];
