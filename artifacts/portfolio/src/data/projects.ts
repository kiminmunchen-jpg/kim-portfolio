export const projects = [
  {
    id: "performance-pulse",
    title: "Performance Pulse",
    summary: "Built a campaign diagnosis system combining rule-based KPI analysis with AI-generated insights — code calculates the numbers, AI explains what they mean and what to do next.",
    tags: ["PERFORMANCE", "KPI ENGINE", "AI DIAGNOSTICS", "DATA LAYER", "FULL STACK"],
    impact: "AI-ASSISTED DIAGNOSTICS",
    description: "Performance marketing dashboards show numbers. They rarely tell you what’s wrong or what to do.\n\nPerformance Pulse was built to close that gap — diagnosing campaign portfolios the way a senior analyst would, not just displaying them.\n\nThe Pulse Score (0–100) is transparent by design. It starts at 50 and adjusts based on explicit KPI thresholds: strong CVR, ROAS above 2×, positive profit margin, and efficient CPC add points. Negative profit, sub-1× ROAS, poor CVR, and inefficient spend subtract. The result is clamped and labelled — Strong, Good, Warning, Critical.\n\nThe foundation is a normalised data layer. Any source — CSV, Excel, paid platforms, or APIs — feeds into the same schema. This means KPI calculations, scoring logic, and AI insight generation work identically regardless of origin. Adding a new connector only requires mapping — everything else is already in place.\n\nThe AI output is structured as a decision framework: alerts, diagnosis, prioritised actions, suggested A/B tests, and risks to watch. Two modes — Manager and Specialist — adjust the depth and tone for different audiences.\n\nDesigned and built end-to-end — data architecture, scoring engine, dashboard, and AI integration.\n\nLive system with a demo environment — full AI analysis available for logged-in users.",
    image: "/images/Performance_Pulse.png",
    liveUrl: "https://performance-tracker-performance-pulse-6v3fbi2xo.vercel.app/"
  },
  {
    id: "rival",
    title: "Rival",
    summary: "Built a competitive intelligence system that tracks competitor ads, rankings, and landing pages — using AI to interpret what changed and what it means for the next campaign decision.",
    tags: ["COMPETITIVE INTELLIGENCE", "SEO", "AI INSIGHTS", "DATA INGESTION", "FULL STACK"],
    impact: "COMPETITIVE INTELLIGENCE",
    description: "Tracking competitors is fragmented by default — ad copy in one place, rankings in another, landing pages checked manually. Rival was built to unify those signals into a single system that surfaces what changed and why it matters.\n\nThe platform monitors three core areas: competitor ads, keyword rankings, and landing pages. Rival Ads tracks messaging shifts across markets, showing new ads, headline changes, and emerging positioning patterns. Rival Rank identifies where competitors outperform you and surfaces gap opportunities. Rival Watch detects landing page changes, highlighting pricing updates, messaging shifts, and structural changes with before/after comparisons.\n\nThe system is built around change detection rather than static reporting. Instead of showing snapshots, it highlights movement — what competitors are testing, where they are gaining, and where you are exposed.\n\nA unified data layer allows manual input, scraped data, or API integrations to feed into the same structure. This keeps comparisons, insights, and AI interpretation consistent regardless of source.\n\nAI acts as an interpretation layer, turning detected changes into actionable insight — identifying which competitor is most active, what strategies are emerging, and what response should be considered next.\n\nDesigned and built end-to-end — data ingestion, change detection logic, UI, and AI interpretation layer.\n\nLive system with a demo environment — full AI analysis available for logged-in users.",
    image: "/images/Rival_portfolio.png",
    liveUrl: "https://rival-competitive-intelligence-riva.vercel.app/"
  },
  {
    id: "conversion-opt",
    title: "Checkout Flow Optimization",
    summary: "Redesigned the checkout as a system — improving flow structure and reducing friction, resulting in a +34% conversion rate increase.",
    tags: ["A/B Testing","CRO","Checkout Optimization","UX","Frontend","Experimentation"],
    impact: "+34% Conversion Rate",
    description: "By analyzing drop-off points across the checkout flow, I identified friction caused by structure rather than individual elements.\n\nI redesigned the flow as a system — simplifying steps, improving clarity and aligning the experience with user intent. The new version was validated through A/B testing over 4 weeks.\n\nThis resulted in a +34% increase in conversion rate and a +12% increase in average order value, showing that improving structure drives both conversion and revenue.",
    image: "/images/checkout_flow_optimization.svg"
  },
  {
    id: "marketing-auto",
    title: "B2B Lead Nurture Engine",
    summary: "Built a full-funnel automation system connecting acquisition and CRM, increasing MQL velocity by 2.5x and reducing time to qualification by 60%.",
    tags: ["Marketing Automation","CRM","Lead Nurturing","Segmentation","Workflow Automation","API Integration"],
    impact: "2.5x MQL Velocity",
    description: "The challenge wasn’t generating leads — it was converting them efficiently.\n\nI designed and implemented a full-funnel nurture system connecting acquisition, CRM and automated content delivery. This included segmentation, trigger-based workflows and integration between frontend forms and backend systems.\n\nThe result was a 2.5x increase in MQL velocity and a 60% reduction in time to qualification, turning lead generation into a scalable system instead of a manual process.",
    image: "/images/b2b_lead_nurture_engine.svg"
  },
  {
    id: "seo-platform",
    title: "Programmatic SEO Architecture",
    summary: "Transformed SEO into a scalable growth system through programmatic architecture, resulting in +180% organic traffic growth.",
    tags: ["Technical SEO","Programmatic SEO","Content Architecture","Automation","Core Web Vitals","Scalability"],
    impact: "+180% Organic Traffic",
    description: "Organic growth was limited by manual content production.\n\nI designed a programmatic SEO system combining structured data, templated pages and automated content generation. This enabled scalable landing page creation aligned with search demand and Core Web Vitals requirements.\n\nWithin 6 months, this resulted in a +180% increase in organic traffic, transforming SEO from a content effort into a scalable growth channel.",
    image: "/images/programmatic_seo_architecture.svg"
  },
  {
    id: "reporting-dashboard",
    title: "Unified Analytics Dashboard",
    summary: "Built a unified analytics system integrating multiple data sources, reducing reporting time by 62% and enabling faster decision-making.",
    tags: ["Data Integration","Dashboards","Analytics","API Integration","Data Modeling","Decision Systems"],
    impact: "—62% Reporting Time",
    description: "Marketing decisions were slowed by fragmented data and manual reporting.\n\nI built a unified analytics system that integrated multiple data sources, including Google Analytics, CRM and performance channels, into a single interface. This included API integrations, data structuring and a frontend layer for accessibility.\n\nThe result was a 62% reduction in reporting time and faster, more consistent decision-making across teams.",
    image: "/images/unified_analytics_dashboard.svg"
  },
  {
    id: "automated-bidding",
    title: "Automated Bidding System",
    summary: "Built an ROI-driven bidding system that turned underperforming markets into one of the most profitable acquisition channels.",
    tags: ["Bidding Systems", "Performance Marketing", "ROI Optimization", "Automation", "CPC Strategy", "Scaling"],
    impact: "Top Performing Channel",
    description: "I built a custom bidding system based on ROI logic, market performance and CPC dynamics.\n\nStarting with underperforming markets, I tested and refined the model to identify profitable segments. The system was then scaled across channels, turning a low-priority market into one of the most profitable acquisition sources.\n\nThis shifted performance marketing from manual optimization to a scalable, automated growth engine.",
    image: "/images/automated_bidding_system.svg"
  },
  {
    id: "review-reputation",
    title: "Review & Reputation Automation System",
    summary: "Built an automated review system integrating Salesforce and Trustpilot, reducing manual workload by ~90% across 25+ markets.",
    tags: ["Salesforce", "Workflow Automation", "API Integration", "Trustpilot", "CRM Systems", "Process Automation", "Customer Experience"],
    impact: "–90% Manual Workload",
    description: "Review handling across markets was a fully manual process — requiring teams to read, filter and respond to every submission individually.\n\nI designed and implemented an end-to-end automation system in Salesforce that ingests reviews from internal sources and Trustpilot, applies rule-based classification aligned with Omnibus regulations, and determines whether content should be published, flagged or escalated.\n\nThe system automatically generates tickets for language teams, enables responses directly within Salesforce, and publishes them to Trustpilot via integration — creating a seamless workflow from intake to external response.\n\nNegative feedback is detected and handled through predefined response flows, while edge cases are routed to the appropriate teams.\n\nThis transformed review handling into a scalable system, reducing manual workload from several hours per day to approximately one hour per week across 25+ markets and 15 languages.",
    image: "/images/review_reputation_automation.svg"
  },
  {
    id: "kitchen-math",
    title: "Kitchen Math",
    summary: "Built a system for estimating calories and protein from real-world meals — combining structured input, AI parsing, and trend-based feedback into a simple daily workflow.",
    tags: ["Product", "API", "UX", "PWA", "Full Stack"],
    impact: "INDIE PRODUCT",
    description: "Kitchen Math started as a practical way to remove guesswork from everyday meal tracking. Instead of forcing users into rigid food database structures, the product supports real-world input through structured fields, natural-language descriptions, and photo-assisted estimation.\n\nThe experience is designed for fast daily use — tracking calorie and protein targets, visualizing progress, and improving accuracy over time through feedback loops.\n\nDesigned and shipped end-to-end — UX, logic, data layer, authentication, deployment, and continuous iteration.",
    image: "/images/kitchen_math_portfolio_card.svg",
    liveUrl: "https://anderssons-kitchen-math-xnak.vercel.app/"
  }

];
