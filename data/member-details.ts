export type Lang = "en" | "zh";

export interface TextBlock {
  title?: { en: string; zh: string };
  text?: { en: string; zh: string };
}

export interface SideNotes {
  heading?: { en: string; zh: string };
  paras?: Array<{ en: string; zh: string }>;
  details?: {
    summary: { en: string; zh: string };
    text: { en: string; zh: string };
  };
}

export interface MemberDetail {
  slug: string;                               // /members/[slug]
  portrait: string;                           // public 下的图片路径
  alt: { en: string; zh: string };
  name: { en: string; zh: string };
  statusBadge?: { en: string; zh: string };   // PhD / Master / RA 等
  affiliation?: { en: string; zh: string };

  sideNotes?: SideNotes;

  background?: TextBlock | null;
  hobbies?: { en: string[]; zh: string[] } | null;
  statement?: TextBlock | null;
  motto?: { en: string; zh: string } | null;
  research?: TextBlock | null;

  // 可选：自定义更多模块
  extraSections?: Array<TextBlock & { id: string }> | null;
}

/**
 * 注意：
 * - 教授 liguixiang 按你的要求不数据化，用你已有的专用页面。
 * - 其他成员都在这里维护；中英文都给了草稿，可自行微调。
 */
export const memberDetails: Record<string, MemberDetail> = {

  wangxuefei: {
    slug: "wangxuefei",
    portrait: "/img/Members/wangxuefei.jpg",
    alt: { en: "Xuefei Wang", zh: "王雪飞" },
    name: { en: "Xuefei Wang", zh: "王雪飞" },
    statusBadge: { en: "PhD · Year 1", zh: "博士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {
      heading: { en: "More about me", zh: "更多关于我" },
      paras: [
        {
          en: "Born in April 1997, from Dalian, Liaoning.",
          zh: "1997 年 4 月生，辽宁大连人。"
        }
      ]
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate studies</strong>, Shenyang University of Technology<br/><strong>Master's studies</strong>, Yanshan University",
        zh: "沈阳工业大学 · 本科<br/>燕山大学 · 硕士"
      }
    },
    hobbies: {
      en: ["Swimming", "Traveling"],
      zh: ["游泳", "旅游"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "I pay close attention to detail, though I can be a little absent-minded at times.",
        zh: "细心中又有些大条。"
      }
    },
    motto: {
      en: "“The best time to plant a tree was ten years ago. The next best time is now.”",
      zh: "“种一棵树，最好的时候是十年前和现在。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "How crosslinkable molecules at the interfaces of inverted perovskite solar cells help relieve stress and improve vibration resistance.",
        zh: "可交联界面分子调控倒置钙钛矿太阳能电池界面应力缓冲与抗振动机制"
      }
    }
  },

  liuchao: {
    slug: "liuchao",
    portrait: "/img/Members/liuchao.png",
    alt: { en: "Chao Liu", zh: "刘超" },
    name: { en: "Chao Liu", zh: "刘超" },
    statusBadge: { en: "PhD · Year 1", zh: "博士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {
      heading: { en: "More about me", zh: "更多关于我" },
      paras: [
        {
          en: "Born in December 2001, from Zhuzhou, Hunan.",
          zh: "2001 年 12 月生，湖南株洲人。"
        }
      ]
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate and master's studies</strong>, Southeast University",
        zh: "东南大学 · 本科、硕士"
      }
    },
    hobbies: {
      en: ["Basketball", "Fitness"],
      zh: ["篮球", "健身"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "Optimistic and outgoing, sincere and warmhearted.",
        zh: "乐观开朗、真诚热情。"
      }
    },
    motto: {
      en: "“Beautiful scenery beyond the window, a bright future shaped by the pen.”",
      zh: "“窗外好风景，笔下好前途。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Encapsulation of perovskite solar cells.",
        zh: "钙钛矿太阳能电池封装"
      }
    }
  },

  // ========================
  // PostDoc
  // ========================

    fangdong: {
    slug: "fangdong",
    portrait: "/img/Members/fangdong1.png",
    alt: { en: "Dong Fang", zh: "方栋" },
    name: { en: "Dong Fang", zh: "方栋" },
    statusBadge: { en: "Postdoc, Research Associate", zh: "博士后,助理研究员" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {

    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>successive postgraduate and doctoral program</strong> Condensed Matter Physics, University of Posts and Telecommunications, June 2025",
        zh: "南京邮电大学 · 硕博连读，2025 年 12 月"
      }
    },
    hobbies: {
      en: ["Reading", "Singing", "Playing badminton", "Playing table tennis"],
      zh: ["阅读", "唱歌", "羽毛球", "乒乓球"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Attentive, highly responsible, diligent, and possesses strong teamwork skills.",
        zh: "细心，责任心强，认真负责，具备团队精神。"
      }
    },
    motto: {
      en: "“The success isn't all about me, but I am always present in the success.”",
      zh: "“功成不必在我，功成必定有我。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en:
          "Construction of Tin-Containing Optoelectronic Functional Materials and Novel Photovoltaic Applications.",
        zh: "含锡光电功能材料构建及新型光伏应用"
      }
    }
  },
  

  // ========================
  // Research Assistant
  // ========================

  zhangxiaochun: {
    slug: "zhangxiaochun",
    portrait: "/img/Members/zhangxiaochun.jpg",
    alt: { en: "Xiaochun Zhang", zh: "张晓春" },
    name: { en: "Xiaochun Zhang", zh: "张晓春" },
    statusBadge: { en: "PhD · Year 1", zh: "博士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {
      heading: { en: "More about me", zh: "更多关于我" },
      paras: [
        {
          en: "Born in July 2000, from Tongliao, Inner Mongolia.",
          zh: "2000 年 7 月生，内蒙古通辽人。"
        },
        {
          en:
            "In research, an initial one-year effort was devoted to simulation studies of the mechanical and thermal properties of low-dimensional nanomaterials, thereby establishing a solid foundation in materials modeling and analysis. This was followed by a two-year joint training program at the Dalian Institute of Chemical Physics, Chinese Academy of Sciences, during which the research scope was extended to inverted-structure, standard-bandgap, and large-area flexible perovskite solar cells, accumulating substantial experience in device design and fabrication. The current focus lies on interfacial engineering of the electron transport layer in inverted standard-bandgap perovskite cells, with an emphasis on addressing critical issues of interfacial instability and aggregation.",
          zh:
            "科研方面，最初一年主要从事低维纳米材料力学与热学性质的模拟研究，夯实了材料建模与分析基础。随后在中科院大连化物所联合培养两年，研究拓展到倒置结构、常规带隙及大面积柔性钙钛矿太阳能电池，积累了器件设计与制备经验。目前聚焦于倒置常规带隙钙钛矿电池中电子传输层的界面工程，重点解决界面不稳定与聚集等关键问题。"
        }
      ],
      details: {
        summary: { en: "Personal story", zh: "个人小记" },
        text: {
          en:
            "“Sometimes I fear being just a little short—and I also know when to slow down. Every perfectly leveled thin film is a foreshadowing of the next breakthrough.”",
          zh:
            "“有时担心差那么一点点——也懂得在该放慢时放慢。每一层平整的薄膜，都是下一次突破的预告。”"
        }
      }
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>M.Eng.</strong> Condensed Matter Physics, Liaoning Normal University, June 2025",
        zh: "辽宁师范大学 · 凝聚态物理 · 工程硕士，2025 年 6 月"
      }
    },
    hobbies: {
      en: ["Playing with cats", "Swimming", "Exploring food", "Singing", "City walks"],
      zh: ["撸猫", "游泳", "探索美食", "唱歌", "城市漫步"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Objective and detail-oriented; able to adjust pace and keep resilience. I enjoy tackling tough problems and steadily pushing research forward.",
        zh: "客观细致，节奏可调且具韧性；喜欢解决难题、稳步推进科研。"
      }
    },
    motto: {
      en: "“Every perfectly leveled film foreshadows the next breakthrough.”",
      zh: "“每一层平整的薄膜，都是下一次突破的预告。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en:
          "Inverted (p–i–n) regular-bandgap perovskite solar cells; electron-transport-layer/interface engineering; stability and aggregation issues in device stacks.",
        zh: "倒置（p–i–n）常规带隙钙钛矿太阳能电池；电子传输层/界面工程；器件层间稳定性与聚集问题。"
      }
    }
  },

  jinxiaonan: {
    slug: "jinxiaonan",
    portrait: "/img/Members/jinxiaonan.png",
    alt: { en: "Xiaonan Jin", zh: "金小楠" },
    name: { en: "Xiaonan Jin", zh: "金小楠" },
    statusBadge: { en: "Research Assistant", zh: "科研助理" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>M.Eng.</strong> Optical Engineering, Nanjing Tech University, June 2026",
        zh: "南京工业大学 · 光学工程 · 工程硕士，2026 年 6 月"
      }
    },
    hobbies: {
      en: ["Listen to music"],
      zh: ["听音乐"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "I am outgoing, optimistic, and positive.",
        zh: "本人性格开朗乐观，积极向上。"
      }
    },
    motto: {
      en: "“The journey ahead may be long and arduous, but with perseverance, we will reach our destination.”",
      zh: "“道阻且长，行则将至。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en:
          "Tin-lead perovskite solar cells.",
        zh: "锡铅钙钛矿太阳能电池。"
      }
    }
  },

  // ========================
  // Master
  // ========================

  yupeimiao: {
    slug: "yupeimiao",
    portrait: "/img/Members/yupeimiao.jpg",
    alt: { en: "Peimiao Yu", zh: "于沛淼" },
    name: { en: "Peimiao Yu", zh: "于沛淼" },
    statusBadge: { en: "Master's · Year 1", zh: "硕士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate studies</strong> School of Materials and Energy, Yunnan University.",
        zh: "云南大学 · 材料与能源学院 · 本科。"
      }
    },
    hobbies: {
      en: ["Watching anime", "Table tennis", "Guitar", "Mystery novels", "Martial arts novels"],
      zh: ["看动漫", "乒乓球", "吉他", "推理小说", "武侠小说"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "I give my all to every task.",
        zh: "全力以赴完成任务。"
      }
    },
    motto: {
      en: "“Learning never ends.”",
      zh: "“学无止境。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Wide-bandgap perovskite solar cells.",
        zh: "宽带隙钙钛矿太阳能电池。"
      }
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Rencheng District, Jining, Shandong Province.", zh: "山东省济宁市任城区。" }
      }
    ]
  },

  wangwenrui: {
    slug: "wangwenrui",
    portrait: "/img/Members/wangwenrui.jpg",
    alt: { en: "Wenrui Wang", zh: "王文睿" },
    name: { en: "Wenrui Wang", zh: "王文睿" },
    statusBadge: { en: "Master's · Year 1", zh: "硕士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate studies</strong> Jiangsu University.",
        zh: "江苏大学 · 本科。"
      }
    },
    hobbies: {
      en: ["Basketball", "Watching films"],
      zh: ["打篮球", "看电影"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "I am an introvert who takes time to open up and values sincerity. I handle pressure well and devote considerable energy to things that interest me. I am patient and attentive to detail.",
        zh: "大大的 i 人，为人慢热、真诚；有良好的抗压能力，对感兴趣的事情能够投入比较大的精力，有耐心，细致。"
      }
    },
    motto: {
      en: "“Stay true to your principles, and even a distant destination can be reached; persevere, and even a difficult task can be accomplished.”",
      zh: "“守正而行，路虽远必至；持恒以进，事虽难必成。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Regular-bandgap perovskite solar cells.",
        zh: "常规带隙钙钛矿电池。"
      }
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Manzhouli, Hulunbuir, Inner Mongolia.", zh: "内蒙古呼伦贝尔满洲里市。" }
      }
    ]
  },

  wangtianyi: {
    slug: "wangtianyi",
    portrait: "/img/Members/wangtianyi.png",
    alt: { en: "Tianyi Wang", zh: "王天怡" },
    name: { en: "Tianyi Wang", zh: "王天怡" },
    statusBadge: { en: "Master's · Year 1", zh: "硕士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate studies</strong> Chemical Engineering and Technology, Wuhan Institute of Technology.",
        zh: "武汉工程大学 · 化学工程与工艺专业 · 本科。"
      }
    },
    hobbies: {
      en: ["Travel", "Photography", "Journaling", "Comedy"],
      zh: ["旅游", "摄影", "写手账", "喜剧"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "I am easygoing, optimistic, and willing to work hard through challenges.",
        zh: "性格随和，态度乐观，能吃苦耐劳。"
      }
    },
    motto: {
      en: "“In me the tiger sniffs the rose.”",
      zh: "“心有猛虎，细嗅蔷薇。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Perovskite solar cells with novel structures.",
        zh: "新型结构钙钛矿太阳能电池。"
      }
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Wuhan, Hubei Province.", zh: "湖北省武汉市。" }
      }
    ]
  },

  gejiacheng: {
    slug: "gejiacheng",
    portrait: "/img/Members/gejiacheng.jpg",
    alt: { en: "Jiacheng Ge", zh: "葛嘉诚" },
    name: { en: "Jiacheng Ge", zh: "葛嘉诚" },
    statusBadge: { en: "Master's · Year 1", zh: "硕士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate studies</strong> Nanjing Forestry University.",
        zh: "南京林业大学 · 本科。"
      }
    },
    hobbies: {
      en: ["Table tennis"],
      zh: ["乒乓球"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "I am a quiet presence who may be a little clumsy but keeps moving forward.",
        zh: "笨拙但坚持前行的一个小透明。"
      }
    },
    motto: {
      en: "“Keep your talents in reserve and stay humble.”",
      zh: "“藏锋守拙。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Wide-bandgap perovskite devices and tandem solar cells.",
        zh: "宽带隙钙钛矿器件及叠层电池。"
      }
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Bozhou, Anhui Province.", zh: "安徽省亳州市。" }
      }
    ]
  },

  zuoyihang: {
    slug: "zuoyihang",
    portrait: "/img/Members/zuoyihang.jpg",
    alt: { en: "Yihang Zuo", zh: "左祎航" },
    name: { en: "Yihang Zuo", zh: "左祎航" },
    statusBadge: { en: "Master's · Year 1", zh: "硕士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate studies</strong> Nanjing Forestry University.",
        zh: "南京林业大学 · 本科。"
      }
    },
    hobbies: {
      en: ["Fitness", "Cycling", "Photography"],
      zh: ["健身", "骑行", "摄影"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "I love sports and value self-discipline.",
        zh: "热爱运动、自律。"
      }
    },
    motto: {
      en: "Move_Up",
      zh: "Move_Up"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Narrow-bandgap and tandem solar cells.",
        zh: "窄带隙及叠层电池。"
      }
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Tongbai County, Nanyang, Henan Province.", zh: "河南省南阳市桐柏县。" }
      }
    ]
  },

  lourundong: {
    slug: "lourundong",
    portrait: "/img/Members/lourundong.jpg",
    alt: { en: "Rundong Lou", zh: "娄润东" },
    name: { en: "Rundong Lou", zh: "娄润东" },
    statusBadge: { en: "Master's · Year 1", zh: "硕士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate studies</strong> School of Materials Science and Engineering, Zhengzhou University.",
        zh: "郑州大学 · 材料科学与工程学院 · 本科。"
      }
    },
    hobbies: {
      en: ["Discovering delicious food"],
      zh: ["寻找好吃的"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "I am warm and friendly with others, and I handle pressure well.",
        zh: "相处时热情，抗压能力挺好。"
      }
    },
    motto: {
      en: "“Keep a positive mindset, and good things will come.”",
      zh: "“只要心态好，好事少不了。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Regular-bandgap perovskite solar cells.",
        zh: "常规带隙钙钛矿电池。"
      }
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Xinxiang, Henan Province.", zh: "河南省新乡市。" }
      }
    ]
  },

  kongdelu: {
    slug: "kongdelu",
    portrait: "/img/Members/kongdelu.jpg",
    alt: { en: "Delu Kong", zh: "孔德鲁" },
    name: { en: "Delu Kong", zh: "孔德鲁" },
    statusBadge: { en: "Master's · Year 1", zh: "硕士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate studies</strong> Polymer Materials and Engineering, Hangzhou Normal University.",
        zh: "杭州师范大学 · 高分子材料与工程专业 · 本科。"
      }
    },
    hobbies: {
      en: ["Running", "Street workouts"],
      zh: ["跑步", "街健"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "I am quiet but warmhearted. I stay calm and approach tasks in an orderly way.",
        zh: "说话不多但热心肠，很沉得住气，做事有条不紊。"
      }
    },
    motto: {
      en: "“Flowing water does not race to be first; it keeps flowing without end.”",
      zh: "“流水不争先，争的是滔滔不绝。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Stability of regular-bandgap perovskite solar cells.",
        zh: "常规带隙钙钛矿太阳能电池稳定性。"
      }
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Zaozhuang, Shandong Province.", zh: "山东枣庄。" }
      }
    ]
  },

  hechang: {
    slug: "hechang",
    portrait: "/img/Members/hechang.jpg",
    alt: { en: "Chang He", zh: "何畅" },
    name: { en: "Chang He", zh: "何畅" },
    statusBadge: { en: "Master's · Year 1", zh: "硕士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Undergraduate studies</strong> Materials Science and Engineering, Ningbo University.",
        zh: "宁波大学 · 材料科学与工程专业 · 本科。"
      }
    },
    hobbies: {
      en: ["Gaming", "Reading novels", "Tokusatsu shows", "Sleeping"],
      zh: ["打游戏", "看小说", "特摄剧", "睡觉"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "Occasionally full of fighting spirit, always tempted to take it easy.",
        zh: "间歇性斗志昂扬，持续性想当咸鱼。"
      }
    },
    motto: {
      en: "“Alipay in my left hand, WeChat Pay in my right. I see neither talent nor hard work, just sheer power, kid.”",
      zh: "“左手支付宝右手微信支付，我没有看到什么天赋与努力，我只看到了纯粹的强度，孩子。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Synthesis of optoelectronic materials and applications in perovskite solar cells.",
        zh: "光电材料合成与钙钛矿太阳能电池应用。"
      }
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Changzhou, Jiangsu Province.", zh: "江苏常州。" }
      }
    ]
  },

  lizeyu: {
    slug: "lizeyu",
    portrait: "/img/Members/lizeyu1.jpg",
    alt: { en: "Zeyu Li", zh: "李泽雨" },
    name: { en: "Zeyu Li", zh: "李泽雨" },
    statusBadge: { en: "Master's · Year 2", zh: "硕士二年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en:
          "<strong>B.Eng.</strong> Huazhong University of Science and Technology (HUST).<br/><strong>Master.</strong> Joined the group in September 2025 (Year 1).",
        zh:
          "华中科技大学 本科工学学位；<br/>2025 年 9 月加入课题组（硕士一年级）。"
      }
    },
    hobbies: {
      en: ["Running", "Badminton"],
      zh: ["跑步", "羽毛球"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Strong stress tolerance and a proactive mindset—ready to face challenges head-on, highly motivated, and not easily discouraged.",
        zh: "抗压能力强、积极主动，直面挑战，动力十足，不轻言放弃。"
      }
    },
    motto: {
      en: "“Seize the day, gather ye rosebuds while ye may.”",
      zh: "“及时行乐，莫负韶华。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "All-tin halide perovskite solar cells.",
        zh: "纯锡卤化物钙钛矿太阳能电池。"
      }
    }
  },

  luodongdong: {
    slug: "luodongdong",
    portrait: "/img/Members/luodongdong.jpg",
    alt: { en: "Dongdong Luo", zh: "罗栋栋" },
    name: { en: "Dongdong Luo", zh: "罗栋栋" },
    statusBadge: { en: "Master's · Year 3", zh: "硕士三年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en:
          "<strong>Master.</strong> School of Materials and Physics, China University of Mining and Technology.",
        zh: "中国矿业大学 · 材料与物理学院 · 硕士。"
      }
    },
    // 个性化“家乡”模块 → 放在 extraSections
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Pingliang, Gansu Province.", zh: "甘肃省平凉市。" }
      }
    ],
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Electrocatalytic water splitting, hydrogen energy, and wide-bandgap perovskite solar cells.",
        zh: "电催化分解水、氢能，以及宽带隙钙钛矿太阳能电池。"
      }
    }
  },

  lixinru: {
    slug: "lixinru",
    portrait: "/img/Members/lixinru1.jpg",
    alt: { en: "Xinru Li", zh: "李心如" },
    name: { en: "Xinru Li", zh: "李心如" },
    statusBadge: { en: "Master's · Year 2", zh: "硕士二年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {
      heading: { en: "More about me", zh: "更多关于我" },
      paras: [
        {
          en:
            "I'm Li Xinru, originally from Tai'an, Shandong—renowned for the grandeur of Mount Tai and the grace of the Wen River. I completed my undergraduate studies at Taiyuan University of Technology. I enjoy quiet, reflective activities such as reading and films; my guiding principle: “A journey of a thousand miles begins beneath one's feet; steady effort leads to goals.”",
          zh:
            "我叫李心如，来自山东泰安——一方有泰山之雄、汶水之柔的土地。本科毕业于太原理工大学。日常喜欢阅读与观影等安静的活动；座右铭：“千里之行，始于足下；持之以恒，行稳致远。”"
        }
      ]
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>B.Eng.</strong> Taiyuan University of Technology",
        zh: "太原理工大学 本科工学学位"
      }
    },
    hobbies: {
      en: ["Reading", "Movies"],
      zh: ["阅读", "电影"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en: "Calm, orderly, and persistent—focused on steady progress through consistent effort.",
        zh: "性格沉静有序，做事坚持稳健，注重持续积累与稳步前进。"
      }
    },
    motto: {
      en: "“To go far, start from the near; be steadfast and unremitting.”",
      zh: "“行远自近，笃行不怠。”"
    }
  },

  yizerui: {
    slug: "yizerui",
    portrait: "/img/Members/yizerui1.png",
    alt: { en: "Zerui Yi", zh: "易泽瑞" },
    name: { en: "Zerui Yi", zh: "易泽瑞" },
    statusBadge: { en: "Master's · Year 1", zh: "硕士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {
      
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>B.Eng.</strong> School of Materials Science and Engineering, Southeast University(SEU), September 2022 to July 2026",
        zh: "<strong>本科</strong> 东南大学材料科学与工程学院，2022 年 9 月-2026 年 7 月"
      }
    },
    hobbies: {
      en: ["Badminton", "Game"],
      zh: ["羽毛球", "游戏"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Live life to the fullest.",
        zh: "热爱生活。"
      }
    },
    motto: {
      en: "“Turn shame into courage, turn weakness into strength.”",
      zh: "“知耻而后勇，知不足而奋进。”"
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Ganzhou, Jiangxi Province.", zh: "江西省赣州市。" }
      }
    ],
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en:
          "Stability of perovskite solar cells.",
        zh: "钙钛矿太阳能电池稳定性。"
      }
    }
  },

  // ========================
  // PhD
  // ========================
  huangyuepeng: {
    slug: "huangyuepeng",
    portrait: "/img/Members/huangyuepeng1.png",
    alt: { en: "Yuepeng Huang", zh: "黄月鹏" },
    name: { en: "Yuepeng Huang", zh: "黄月鹏" },
    statusBadge: { en: "PhD · Year 3", zh: "博士三年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en:
          "<strong>B.Eng.</strong> Nanjing University of Aeronautics and Astronautics<br/><strong>M.Eng.</strong>, Guizhou University.",
        zh:
          "南京航空航天大学 · 本科工学学位；<br/>贵州大学 · 工程硕士。"
      }
    },
    hobbies: {
      en: ["Game", "Basketball"],
      zh: ["游戏", "篮球"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "",
        zh: ""
      }
    },
    motto: {
      en: "",
      zh: ""
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Photothermal management materials.",
        zh: "光热管理材料。"
      }
    }
  },

  liyifan: {
    slug: "liyifan",
    portrait: "/img/Members/liyifan.jpg",
    alt: { en: "Yifan Li", zh: "李怡凡" },
    name: { en: "Yifan Li", zh: "李怡凡" },
    statusBadge: { en: "PhD · Year 1", zh: "博士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en:
          "<strong>M.Eng.</strong> Optical Engineering, Hebei University. Research focus on wide-bandgap perovskite solar cells, with a strong interest in photovoltaic materials.",
        zh:
          "河北大学 · 光学工程 · 工程硕士。研究方向为宽带隙钙钛矿太阳能电池，对光伏材料有浓厚兴趣。"
      }
    },
    hobbies: {
      en: ["Badminton", "Table tennis", "Billiards"],
      zh: ["羽毛球", "乒乓球", "台球"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Objective and rational; persistent in daily work, able to endure hardship and adapt to change; courageous when facing challenges.",
        zh: "客观理性，做事持久；能吃苦、适应性强；面对挑战勇于直面。"
      }
    },
    motto: {
      en: "“What’s done is done.”",
      zh: "“做过便无悔。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Wide-bandgap perovskite solar cells and all-perovskite tandem cells.",
        zh: "宽带隙钙钛矿太阳能电池与全钙钛矿叠层电池。"
      }
    }
  },

  wangshaoqiang: {
    slug: "wangshaoqiang",
    portrait: "/img/Members/wangshaoqiang1.png",
    alt: { en: "Shao-Qiang Wang", zh: "王少强" },
    name: { en: "Shao-Qiang Wang", zh: "王少强" },
    statusBadge: { en: "PhD · Year 2", zh: "博士二年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en:
          "<strong>M.Eng.</strong> Materials and Chemical Engineering, Changzhou University. Master research focused on the synthesis and performance investigation of active layer materials for organic solar cells.",
        zh:
          "常州大学 · 材料与化工 · 工程硕士。硕士研究方向为有机太阳能电池活性层材料的合成与性能研究。"
      }
    },
    hobbies: {
      en: ["Watching movies", "Listening to music", "Traveling"],
      zh: ["看电影", "听音乐", "旅行"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Optimistic and cheerful, enthusiastic about life; willing to explore and keep an open heart toward new experiences.",
        zh: "乐观开朗，热爱生活；勇于探索，对新鲜事物保持开放心态。"
      }
    },
    motto: {
      en:
        "“Like a dragon soaring above, daring to ride the waves of the sea; looking back at the dust of the world, my determination remains unchanged.”",
      zh:
        "“鲲鹏展翅，敢乘海浪；回望尘世，初心不改。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en:
          "Synthesis of hole-transport layer materials and device investigation for perovskite solar cells.",
        zh: "钙钛矿太阳能电池空穴传输层材料的合成与器件研究。"
      }
    }
  },

  wenxuebing: {
    slug: "wenxuebing",
    portrait: "/img/Members/wenxuebing.jpg",
    alt: { en: "Xuebing Wen", zh: "温雪冰" },
    name: { en: "Xuebing Wen", zh: "温雪冰" },
    statusBadge: { en: "PhD · Year 2", zh: "博士二年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en:
          "<strong>M.Eng.</strong> Optoelectronic Information Engineering, South China Normal University, Fujian Putian, June 2025",
        zh:
          "华南师范大学 · 光电信息工程 · 工程硕士，福建莆田，2025 年 6 月"
      }
    },
    hobbies: {
      en: ["Photography", "Board games", "Lip sync shows"],
      zh: ["摄影", "桌游", "配音秀"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Optimistic and cheerful with a positive mindset; firmly believe that all beautiful things will be encountered along the journey.",
        zh: "积极乐观、阳光向上；坚信美好终会在路上相遇。"
      }
    },
    motto: {
      en:
        "“Those seemingly trivial and repetitive days will one day suddenly show you the meaning of persistence.”",
      zh:
        "“那些看似琐碎而重复的日子，总有一天会突然告诉你坚持的意义。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Sn–Pb stacked perovskite solar cells.",
        zh: "Sn–Pb 叠层钙钛矿太阳能电池。"
      }
    }
  },

  zhangxu: {
    slug: "zhangxu",
    portrait: "/img/Members/zhangxu.jpg",
    alt: { en: "Xu Zhang", zh: "张旭" },
    name: { en: "Xu Zhang", zh: "张旭" },
    statusBadge: { en: "PhD · Year 2", zh: "博士二年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en:
          "<strong>B.Eng.</strong> School of Physics and Optoelectronic Information Engineering, Anhui University<br/><strong>M.Eng.</strong> School of Nanoscience and Materials Engineering, Henan University",
        zh:
          "安徽大学 · 物理与光电信息工程学院 · 本科工学学位；<br/>河南大学 · 纳米科学与材料工程学院 · 工程硕士"
      }
    },
    hobbies: {
      en: ["Listening to music", "Gourmet food", "Night running"],
      zh: ["听音乐", "美食", "夜跑"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Easy-going and respectful of others’ opinions; always striving to improve.",
        zh: "性格随和，尊重他人意见；不断自我提升。"
      }
    },
    motto: {
      en: "“You don’t have to become anybody else.”",
      zh: "“你无需成为别人。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Stability of perovskite solar devices.",
        zh: "钙钛矿太阳能器件的稳定性。"
      }
    }
  },

  liuhaomin: {
    slug: "liuzhaomin",
    portrait: "/img/Members/liuzhaomin.jpg",
    alt: { en: "Haomin Liu", zh: "刘昊旻" },
    name: { en: "Haomin Liu", zh: "刘昊旻" },
    statusBadge: { en: "PhD · Year 1", zh: "博士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en:
          "<strong>M.Eng.</strong> Materials and Chemical Engineering, Changzhou University. Master research focused on the synthesis and performance investigation of active layer materials for organic solar cells.",
        zh:
          "常州大学 · 材料与化工 · 工程硕士。硕士研究方向为有机太阳能电池活性层材料的合成与性能研究。"
      }
    },
    hobbies: {
      en: ["Games", "Cartoon", "Gourmet food"],
      zh: ["游戏", "动漫", "美食"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "He is an 8 out of 10.",
        zh: "此人100分可以打80分。"
      }
    },
    motto: {
      en: "“Eat, drink, and be merry.”",
      zh: "“人生在世，吃喝二字。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en: "Synthesis of organic optoelectronic materials.",
        zh: "有机光电材料合成。"
      }
    }
  },

  zhangyifan: {
    slug: "zhangyifan",
    portrait: "/img/Members/zhangyifan1.png",
    alt: { en: "Yifan Zhang", zh: "张轶凡" },
    name: { en: "Yifan Zhang", zh: "张轶凡" },
    statusBadge: { en: "PhD · Year 1", zh: "博士一年级" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {

    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en:
          "<strong>M.Eng.</strong> Jiangxi University of Science and Technology. Master's research focus is on magneto-optical and magneto-electric coupling.",
        zh:
          "江西理工大学 · 工程硕士。硕士研究方向为磁光、磁电耦合。"
      }
    },
    hobbies: {
      en: ["Dancing", "Listening to Music", "Playing soccer", "Playing badminton"],
      zh: ["跳舞", "听音乐", "足球", "羽毛球"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Aries: Passionate, sincere, confident, and optimistic.",
        zh: "热烈真诚、自信乐观的白羊。"
      }
    },
    motto: {
      en: "“In a world moving forward at a rapid pace, remain steadfast and free.”",
      zh: "“在高速前进的世界中，永远坚定，永远自由。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en:
          "Magneto-optical materials and photovoltaic devices.",
        zh: "磁光材料与光伏器件"
      }
    }
  },

  // ========================
  // Undergraduate
  // ========================

  louhaixin: {
    slug: "louhaixin",
    portrait: "/img/Members/louhaixin1.png",
    alt: { en: "Haixin Lou", zh: "楼海欣" },
    name: { en: "Haixin Lou", zh: "楼海欣" },
    statusBadge: { en: "Undergraduate", zh: "本科生" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {
      
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>B.Eng.</strong> School of Materials Science and Engineering, Southeast University(SEU), September 2022 to July 2026",
        zh: "<strong>本科</strong> 东南大学材料科学与工程学院，2022 年 9 月-2026 年 7 月"
      }
    },
    hobbies: {
      en: ["Music", "Making crafts", "Nature"],
      zh: ["音乐", "手工", "自然"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Live Long and Prosper.",
        zh: "生生不息。"
      }
    },
    motto: {
      en: "“The journey is better than the dream.”",
      zh: "“出发永远比向往有意义。”"
    },
    extraSections: [
      {
        id: "origin",
        title: { en: "Hometown", zh: "家乡" },
        text: { en: "Jinhua, Zhejiang Province.", zh: "浙江省金华市。" }
      }
    ],
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en:
          "Narrow bandgap semiconductor materials.",
        zh: "窄带隙半导体材料。"
      }
    }
  },

  // ========================
  // Visiting Scholar
  // ========================

  lijing: {
    slug: "lijing",
    portrait: "/img/Members/lijing1.png",
    alt: { en: "Jing Li", zh: "李净" },
    name: { en: "Jing Li", zh: "李净" },
    statusBadge: { en: "Visiting Scholar", zh: "访问学者" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {
      
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Ph.D.</strong> School of Physical and Chemical Sciences, Queen Mary University of London, September 2025",
        zh: "玛丽女王大学 · 化学院 · 博士，2025 年 9 月"
      }
    },
    hobbies: {
      en: ["Reading", "Running"],
      zh: ["阅读", "跑步"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "I am quite conscientious in my work and willing to dedicate the time needed to do things well. I maintain a long-term interest in research, and when I encounter problems, I think them through repeatedly. I'm not driven by short-term gains and tend to be quite grounded and practical.",
        zh: "做事比较认真，也愿意花时间把事情做好。对科研保持长期兴趣，遇到问题会反复琢磨，不太急功近利，比较踏实。"
      }
    },
    motto: {
      en: "“love the life you live,live the life you love.”",
      zh: "“按照自己喜欢的方式，去度过一生。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en:
          "Research on interface engineering of perovskite photovoltaic devices and the behavior and control of lead contamination in perovskite materials.",
        zh: "钙钛矿光伏器件界面工程及钙钛矿铅污染行为与调控研究。"
      }
    }
  },

  zhangjuan: {
    slug: "zhangjuan",
    portrait: "/img/Members/zhangjuan1.png",
    alt: { en: "Juan Zhang", zh: "张娟" },
    name: { en: "Juan Zhang", zh: "张娟" },
    statusBadge: { en: "Visiting Scholar", zh: "访问学者" },
    affiliation: {
      en: "Guixiang Li Laboratory · Southeast University",
      zh: "功能光电实验室 · 东南大学"
    },
    sideNotes: {
      
    },
    background: {
      title: { en: "Background", zh: "教育经历" },
      text: {
        en: "<strong>Ph.D.</strong> School of Physical and Chemical Sciences, Queen Mary University of London, September 2025",
        zh: "日本国立大学弘前大学 · 博士，2026 年 7 月"
      }
    },
    hobbies: {
      en: ["Curious about all kinds of new knowledge, and refusing to stay the same."],
      zh: ["好奇各类新知，拒绝一成不变"]
    },
    statement: {
      title: { en: "Personal Statement", zh: "个人陈述" },
      text: {
        en:
          "Do your best to handle every task properly.",
        zh: "把经手的每一件事尽量做到位。"
      }
    },
    motto: {
      en: "“It doesn't need to be dazzling, but it should always be warm and radiant.”",
      zh: "“不必光芒万丈，但始终温暖有光。”"
    },
    research: {
      title: { en: "Research Direction", zh: "研究方向" },
      text: {
        en:
          "Perovskite solar cells.",
        zh: "钙钛矿太阳能电池。"
      }
    }
  }
};

