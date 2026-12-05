/**
 * 数据文件，存放论文信息，每条论文是一个对象，标题/期刊等支持中英两份字段。
 */

export type Lang = "en" | "zh";

export interface Publication {
  id: string;
  year: number;                         // 用于年份分组
  href: string;                         // 论文外链
  img: string;                          // 列表图片（public/ 下）
  title: { en: string; zh: string };    // 标题（中/英）
  authorsHtml: { en: string; zh: string }; // 作者字符串，支持 <span class="bold">...</span>
  venue: { en: string; zh: string };    // 期刊 + 年份（展示用）
  doi?: string;                         // 可选 DOI 文本
  selected?: boolean;                   // 是否出现在“Selected Publications”
}

export const publications: Publication[] = [
  {
    id: "pnas-2026-ionic-sams",
    year: 2026,
    href: "https://doi.org/10.1073/pnas.2622549123",
    img: "",
    title: {
      en: "Design of ionic self-assembled monolayers suppressing proton release to mitigate proton-based degradation of perovskite solar cells",
      zh: "Design of ionic self-assembled monolayers suppressing proton release to mitigate proton-based degradation of perovskite solar cells<br/>（设计抑制质子释放的离子型自组装单分子层，减缓质子诱导的钙钛矿太阳能电池降解）"
    },
    authorsHtml: {
      en: `Shun Tian#, Lianghui Li#, Binbin Zhou, Anastasia A. Floris, Xu Zhang, Weilun Du, Xiao-Xu Liu, Zhaofu Fei*, Matthew C. Risi, Peter Uhd Jepsen, Zonglong Zhu, <span class="bold">Guixiang Li*</span>, Mohammad Khaja Nazeeruddin*, Paul J. Dyson*`,
      zh: `Shun Tian#, Lianghui Li#, Binbin Zhou, Anastasia A. Floris, Xu Zhang(张旭), Weilun Du, Xiao-Xu Liu, Zhaofu Fei*, Matthew C. Risi, Peter Uhd Jepsen, Zonglong Zhu, <span class="bold">Guixiang Li*(李桂香*)</span>, Mohammad Khaja Nazeeruddin*, Paul J. Dyson*`
    },
    venue: { en: "Proceedings of the National Academy of Sciences (PNAS) (2026)", zh: "Proceedings of the National Academy of Sciences（PNAS）（2026）" },
    doi: "10.1073/pnas.2622549123",
    selected: false
  },
  {
    id: "jcis-2026-ethanol-oxidation",
    year: 2026,
    href: "https://doi.org/10.1016/j.jcis.2026.141849",
    img: "",
    title: {
      en: "Corrosion-driven interfacial reconstruction enables selective two-carbon ethanol oxidation at industrial current density",
      zh: "Corrosion-driven interfacial reconstruction enables selective two-carbon ethanol oxidation at industrial current density<br/>（腐蚀驱动的界面重构使乙醇在工业电流密度下沿 C₂ 路径选择性氧化）"
    },
    authorsHtml: {
      en: `Siwei Cheng, Junli Wang, Xiancai Yu, Yunpeng Wang, Nan Li, Xuanbing Wang, Saiyi Zhang, Danni Yu, Yuantao Yang, Zhengchao Zhu, Linjing Yang*, Jeongwon Kim*, <span class="bold">Guixiang Li*</span>, Ruidong Xu*`,
      zh: `Siwei Cheng, Junli Wang, Xiancai Yu, Yunpeng Wang, Nan Li, Xuanbing Wang, Saiyi Zhang, Danni Yu, Yuantao Yang, Zhengchao Zhu, Linjing Yang*, Jeongwon Kim*, <span class="bold">Guixiang Li*(李桂香*)</span>, Ruidong Xu*`
    },
    venue: { en: "Journal of Colloid and Interface Science (2026)", zh: "Journal of Colloid and Interface Science（2026）" },
    doi: "10.1016/j.jcis.2026.141849",
    selected: false
  },
  {
    id: "nree-2026-system-level-ai",
    year: 2026,
    href: "https://doi.org/10.1038/s44287-026-00332-4",
    img: "",
    title: {
      en: "Towards system-level artificial intelligence in perovskite photovoltaics",
      zh: "Towards system-level artificial intelligence in perovskite photovoltaics<br/>（面向钙钛矿光伏的系统级人工智能）"
    },
    authorsHtml: {
      en: `Yifan Li#, Wei Liu#, Qing Cao#, Shimin Di*, Mohammad Khaja Nazeeruddin*, <span class="bold">Guixiang Li*</span>`,
      zh: `Yifan Li#(李怡凡#), Wei Liu#, Qing Cao#, Shimin Di*, Mohammad Khaja Nazeeruddin*, <span class="bold">Guixiang Li*(李桂香*)</span>`
    },
    venue: { en: "Nature Reviews Electrical Engineering (2026)", zh: "Nature Reviews Electrical Engineering（2026）" },
    doi: "10.1038/s44287-026-00332-4",
    selected: false
  },
  {
    id: "adma-2026-laser-defined-reaction-topology",
    year: 2026,
    href: "https://doi.org/10.1002/adma.74828",
    img: "",
    title: {
      en: "Laser-Defined Reaction Topology Enables Controllable Solid-State Transformations for Scalable Perovskite Photovoltaics",
      zh: "Laser-Defined Reaction Topology Enables Controllable Solid-State Transformations for Scalable Perovskite Photovoltaics<br/>（激光图案化反应拓扑实现面向规模化钙钛矿光伏的可控固相转化）"
    },
    authorsHtml: {
      en: `Kaihuai Du, Haoran Zhang, Aili Wang*, Xuebing Wen, Chunna Huang, Mengde Zhai, Hang Lin, Jialin Zhang, Lvzhou Li, Antonio Abate, Mohammad Khaja Nazeeruddin, <span class="bold">Guixiang Li*</span>, Weijia Zhou*, Jianning Ding*`,
      zh: `Kaihuai Du, Haoran Zhang, Aili Wang*, Xuebing Wen(温雪冰), Chunna Huang, Mengde Zhai, Hang Lin, Jialin Zhang, Lvzhou Li, Antonio Abate, Mohammad Khaja Nazeeruddin, <span class="bold">Guixiang Li*(李桂香*)</span>, Weijia Zhou*, Jianning Ding*`
    },
    venue: { en: "Advanced Materials (2026)", zh: "Advanced Materials（2026）" },
    doi: "10.1002/adma.74828",
    selected: false
  },
  {
    id: "kdd-2026-peromas",
    year: 2026,
    href: "https://doi.org/10.1145/3770855.3818858",
    img: "",
    title: {
      en: "PeroMAS: A Multi-agent System of Perovskite Material Discovery",
      zh: "PeroMAS: A Multi-agent System of Perovskite Material Discovery<br/>（PeroMAS：面向钙钛矿材料发现的多智能体系统）"
    },
    authorsHtml: {
      en: `Yishu Wang, Wei Liu, Yifan Li, Shengxiang Xu, Xujie Yuan, Ran Li, Yuyu Luo, Jia Zhu, Shimin Di*, Min-Ling Zhang*, <span class="bold">Guixiang Li*</span>`,
      zh: `Yishu Wang, Wei Liu, Yifan Li(李怡凡), Shengxiang Xu, Xujie Yuan, Ran Li, Yuyu Luo, Jia Zhu, Shimin Di*, Min-Ling Zhang*, <span class="bold">Guixiang Li*(李桂香*)</span>`
    },
    venue: { en: "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD) (2026)", zh: "ACM SIGKDD Conference on Knowledge Discovery and Data Mining（KDD） （2026）" },
    doi: "10.1145/3770855.3818858",
    selected: false
  },
  {
    id: "science-2023-pipn-temp-variation",
    year: 2023,
    href: "https://www.science.org/doi/10.1126/science.add7331",
    img: "/img/publications/Perovskite_Solar_Cell_Structure_and_Morphology.png",
    title: {
      en: "Highly efficient p-i-n perovskite solar cells that endure temperature variations",
      zh: "Highly efficient p-i-n perovskite solar cells that endure temperature variations<br/>（高效 p-i-n 钙钛矿太阳能电池的耐温变化研究）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#</span>, Zhenhuang Su#, Laura Canil, Declan Hughes, Mahmoud H. Aldamasy, ... ,  Meng Li*, and Antonio Abate*`,
      zh: `<span class="bold">Guixiang Li#(李桂香#)</span>, Zhenhuang Su#, Laura Canil, Declan Hughes, Mahmoud H. Aldamasy, ... ,  Meng Li*, and Antonio Abate*`
    },
    venue: { en: "Science (2023)", zh: "Science（2023）" },
    doi: "10.1126/science.add7331",
    selected: true
  },
  {
    id: "natene-2026-phot-isom-impr",
    year: 2026,
    href: "https://www.nature.com/articles/s41560-026-01993-z",
    img: "/img/publications/ne_lgx_2026.png",
    title: {
      en: "Photoswitchable isomers to improve grain boundary resilience and perovskite solar cells stability under light cycling",
      zh: "Photoswitchable isomers to improve grain boundary resilience and perovskite solar cells stability under light cycling<br/>（光致异构体提升钙钛矿太阳能电池晶界韧性和在光循环下的稳定性）"
    },
    authorsHtml: {
      en: `Zuhong Zhang, Rui Zhu, <span class="bold">Guixiang Li*</span>, Ying Tang, Hongzhuo Wu, ... , Luyao Wang*, ... , Michael Saliba*, Antonio Abate* and Meng Li*`,
      zh: `Zuhong Zhang, Rui Zhu, <span class="bold">Guixiang Li*(李桂香*)</span>, Ying Tang, Hongzhuo Wu, ... , Luyao Wang*, ... , Michael Saliba*, Antonio Abate* and Meng Li*`
    },
    venue: { en: "Nature Energy (2026)", zh: "Nature Energy（2026）" },
    doi: "10.1038/s41560-026-01993-z",
    selected: true
  },
  {
    id: "natpho-2025-stab-high-effi",
    year: 2025,
    href: "https://www.nature.com/articles/s41566-025-01791-1",
    img: "/img/Perovskite_Stabilizing_high_efficiency_PSCs_via_strategic.png",
    title: {
      en: "Stabilizing high-efficiency perovskite solar cells via strategic interfacial contact engineering",
      zh: "Stabilizing high-efficiency perovskite solar cells via strategic interfacial contact engineering<br/>（通过策略性界面接触工程稳定高效钙钛矿太阳能电池）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#*</span>, Zuhong Zhang#, Benjamin Agyei-Tuffour#, Luyan Wu#, Thomas W. Gries, ... , Luyao Wang*, Zhe Li*, ... , Meng Li*, Antonio Abate*`,
      zh: `<span class="bold">Guixiang Li#*(李桂香#*)</span>, Zuhong Zhang#, Benjamin Agyei-Tuffour#, Luyan Wu#, Thomas W. Gries, ... , Luyao Wang*, Zhe Li*, ... , Meng Li*, Antonio Abate*`
    },
    venue: { en: "Nature Photonics (2025)", zh: "Nature Photonics（2025）" },
    doi: "10.1038/s41566-025-01791-1",
    selected: true
  },
  {
    id: "nrm-2025-temp-cycling-resilience",
    year: 2025,
    href: "https://www.nature.com/articles/s41578-025-00781-7",
    img: "/img/Perovskite_Phase_Transition_Temperature_Cycle.jpg",
    title: {
      en: "Resilience pathways for halide perovskite photovoltaics under temperature cycling",
      zh: "Resilience pathways for halide perovskite photovoltaics under temperature cycling<br/>（温度循环条件下卤化物钙钛矿光伏的韧性路径）"
    },
    authorsHtml: {
      en: `Luyan Wu#, Shuaifeng Hu#, Feng Yang#, <span class="bold">Guixiang Li*</span>, Junke Wang, Weiwei Zuo, ... , Jorge Pascual*, Meng Li*, Antonio Abate*`,
      zh: `Luyan Wu#, Shuaifeng Hu#, Feng Yang#, <span class="bold">Guixiang Li*(李桂香*)</span>, Junke Wang, Weiwei Zuo, ... , Jorge Pascual*, Meng Li*, Antonio Abate*`
    },
    venue: { en: "Nature Reviews Materials (2025)", zh: "Nature Reviews Materials（2025）" },
    doi: "10.1038/s41578-025-00781-7",
    selected: true
  },
  {
    id: "natcom-2026-anti-aggregation-sams",
    year: 2026,
    href: "https://www.nature.com/articles/s41467-025-68207-0",
    img: "/img/publications/Anti-aggregation SAMs.png",
    title: {
      en: "Anti-aggregation self-assembled monolayers enable high-performance and scalable perovskite solar cells",
      zh: "Anti-aggregation self-assembled monolayers enable high-performance and scalable perovskite solar cells<br/>（抗聚集自组装单分子层可实现高性能且可扩展的钙钛矿太阳能电池）"
    },
    authorsHtml: {
      en: `Kaihuai Du, Chunna Huang, Aili Wang*, Haoran Zhang, Lvzhou Li*, Xu Dong, Luozheng Zhang, Mohammad Khaja Nazeeruddin*, Guixiang Li*, Jianning Ding*`,
      zh: `Kaihuai Du, Chunna Huang, Aili Wang*, Haoran Zhang, Lvzhou Li*, Xu Dong, Luozheng Zhang, Mohammad Khaja Nazeeruddin*, <span class="bold">Guixiang Li*(李桂香*)</span>, Jianning Ding*`
    },
    venue: { en: "Nature Communications (2026)", zh: "Nature Communications（2026）" },
    doi: "10.1038/s41467-025-68207-0",
    selected: true
  },
  {
    id: "chinesesciencebulletin-2026-ai-aided-structural",
    year: 2026,
    href: "https://www.sciengine.com/CSB/doi/10.1360/CSB-2025-5779",
    img: "",
    title: {
      en: "AI-aided structural design and stability of hybrid semiconductor photovoltaics",
      zh: "AI-aided structural design and stability of hybrid semiconductor photovoltaics<br/>（人工智能助力杂化半导体光伏结构设计与稳定性提升）"
    },
    authorsHtml: {
      en: `Shaoqiang Wang, Wei Liu, Yifan Li, Xiaochun Zhang, Shimin Di*, Qing Cao*, Guixiang Li*`,
      zh: `Shaoqiang Wang（王少强）, Wei Liu（刘威）, Yifan Li（李怡凡）, Xiaochun Zhang（ 张晓春）, Shimin Di*（ 邸世民*）, Qing Cao*（曹青*）, <span class="bold">Guixiang Li*(李桂香*)</span>`
    },
    venue: { en: "Chinese Science Bulletin (2026)", zh: "Chinese Science Bulletin（科学通报）（2026）" },
    doi: "10.1360/CSB-2025-5779",
    selected: false
  },
  {
    id: "ccr-2026-under-mitig-inter-defec",
    year: 2026,
    href: "https://www.sciencedirect.com/science/article/pii/S0010854525007477",
    img: "",
    title: {
      en: "Understanding and mitigating interfacial defects in tin‑lead perovskites for robust photovoltaics",
      zh: "Understanding and mitigating interfacial defects in tin‑lead perovskites for robust photovoltaics<br/>（理解和缓解锡铅钙钛矿中的界面缺陷以实现稳定的光伏器件）"
    },
    authorsHtml: {
      en: `Aili Wang#, Chunna Huang#, Kaihuai Du, Luozheng Zhang, Lvzhou Li, Xu Dong, Artem Musiienko, Meng Li, Antonio Abate, Xiangli Wen*, <span class="bold">Guixiang Li*</span>, Jianning Ding*`,
      zh: `Aili Wang#, Chunna Huang#, Kaihuai Du, Luozheng Zhang, Lvzhou Li, Xu Dong, Artem Musiienko, Meng Li, Antonio Abate, Xiangli Wen*, <span class="bold">Guixiang Li*(李桂香*)</span>, Jianning Ding*`
    },
    venue: { en: "Coordination Chemistry Reviews (2026)", zh: "Coordination Chemistry Reviews（2026）" },
    doi: "10.1016/j.ccr.2025.217177",
    selected: false
  },
  {
    id: "smallmethods-2026-lattice-oxidation-driven",
    year: 2026,
    href: "https://onlinelibrary.wiley.com/doi/abs/10.1002/smtd.202501842",
    img: "",
    title: {
      en: "Lattice-Oxidation-Driven Efficient OER in FeOOH/NiFeOx Heterointerface Electrocatalyst via Laser-Corrosion Engineering",
      zh: "Lattice-Oxidation-Driven Efficient OER in FeOOH/NiFeOx Heterointerface Electrocatalyst via Laser-Corrosion Engineering<br/>（通过激光腐蚀工程实现FeOOH/NiFeOx异质界面电催化剂中晶格氧化驱动的高效析氧反应）"
    },
    authorsHtml: {
      en: `Rong Lu, Jinlong Wei, Junli Wang, Qian Chen, Jeongwon Kim, Paul J. Dyson, Ruidong Xu*, Guixiang Li*, Linjing Yang*`,
      zh: `Rong Lu, Jinlong Wei, Junli Wang, Qian Chen, Jeongwon Kim, Paul J. Dyson, Ruidong Xu*, <span class="bold">Guixiang Li*(李桂香*)</span>, Linjing Yang*`
    },
    venue: { en: "Small Methods (2026)", zh: "Small Methods（2026）" },
    doi: "10.1002/smtd.202501842",
    selected: false
  },
  {
    id: "adma-2025-snpb-nucleation",
    year: 2025,
    href: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.202418766",
    img: "/img/High-efficiency_Sn-Pb.png",
    title: {
      en: "High-efficiency Sn-Pb Perovskite Solar Cells via Nucleation and Crystallization Control",
      zh: "High-efficiency Sn-Pb Perovskite Solar Cells via Nucleation and Crystallization Control<br/>（通过成核与结晶调控实现高效 Sn-Pb 钙钛矿太阳能电池）"
    },
    authorsHtml: {
      en: `Aili Wang#, Kaihuai Du#, Zhimin Fang, Yinkang Ren, Chenguang Zhou, Yunlong Yang, Xu Dong*, ... , <span class="bold">Guixiang Li*</span>, Mohammad Kahaj Khaja Nazeeruddin*, Jianning Ding*`,
      zh: `Aili Wang#, Kaihuai Du#, Zhimin Fang, Yinkang Ren, Chenguang Zhou, Yunlong Yang, Xu Dong*, ... , <span class="bold">Guixiang Li*(李桂香*)</span>, Mohammad Kahaj Khaja Nazeeruddin*, Jianning Ding*`
    },
    venue: { en: "Advanced Materials (2025)", zh: "Advanced Materials（2025）" },
    doi: "10.1002/adma.202418766",
    selected: false
  },
  {
    id: "adma-2024-inverted-nonrad",
    year: 2024,
    href: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.202407433",
    img: "/img/Inverted_Perovskite.png",
    title: {
      en: "Inhibiting Interfacial Nonradiative Recombination in Inverted Perovskite Solar Cells with a Multifunctional Molecule",
      zh: "Inhibiting Interfacial Nonradiative Recombination in Inverted Perovskite Solar Cells with a Multifunctional Molecule<br/>（利用多功能分子抑制倒置结构钙钛矿太阳能电池界面非辐射复合）"
    },
    authorsHtml: {
      en: `Jiaxin Wu#, Rui Zhu#, <span class="bold">Guixiang Li*</span>, Zuhong Zhang, Jorge Pascual, ...  ,Antonio Abate, Meng Li*`,
      zh: `Jiaxin Wu#, Rui Zhu#, <span class="bold">Guixiang Li*(李桂香*)</span>, Zuhong Zhang, Jorge Pascual, ...  ,Antonio Abate, Meng Li*`
    },
    venue: { en: "Advanced Materials (2024)", zh: "Advanced Materials（2024）" },
    doi: "10.1002/adma.202407433",
    selected: false
  },
  {
    id: "adma-2025-heat-triggered-self-healing",
    year: 2025,
    href: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adma.202420378",
    img: "/img/Heat‐Triggered_Dynamic.png",
    title: {
      en: "Heat-Triggered Dynamic Self-Healing Framework for Variable-Temperature Stable Perovskite Solar Cells",
      zh: "Heat-Triggered Dynamic Self-Healing Framework for Variable-Temperature Stable Perovskite Solar Cells<br/>（用于耐变温稳定性的热触发动态自修复框架）"
    },
    authorsHtml: {
      en: `Ying Tang#, Zuhong Zhang#, <span class="bold">Guixiang Li*</span>, Chaochao Qin, Zhenhuang Su, ... , Luyao Wang*, Antonio Abate, Yufang Liu*, Meng Li*`,
      zh: `Ying Tang#, Zuhong Zhang#, <span class="bold">Guixiang Li*(李桂香*)</span>, Chaochao Qin, Zhenhuang Su, ... , Luyao Wang*, Antonio Abate, Yufang Liu*, Meng Li*`
    },
    venue: { en: "Advanced Materials (2025)", zh: "Advanced Materials（2025）" },
    doi: "10.1002/adma.202420378",
    selected: false
  },
  {
    id: "afm-2025-defec-heali-in-perov",
    year: 2025,
    href: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/adfm.202523417",
    img: "",
    title: {
      en: "Defect-Healing in Perovskite Photovoltaics Driving Long-Term Reliability and Performance",
      zh: "Defect-Healing in Perovskite Photovoltaics Driving Long-Term Reliability and Performance<br/>（钙钛矿光伏器件中的缺陷修复驱动长期可靠性和性能提升）"
    },
    authorsHtml: {
      en: `Xiaochun Zhang, Qing Cao*, Luyao Wang, Tiankai Zhang, Kaiyu X. Fu, Zhe Li, Antonio Abate, Meng Li*, <span class="bold">Guixiang Li*</span>`,
      zh: `Xiaochun Zhang(张晓春), Qing Cao*, Luyao Wang, Tiankai Zhang, Kaiyu X. Fu, Zhe Li, Antonio Abate, Meng Li*, <span class="bold">Guixiang Li*(李桂香*)</span>`
    },
    venue: { en: "Advanced Functional Materials (2025)", zh: "Advanced Functional Materials（2025）" },
    doi: "10.1002/adfm.202523417",
    selected: false
  },
  {
    id: "afm-2025-unvei-elect-regul-mecha",
    year: 2025,
    href: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adfm.202515501",
    img: "",
    title: {
      en: "Unveiling Electronic Regulation Mechanism in Amorphous Ni3S2/Crystalline Cu Heterointerface for Alkaline Overall Water Splitting",
      zh: "Unveiling Electronic Regulation Mechanism in Amorphous Ni3S2/Crystalline Cu Heterointerface for Alkaline Overall Water Splitting<br/>（揭示非晶态Ni3S2/晶体Cu异质界面在碱性全分解水反应中的电子调控机制）"
    },
    authorsHtml: {
      en: `Quanshuo Wu, Haofeng Li, Junli Wang, Ruidong Xu*, Jeongwon Kim, ... , Mohammad Khaja Nazeeruddin*, <span class="bold">Guixiang Li*</span>, Linjing Yang*`,
      zh: `Quanshuo Wu, Haofeng Li, Junli Wang, Ruidong Xu*, Jeongwon Kim, ... , Mohammad Khaja Nazeeruddin*, <span class="bold">Guixiang Li*(李桂香*)</span>, Linjing Yang*`
    },
    venue: { en: "Advanced Functional Materials (2025)", zh: "Advanced Functional Materials（2025）" },
    doi: "110.1002/adfm.202515501",
    selected: false
  },
  {
    id: "ael-2025-fluor-termi-conju-spiro",
    year: 2025,
    href: "https://pubs.acs.org/doi/full/10.1021/acsenergylett.4c03233",
    img: "",
    title: {
      en: "Fluorene-Terminated π-Conjugated Spiro-Type Hole Transport Materials for Perovskite Solar Cells",
      zh: "Fluorene-Terminated π-Conjugated Spiro-Type Hole Transport Materials for Perovskite Solar Cells<br/>（用于钙钛矿太阳能电池的芴封端π共轭螺型空穴传输材料）"
    },
    authorsHtml: {
      en: `Mengde Zhai#, Kaihuai Du#, Chengyang Liu, Cheng Chen, <span class="bold">Guixiang Li*</span>, ... , Aili Wang*, Toshinori Matsushima, Zhanglin Guo, Meng Li, Antonio Abate, Paul J. Dyson, Mohammad Khaja Nazeeruddin, Ming Cheng*`,
      zh: `Mengde Zhai#, Kaihuai Du#, Chengyang Liu, Cheng Chen, <span class="bold">Guixiang Li*(李桂香*)</span>, ... , Aili Wang*, Toshinori Matsushima, Zhanglin Guo, Meng Li, Antonio Abate, Paul J. Dyson, Mohammad Khaja Nazeeruddin, Ming Cheng*`
    },
    venue: { en: "ACS Energy Letters (2025)", zh: "ACS Energy Letters（2025）" },
    doi: "10.1021/acsenergylett.4c03233",
    selected: false
  },
  {
    id: "acbee-2025-dual-activ-site-accel",
    year: 2025,
    href: "https://www.sciencedirect.com/science/article/pii/S0926337325006125",
    img: "",
    title: {
      en: "Dual-active-site Accelerated Hydrogenation Facilitates Efficient Electrochemical Reduction of Nitrate to Ammonia",
      zh: "Dual-active-site Accelerated Hydrogenation Facilitates Efficient Electrochemical Reduction of Nitrate to Ammonia<br/>（双活性位点加速氢化促进硝酸盐高效电化学还原为氨）"
    },
    authorsHtml: {
      en: `Jinlong Wei, Junli Wang, Wanqiang Yu, Jiawei Li, Ye Yang, Yunpeng Wang, Nan Li, Ruidong Xu*, Linjing Yang*, <span class="bold">Guixiang Li*</span>, Paul J. Dyson`,
      zh: `Jinlong Wei, Junli Wang, Wanqiang Yu, Jiawei Li, Ye Yang, Yunpeng Wang, Nan Li, Ruidong Xu*, Linjing Yang*, <span class="bold">Guixiang Li*(李桂香*)</span>, Paul J. Dyson`
    },
    venue: { en: "Applied Catalysis B: Environment and Energy (2025)", zh: "Applied Catalysis B: Environment and Energy（2025）" },
    doi: "10.1016/j.apcatb.2025.125629",
    selected: false
  },
  {
    id: "jcis-2025-laser-induc-mo-valen",
    year: 2025,
    href: "https://www.sciencedirect.com/science/article/pii/S0021979725026475",
    img: "",
    title: {
      en: "Laser-induced Mo valence engineering in Cu2O enables efficient nitrate electroreduction",
      zh: "Laser-induced Mo valence engineering in Cu2O enables efficient nitrate electroreduction<br/>（激光诱导Cu2O中Mo价态调控可实现高效的硝酸盐电还原）"
    },
    authorsHtml: {
      en: `Ye Yang, Jinlong Wei, Junli Wang, Wanqiang Yu, Jiawei Li, Yuantao Yang, Ruidong Xu*, <span class="bold">Guixiang Li*</span>, Linjing Yang*`,
      zh: `Ye Yang, Jinlong Wei, Junli Wang, Wanqiang Yu, Jiawei Li, Yuantao Yang, Ruidong Xu*, <span class="bold">Guixiang Li*(李桂香*)</span>, Linjing Yang*`
    },
    venue: { en: "Journal of Colloid and Interface Science (2025)", zh: "Journal of Colloid and Interface Science（2025）" },
    doi: "10.1016/j.jcis.2025.139255",
    selected: false
  },
  {
    id: "small-2025-ratio-desig-asymm-fen3s",
    year: 2025,
    href: "https://onlinelibrary.wiley.com/doi/full/10.1002/smll.202508823",
    img: "",
    title: {
      en: "Rational Design of Asymmetric FeN3S Single-Atom Sites for eg Orbital Engineering toward Efficient ORR in PEMFCs",
      zh: "Rational Design of Asymmetric FeN3S Single-Atom Sites for eg Orbital Engineering toward Efficient ORR in PEMFCs<br/>（合理设计不对称FeN3S单原子位点，例如通过轨道工程实现 PEMFC 中高效的氧还原反应）"
    },
    authorsHtml: {
      en: `Chengjie Chen, Xin Lai, Yongqi Jian, Dengke Zhang, Wenyu Huang, ... , <span class="bold">Guixiang Li*</span>, Nan Wang*, Hui Meng*, Mohammad Khaja Nazeeruddin`,
      zh: `Chengjie Chen, Xin Lai, Yongqi Jian, Dengke Zhang, Wenyu Huang, ... , <span class="bold">Guixiang Li*(李桂香*)</span>, Nan Wang*, Hui Meng*, Mohammad Khaja Nazeeruddin`
    },
    venue: { en: "Small (2025)", zh: "Small（2025）" },
    doi: "10.1002/smll.202508823",
    selected: false
  },
  {
    id: "sr-2025-resil-repai-perov-photo",
    year: 2025,
    href: "https://onlinelibrary.wiley.com/doi/abs/10.1002/solr.202500688",
    img: "",
    title: {
      en: "Resilient and Repairable Perovskite Photovoltaics for Extreme Environments",
      zh: "Resilient and Repairable Perovskite Photovoltaics for Extreme Environments<br/>（适用于极端环境的韧性可修复钙钛矿光伏电池）"
    },
    authorsHtml: {
      en: `Yanyue Tang, <span class="bold">Guixiang Li*</span>`,
      zh: `Yanyue Tang, <span class="bold">Guixiang Li*(李桂香*)</span>`
    },
    venue: { en: "Solar RRL (2025)", zh: "Solar RRL（2025）" },
    doi: "10.1002/solr.202500688",
    selected: false
  },
  {
    id: "am-2024-high-stable-lead-free",
    year: 2024,
    href: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/adma.202308655",
    img: "",
    title: {
      en: "High-Stable Lead-Free Solar Cells Achieved by Surface Reconstruction of Quasi-2D Tin-Based Perovskites",
      zh: "High-Stable Lead-Free Solar Cells Achieved by Surface Reconstruction of Quasi-2D Tin-Based Perovskites<br/>（通过准二维锡基钙钛矿的表面重构实现高稳定性无铅太阳能电池）"
    },
    authorsHtml: {
      en: `Feng Yang, Rui Zhu*, Zuhong Zhang, Zhenhuang Su*, Weiwei Zuo, ... , <span class="bold">Guixiang Li*</span>, Xingyu Gao, Zhe Li, Michael Saliba, Antonio Abate, Meng Li*`,
      zh: `Feng Yang, Rui Zhu*, Zuhong Zhang, Zhenhuang Su*, Weiwei Zuo, ... , <span class="bold">Guixiang Li*(李桂香*)</span>, Xingyu Gao, Zhe Li, Michael Saliba, Antonio Abate, Meng Li*`
    },
    venue: { en: "Advanced Materials (2024)", zh: "Advanced Materials（2024）" },
    doi: "10.1002/adma.202308655",
    selected: false
  },
  {
    id: "am-2024-bioto-of-halid-perov",
    year: 2024,
    href: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/adma.202306860",
    img: "",
    title: {
      en: "Biotoxicity of Halide Perovskites in Mice",
      zh: "Biotoxicity of Halide Perovskites in Mice<br/>（卤化物钙钛矿对小鼠的生物毒性）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#</span>, Yong-Tao Liu#, Feng Yang#, Meng Li*, Zuhong Zhang, Jorge Pascual, Zhao-Kui Wang*, ... , Antonio Abate*, Irene Cantone*`,
      zh: `<span class="bold">Guixiang Li#(李桂香#)</span>, Yong-Tao Liu#, Feng Yang#, Meng Li*, Zuhong Zhang, Jorge Pascual, Zhao-Kui Wang*, ... , Antonio Abate*, Irene Cantone*`
    },
    venue: { en: "Advanced Materials (2024)", zh: "Advanced Materials（2024）" },
    doi: "10.1002/adma.202306860",
    selected: false
  },
  {
    id: "aem-2024-halog-hole-selec-conta",
    year: 2024,
    href: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/aenm.202400640",
    img: "",
    title: {
      en: "Halogenated Hole Selective Contact Enhances Interfacial Weak Bonding of Perovskite Solar Cells",
      zh: "Halogenated Hole Selective Contact Enhances Interfacial Weak Bonding of Perovskite Solar Cells<br/>（卤化空穴选择性接触增强钙钛矿太阳能电池的界面弱键合）"
    },
    authorsHtml: {
      en: `Aili Wang#, Mengde Zhai#, Kaihuai Du, Jinman Yang, Luozheng Zhang, ... , <span class="bold">Guixiang Li*</span>, Meng Li, Antonio Abate, Ming Cheng*, Jianning Ding*`,
      zh: `Aili Wang#, Mengde Zhai#, Kaihuai Du, Jinman Yang, Luozheng Zhang, ... , <span class="bold">Guixiang Li*(李桂香*)</span>, Meng Li, Antonio Abate, Ming Cheng*, Jianning Ding*`
    },
    venue: { en: "Advanced Energy Materials (2024)", zh: "Advanced Energy Materials（2024）" },
    doi: "10.1002/aenm.202400640",
    selected: false
  },
  {
    id: "angew-2024-contr-tin-halid-perov",
    year: 2024,
    href: "https://onlinelibrary.wiley.com/doi/full/10.1002/ange.202407193",
    img: "",
    title: {
      en: "Controlling Tin Halide Perovskite Oxidation Dynamics in Solution for Perovskite Optoelectronic Devices",
      zh: "Controlling Tin Halide Perovskite Oxidation Dynamics in Solution for Perovskite Optoelectronic Devices<br/>（控制溶液中卤化锡钙钛矿的氧化动力学以用于钙钛矿光电器件）"
    },
    authorsHtml: {
      en: `Shun Tian#, <span class="bold">Guixiang Li#</span>, Roland C. Turnell‐Ritson, Zhaofu Fei, Aurélien Bornet, Mohammad Khaja Nazeeruddin*, Paul J Dyson*`,
      zh: `Shun Tian#, <span class="bold">Guixiang Li#(李桂香#)</span>, Roland C. Turnell‐Ritson, Zhaofu Fei, Aurélien Bornet, Mohammad Khaja Nazeeruddin*, Paul J Dyson*`
    },
    venue: { en: "Angewandte Chemie International Edition (2024)", zh: "Angewandte Chemie International Edition（2024）" },
    doi: "10.1002/ange.202407193",
    selected: false
  },
  {
    id: "afm-2024-catal-oxida-of-btx",
    year: 2024,
    href: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/adfm.202401281",
    img: "",
    title: {
      en: "Catalytic oxidation of BTX (benzene, toluene, and xylene) using metal oxide perovskites",
      zh: "Catalytic oxidation of BTX (benzene, toluene, and xylene) using metal oxide perovskites<br/>（利用金属氧化物钙钛矿催化氧化BTX（苯、甲苯和二甲苯））"
    },
    authorsHtml: {
      en: `Jianhua Yuan#, <span class="bold">Guixiang Li#</span>, Xiao Liu, Yun Yang, Fei Yu, Jianglin Cao, Zhaofu Fei*, Jie Ma*, Mohammad Khaja Nazeeruddin*, Paul J Dyson*`,
      zh: `Jianhua Yuan#, <span class="bold">Guixiang Li#(李桂香#)</span>, Xiao Liu, Yun Yang, Fei Yu, Jianglin Cao, Zhaofu Fei*, Jie Ma*, Mohammad Khaja Nazeeruddin*, Paul J Dyson*`
    },
    venue: { en: "Advanced Functional Materials (2024)", zh: "Advanced Functional Materials（2024）" },
    doi: "10.1002/adfm.202401281",
    selected: false
  },
  {
    id: "afm-2024-coval-organ-frame-enhanc",
    year: 2024,
    href: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adfm.202418897",
    img: "",
    title: {
      en: "Covalent Organic Framework‐Enhanced Metal Halide Perovskites for Selective and Sensitive Gas Sensing",
      zh: "Covalent Organic Framework‐Enhanced Metal Halide Perovskites for Selective and Sensitive Gas Sensing<br/>（共价有机框架增强的金属卤化物钙钛矿用于选择性和灵敏的气体传感）"
    },
    authorsHtml: {
      en: `Wen Ye#, Meng Li#, <span class="bold">Guixiang Li#</span>, Lihua Jiang, Shun Tian, ... , Mohammad Khaja Nazeeruddin*, Paul J. Dyson*, Antonio Abate*, Jian-Mei Lu*`,
      zh: `Wen Ye#, Meng Li#, <span class="bold">Guixiang Li#(李桂香#)</span>, Lihua Jiang, Shun Tian, ... , Mohammad Khaja Nazeeruddin*, Paul J. Dyson*, Antonio Abate*, Jian-Mei Lu*`
    },
    venue: { en: "Advanced Functional Materials (2024)", zh: "Advanced Functional Materials（2024）" },
    doi: "10.1002/adfm.202418897",
    selected: false
  },
  {
    id: "cej-2024-elect-struc-engin-NiFe",
    year: 2024,
    href: "https://www.sciencedirect.com/science/article/abs/pii/S138589472407921X",
    img: "",
    title: {
      en: "Electronic structure engineering of NiFe hydroxide nanosheets via ion doping for efficient OER electrocatalysis",
      zh: "Electronic structure engineering of NiFe hydroxide nanosheets via ion doping for efficient OER electrocatalysis<br/>（通过离子掺杂调控NiFe氢氧化物纳米片的电子结构以实现高效的OER电催化）"
    },
    authorsHtml: {
      en: `Can Zhang, Jing Wang, Hang Ma, Junli Wang, Ruidong Xu*, <span class="bold">Guixiang Li*</span>, Linjing Yang*, Hong Guo`,
      zh: `Can Zhang, Jing Wang, Hang Ma, Junli Wang, Ruidong Xu*, <span class="bold">Guixiang Li*(李桂香*)</span>, Linjing Yang*, Hong Guo`
    },
    venue: { en: "Chemical Engineering Journal (2024)", zh: "Chemical Engineering Journal（2024）" },
    doi: "10.1016/j.cej.2024.156430",
    selected: false
  },
  {
    id: "aml-2024-micro-immob-for-enhan",
    year: 2024,
    href: "https://pubs.acs.org/doi/abs/10.1021/acsmaterialslett.4c01360",
    img: "",
    title: {
      en: "Microbial Immobilization for Enhancing Environmental Sustainability of Perovskite Photovoltaics",
      zh: "Microbial Immobilization for Enhancing Environmental Sustainability of Perovskite Photovoltaics<br/>（微生物固定化增强钙钛矿光伏电池的环境可持续性）"
    },
    authorsHtml: {
      en: `Jianhua Yuan#, Tianxiao Sun#, <span class="bold">Guixiang Li*</span>, Markus Weigand, Fei Yu, Zhe Li, Jianglin Cao, Jiayuan Yu, Meng Li, Weijia Zhou*, Antonio Abate, Jie Ma*`,
      zh: `Jianhua Yuan#, Tianxiao Sun#, <span class="bold">Guixiang Li*(李桂香*)</span>, Markus Weigand, Fei Yu, Zhe Li, Jianglin Cao, Jiayuan Yu, Meng Li, Weijia Zhou*, Antonio Abate, Jie Ma*`
    },
    venue: { en: "ACS Materials Letters (2024)", zh: "ACS Materials Letters（2024）" },
    doi: "10.1021/acsmaterialslett.4c01360",
    selected: false
  },
  {
    id: "am-2023-stabi-of-inorg-perov",
    year: 2023,
    href: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/adma.202304150",
    img: "",
    title: {
      en: "Stabilization of Inorganic Perovskite Solar Cells with a 2D Dion-Jacobson Passivating Layer",
      zh: "Stabilization of Inorganic Perovskite Solar Cells with a 2D Dion-Jacobson Passivating Layer<br/>（利用二维Dion-Jacobson钝化层稳定无机钙钛矿太阳能电池）"
    },
    authorsHtml: {
      en: `Luyan Wu, <span class="bold">Guixiang Li*</span>, Karunanantharajah Prashanthan, Artem Musiienko, Jinzhao Li, ... , Michele Saba*, Antonio Abate*`,
      zh: `Luyan Wu, <span class="bold">Guixiang Li*(李桂香*)</span>, Karunanantharajah Prashanthan, Artem Musiienko, Jinzhao Li, ... , Michele Saba*, Antonio Abate*`
    },
    venue: { en: "Advanced Materials (2023)", zh: "Advanced Materials（2023）" },
    doi: "10.1002/adma.202304150",
    selected: false
  },
  {
    id: "angew-2023-manag-exces-lead-iodid",
    year: 2023,
    href: "https://onlinelibrary.wiley.com/doi/full/10.1002/ange.202307395",
    img: "",
    title: {
      en: "Managing Excess Lead Iodide with Functionalized Oxo-graphene Nanosheets for Stable Perovskite Solar Cells",
      zh: "Managing Excess Lead Iodide with Functionalized Oxo-graphene Nanosheets for Stable Perovskite Solar Cells<br/>（利用功能化氧化石墨烯纳米片控制过量碘化铅以实现稳定的钙钛矿太阳能电池）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#</span>, Yalei Hu#, Meng Li*, Ying Tang, Zuhong Zhang, ... , Ece Aktas*, Siegfried Eigler*, Antonio Abate*`,
      zh: `<span class="bold">Guixiang Li#(李桂香#)</span>, Yalei Hu#, Meng Li*, Ying Tang, Zuhong Zhang, ... , Ece Aktas*, Siegfried Eigler*, Antonio Abate*`
    },
    venue: { en: "Angewandte Chemie International Edition (2023)", zh: "Angewandte Chemie International Edition（2023）" },
    doi: "10.1002/anie.202307395",
    selected: false
  },
  {
    id: "aem-2023-dimen-tunin-in-leadf",
    year: 2023,
    href: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/aenm.202204233",
    img: "",
    title: {
      en: "Dimensional Tuning in Lead-Free Tin Halide Perovskite for Solar Cells",
      zh: "Dimensional Tuning in Lead-Free Tin Halide Perovskite for Solar Cells<br/>（无铅锡卤化物钙钛矿太阳能电池的维度调控）"
    },
    authorsHtml: {
      en: `Jinbo Zhao, Zuhong Zhang, <span class="bold">Guixiang Li*</span>, Mahmoud H. Aldamasy*, Meng Li*, Antonio Abate`,
      zh: `Jinbo Zhao, Zuhong Zhang, <span class="bold">Guixiang Li*(李桂香*)</span>, Mahmoud H. Aldamasy*, Meng Li*, Antonio Abate`
    },
    venue: { en: "Advanced Energy Materials (2023)", zh: "Advanced Energy Materials（2023）" },
    doi: "10.1002/aenm.202204233",
    selected: false
  },
  {
    id: "aem-2022-struc-and-perfo-evolu",
    year: 2022,
    href: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/aenm.202202887",
    img: "",
    title: {
      en: "Structure and Performance Evolution of Perovskite Solar Cells under Extreme Temperatures",
      zh: "Structure and Performance Evolution of Perovskite Solar Cells under Extreme Temperatures<br/>（极端温度下钙钛矿太阳能电池的结构和性能演变）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#</span>, Zhenhuang Su#, Meng Li*, Harrison Ka Hin Lee, Ram Datt, ... , Wing Chung Tsoi*, Xingyu Gao, Zhaokui Wang, Michael Saliba, Antonio Abate*`,
      zh: `<span class="bold">Guixiang Li#(李桂香#)</span>, Zhenhuang Su#, Meng Li*, Harrison Ka Hin Lee, Ram Datt, ... , Wing Chung Tsoi*, Xingyu Gao, Zhaokui Wang, Michael Saliba, Antonio Abate*`
    },
    venue: { en: "Advanced Energy Materials (2022)", zh: "Advanced Energy Materials（2022）" },
    doi: "10.1002/aenm.202202887",
    selected: false
  },
  {
    id: "aem-2021-ionic-liqui-stabi-highe",
    year: 2021,
    href: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/aenm.202101539",
    img: "",
    title: {
      en: "Ionic Liquid Stabilizing High‐Efficiency Tin Halide Perovskite Solar Cells",
      zh: "Ionic Liquid Stabilizing High‐Efficiency Tin Halide Perovskite Solar Cells<br/>（离子液体稳定高效卤化锡钙钛矿太阳能电池）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#</span>, Zhenhuang Su#, Meng Li*, Feng Yang, Mahmoud H Aldamasy, ... , Antonio Abate*`,
      zh: `<span class="bold">Guixiang Li#(李桂香#)</span>, Zhenhuang Su#, Meng Li*, Feng Yang, Mahmoud H Aldamasy, ... , Antonio Abate*`
    },
    venue: { en: "Advanced Energy Materials (2021)", zh: "Advanced Energy Materials（2021）" },
    doi: "10.1002/aenm.202101539",
    selected: false
  },
  {
    id: "acbe-2020-NiNi3-nanop-embed-into",
    year: 2020,
    href: "https://www.sciencedirect.com/science/article/abs/pii/S092633731930894X",
    img: "",
    title: {
      en: "Ni-Ni3P nanoparticles embedded into N, P-doped carbon on 3D graphene frameworks via in situ phosphatization of saccharomycetes with multifunctional electrodes for electrocatalytic hydrogen production and anodic degradation",
      zh: "Ni-Ni3P nanoparticles embedded into N, P-doped carbon on 3D graphene frameworks via in situ phosphatization of saccharomycetes with multifunctional electrodes for electrocatalytic hydrogen production and anodic degradation<br/>（通过原位磷化酵母，将Ni-Ni3P纳米颗粒嵌入到N、P掺杂的碳基三维石墨烯框架中，并利用多功能电极进行电催化制氢和阳极降解）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#</span>, Jingang Wang#, Jiayuan Yu, Hui Liu, Qing Cao, Jialei Du, Lili Zhao, Jin Jia, Hong Liu*, Weijia Zhou*`,
      zh: `<span class="bold">Guixiang Li#(李桂香#)</span>, Jingang Wang#, Jiayuan Yu, Hui Liu, Qing Cao, Jialei Du, Lili Zhao, Jin Jia, Hong Liu*, Weijia Zhou*`
    },
    venue: { en: "Applied Catalysis B: Environmental (2020)", zh: "Applied Catalysis B: Environmental（2020）" },
    doi: "10.1016/j.apcatb.2019.118147",
    selected: false
  },
  {
    id: "small-2020-phosp-doped-iron-nitri",
    year: 2020,
    href: "https://onlinelibrary.wiley.com/doi/full/10.1002/smll.202001980",
    img: "",
    title: {
      en: "Phosphorus‐Doped Iron Nitride Nanoparticles Encapsulated by Nitrogen‐Doped Carbon Nanosheets on Iron Foam In Situ Derived from Saccharomycetes Cerevisiae for Electrocatalytic Overall Water Splitting",
      zh: "Phosphorus‐Doped Iron Nitride Nanoparticles Encapsulated by Nitrogen‐Doped Carbon Nanosheets on Iron Foam In Situ Derived from Saccharomycetes Cerevisiae for Electrocatalytic Overall Water Splitting<br/>（原位制备的氮掺杂碳纳米片包覆磷掺杂氮化铁纳米颗粒于铁泡沫上，该铁泡沫源自酿酒酵母，用于电催化全分解水）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#</span>, Jiayuan Yu#, Wanqiang Yu, Linjing Yang, Xiaoli Zhang, Xiaoyan Liu, Hong Liu*, Weijia Zhou*`,
      zh: `<span class="bold">Guixiang Li#(李桂香#)</span>, Jiayuan Yu#, Wanqiang Yu, Linjing Yang, Xiaoli Zhang, Xiaoyan Liu, Hong Liu*, Weijia Zhou*`
    },
    venue: { en: "Small (2020)", zh: "Small（2020）" },
    doi: "10.1002/smll.202001980",
    selected: false
  },
  {
    id: "iscie-2019-ndoped-mo2c-nanob-nanos",
    year: 2019,
    href: "https://www.cell.com/iscience/fulltext/S2589-0042(19)30334-7",
    img: "",
    title: {
      en: "N-doped Mo2C nanobelts/graphene nanosheets bonded with hydroxy nanocellulose as flexible and editable electrode for hydrogen evolution reaction",
      zh: "N-doped Mo2C nanobelts/graphene nanosheets bonded with hydroxy nanocellulose as flexible and editable electrode for hydrogen evolution reaction<br/>（以羟基纳米纤维素为键合材料的N掺杂Mo2C纳米带/石墨烯纳米片作为柔性可编辑电极用于析氢反应）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#</span>, Jiayuan Yu#, Ziqian Zhou#, Renkun Li, Zhihua Xiang, Qing Cao, Lili Zhao, Xiwen Wang, Xinwen Peng, Hong Liu*, Weijia Zhou*`,
      zh: `<span class="bold">Guixiang Li#(李桂香#)</span>, Jiayuan Yu#, Ziqian Zhou#, Renkun Li, Zhihua Xiang, Qing Cao, Lili Zhao, Xiwen Wang, Xinwen Peng, Hong Liu*, Weijia Zhou*`
    },
    venue: { en: "Iscience (2019)", zh: "Iscience（2019）" },
    doi: "10.1016/j.isci.2019.08.055",
    selected: false
  },
  {
    id: "afm-2019-ruru2-and-npcru-synth",
    year: 2019,
    href: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adfm.201901154",
    img: "",
    title: {
      en: "Ru–Ru2PΦNPC and NPC@RuO2 synthesized via environment‐friendly and solid‐phase phosphating process by Saccharomycetes as N/P sources and carbon template for overall water splitting in acid electrolyte",
      zh: "Ru–Ru2PΦNPC and NPC@RuO2 synthesized via environment‐friendly and solid‐phase phosphating process by Saccharomycetes as N/P sources and carbon template for overall water splitting in acid electrolyte<br/>（利用酵母菌作为氮/磷源和碳模板，通过环境友好的固相磷化法合成Ru–Ru2PΦNPC和NPC@RuO2，用于酸性电解液中的全分解水反应）"
    },
    authorsHtml: {
      en: `Jiayuan Yu#, <span class="bold">Guixiang Li#</span>, Hui Liu, Lili Zhao, Aizhu Wang, Zhen Liu, Haidong Li, Hong Liu, Yongyou Hu*, Weijia Zhou*`,
      zh: `Jiayuan Yu#, <span class="bold">Guixiang Li#(李桂香#)</span>, Hui Liu, Lili Zhao, Aizhu Wang, Zhen Liu, Haidong Li, Hong Liu, Yongyou Hu*, Weijia Zhou*`
    },
    venue: { en: "Advanced Functional Materials (2019)", zh: "Advanced Functional Materials（2019）" },
    doi: "10.1002/adfm.201901154",
    selected: false
  },
  {
    id: "as-2019-ruru2-and-npcru-synth",
    year: 2019,
    href: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/advs.201901458",
    img: "",
    title: {
      en: "Electrochemical flocculation integrated hydrogen evolution reaction of Fe@ N‐doped carbon nanotubes on iron foam for ultralow voltage electrolysis in neutral media",
      zh: "Electrochemical flocculation integrated hydrogen evolution reaction of Fe@ N‐doped carbon nanotubes on iron foam for ultralow voltage electrolysis in neutral media<br/>（电化学絮凝法将Fe@N掺杂碳纳米管负载于铁泡沫上的析氢反应与中性介质中的超低电压电解相结合）"
    },
    authorsHtml: {
      en: `Jiayuan Yu#, <span class="bold">Guixiang Li#</span>, Hui Liu, Lili Zeng, Lili Zhao, Jin Jia, Mingyuan Zhang, Weijia Zhou*, Hong Liu, Yongyou Hu*`,
      zh: `Jiayuan Yu#, <span class="bold">Guixiang Li#(李桂香#)</span>, Hui Liu, Lili Zeng, Lili Zhao, Jin Jia, Mingyuan Zhang, Weijia Zhou*, Hong Liu, Yongyou Hu*`
    },
    venue: { en: "Advanced Science (2019)", zh: "Advanced Science（2019）" },
    doi: "10.1002/advs.201901458",
    selected: false
  },
  {
    id: "ijhe-2018-simul-water-recov-and",
    year: 2018,
    href: "https://www.sciencedirect.com/science/article/pii/S0360319918314319",
    img: "",
    title: {
      en: "Simultaneous water recovery and hydrogen production by bifunctional electrocatalyst of nitrogen-doped carbon nanotubes protected cobalt nanoparticles",
      zh: "Simultaneous water recovery and hydrogen production by bifunctional electrocatalyst of nitrogen-doped carbon nanotubes protected cobalt nanoparticles<br/>（利用氮掺杂碳纳米管保护的钴纳米粒子双功能电催化剂同时实现水回收和氢气生产）"
    },
    authorsHtml: {
      en: `Jiayuan Yu#, <span class="bold">Guixiang Li#</span>, Hui Liu, Aili Wang, Linjing Yang, Weijia Zhou*, Yongyou Hu*, Benli Chu`,
      zh: `Jiayuan Yu#, <span class="bold">Guixiang Li#(李桂香#)</span>, Hui Liu, Aili Wang, Linjing Yang, Weijia Zhou*, Yongyou Hu*, Benli Chu`
    },
    venue: { en: "International Journal of Hydrogen Energy (2018)", zh: "International Journal of Hydrogen Energy（2018）" },
    doi: "10.1016/j.ijhydene.2018.04.210",
    selected: false
  },
  {
    id: "afm-2018-cobal-cobal-phosp-nanop",
    year: 2018,
    href: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adfm.201801332",
    img: "",
    title: {
      en: "Cobalt–cobalt phosphide nanoparticles@ nitrogen‐phosphorus doped carbon/graphene derived from cobalt ions adsorbed Saccharomycete yeasts as an efficient, stable, and large‐current‐density electrode for hydrogen evolution reactions",
      zh: "Cobalt–cobalt phosphide nanoparticles@ nitrogen‐phosphorus doped carbon/graphene derived from cobalt ions adsorbed Saccharomycete yeasts as an efficient, stable, and large‐current‐density electrode for hydrogen evolution reactions<br/>（由吸附钴离子的酵母衍生的钴-磷化钴纳米颗粒@氮磷掺杂碳/石墨烯可作为高效、稳定且具有大电流密度的析氢反应电极）"
    },
    authorsHtml: {
      en: `<span class="bold">Guixiang Li#</span>, Jiayuan Yu#, Jin Jia, Linjing Yang, Lili Zhao, Weijia Zhou*, Hong Liu*`,
      zh: `<span class="bold">Guixiang Li#(李桂香#)</span>, Jiayuan Yu#, Jin Jia, Linjing Yang, Lili Zhao, Weijia Zhou*, Hong Liu*`
    },
    venue: { en: "Advanced Functional Materials (2018)", zh: "Advanced Functional Materials（2018）" },
    doi: "10.1002/adfm.201801332",
    selected: false
  }
];
