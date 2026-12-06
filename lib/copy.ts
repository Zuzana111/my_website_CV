import { featuredProjects, resumeHighlights, siteMeta, skillGroups, socialLinks, writingItems } from "@/lib/site-data";

export const locales = ["en", "cs"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const copy = {
  en: {
    meta: {
      title: "Zuzana Shivram Sami — Applied ML & LLM Evaluation",
      description: "ML engineering portfolio: LLM-as-a-judge evaluation for a live AI assistant, scikit-learn models, Python data pipelines. 10+ years of SAP enterprise systems."
    },
    nav: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/projects", label: "Projects" },
      { href: "/writing", label: "Writing" },
      { href: "/resume", label: "Resume" },
      { href: "/contact", label: "Contact" }
    ],
    ui: {
      languageLabel: "Language",
      english: "EN",
      czech: "CZ"
    },
    sidebar: {
      title: "Applied ML & LLM Evaluation",
      intro: "Portfolio of applied machine learning and LLM evaluation.",
      socialLinks
    },
    footer: {
      title: "Applied ML & LLM Evaluation",
      location: siteMeta.location
    },
    hero: {
      eyebrow: "",
      greeting: "Hello, my name is Zuzana.",
      welcome: "Welcome!",
      title: "Applied ML & LLM Evaluation",
      description: "I build evaluation for LLM products, from hand-labelled goldsets to LLM-as-a-judge classifiers running on live traffic. Most recently at Seznam, on real-estate search in its AI assistant. Before that, 10+ years in enterprise SAP systems.",
      primaryCta: "View Projects",
      secondaryCta: "Resume",
      focusTitle: "Experience",
      focusItems: ["Seznam.cz — Seznam AI, LLM evaluation (2026)","Data Science Bootcamp, Coding Bootcamp Praha","SAP Basis & Security at Accenture, Škoda Auto, CETIN"]
    },
    aboutSnapshot: {
      eyebrow: "About me",
      title: "LLM evaluation and enterprise systems",
      description: "In 2026 I joined Seznam.cz to work on Seznam AI, the company's AI assistant. I designed and evaluated an LLM-as-a-judge classifier for routing real-estate queries and built the tooling to analyse its behaviour on live traffic.",
      body: "I bring 10+ years of SAP Basis and Security experience in enterprise monitoring, incident response, and release coordination.",
      link: "More about my background"
    },
    featuredProjects: {
      eyebrow: "Projects",
      title: "Selected Projects",
      description: "Selected work in LLM evaluation, machine learning, and trading automation.",
      link: "See all projects",
      projects: featuredProjects
    },
    skills: {
      eyebrow: "Skills",
      title: "Machine learning, evaluation, and tooling",
      description:
        "The emphasis is on clear analysis, structured experimentation, and turning technical outputs into something decision-ready.",
      groups: skillGroups
    },
    chatbot: {
      eyebrow: "Assistant",
      title: "Try my AI portfolio assistant.",
      description:
        "Explore my background, projects, and skills through an AI assistant I built from my portfolio content.",
      ctaLabel: "Open AI Portfolio Assistant",
      ctaHref: "https://chat.zuzanalabs.com",
      repoLabel: "View GitHub Repo",
      repoHref: "https://github.com/Zuzana111/my_website_chatbot",
      welcome:
        "Hi, I'm Zuzana's portfolio assistant. Ask me anything about her experience, projects, resume, or how to get in touch.",
      inputPlaceholder: "Ask a question about Zuzana...",
      sendLabel: "Send",
      promptLabel: "Try one of these:",
      prompts: [
        "Summarize Zuzana's background",
        "Which projects are most relevant for AI roles?",
        "What are her strongest technical skills?",
        "How can I contact her?"
      ]
    },
    writing: {
      eyebrow: "Writing",
      title: "Notes, articles, and reflections in progress.",
      description:
        "A space for future Medium writing on analytics, applied AI, technical problem solving, and lessons from a career transition.",
      items: [
        {
          category: "LLM Evaluation",
          title: "Why Temperature 0 Is Not Deterministic",
          description: "Why an LLM can return different answers to the same prompt even at temperature 0, and what that means for evaluating LLM outputs.",
          href: "https://medium.com/@zuzanalabs/why-temperature-0-is-not-deterministic-c114524f09fe",
          readTime: "",
          accent: "sand"
        },
        ...writingItems
      ]
    },
    contactCta: {
      eyebrow: "Contact",
      title: "Open to ML engineering roles in Prague.",
      description: "Get in touch about ML engineering roles or projects.",
      button: "Get In Touch"
    },
    aboutPage: {
      eyebrow: "About",
      title: "From SAP systems to applied ML",
      backgroundTitle: "Background",
      backgroundBody:
        "I spent 10+ years in enterprise IT — at Accenture, Škoda Auto, CETIN, and others — working on SAP environments where data quality and system reliability were business-critical. That work taught me how to operate inside complex technical environments, where precision matters and things break in ways that affect real people.",
      shiftTitle: "Applied machine learning",
      shiftBody: "In 2026 I joined Seznam.cz to work on Seznam AI, the company's AI assistant. I designed and evaluated an LLM-as-a-judge classifier for routing real-estate queries and built the tooling to analyse its behaviour on live traffic. It confirmed that I want to build and measure models rather than manage roadmaps, so I'm now looking for an ML engineering role, ideally one where my SAP background counts too.",
      lookingTitle: "What I'm looking for",
      lookingBody: "Currently open to ML engineering roles in Prague.",
      skillsTitle: "Skills",
      skillGroups: [
        {
          title: "Data & Analysis",
          items: ["Python", "SQL", "Pandas", "Plotly", "Jupyter"]
        },
        {
          title: "Machine Learning",
          items: ["scikit-learn", "Keras", "FAISS", "Feature Engineering"]
        },
        {
          title: "AI & LLM",
          items: ["LangChain", "OpenAI API", "RAG", "Prompt Engineering"]
        },
        {
          title: "Tools",
          items: ["Streamlit", "Git", "Dashboards", "ABAP"]
        }
      ],
      interestsTitle: "Interests",
      interests: [
        "Financial markets & trading systems",
        "Predictive modelling & ML applications",
        "Decision-support tools & dashboards",
        "Applied AI in real-world workflows"
      ]
    },
    projectsPage: {
      eyebrow: "Projects",
      title: "Projects in Analytics, Machine Learning, and Trading Automation",
      description:
        "A selection of hands-on projects built around predictive modeling, real-world data workflows, and live trading automation."
    },
    resumePage: {
      eyebrow: "Resume",
      title: "A concise overview of direction, strengths, and focus.",
      description:
        "This section acts as a clean interim resume page until a downloadable CV or a more detailed timeline is added.",
      highlightsTitle: "Highlights",
      highlights: resumeHighlights,
      nextTitle: "Next Version",
      nextBody:
        "Placeholder copy for a downloadable resume, selected experience, education, and project outcomes.",
      requestButton: "Request Resume"
    },
    contactPage: {
      eyebrow: "Contact",
      title: "Let's connect.",
      description:
        "Currently open to ML engineering roles in Prague. For opportunities, collaboration, or project conversations, send a message below or contact me directly by email.",
      availability: "Currently open to ML engineering roles in Prague.",
      formTitle: "I have got just what you need. Let's talk.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      submitLabel: "Submit",
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      subjectPlaceholder: "Subject",
      messagePlaceholder: "Your message",
      methods: [
        { label: "Email", value: siteMeta.email, href: `mailto:${siteMeta.email}` },
        { label: "Phone", value: siteMeta.phone, href: `tel:${siteMeta.phone.replace(/\s+/g, "")}` },
        { label: "LinkedIn", value: "Connect professionally", href: siteMeta.linkedin },
        { label: "GitHub", value: "View technical work", href: siteMeta.github }
      ]
    },
    writingPage: {
      eyebrow: "Writing",
      title: "Technical writing on data, AI, and building things.",
      description:
        "I write about projects I build — the decisions, the code, and what I learned along the way. Published on Medium."
    }
  },
  cs: {
    meta: {
      title: "Zuzana Shivram Sami — Aplikované ML a evaluace LLM",
      description: "Portfolio pro ML engineering: evaluace LLM-as-a-judge pro AI asistenta v provozu, modely ve scikit-learn, datové pipeliny v Pythonu. Přes 10 let v enterprise SAP."
    },
    nav: [
      { href: "/", label: "Domů" },
      { href: "/about", label: "O mně" },
      { href: "/projects", label: "Projekty" },
      { href: "/writing", label: "Psaní" },
      { href: "/resume", label: "Životopis" },
      { href: "/contact", label: "Kontakt" }
    ],
    ui: {
      languageLabel: "Jazyk",
      english: "EN",
      czech: "CZ"
    },
    sidebar: {
      title: "Aplikované ML a evaluace LLM",
      intro: "Portfolio aplikovaného strojového učení a evaluace LLM.",
      socialLinks: [
        { label: "GitHub", href: siteMeta.github },
        { label: "LinkedIn", href: siteMeta.linkedin },
        { label: "Medium", href: siteMeta.medium },
        { label: "E-mail", href: `mailto:${siteMeta.email}` }
      ]
    },
    footer: {
      title: "Aplikované ML a evaluace LLM",
      location: "Praha, Česká republika"
    },
    hero: {
      eyebrow: "",
      greeting: "Ahoj, jmenuji se Zuzana.",
      welcome: "Vítejte!",
      title: "Aplikované ML a evaluace LLM",
      description: "Vytvářím evaluace pro LLM produkty, od ručně anotovaných goldsetů po klasifikátory LLM-as-a-judge na živém provozu. Naposledy v Seznamu, kde jsem pracovala na realitním vyhledávání v jeho AI asistentovi. Předtím přes 10 let v podnikových SAP systémech.",
      primaryCta: "Zobrazit projekty",
      secondaryCta: "Životopis",
      focusTitle: "Zkušenosti",
      focusItems: ["Seznam.cz — Seznam AI, evaluace LLM (2026)","Data Science Bootcamp, Coding Bootcamp Praha","SAP Basis & Security v Accenture, Škoda Auto, CETIN"]
    },
    aboutSnapshot: {
      eyebrow: "O mně",
      title: "Evaluace LLM a podnikové systémy",
      description: "V roce 2026 jsem nastoupila do Seznam.cz na Seznam AI, firemního AI asistenta. Navrhla jsem a vyhodnotila klasifikátor typu LLM-as-a-judge pro směrování realitních dotazů a postavila nástroje na analýzu jeho chování na živém provozu.",
      body: "Ze SAP Basis a Security si přináším přes 10 let zkušeností s monitoringem, řešením incidentů a koordinací releasů.",
      link: "Více o mém zázemí"
    },
    featuredProjects: {
      eyebrow: "Projekty",
      title: "Vybrané projekty",
      description: "Vybrané projekty z evaluace LLM, strojového učení a automatizace obchodování.",
      link: "Všechny projekty",
      projects: [
        {
          title: "Investment Campaign Targeting with ML",
          description:
            "Built a classification model to identify 3,000 banking clients most likely to invest in a second campaign round. Compared 5 models and selected Logistic Regression based on performance and interpretability.",
          stack: ["Python", "scikit-learn", "SQL", "Binary Classification"],
          type: "Machine Learning",
          links: [
            { label: "GitHub", href: "https://github.com/Zuzana111/investment_campaign_ml" },
            { label: "Streamlit", href: "https://banking.zuzanalabs.com" },
            {
              label: "Article",
              href: "https://medium.com/@zuzanalabs/building-a-machine-learning-model-to-predict-which-clients-were-most-likely-to-invest-c8790dcf988c?source=friends_link&sk=bd54c7b649c876ef3e42371aca6c9f18"
            }
          ]
        },
        {
          title: "Intradenní futures trading bot",
          description:
            "Navrhla jsem event-driven rozhodovací engine v Pythonu, který reaguje na intradenní tržní data, vyhodnocuje signální podmínky a řídí automatizovanou exekuci obchodů přes Interactive Brokers API.",
          stack: ["Python", "Real-Time Data Processing", "Event-Driven Architecture", "API Integration", "Algorithmic Trading"],
          type: "Trading Automation",
          links: [
            { label: "GitHub", href: "https://github.com/Zuzana111/intraday_futures_trading_bot" },
            {
              label: "Article",
              href: "https://medium.com/@zuzanalabs/building-a-real-time-futures-trading-bot-in-python-with-interactive-brokers-eed142357658?source=friends_link&sk=8740135ef14977331683638d7c080643"
            }
          ]
        },
        {
          title: "Intradenní opční trading bot",
          description:
            "Vytvořila jsem druhou verzi stejného decision enginu pro opční instrumenty a přizpůsobila exekuční logiku i pravidla řízení rizika jiné struktuře aktiva.",
          stack: ["Python", "Real-Time Data Processing", "Event-Driven Architecture", "API Integration", "Algorithmic Trading"],
          type: "Trading Automation"
        },
        {
          title: "RAG Portfolio Assistant",
          description:
            "LLM-powered portfolio assistant using RAG that answers questions about my background and projects. Indexes documents using vector embeddings for semantic search, retrieves relevant context, and generates accurate answers with GPT-4o-mini.",
          stack: ["LLM", "Python", "LangChain", "FAISS", "OpenAI", "RAG", "Streamlit"],
          type: "Applied AI",
          links: [
            { label: "GitHub", href: "https://github.com/Zuzana111/my_website_chatbot" },
            { label: "Live demo", href: "https://chat.zuzanalabs.com" }
          ]
        }
      ]
    },
    skills: {
      eyebrow: "Dovednosti",
      title: "Strojové učení, evaluace a nástroje",
      description:
        "Důraz je na jasnou analýzu, strukturované experimentování a převod technických výstupů do podoby použitelné pro rozhodování.",
      groups: [
        { title: "AI a LLM", items: ["LLM evaluation (LLM-as-a-judge, Cohen's κ)", "Langfuse"] },
        { title: "Modelování", items: ["scikit-learn", "Návrh experimentů", "Feature engineering", "Vyhodnocení"] },
        { title: "Analytika", items: ["SQL", "Python", "Pandas", "Datová vizualizace"] },
        { title: "Nástroje", items: ["Jupyter", "Git", "Streamlit", "Dashboardy", "SQLite"] }
      ]
    },
    chatbot: {
      eyebrow: "Asistent",
      title: "Vyzkoušejte mého AI portfolio asistenta.",
      description:
        "Projděte si mé zkušenosti, projekty a dovednosti přes AI asistenta, kterého jsem postavila z obsahu svého portfolia.",
      ctaLabel: "Otevřít AI portfolio asistenta",
      ctaHref: "https://chat.zuzanalabs.com",
      repoLabel: "Zobrazit GitHub repo",
      repoHref: "https://github.com/Zuzana111/my_website_chatbot",
      welcome:
        "Ahoj, jsem portfolio asistent Zuzany. Zeptejte se na její zkušenosti, projekty, životopis nebo jak ji kontaktovat.",
      inputPlaceholder: "Zeptejte se na Zuzanu...",
      sendLabel: "Odeslat",
      promptLabel: "Zkuste třeba:",
      prompts: [
        "Shrň Zuzanino profesní zázemí",
        "Které projekty jsou nejrelevantnější pro AI role?",
        "Jaké jsou její nejsilnější technické dovednosti?",
        "Jak ji mohu kontaktovat?"
      ]
    },
    writing: {
      eyebrow: "Psaní",
      title: "Poznámky, články a rozpracované texty.",
      description:
        "Prostor pro budoucí Medium články o analytice, aplikované AI, technickém řešení problémů a zkušenostech z kariérní změny.",
      items: [
        {
          category: "LLM Evaluation",
          title: "Why Temperature 0 Is Not Deterministic",
          description: "Proč LLM může na stejný prompt vrátit různé odpovědi i při temperature 0 a co to znamená pro vyhodnocování výstupů LLM.",
          href: "https://medium.com/@zuzanalabs/why-temperature-0-is-not-deterministic-c114524f09fe",
          readTime: "",
          accent: "sand"
        },
        {
          category: "Machine Learning",
          title: "Building a Machine Learning Model to Predict Which Clients Were Most Likely to Invest",
          description:
            "How I built a binary classification pipeline to identify 3,000 banking clients for a second investment campaign — comparing 5 models and deploying the result as a live Streamlit dashboard.",
          href: "https://medium.com/@zuzanalabs/building-a-machine-learning-model-to-predict-which-clients-were-most-likely-to-invest-c8790dcf988c?source=friends_link&sk=bd54c7b649c876ef3e42371aca6c9f18",
          readTime: "5 min read",
          accent: "violet"
        },
        {
          category: "Trading Automation",
          title: "Building a Real-Time Futures Trading Bot in Python with Interactive Brokers",
          description:
            "A walkthrough of the event-driven architecture behind an automated trading system — from ingesting real-time OHLCV data to managing trade execution through the Interactive Brokers API.",
          href: "https://medium.com/@zuzanalabs/building-a-real-time-futures-trading-bot-in-python-with-interactive-brokers-eed142357658?source=friends_link&sk=8740135ef14977331683638d7c080643",
          readTime: "6 min read",
          accent: "green"
        }
      ]
    },
    contactCta: {
      eyebrow: "Kontakt",
      title: "Hledám pozici ML engineera v Praze.",
      description: "Ráda se spojím kvůli ML engineering rolím nebo projektům.",
      button: "Ozvat se"
    },
    aboutPage: {
      eyebrow: "O mně",
      title: "Od SAP systémů k aplikovanému ML",
      backgroundTitle: "Zázemí",
      backgroundBody:
        "Strávila jsem více než 10 let v enterprise IT — v Accenture, Škoda Auto, CETIN a dalších firmách — prací v SAP prostředích, kde byla kvalita dat a spolehlivost systémů kritická pro business. Tahle zkušenost mě naučila fungovat ve složitých technických prostředích, kde záleží na přesnosti a kde se chyby reálně dotýkají lidí.",
      shiftTitle: "Aplikované strojové učení",
      shiftBody: "V roce 2026 jsem nastoupila do Seznam.cz na Seznam AI, firemního AI asistenta. Navrhla jsem a vyhodnotila klasifikátor typu LLM-as-a-judge pro směrování realitních dotazů a postavila nástroje na analýzu jeho chování na živém provozu. Potvrdilo mi to, že chci modely stavět a měřit, ne řídit roadmapy. Proto teď hledám pozici ML engineera, ideálně tam, kde využiju i zkušenosti ze SAP.",
      lookingTitle: "Co hledám",
      lookingBody: "Aktuálně hledám pozici ML engineera v Praze.",
      skillsTitle: "Dovednosti",
      skillGroups: [
        {
          title: "Data a analýza",
          items: ["Python", "SQL", "Pandas", "Plotly", "Jupyter"]
        },
        {
          title: "Machine learning",
          items: ["scikit-learn", "Keras", "FAISS", "Feature Engineering"]
        },
        {
          title: "AI a LLM",
          items: ["LangChain", "OpenAI API", "RAG", "Prompt Engineering"]
        },
        {
          title: "Nástroje",
          items: ["Streamlit", "Git", "Dashboardy", "ABAP"]
        }
      ],
      interestsTitle: "Zájmy",
      interests: [
        "Finanční trhy a trading systémy",
        "Prediktivní modelování a ML aplikace",
        "Decision-support nástroje a dashboardy",
        "Aplikovaná AI v reálných workflow"
      ]
    },
    projectsPage: {
      eyebrow: "Projekty",
      title: "Projekty z analytiky, strojového učení a trading automatizace.",
      description:
        "Výběr praktických projektů zaměřených na prediktivní modelování, práci s daty a živou obchodní automatizaci."
    },
    resumePage: {
      eyebrow: "Životopis",
      title: "Stručný přehled směru, silných stránek a zaměření.",
      description:
        "Tato sekce zatím funguje jako čistá průběžná verze životopisu, než přibude ke stažení CV nebo detailnější časová osa.",
      highlightsTitle: "Hlavní body",
      highlights: [
        "Přecházím do datové analytiky a aplikované AI skrze praktickou projektovou práci.",
        "Soustředím se na převod výzkumně náročných workflow do jasných výstupů připravených pro rozhodování.",
        "Zajímají mě analytika, experimentování a praktické AI nástroje, které pomáhají reálným uživatelům."
      ],
      nextTitle: "Další verze",
      nextBody:
        "Zástupný text pro životopis ke stažení, vybrané zkušenosti, vzdělání a výsledky projektů.",
      requestButton: "Vyžádat životopis"
    },
    contactPage: {
      eyebrow: "Kontakt",
      title: "Spojme se.",
      description:
        "Aktuálně hledám pozici ML engineera v Praze. Pro příležitosti, spolupráci nebo debatu o projektu pošlete zprávu níže nebo mě kontaktujte přímo e-mailem.",
      availability: "Aktuálně hledám pozici ML engineera v Praze.",
      formTitle: "Mám přesně to, co potřebujete. Pojďme si promluvit.",
      emailLabel: "E-mail",
      phoneLabel: "Telefon",
      locationLabel: "Místo",
      submitLabel: "Odeslat",
      namePlaceholder: "Vaše jméno",
      emailPlaceholder: "Váš e-mail",
      subjectPlaceholder: "Předmět",
      messagePlaceholder: "Vaše zpráva",
      methods: [
        { label: "E-mail", value: siteMeta.email, href: `mailto:${siteMeta.email}` },
        { label: "Telefon", value: siteMeta.phone, href: `tel:${siteMeta.phone.replace(/\s+/g, "")}` },
        { label: "LinkedIn", value: "Profesní spojení", href: siteMeta.linkedin },
        { label: "GitHub", value: "Technická práce", href: siteMeta.github }
      ]
    },
    writingPage: {
      eyebrow: "Psaní",
      title: "Technické psaní o datech, AI a stavění věcí.",
      description:
        "Píšu o projektech, které stavím — o rozhodnutích, kódu a o tom, co jsem se po cestě naučila. Publikováno na Medium."
    }
  }
} as const;
