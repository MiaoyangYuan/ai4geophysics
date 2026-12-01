/*
 * AI4Geophysics — 在 GitHub 中编辑这个文件即可修改网站内容。
 * 修改引号里面的文字，保留引号、逗号和括号。保存时点击 Commit changes。
 * en 是英文，zh 是中文。暂时没有的链接请保持空字符串 ""。
 * 这里的研究内容是可修改的起始文案，请在正式发布前按自己的实际情况确认。
 */
window.SITE_CONTENT = {
  defaultLanguage: "en", // 可改为 "zh"，让首次访问默认显示中文。
  profile: {
    name: "Miaoyang Yuan", // 填写你希望公开展示的姓名；留空时不显示姓名。
    domain: "ai4geophysics.my",
    email: "yuanmy2318@gmail.com", // 不需要购买域名邮箱；可以填已有邮箱，也可以保持空白。
    github: "", // 例如 https://github.com/你的用户名
    scholar: "", // Google Scholar 个人主页完整网址，可留空。
    orcid: "", // ORCID 完整网址，可留空。
    cv: "" // 上传简历后填写相对路径，例如 assets/cv.pdf；没有则留空。
  },
  copy: {
    en: {
      pageTitle: "AI4Geophysics · Research & ideas",
      metaDescription: "A personal space for exploring seismic reconstruction, scientific computing, and AI methods for subsurface models.",
      nav: { research: "Research", about: "About", projects: "Projects", publications: "Publications", notes: "Notes", contact: "Connect" },
      heroEyebrow: "A personal research space",
      heroTitle: "From seismic data to computational ideas.",
      heroAccent: "computational ideas.",
      heroDescription: "Exploring the connections between geophysical questions, mathematical reasoning, and machine learning.",
      heroPrimary: "Explore research interests",
      heroSecondary: "About this space",
      heroSignature: "Geophysics · Scientific computing · AI",
      figureLabel: "Signals & structure",
      figureCaption: "An illustrative wavefield. A starting point for questions.",
      figureAlt: "Illustrative synthetic seismic traces above stylized subsurface layers, not a field dataset",
      disciplines: ["SEISMIC RECONSTRUCTION", "INVERSE PROBLEMS", "GENERATIVE MODELS"],
      researchEyebrow: "Lines of inquiry",
      researchTitle: "Questions worth exploring.",
      researchDescription: "Three connected interests, grounded in the physics of the subsurface.",
      researchExpand: "Explore the questions",
      aboutEyebrow: "About this space",
      aboutTitle: "A geophysical perspective.\nA computational approach.",
      aboutBody: "My background is in applied geophysics. I am interested in how mathematical reasoning, numerical methods, and machine learning can help us learn about the subsurface from seismic data.",
      aboutDetail: "AI4Geophysics is a personal space to develop ideas, document learning, and connect geophysical questions with computational methods.",
      aboutTopics: ["Physics", "Mathematics", "Computation"],
      projectsEyebrow: "Work in focus", projectsTitle: "Projects",
      publicationsEyebrow: "Research outputs", publicationsTitle: "Publications",
      notesEyebrow: "Learning in public", notesTitle: "Notes & reading",
      openItem: "Read more", publicationLink: "View publication",
      contactEyebrow: "Keep in touch", contactTitle: "Let's compare notes.",
      contactDescription: "Open to conversations about geophysics, scientific computing, and AI.",
      emailLabel: "Email", cvLabel: "Curriculum vitae",
      footerDescription: "Geophysical questions. Computational possibilities.",
      languageLabel: "切换到中文", skipLabel: "Skip to content", navLabel: "Main navigation"
    },
    zh: {
      pageTitle: "AI4Geophysics · 研究与思考",
      metaDescription: "记录地震数据重建、科学计算与地下模型生成的研究兴趣和探索过程。",
      nav: { research: "研究兴趣", about: "关于", projects: "项目", publications: "论文", notes: "笔记", contact: "交流" },
      heroEyebrow: "个人研究与学习空间",
      heroTitle: "从地震数据出发，\n探索计算方法。",
      heroAccent: "探索计算方法。",
      heroDescription: "连接地球物理问题、数学思考与机器学习，探索理解地下结构的计算方法。",
      heroPrimary: "了解研究兴趣",
      heroSecondary: "关于这个网站",
      heroSignature: "地球物理 · 科学计算 · 人工智能",
      figureLabel: "信号与结构",
      figureCaption: "示意波场，让问题从这里开始。",
      figureAlt: "合成地震道与地下层状结构的示意图，并非实测数据",
      disciplines: ["地震数据重建", "地球物理反问题", "生成式模型"],
      researchEyebrow: "关注的问题",
      researchTitle: "从问题出发，探索方法。",
      researchDescription: "三个相互关联的研究兴趣，以地下介质的物理问题为起点。",
      researchExpand: "展开关注的问题",
      aboutEyebrow: "关于这个空间",
      aboutTitle: "地球物理的视角，\n计算方法的探索。",
      aboutBody: "我的背景是应用地球物理。我关注数学方法、数值计算与机器学习如何帮助我们从地震数据中理解地下结构。",
      aboutDetail: "AI4Geophysics 是一个逐步记录研究想法、学习过程，并将地球物理问题与计算方法联系起来的个人空间。",
      aboutTopics: ["物理", "数学", "计算"],
      projectsEyebrow: "实践与探索", projectsTitle: "研究项目",
      publicationsEyebrow: "研究成果", publicationsTitle: "论文与报告",
      notesEyebrow: "记录学习过程", notesTitle: "笔记与阅读",
      openItem: "查看详情", publicationLink: "查看论文",
      contactEyebrow: "保持交流", contactTitle: "一起交流想法。",
      contactDescription: "欢迎围绕地球物理、科学计算与人工智能交流。",
      emailLabel: "电子邮箱", cvLabel: "个人简历",
      footerDescription: "从地球物理问题，走向计算方法。",
      languageLabel: "Switch to English", skipLabel: "跳至正文", navLabel: "主导航"
    }
  },
  research: [
    {
      icon: "traces",
      title: { en: "Seismic data reconstruction", zh: "地震数据重建" },
      description: {
        en: "Exploring POCS and related projection methods for recovering missing seismic data and understanding the role of reconstruction constraints.",
        zh: "探索 POCS 及相关投影方法，关注缺失地震数据的恢复，以及约束条件对重建结果的影响。"
      },
      tags: ["POCS", "Reconstruction"],
      questions: {
        en: ["How do different constraints shape a reconstructed wavefield?", "What can projection methods tell us about the set of possible solutions?"],
        zh: ["不同的约束如何影响重建后的波场？", "投影方法能帮助我们怎样理解可行解的集合？"]
      }
    },
    {
      icon: "contours",
      title: { en: "Scientific computing & inverse problems", zh: "科学计算与反问题" },
      description: {
        en: "Connecting numerical methods and mathematical reasoning with the physical structure of geophysical inverse problems.",
        zh: "结合数值方法与数学分析，理解地球物理反问题中的物理结构与计算过程。"
      },
      tags: ["Numerical methods", "Inversion"],
      questions: {
        en: ["How can physical knowledge guide the design of numerical methods?", "Which assumptions matter most when interpreting an inverse solution?"],
        zh: ["如何用物理知识指导数值方法的设计？", "解释反演结果时，哪些假设最值得关注？"]
      }
    },
    {
      icon: "layers",
      title: { en: "Generative models for the subsurface", zh: "地下模型的生成式方法" },
      description: {
        en: "Exploring how diffusion models could generate plausible seismic velocity models and represent geological variability.",
        zh: "探索扩散模型生成合理地震速度模型、表达地质变化的可能性。"
      },
      tags: ["Diffusion models", "Velocity models"],
      questions: {
        en: ["How can geological structure be represented in a generative model?", "What makes a generated velocity model useful for a geophysical task?"],
        zh: ["怎样在生成模型中表达地质结构？", "怎样判断生成的速度模型对地球物理任务是否有用？"]
      }
    }
  ],

  // 下面三个栏目在为空时自动隐藏。准备好真实内容后再添加。
  // 每条都可以使用中英对象，也可以直接写一个字符串。
  // 示例：{ title: {en: "My project", zh: "我的项目"}, description: {en: "...", zh: "..."}, url: "https://...", tag: "Research" }
  projects: [],
  // 论文示例：{ title: "真实论文标题", authors: "真实作者", venue: "期刊或会议", year: "2026", url: "https://doi.org/真实DOI" }
  publications: [],
  // 笔记示例：{ title: "笔记标题", description: "简短介绍", url: "https://...", tag: "Reading" }
  notes: []
};
