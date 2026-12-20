import { newcomerNews2026 } from "./newcomers-2026";

export type NewsItem = {
  /** 唯一 id，可用 slug */
  id: string;
  /** 用于路由的 slug，如: "2025-09-19-member-report-in" */
  slug: string;
  /** 列表封面 */
  cover: string;
  /** 多语言标题 */
  title: { en: string; zh: string };
  /** 日期字符串；需要本地化可改为 {en, zh} 或 Date 再格式化 */
  date: string;
  /** 可选：摘要/副标题（若后续需要在列表展示，可取消注释） */
  // summary?: { en: string; zh: string };
};

/** 按时间倒序（新→旧） */
function sortByDateDesc(a: NewsItem, b: NewsItem) {
  // 假设日期格式为 "YYYY.MM.DD"；如果你用 "YYYY-MM-DD"，也能正确比较
  const toNum = (s: string) => Number(s.replaceAll(".", "").replaceAll("-", ""));
  return toNum(b.date) - toNum(a.date);
}

export const news: NewsItem[] = [
  {
    id: "2026-12-02-qixia-autumn-outing",
    slug: "2026-12-02-qixia-autumn-outing",
    cover: "/img/News/20261202_qixia_autumn_outing/group.webp",
    title: {
      en: "Red Maples and a Campground Barbecue | Our Autumn Outing to Qixia Mountain",
      zh: "一路枫红，一炉烟火 | 课题组栖霞山秋季团建圆满落幕"
    },
    date: "2026.12.02"
  },
  {
    id: "2026-11-25-lgx-pnas",
    slug: "2026-11-25-lgx-pnas",
    cover: "/img/News/20261125_lgx_pnas/figure-1.png",
    title: {
      en: "Academic News | PNAS: Ionic SAMs Improve the Stability of Perovskite Solar Cells",
      zh: "学术动态 | PNAS：课题组合作报道离子型 SAMs 提升钙钛矿电池稳定性"
    },
    date: "2026.11.25"
  },
  {
    id: "2026-10-11-achievement",
    slug: "2026-10-11-achievement",
    cover: "/img/News/20261011_achievement/cover.jpg",
    title: {
      en: "News | Our Perovskite Photovoltaic Technology Selected for the Second Jiangsu U35 Youth Science and Technology Achievements List",
      zh: "新闻资讯 | 课题组钙钛矿光伏技术入选第二批江苏青年科技成果清单"
    },
    date: "2026.10.11"
  },
  {
    id: "2026-10-01-lgx-nree",
    slug: "2026-10-01-lgx-nree",
    cover: "/img/News/20261001_lgx_nree/figure-3.png",
    title: {
      en: "Academic News | Nature Reviews Electrical Engineering: A System-Level AI Framework for Perovskite Photovoltaics",
      zh: "学术动态 | Nature Reviews Electrical Engineering：课题组提出钙钛矿光伏系统级 AI 研究框架"
    },
    date: "2026.10.01"
  },
  {
    id: newcomerNews2026.slug,
    slug: newcomerNews2026.slug,
    cover: "/img/News/20260927_new_members/cover.svg",
    title: newcomerNews2026.title,
    date: newcomerNews2026.date.replaceAll("-", ".")
  },
  {
    id: "2026-09-05-wxb-am",
    slug: "2026-09-05-wxb-am",
    cover: "/img/News/20260905_wxb_am/front_page.png",
    title: {
      en: "Academic News | Advanced Materials: Laser-Defined Reaction Topology for Scalable Perovskite Photovoltaics",
      zh: "学术动态 | Adv Mater：激光图案化反应拓扑用于规模化钙钛矿光伏"
    },
    date: "2026.09.05"
  },
  {
    id: "2026-08-18-lyf-kdd",
    slug: "2026-08-18-lyf-kdd",
    cover: "/img/News/20260818_lyf_kdd/figure-1.png",
    title: {
      en: "Academic News | KDD 2026: A Multi-Agent System for Perovskite Material Discovery",
      zh: "学术动态 | KDD 2026：课题组合作报道面向钙钛矿材料发现的多智能体系统"
    },
    date: "2026.08.18"
  },
  {
    id: "2026-07-11-undergraduate-graduation",
    slug: "2026-07-11-undergraduate-graduation",
    cover: "/img/News/20260711_undergraduate_graduation/Group_Photo_1.jpg",
    title: {
      en: "A New Journey Begins | Congratulations to Our Undergraduate Students on Their Graduation",
      zh: "青春不散场，扬帆再启航｜祝贺课题组本科生顺利毕业"
    },
    date: "2026.07.11"
  },
{
    id: "2025-09-19-member-report-in",
    slug: "2025-09-19-member-report-in",
    cover: "/img/main_page/new_member.jpg",
    title: {
      en: "Arriving as Promised, Opening a New Chapter",
      zh: "如约而至，共启新篇"
    },
    date: "2025.09.19"
    // summary: {
    //   en: "Short English summary...",
    //   zh: "中文简要摘要……"
    // }
  },
  {
    id: "2025-10-28-zxc-afm",
    slug: "2025-10-28-zxc-afm",
    cover: "/img/News/zxc_frontcover.png",
    title: {
      en: "Zhang Xiaochun from the research group published a review paper in the journal Adv. Funct. Mater.",
      zh: "课题组张晓春在Adv. Funct. Mater.期刊发表综述论文"
    },
    date: "2025.10.28"
    // summary: {
    //   en: "Short English summary...",
    //   zh: "中文简要摘要……"
    // }
  },
  {
    id: "2025-11-11-lgx-np",
    slug: "2025-11-11-lgx-np",
    cover: "/img/News/Perovskite_Stabilizing_high_efficiency_PSCs_via_strategic.png",
    title: {
      en: "Academic News | Nature Photonics: Constructing efficient and stable perovskite photovoltaic devices using a full-interface modulation strategy.",
      zh: "学术动态 | Nature Photonics：全界面调控策略构筑高效稳定钙钛矿光伏器件"
    },
    date: "2025.11.11"
    // summary: {
    //   en: "Short English summary...",
    //   zh: "中文简要摘要……"
    // }
  },
  {
    id: "2026-01-11-lgx-nc",
    slug: "2026-01-11-lgx-nc",
    cover: "/img/News/20260111_lgx_nc/Anti-aggregation self-assembled monolayers.jpg",
    title: {
      en: "Academic News | Nature Communications: Anti-aggregation self-assembled monolayers enable high-performance, scalable perovskite solar cells.",
      zh: "学术动态 | Nature Communications：抗聚集自组装单分子层实现高性能、可扩展的钙钛矿太阳能电池"
    },
    date: "2026.01.11"
    // summary: {
    //   en: "Short English summary...",
    //   zh: "中文简要摘要……"
    // }
  },
    {
    id: "2026-01-28-spring-team-building", // 建议按「年份-月份-日期-核心关键词」命名
    slug: "2026-01-28-spring-team-building",
    cover: "/img/News/20260128_spring_team_building/spring_team_building.jpg", // 请替换为实际团建图片路径
    title: {
      en: "A Warm Winter Gathering, Accompanied by Research Journeys – The Research Group's Spring Festival Team Building Party Concludes Successfully",
      zh: "暖冬聚首，研路相伴——课题组新春轰趴团建圆满落幕"
    },
    date: "2026.01.28"
  },
  {
    id: "2026-02-26-lgx-ne",
    slug: "2026-02-26-lgx-ne", // 和文件夹名一致
    cover: "/img/News/20260226_lgx_ne/cover_20260226_lgx_ne.png",// 列表页封面图
    title: {
      zh: "学术动态 | Nature Energy：课题组合作报道钙钛矿器件光循环稳定性研究",
      en: "Academic News | Nature Energy: Cooperative study on photocycling stability of perovskite devices"
    },
    date: "2026.02.26" 
  },
  {
    id: "2026-03-19-wsq-csr",
    slug: "2026-03-19-wsq-csr", // 和文件夹名一致
    cover: "/img/News/20260319_wsq_csr/cover_20260319_wsq_csr.png",// 列表页封面图
    title: {
      zh: "学术动态 | 课题组王少强在《科学通报》期刊发表综述论文",
      en: "Academic News | Wang Shaoqiang from the research group published a review article in the journal Chinese Science Bulletin."
    },
    date: "2026.03.19" 
  },
  {
    id: "2026-04-15-achievement",
    slug: "2026-04-15-achievement",
    cover: "/img/News/20260415_achievement/cover_20260415_achievement.png",
    title: {
      en: "News | perovskite photovoltaic technology of the research group was selected into the list of the first batch of Jiangsu Scientific and technological achievements",
      zh: "新闻资讯 | 课题组钙钛矿光伏技术入选首批江苏科技成果清单"
    },
    date: "2026.04.15"
    // summary: {
    //   en: "Short English summary...",
    //   zh: "中文简要摘要……"
    // }
  },
  {
    id: "2026-04-19-spring-team-building",
    slug: "2026-04-19-spring-team-building",
    cover: "/img/News/20260419_spring_team_building/cover_20260419_spring_team_building.JPG",
    title: {
      en: "Spring Begins, New Journey Begins, Research Team Unites in Spirit | The Research Group's 2026 Spring Team Building Activity Concludes Successfully.",
      zh: "春启新程，研聚同心 | 课题组 2026 年春季团建活动圆满落幕"
    },
    date: "2026.04.19"
    // summary: {
    //   en: "Short English summary...",
    //   zh: "中文简要摘要……"
    // }
  }
  // 未来新增新闻只需在此处 push 新对象即可
].sort(sortByDateDesc);
