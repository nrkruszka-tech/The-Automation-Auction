import { CompanyName, FitRating } from "@/lib/types";

export type ResearchLink = {
  url: string;
  note: string;
};

export type CompanyResearchEntry = {
  investmentGrade: FitRating;
  consultantResponse: string;
  justification: string;
  links: ResearchLink[];
};

export const PRODUCT_RESEARCH: Record<string, {
  productName: string;
  businessDescription: string;
  technicalDescription: string;
}> = {
  "genai-copilot": {
    "productName": "GenAI Knowledge Worker Copilot",
    "businessDescription": "\"Smart helper\" for office work. It reads company documents and helps people write emails, reports, and presentations faster, or even draft code. It saves time and reduces busywork for knowledge workers.",
    "technicalDescription": "Deploys large language models (LLMs) with retrieval-augmented generation (RAG) over enterprise content so employees can draft documents, summarize meetings, generate code, and answer questions inside tools like email, Office, and dev environments. Requires data connectors, guardrails, and identity/permission integration."
  },
  "customer-service-ai": {
    "productName": "Customer Service AI & Analytics",
    "businessDescription": "Uses AI to help call centers and support teams. Bots can answer simple questions, summarize calls, and suggest what to do next so agents solve problems faster and customers have a better experience.",
    "technicalDescription": "Combines conversational AI (chatbots/voicebots), speech-to-text, and analytics models that classify intents, predict churn/NPS, and recommend next best actions. Integrates with CRM/contact center platforms and uses historical interaction data to continuously optimize."
  },
  "predictive-maintenance": {
    "productName": "Predictive Maintenance & Asset Analytics",
    "businessDescription": "Uses data from machines (like temperature, vibration, run time) to predict when they'll break. That lets companies fix equipment before it fails, reducing downtime and repair costs.",
    "technicalDescription": "Ingests time-series sensor/SCADA/IoT data from critical equipment into a data platform; trains ML models (anomaly detection, survival analysis) to estimate remaining useful life and failure probability, feeding alerts and work orders into EAM/CMMS systems."
  },
  "computer-vision-quality": {
    "productName": "Computer Vision Quality & Safety",
    "businessDescription": "Cameras plus AI that \"watch\" production lines, warehouses, or stores to spot defects, safety issues, or theft. It helps improve quality and reduce accidents without adding more people.",
    "technicalDescription": "Uses cameras plus deep learning models (CNNs, vision transformers) to detect defects, classify objects, measure compliance (e.g., PPE), and track activity in real time. Often runs at the edge with GPUs; integrates with MES/WMS and alerting systems."
  },
  "digital-twin": {
    "productName": "Operations / Factory Digital Twin",
    "businessDescription": "A detailed virtual copy of a factory, supply chain, or network. Leaders can test \"what if\" scenarios (change a shift, add a line, reroute trucks) on the digital version first, then roll out the best idea in real life.",
    "technicalDescription": "Builds a high-fidelity digital model of physical operations (plants, logistics, networks) using simulation engines, real-time data feeds, and scenario modeling. Allows experimentation with layouts, schedules, and policies before implementing them in the real world."
  },
  "robotics-cell": {
    "productName": "Robotics Automation Cell",
    "businessDescription": "Robots that take over repetitive or dangerous physical tasks in factories or warehouses (like packing, lifting, or sorting). They increase throughput and consistency and can reduce workplace injuries.",
    "technicalDescription": "Integrates industrial robots, end-effectors, PLCs, and vision systems, often designed and validated in simulation. Uses motion planning, safety systems, and sometimes AI-based perception for flexible tasks (e.g., picking, palletizing). Connects to MES/OT networks."
  },
  "aiops": {
    "productName": "AI-Driven IT Operations (AIOps)",
    "businessDescription": "AI that helps IT teams keep systems up and running. It spots issues early (before outages), finds root causes faster, and can automatically fix some problems, reducing downtime for apps and websites.",
    "technicalDescription": "Aggregates logs, metrics, traces, and events across hybrid/multi-cloud environments into an observability platform; uses ML to detect anomalies, correlate incidents, and trigger automated runbooks for remediation. Integrates with ITSM and CI/CD tools."
  },
  "blockchain-traceability": {
    "productName": "Blockchain Supply Chain Traceability",
    "businessDescription": "A shared, tamper-resistant record of where products came from and how they moved through the supply chain. It helps prove authenticity (e.g., ingredients, sustainability claims) and can simplify audits and recalls.",
    "technicalDescription": "Implements a distributed ledger to record product and shipment events (origin, custody changes, certifications) with cryptographic integrity. Often combined with IoT tags/QR codes and smart contracts to automate compliance and provenance checks."
  },
  "ai-platform": {
    "productName": "AI Platform / Data & ML Foundation",
    "businessDescription": "The \"factory\" that powers many AI projects. It pulls data into one place, cleans it, and gives teams the tools to build and run AI models safely and repeatedly, instead of doing one-off experiments.",
    "technicalDescription": "Centralizes data (lake/lakehouse), feature stores, ML pipelines, and MLOps tooling to support multiple AI workloads. Provides standardized ingestion, transformation, model training, deployment, monitoring, and governance across business units."
  },
  "ar-vr-training": {
    "productName": "AR/VR Immersive Training & Remote Assist",
    "businessDescription": "Headsets or phone-based tools that let workers practice tasks in a virtual environment or see step-by-step instructions overlaid on real equipment. It speeds up training and reduces errors in the field or plant.",
    "technicalDescription": "Uses AR/VR headsets and 3D content tied to back-end systems to deliver guided procedures, simulations, and remote expert support. Often integrates with digital twins and IoT data for contextual overlays on real equipment."
  }
};

export const COMPANY_RESEARCH: Record<CompanyName, Record<string, CompanyResearchEntry>> = {
  "Goldman Sachs": {
    "genai-copilot": {
      "investmentGrade": "Great",
      "consultantResponse": "For Goldman, GenAI copilots directly support bankers, traders, lawyers, quants, and ops teams by drafting analyses, emails, pitch content, and code. This is one of the highest-impact ways to reduce cycle time on deal work and internal processes.",
      "justification": "Goldman is explicitly reorganizing around generative AI, with internal tools like GS AI Assistant and AI coding copilots already in use to accelerate research, documentation, and software development. These tools cut time on document-heavy, rule-based work (trade accounting, onboarding, compliance) and free specialists to focus on judgment and client work, which maps perfectly to the goal of shortening front-to-back deal and trade cycles without adding headcount.",
      "links": [
        {
          "url": "https://www.tradingview.com/news/zacks:b5d8076b0094b:0-how-goldman-is-scaling-ai-to-transform-its-business-operations/",
          "note": ""
        },
        {
          "url": "https://www.marketsmedia.com/goldman-sachs-invests-in-generative-ai-tools/",
          "note": ""
        },
        {
          "url": "https://digitaldefynd.com/IQ/goldman-sachs-using-ai-case-study/",
          "note": ""
        }
      ]
    },
    "customer-service-ai": {
      "investmentGrade": "Good",
      "consultantResponse": "You don't run a mass-market call center like a retail bank, but you still have service and onboarding interactions across wealth, consumer, and institutional clients. AI assistants and analytics can help, but this is a secondary priority versus core trading and operations.",
      "justification": "Goldman's focus is primarily on high-value institutional and wealth relationships, not millions of low-touch service calls. AI agents and analytics can still improve onboarding, KYC reviews, and support for consumer/wealth clients, but the overall volume and cost base are smaller than in a pure retail bank. The result is solid but not transformational ROI compared to AI aimed at core trading, accounting, and compliance workflows.",
      "links": [
        {
          "url": "https://digitaldefynd.com/IQ/goldman-sachs-using-ai-case-study/",
          "note": ""
        },
        {
          "url": "https://www.ewadirect.com/proceedings/aemps/article/view/23748",
          "note": ""
        }
      ]
    },
    "predictive-maintenance": {
      "investmentGrade": "Poor",
      "consultantResponse": "Predictive maintenance is powerful for plants, fleets, and heavy equipment. Goldman's 'assets' are primarily financial positions and software, not machines, so this doesn't move the needle on your strategic goals.",
      "justification": "The card is designed for organizations with large physical asset bases (factories, fleets, industrial equipment). While Goldman does operate data centers and offices, facilities maintenance is not a major driver of its economics relative to trading, advisory, asset management, and risk. Capital would be better spent on technologies that automate financial and operational workflows rather than physical maintenance analytics.",
      "links": [
        {
          "url": "https://www.ibm.com/topics/predictive-maintenance",
          "note": "generic background"
        }
      ]
    },
    "computer-vision-quality": {
      "investmentGrade": "Poor",
      "consultantResponse": "Computer vision shines in manufacturing, logistics, and retail environments. Outside of niche use cases (e.g., security monitoring), it won't materially affect trading, deal execution, or fee income.",
      "justification": "The firm's risk and productivity challenges are primarily information- and process-centric, not tied to visual inspection of goods or shop-floor safety. While computer vision could be used for building security or document processing, those are peripheral to Goldman's core value chain. Compared with AI for trading, compliance, and knowledge work, this is a low-fit, low-return use of scarce investment dollars.",
      "links": [
        {
          "url": "https://www.nvidia.com/en-us/industries/financial-services/",
          "note": "generic background)  (see non-core vision use cases"
        }
      ]
    },
    "digital-twin": {
      "investmentGrade": "Poor",
      "consultantResponse": "Digital twins are extremely valuable for plants, warehouses, and physical networks. Goldman's 'factories' are trading systems and balance sheets, which are better modeled with financial/AI simulation tools than with a factory-style digital twin product.",
      "justification": "Digital twins in this card are oriented toward simulating physical operations-line layouts, logistics flows, throughput, and energy use. Goldman does simulate markets, liquidity, and risk, but those are already handled by in-house models and trading infrastructure, not OT/industrial digital twins. The overlap with Goldman's real needs is limited, so the incremental value from this particular offering would be modest.",
      "links": [
        {
          "url": "https://www.mckinsey.com/capabilities/operations/our-insights/the-potential-of-digital-twins",
          "note": "generic background"
        }
      ]
    },
    "robotics-cell": {
      "investmentGrade": "Poor",
      "consultantResponse": "Physical robots add value in warehouses and factories, not in investment banking. Goldman has almost no use for industrial robots in its core business.",
      "justification": "The firm's cost and cycle-time issues are about information processing, not physical handling of goods. Robotics is misaligned with the operating model of an investment bank, which relies far more on software automation and AI agents than on robotic arms. Spending here would deliver minimal strategic or financial benefit relative to other options.",
      "links": [
        {
          "url": "https://www.bcg.com/publications/2023/industrial-automation-and-robotics",
          "note": "generic background"
        }
      ]
    },
    "aiops": {
      "investmentGrade": "Great",
      "consultantResponse": "Your trading, risk, and client platforms must be always-on. AIOps helps detect incidents earlier, correlate complex failures, and automate remediation-directly supporting uptime for revenue-critical systems.",
      "justification": "Goldman is aggressively modernizing its tech stack and already treats itself as a technology-driven firm. With thousands of applications supporting trading, risk, compliance, and client workflows, even small outages can have outsized financial and regulatory impact. AIOps tools that centralize logs/metrics, detect anomalies, and trigger automated runbooks align tightly with the goal of cutting operational errors and shortening trade/deal cycle times by reducing IT friction and downtime.",
      "links": [
        {
          "url": "https://digitaldefynd.com/IQ/goldman-sachs-using-ai-case-study/",
          "note": ""
        },
        {
          "url": "https://tradingview.com/news/zacks:b5d8076b0094b:0-how-goldman-is-scaling-ai-to-transform-its-business-operations/",
          "note": ""
        }
      ]
    },
    "blockchain-traceability": {
      "investmentGrade": "Poor",
      "consultantResponse": "Blockchain traceability is powerful for physical supply chains (minerals, food, retail). Goldman's main 'chains' are financial markets and data flows, so this specific product doesn't target your biggest levers.",
      "justification": "Goldman does experiment with digital assets and post-trade innovation, but this card is tailored to tracking provenance of physical goods across tiers of suppliers and logistics partners. That's not a core pain point for an investment bank. Blockchain initiatives at Goldman would be framed around tokenization, settlement, or collateral-not container-level traceability-so this particular investment is a poor fit vs. alternatives.",
      "links": [
        {
          "url": "https://consensys.io/blockchain-use-cases/supply-chain-management",
          "note": "generic background"
        }
      ]
    },
    "ai-platform": {
      "investmentGrade": "Great",
      "consultantResponse": "If you want AI everywhere-from trading and risk to compliance and research-you need a strong data and ML platform. This is the backbone that lets Goldman scale all of the other AI use cases.",
      "justification": "Goldman is executing a firm-wide AI transformation (OneGS 3.0), explicitly built on shared data, platforms, and modern infrastructure. A unified AI/data foundation enables reusable features, consistent governance, and secure deployment of generative and predictive models across trading, risk, compliance, and client analytics. Without this layer, each AI initiative becomes a one-off; with it, Goldman can scale new AI agents and tools quickly while meeting strict regulatory and model-risk standards.",
      "links": [
        {
          "url": "https://tradingview.com/news/zacks:b5d8076b0094b:0-how-goldman-is-scaling-ai-to-transform-its-business-operations/",
          "note": ""
        },
        {
          "url": "https://www.klover.ai/goldman-sachs-ai-strategy-analysis-of-ai-dominance-in-financial-technology/",
          "note": ""
        }
      ]
    },
    "ar-vr-training": {
      "investmentGrade": "Good",
      "consultantResponse": "You can use AR/VR for training complex, high-stakes workflows (e.g., trading operations, risk, or client-facing simulations), but it's more of a supporting investment than a primary engine of efficiency.",
      "justification": "Goldman invests heavily in training and has many complex, judgment-heavy roles (trading, risk, deal teams). AR/VR simulations could improve learning for new analysts or operations staff and standardize practice for rare but critical scenarios. However, most of the firm's productivity upside comes from AI embedded directly in day-to-day tools, not from immersive training, so the impact is useful but not as central as GenAI, AIOps, or the AI platform itself.",
      "links": [
        {
          "url": "https://www2.deloitte.com/us/en/insights/focus/technology-and-the-future-of-work/virtual-reality-in-corporate-training.html",
          "note": "generic background"
        }
      ]
    }
  },
  "BlackRock": {
    "genai-copilot": {
      "investmentGrade": "Great",
      "consultantResponse": "Your core work is analysis, portfolio construction, research, reporting, and client communication. GenAI copilots directly amplify portfolio managers, quants, sales, and operations-one of the most efficient ways to manage more AUM with the same headcount.",
      "justification": "BlackRock is explicitly treating AI and data as central \"mega forces\" and is embedding AI into research, portfolio management, risk, and client servicing via its AI & Data strategy and AI Proving Ground. GenAI tools that draft commentary, summarize research, analyze documents, and assist coding map directly to these workflows and support the goal of handling more AUM without proportional cost growth.",
      "links": [
        {
          "url": "https://www.wwt.com/category/ai-and-data/overview",
          "note": ""
        },
        {
          "url": "https://www.wwt.com/atc/ai-proving-ground/overview",
          "note": ""
        },
        {
          "url": "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/publications/mega-forces/artificial-intelligence",
          "note": ""
        }
      ]
    },
    "customer-service-ai": {
      "investmentGrade": "Good",
      "consultantResponse": "You have substantial client service operations-platform support, institutional reporting, retirement and wealth channels. AI assistants and analytics can reduce handling time and improve experience, but this is a secondary lever versus core investment and ops workflows.",
      "justification": "BlackRock runs large servicing operations around Aladdin, retirement plans, and institutional clients; AI & Data priorities include enhancing customer and operational experiences with applied AI. AI routing, summarization, and analytics can cut cost-to-serve and improve responsiveness, but the impact is more incremental than AI embedded in investment and risk processes, so this is a Good, not Great, fit.",
      "links": [
        {
          "url": "https://www.wwt.com/topic/applied-ai/overview",
          "note": ""
        },
        {
          "url": "https://www.wwt.com/category/ai-and-data/overview",
          "note": ""
        }
      ]
    },
    "predictive-maintenance": {
      "investmentGrade": "Poor",
      "consultantResponse": "Predictive maintenance is built for fleets, plants, and heavy equipment. Your 'assets' are securities and data centers, not production lines-this won't materially change AUM capacity or fee margins.",
      "justification": "This card is aimed at organizations whose economics depend on uptime of physical assets (plants, vehicles, industrial equipment). BlackRock's business is managing portfolios and operating software platforms; facilities and hardware maintenance are not primary cost drivers. The marginal benefit of an industrial-style predictive maintenance program is low relative to other AI bets.",
      "links": [
        {
          "url": "https://www.wwt.com/lab/ai-powered-manufacturing-assistant",
          "note": "context"
        }
      ]
    },
    "computer-vision-quality": {
      "investmentGrade": "Poor",
      "consultantResponse": "Computer vision shines in factories, logistics, and retail. Outside of niche uses (e.g., building security), it doesn't directly move investment performance, distribution, or platform margins for BlackRock.",
      "justification": "The main value of computer vision in this form is defect detection, safety monitoring, and shrink prevention in physical operations. BlackRock's value chain is mostly digital and information-based; there is no large production or warehouse environment for this to optimize. Capital is better allocated to data, models, and infra that enhance investment and client workflows.",
      "links": [
        {
          "url": "https://www.wwt.com/topic/applied-ai/overview",
          "note": "context"
        }
      ]
    },
    "digital-twin": {
      "investmentGrade": "Poor",
      "consultantResponse": "Digital twins are great for modeling plants, warehouses, or physical networks. While you simulate portfolios and markets, those are already addressed by financial models rather than a factory-style digital twin product.",
      "justification": "BlackRock does perform extensive scenario analysis and stress testing on portfolios and markets, but this is handled with dedicated financial analytics, not OT/industrial digital twins. This offering is oriented to physical operations optimization; it overlaps minimally with BlackRock's biggest levers (investment process, distribution, and platform scale).",
      "links": [
        {
          "url": "https://www.wwt.com/solutions/digital-twin/overview",
          "note": "context"
        }
      ]
    },
    "robotics-cell": {
      "investmentGrade": "Poor",
      "consultantResponse": "Industrial robots add value in plants and warehouses, not in an asset manager. There's no meaningful robotics use case in your core business model.",
      "justification": "BlackRock does not run large-scale manufacturing or logistics centers where robotic arms would materially change throughput or safety. Its operational leverage comes from software automation, AI, and scalable platforms like Aladdin and the AI Factory, not from physical robots.",
      "links": [
        {
          "url": "https://www.wwt.com/topic/applied-ai/overview",
          "note": "context"
        }
      ]
    },
    "aiops": {
      "investmentGrade": "Great",
      "consultantResponse": "Your platforms-especially Aladdin and data/analytics services-must be always-on. AIOps helps keep trading, risk, and client platforms stable at scale by detecting incidents early and automating remediation.",
      "justification": "BlackRock positions itself as a leading provider of financial technology and runs large, complex infrastructure to support AI and data workloads (e.g., AI Factory, AI Proving Ground, and major AI infrastructure partnerships). AIOps that correlates logs/metrics, spots anomalies, and triggers automated runbooks directly supports platform uptime and operational leverage as the firm scales AI-heavy services.",
      "links": [
        {
          "url": "https://www.wwt.com/atc/ai-proving-ground/overview",
          "note": ""
        },
        {
          "url": "https://www.wwt.com/category/ai-and-data/overview",
          "note": ""
        },
        {
          "url": "https://www.blackrock.com/corporate/newsroom/press-releases/ai-infrastructure-partnership",
          "note": ""
        }
      ]
    },
    "blockchain-traceability": {
      "investmentGrade": "Poor",
      "consultantResponse": "Blockchain traceability is designed for physical supply chains (minerals, food, retail). While you care about ESG and responsible sourcing in portfolios, you don't operate a large physical supply chain yourself, so this card has limited direct payoff.",
      "justification": "BlackRock's responsible investing and stewardship efforts rely on ESG data and engagement with portfolio companies, not on running its own manufacturing or logistics chains. Blockchain traceability solutions in the market focus on tracking provenance of physical goods across suppliers, logistics providers, and retailers. That is not a core operational pain point for BlackRock as an asset manager, making this a poor direct investment choice versus analytics and AI platforms.",
      "links": [
        {
          "url": "https://consensys.io/blockchain-use-cases/supply-chain-management",
          "note": ""
        },
        {
          "url": "https://www.sciencedirect.com/science/article/pii/S2772503025000192",
          "note": ""
        }
      ]
    },
    "ai-platform": {
      "investmentGrade": "Great",
      "consultantResponse": "If you want AI across research, risk, distribution, and operations, you need a strong shared data and ML foundation. This is the backbone that makes all your other AI bets cheaper, faster, and safer to scale.",
      "justification": "BlackRock's AI & Data strategy and offerings (AI Studio, AI Foundry, AI Factory, AI Proving Ground) explicitly emphasize a unified data and AI platform that supports multiple AI workloads, from generative AI to computer vision and predictive analytics. Investing in an enterprise-grade AI/data foundation directly supports the goal of handling more AUM with flat costs by making models reusable, governable, and easier to deploy across businesses.",
      "links": [
        {
          "url": "https://www.wwt.com/category/ai-and-data/overview",
          "note": ""
        },
        {
          "url": "https://www.wwt.com/atc/ai-proving-ground/overview",
          "note": ""
        },
        {
          "url": "https://www.wwt.com/topic/applied-ai/overview",
          "note": ""
        }
      ]
    },
    "ar-vr-training": {
      "investmentGrade": "Good",
      "consultantResponse": "With a large, global workforce and complex platforms, immersive training can help onboard and upskill employees on tools, processes, and client scenarios-but it's a supporting lever, not the primary driver of operating leverage.",
      "justification": "BlackRock continually trains thousands of employees on complex technology platforms, risk processes, and client workflows. AR/VR can improve engagement and retention for simulations (e.g., platform navigation, incident response, or client conversations) and reduce the cost and time of in-person training. However, it contributes indirectly to the AUM/operating-cost goal compared to core AI and data investments, so it's best viewed as a Good, complementary bet rather than a flagship program.",
      "links": [
        {
          "url": "https://www2.deloitte.com/us/en/insights/focus/technology-and-the-future-of-work/virtual-reality-in-corporate-training.html",
          "note": "context"
        }
      ]
    }
  },
  "Apple": {
    "genai-copilot": {
      "investmentGrade": "Good",
      "consultantResponse": "Your engineers, designers, lawyers, and supply chain planners all work with complex documents and analyses. GenAI copilots can speed design reviews, contracts, and internal comms, but they're a supporting lever vs. the core supply-chain infrastructure plays.",
      "justification": "Apple is investing heavily in AI across its ecosystem (e.g., \"Apple Intelligence\") and custom AI infrastructure (Project ACDC) to support development, analysis, and decision-making. GenAI assistants would help corporate teams move faster, but your biggest structural savings against the stated goal (supply chain cost and resilience) come from technologies that act directly on physical operations and logistics.",
      "links": [
        {
          "url": "https://logisticsviewpoints.com/2025/09/08/inside-apples-ai-supply-chain-silicon-strategy-and-scale-how-apple-is-revolutionizing-supply-chain-management-with-ai-investments-and-custom-infrastructure/",
          "note": ""
        },
        {
          "url": "https://www.everythingsupplychain.com/guide-to-the-apple-supply-chain/",
          "note": ""
        }
      ]
    },
    "customer-service-ai": {
      "investmentGrade": "Good",
      "consultantResponse": "You run massive customer support operations (AppleCare, retail, online). AI agents and analytics can reduce handling time and improve NPS, but they don't touch the deepest supply-chain cost and risk drivers.",
      "justification": "Apple has a large global support footprint and increasingly applies AI across marketing, support, and experience. AI agents and analytics can streamline triage, routing, self-service, and knowledge retrieval, yielding meaningful opex savings and better customer outcomes. However, from a pure supply-chain-cost perspective, this is less direct than optimization of manufacturing, logistics, and sourcing.",
      "links": [
        {
          "url": "https://www.wwt.com/topic/applied-ai/overview",
          "note": "context"
        }
      ]
    },
    "predictive-maintenance": {
      "investmentGrade": "Great",
      "consultantResponse": "Your manufacturing and logistics network relies on critical equipment at contract manufacturers and in distribution. Predictive maintenance cuts unplanned downtime and yield loss-directly supporting lower cost per device and fewer disruption days.",
      "justification": "Apple's supply chain uses advanced analytics and automation in factories and logistics to protect throughput and quality. Applying IoT + ML to key equipment (surface-mount lines, test rigs, conveyors, warehouse systems) to predict failures and schedule maintenance proactively reduces line stoppages, scrap, and late shipments-exactly aligned to the objective of reducing end-to-end cost and disruption.",
      "links": [
        {
          "url": "https://logisticsviewpoints.com/2025/09/08/inside-apples-ai-supply-chain-silicon-strategy-and-scale-how-apple-is-revolutionizing-supply-chain-management-with-ai-investments-and-custom-infrastructure/",
          "note": ""
        }
      ]
    },
    "computer-vision-quality": {
      "investmentGrade": "Good",
      "consultantResponse": "You already depend on extremely tight visual inspection standards. Expanding computer vision for defect detection and safety improves yield and quality, but much of this is embedded in partner factories, so it's important but not your single biggest lever.",
      "justification": "Apple's contract manufacturers and suppliers use robots and automation for sorting, packing, and quality checks, and Apple expects very high defect-rate performance. Scaling computer-vision inspection on lines and in incoming/outgoing QA reduces defects-in-field and rework. It's a strong operational fit, but relative to network-wide digital twins and predictive maintenance, it's somewhat more local in impact, so we treat it as Good rather than top-priority Great.",
      "links": [
        {
          "url": "https://www.everythingsupplychain.com/guide-to-the-apple-supply-chain/",
          "note": ""
        }
      ]
    },
    "digital-twin": {
      "investmentGrade": "Great",
      "consultantResponse": "A digital twin of your factories and wider supply network lets you simulate 'what-if' scenarios-tariffs, supplier shifts, line reconfigurations-and choose the lowest-cost, most resilient setups. This directly supports cost-per-device and resilience goals.",
      "justification": "Apple operates one of the world's most complex global supply chains and is already applying AI and advanced analytics for demand, logistics, and sourcing. A full operations/factory digital twin allows simulation of capacity, routing, and regional shifts (e.g., moving volume between China, India, Vietnam, and US partners) before making physical changes. This is a classic \"control tower + simulation\" play that can cut logistics and production cost, improve response to shocks, and reduce stock-out days-hence Great.",
      "links": [
        {
          "url": "https://logisticsviewpoints.com/2025/09/08/inside-apples-ai-supply-chain-silicon-strategy-and-scale-how-apple-is-revolutionizing-supply-chain-management-with-ai-investments-and-custom-infrastructure/",
          "note": ""
        },
        {
          "url": "https://www.wwt.com/solutions/digital-twin/overview",
          "note": ""
        }
      ]
    },
    "robotics-cell": {
      "investmentGrade": "Good",
      "consultantResponse": "High-end device assembly, packaging, and distribution already use robotics. Investing further in flexible robotic cells can improve throughput and ergonomics, but most of that capital sits with your manufacturing partners rather than on Apple's own books.",
      "justification": "Apple's suppliers and logistics partners use AI-powered robots to automate sorting, packing, and related tasks in the supply chain. More advanced robotics cells could reduce labor intensity and variability in key steps. However, because Apple relies heavily on contract manufacturing, the economic benefit flows through negotiations and pricing rather than directly into Apple's internal op-ex structure, so it's a Good but not top-tier lever.",
      "links": [
        {
          "url": "https://www.everythingsupplychain.com/guide-to-the-apple-supply-chain/",
          "note": ""
        }
      ]
    },
    "aiops": {
      "investmentGrade": "Good",
      "consultantResponse": "Your AI and services strategy (iCloud, Apple Intelligence, app stores) depends on always-on infrastructure. AIOps improves uptime and efficiency for data centers and networks, indirectly supporting supply-chain and customer experience.",
      "justification": "Apple is building custom AI infrastructure (e.g., Project ACDC AI chips and dedicated AI server facilities) and scaling cloud and edge workloads to support Apple Intelligence and other services. AIOps that monitors logs/metrics and automates remediation helps keep these environments stable and cost-efficient. This primarily supports digital services and internal IT rather than physical supply-chain flows, so it's valuable but secondary for the specific supply-chain objective.",
      "links": [
        {
          "url": "https://logisticsviewpoints.com/2025/09/08/inside-apples-ai-supply-chain-silicon-strategy-and-scale-how-apple-is-revolutionizing-supply-chain-management-with-ai-investments-and-custom-infrastructure/",
          "note": ""
        }
      ]
    },
    "blockchain-traceability": {
      "investmentGrade": "Great",
      "consultantResponse": "You face intense scrutiny around cobalt, rare earths, labor, and sustainability. Blockchain traceability strengthens your ability to prove ethical sourcing and manage risk across tiers-high impact for brand, compliance, and long-term supply security.",
      "justification": "Apple already uses blockchain and related technologies to increase transparency and security in its supply chain, particularly for high-risk materials and components. Public reporting and industry coverage highlight Apple's interest in blockchain guidelines for responsible minerals and pilots for provenance tracking of cobalt and other inputs. Given regulatory, ESG, and reputational stakes, a robust blockchain traceability program is both strategically important and tightly aligned to your supply-chain goal, so it's a Great investment.",
      "links": [
        {
          "url": "https://www.everythingsupplychain.com/guide-to-the-apple-supply-chain/",
          "note": ""
        },
        {
          "url": "https://supplychaindigital.com/technology/apple-reveals-its-growing-interest-blockchain-technology",
          "note": "or similar coverage"
        }
      ]
    },
    "ai-platform": {
      "investmentGrade": "Good",
      "consultantResponse": "A strong AI/data platform underpins your forecasting, logistics, and sourcing analytics. You're already moving this way; further investment improves consistency and scalability, but the most visible near-term wins on cost and resilience come from digital twins, predictive maintenance, and traceability.",
      "justification": "Apple is building extensive AI infrastructure and applying predictive analytics to forecasting, inventory, and supplier risk. An integrated AI/data foundation makes these models reusable and governable across supply-chain, manufacturing, and commercial domains. It's clearly important, but in the context of the game, we treat it as an enabling layer that complements (rather than replaces) the more tangible supply-chain bets marked Great.",
      "links": [
        {
          "url": "https://logisticsviewpoints.com/2025/09/08/inside-apples-ai-supply-chain-silicon-strategy-and-scale-how-apple-is-revolutionizing-supply-chain-management-with-ai-investments-and-custom-infrastructure/",
          "note": ""
        }
      ]
    },
    "ar-vr-training": {
      "investmentGrade": "Good",
      "consultantResponse": "Given your leadership in AR/VR, using immersive tools to train factory, logistics, and retail staff fits well-but the financial impact is smaller than optimizing the network and asset base directly.",
      "justification": "Apple designs and ships AR/VR hardware and could use those same technologies to train operators, technicians, and even supplier staff on complex assembly, QA, and safety procedures. Immersive work instructions and simulations can reduce errors and ramp time, but relative to digital twins, predictive maintenance, and blockchain traceability, the impact on total supply-chain cost and disruption is more modest, so this is a Good supporting investment.",
      "links": [
        {
          "url": "https://www2.deloitte.com/us/en/insights/focus/technology-and-the-future-of-work/virtual-reality-in-corporate-training.html",
          "note": "context"
        }
      ]
    }
  },
  "4 Hands Brewing": {
    "genai-copilot": {
      "investmentGrade": "Good",
      "consultantResponse": "For a regional craft brewery, a GenAI copilot is a nice accelerator for owners, sales, and ops leaders (emails, sales decks, basic analysis), but it won't move your brewhouse KPIs as much as line-side automation.",
      "justification": "Breweries are beginning to use AI for planning, documentation, and decision support, but in a small team most bottlenecks are physical (tanks, lines, labor) rather than office work. GenAI helps, but it's a secondary lever relative to production-focused tech.",
      "links": [
        {
          "url": "https://consultsolon.com/wisdom/ai-innovation/",
          "note": ""
        }
      ]
    },
    "customer-service-ai": {
      "investmentGrade": "Poor",
      "consultantResponse": "You don't run a massive call center. Your 'service' is mostly taproom staff and distributor relationships, so AI service bots or heavy analytics won't materially change production or delivery performance.",
      "justification": "For a craft brewery, customer touchpoints are relatively low-volume and high-touch; the major constraints are brewing, packaging, and distribution capacity, not contact-center efficiency. Dollars here are better redirected to brewhouse and packaging optimization.",
      "links": [
        {
          "url": "https://consultsolon.com/wisdom/ai-innovation/",
          "note": "context"
        }
      ]
    },
    "predictive-maintenance": {
      "investmentGrade": "Great",
      "consultantResponse": "Keeping brewhouse, fermenters, glycol, and packaging gear running is life-or-death for a small brewery. Predictive maintenance on pumps, chillers, canning lines, etc. directly prevents downtime and spoiled batches.",
      "justification": "AI-based predictive maintenance in beverage plants monitors vibration, temperature, and run-time on pumps, chillers, and packaging equipment to predict failures days in advance, cutting unplanned downtime by 45-70% and extending equipment life. For a brewery with limited spare capacity, this is a top-tier way to protect output and reduce dump/scrap events.",
      "links": [
        {
          "url": "https://consultsolon.com/wisdom/ai-innovation/",
          "note": ""
        },
        {
          "url": "https://oxmaint.com/industries/food-manufacturing/quality-inspection-robots-beverage",
          "note": ""
        }
      ]
    },
    "computer-vision-quality": {
      "investmentGrade": "Great",
      "consultantResponse": "High-speed cameras plus AI that watch your filling and labeling lines can catch low fills, bad seams, and label issues before a pallet ships-reducing recalls, rework, and ingredient waste.",
      "justification": "AI vision is already used in beverage plants to detect fill-level problems, cap/closure issues, label/print defects, and packaging errors in real time, with >99% detection accuracy and big reductions in recalls and rework. For 4Hands, that directly supports the goal of lower scrap/ingredient loss and more consistent, shippable cases.",
      "links": [
        {
          "url": "https://oxmaint.com/industries/food-manufacturing/quality-inspection-robots-beverage",
          "note": ""
        },
        {
          "url": "https://consultsolon.com/wisdom/ai-innovation/",
          "note": ""
        }
      ]
    },
    "digital-twin": {
      "investmentGrade": "Great",
      "consultantResponse": "A digital twin of your brewhouse, cellars, and packaging lets you simulate brew schedules, tank turns, and changeovers to squeeze more throughput out of the same footprint.",
      "justification": "Brewery-focused AI consultancies already model brew scheduling, tank allocation, and CIP timing to increase effective capacity and reduce changeovers by ~20-25%. A fit-for-purpose digital twin for 4Hands would test \"what-if\" schedules and mix decisions before you experiment on the real plant, aligning perfectly with the +20% output / on-time goal.",
      "links": [
        {
          "url": "https://consultsolon.com/wisdom/ai-innovation/",
          "note": ""
        }
      ]
    },
    "robotics-cell": {
      "investmentGrade": "Poor",
      "consultantResponse": "Full industrial robotic cells (e.g., depalletizing, case picking) are capital-intensive and make more sense once you're at very high volume. For a craft brewery, simpler conveyors and semi-automation are usually a better first step.",
      "justification": "While large beverage plants deploy full robotic cells for case handling and palletizing, those systems are expensive and optimized for high-throughput, standardized SKUs. A regional craft brewer typically gets more ROI from targeted automation (vision QA, better conveyors, small AGVs) than from a full robotics cell.",
      "links": [
        {
          "url": "https://supplychainnuggets.com/how-coca-cola-is-using-tech-to-drive-supply-chain-efficiency/",
          "note": ""
        }
      ]
    },
    "aiops": {
      "investmentGrade": "Poor",
      "consultantResponse": "You don't operate a massive data center stack-your core risk is stainless and cold space, not Kubernetes clusters. AIOps is overkill for your current IT footprint.",
      "justification": "AIOps is designed for enterprises running hundreds/thousands of apps across hybrid clouds. A mid-size brewery's IT (ERP, POS, basic cloud tools) doesn't warrant a multi-million-dollar AIOps program; the returns on physical-operations AI are far higher.",
      "links": [
        {
          "url": "https://kpmg.com/xx/en/our-insights/operations/ai-blockchain-transform-supply-chain-performance.html",
          "note": "context"
        }
      ]
    },
    "blockchain-traceability": {
      "investmentGrade": "Good",
      "consultantResponse": "If you want to lean into 'local / ethical / sustainable' sourcing as a brand, blockchain-style traceability for hops, malt, and adjuncts can differentiate you-but it's a brand/ESG play more than an operations one.",
      "justification": "Blockchain provenance is being applied in food and beverage to track ingredients from farm to glass, improving transparency and storytelling around origin and sustainability. For 4Hands this could support marketing and some risk management, but relative to core brewing/packaging investments its operational impact is modest, so Good not Great.",
      "links": [
        {
          "url": "https://www.mdpi.com/2304-8158/12/16/3026",
          "note": ""
        },
        {
          "url": "https://www.intuz.com/blog/ai-and-blockchain-in-supply-chain-management",
          "note": ""
        }
      ]
    },
    "ai-platform": {
      "investmentGrade": "Poor",
      "consultantResponse": "An enterprise-grade AI platform is built for global CPGs. You're better off with targeted tools (brew-scheduling, vision, predictive maintenance) than trying to stand up a big generalized ML platform.",
      "justification": "Full AI/data platforms (data lakes, feature stores, MLOps) are appropriate for companies running many AI use cases across multiple plants and functions. A single-site or small multi-site craft brewery can get 90% of the benefit from focused, vendor-delivered solutions without the platform overhead.",
      "links": [
        {
          "url": "https://kpmg.com/xx/en/our-insights/operations/ai-blockchain-transform-supply-chain-performance.html",
          "note": "context"
        }
      ]
    },
    "ar-vr-training": {
      "investmentGrade": "Poor",
      "consultantResponse": "With a relatively small operations team and high hands-on learning, full AR/VR training rigs are nice-to-have, not need-to-have. SOPs, checklists, and good mentorship give you most of the benefit at far lower cost.",
      "justification": "AR/VR training adds the most value in large, distributed workforces that need standardized training at scale. A craft brewery can usually train operators effectively on the floor, and the marginal gains from immersive training don't justify the spend versus direct investments in brewing and packaging performance.",
      "links": [
        {
          "url": "https://www2.deloitte.com/us/en/insights/focus/technology-and-the-future-of-work/virtual-reality-in-corporate-training.html",
          "note": "context"
        }
      ]
    }
  },
  "Coca-Cola": {
    "genai-copilot": {
      "investmentGrade": "Good",
      "consultantResponse": "Your planners, finance teams, marketers, and procurement staff all live in documents and spreadsheets. GenAI copilots will speed up analysis, reporting, and comms, but they're an enabler-not the primary lever on cost-to-serve.",
      "justification": "Coca-Cola's AI strategy with Microsoft explicitly includes using Copilot and Azure OpenAI to improve workplace productivity across functions, from marketing to supply chain and beyond. That boosts white-collar efficiency and decision-making, but the biggest operational savings on cost-per-case come from technologies acting directly on production, logistics, and forecasting, so this is Good, not Great.",
      "links": [
        {
          "url": "https://www.coca-colacompany.com/media-center/the-coca-cola-company-and-microsoft-announce-five-year-strategic-partnership-to-accelerate-cloud-and-generative-ai-initiatives",
          "note": ""
        },
        {
          "url": "https://www.klover.ai/coca-cola-ai-strategy-market-dominance-in-consumer-packaged-goods/",
          "note": ""
        }
      ]
    },
    "customer-service-ai": {
      "investmentGrade": "Good",
      "consultantResponse": "You interact with retailers, distributors, and some end consumers at massive scale. AI service and analytics can reduce handling time and improve experience, but the core supply-chain levers are elsewhere.",
      "justification": "Coca-Cola is exploring generative AI-powered digital assistants using Azure OpenAI to help employees improve customer experiences and streamline operations. AI for service can support bottlers, retailers, and internal stakeholders, but relative to manufacturing and logistics optimization its impact on cost-to-serve per case is indirect, so this is a Good supporting play.",
      "links": [
        {
          "url": "https://www.coca-colacompany.com/media-center/the-coca-cola-company-and-microsoft-announce-five-year-strategic-partnership-to-accelerate-cloud-and-generative-ai-initiatives",
          "note": ""
        }
      ]
    },
    "predictive-maintenance": {
      "investmentGrade": "Great",
      "consultantResponse": "Your plants and warehouses depend on high-throughput lines and material-handling equipment. Predictive maintenance reduces unplanned downtime, scrap, and emergency logistics-directly lowering cost per case and stabilizing service.",
      "justification": "Coca-Cola and its bottlers operate highly automated plants and distribution centers and are already using AI and advanced analytics to monitor performance and plan demand. Extending IoT + ML to predict failures on fillers, packers, conveyors, cold equipment, and warehouse systems cuts outages and rush costs, which maps directly to cost-to-serve and on-time delivery goals, making this a Great fit.",
      "links": [
        {
          "url": "https://supplychainnuggets.com/how-coca-cola-is-using-tech-to-drive-supply-chain-efficiency/",
          "note": ""
        }
      ]
    },
    "computer-vision-quality": {
      "investmentGrade": "Great",
      "consultantResponse": "High-volume beverage operations live or die on quality and line efficiency. Computer vision can catch defects, packaging issues, and safety risks in real time, improving yield and reducing rework and incidents.",
      "justification": "Coca-Cola's plants and warehouses use automation and robotics extensively, with barcode and vision-style systems to track every case and bottle and reduce picking errors. Scaling deep-learning vision for fill levels, label/pack integrity, pallet configuration, and safety compliance improves first-pass yield and reduces waste and rework, which has a clear impact on cost per case and reliability, so we rate it Great.",
      "links": [
        {
          "url": "https://supplychainnuggets.com/how-coca-cola-is-using-tech-to-drive-supply-chain-efficiency/",
          "note": ""
        }
      ]
    },
    "digital-twin": {
      "investmentGrade": "Great",
      "consultantResponse": "A digital twin of your plants and wider network lets you simulate production, inventory, and transport scenarios across bottlers-choosing configurations that minimize cost-to-serve and stock-outs.",
      "justification": "Coca-Cola is already using AI and advanced planning tools across procurement, production, and logistics, and runs a shared ERP/platform (e.g., CONA, Blue Yonder) to coordinate North American bottlers. A full digital twin capability on top of this allows scenario testing for capacity, routes, and sourcing (e.g., changing mix across factories and DCs), giving a powerful lever on cost, service, and resilience-hence Great.",
      "links": [
        {
          "url": "https://supplychainnuggets.com/how-coca-cola-is-using-tech-to-drive-supply-chain-efficiency/",
          "note": ""
        },
        {
          "url": "https://kpmg.com/xx/en/our-insights/operations/ai-blockchain-transform-supply-chain-performance.html",
          "note": ""
        }
      ]
    },
    "robotics-cell": {
      "investmentGrade": "Good",
      "consultantResponse": "You already use robotics and AGVs in many sites. Adding more robotic cells increases throughput and reduces labor for repetitive handling, but much of that capex sits at the bottler level, so it's a strong but not top-tier lever.",
      "justification": "Coca-Cola's North American operations use warehouse automation, AGVs, and robotic picking/palletizing to speed fulfillment and cut errors. More robotics improves efficiency and safety in plants and DCs, but relative to network-wide digital twins and AI forecasting, its impact is more localized and often shared with bottling partners, so we treat it as Good.",
      "links": [
        {
          "url": "https://supplychainnuggets.com/how-coca-cola-is-using-tech-to-drive-supply-chain-efficiency/",
          "note": ""
        }
      ]
    },
    "aiops": {
      "investmentGrade": "Good",
      "consultantResponse": "As you move everything onto Azure and build AI-enabled planning and execution, keeping those platforms always-on matters. AIOps helps avoid IT outages that would ripple through production and logistics.",
      "justification": "Coca-Cola has migrated its applications to Microsoft Azure and is using Azure OpenAI across manufacturing, marketing, and supply chain operations. AIOps to monitor, correlate, and remediate issues in this cloud and integration stack supports end-to-end reliability. It underpins the digital supply chain but is still one step removed from plant and truck performance, so we mark it Good.",
      "links": [
        {
          "url": "https://www.coca-colacompany.com/media-center/the-coca-cola-company-and-microsoft-announce-five-year-strategic-partnership-to-accelerate-cloud-and-generative-ai-initiatives",
          "note": ""
        },
        {
          "url": "https://www.datacenterdynamics.com/en/news/microsoft-wins-11bn-cloud-and-ai-contract-from-coca-cola/",
          "note": ""
        }
      ]
    },
    "blockchain-traceability": {
      "investmentGrade": "Good",
      "consultantResponse": "You source ingredients and packaging globally and already use shared ledgers between bottlers. Blockchain traceability strengthens transparency and reconciliation, but it's more about risk, trust, and admin cost than pure cost-per-case.",
      "justification": "Coca-Cola and its bottlers use blockchain to share order and shipment data across the North American network, cutting inter-bottler reconciliation from ~50 days to under a week. Extending blockchain to ingredient and packaging provenance would further support sustainability, compliance, and partner trust. These are important, but the direct, near-term impact on cost-to-serve is smaller than the Great manufacturing/logistics bets, so we classify it as Good.",
      "links": [
        {
          "url": "https://supplychainnuggets.com/how-coca-cola-is-using-tech-to-drive-supply-chain-efficiency/",
          "note": ""
        },
        {
          "url": "https://kpmg.com/xx/en/our-insights/operations/ai-blockchain-transform-supply-chain-performance.html",
          "note": ""
        }
      ]
    },
    "ai-platform": {
      "investmentGrade": "Good",
      "consultantResponse": "You're already building on Azure, Blue Yonder, and shared ERP platforms. A stronger unified AI/data foundation makes forecasting and optimization models reusable and governable across bottlers.",
      "justification": "Coca-Cola is a \"digital-first enterprise\" in the making, with a $1.1B Microsoft partnership to standardize on Azure, Azure OpenAI, and related analytics tools for marketing, manufacturing, and supply chain. An AI/data foundation consolidates demand signals, production data, logistics, and procurement for better models. It's strategically important, but in the game we spotlight the more tangible plant/network technologies as Great.",
      "links": [
        {
          "url": "https://www.coca-colacompany.com/media-center/the-coca-cola-company-and-microsoft-announce-five-year-strategic-partnership-to-accelerate-cloud-and-generative-ai-initiatives",
          "note": ""
        },
        {
          "url": "https://www.klover.ai/coca-cola-ai-strategy-market-dominance-in-consumer-packaged-goods/",
          "note": ""
        }
      ]
    },
    "ar-vr-training": {
      "investmentGrade": "Good",
      "consultantResponse": "With thousands of operators, drivers, and merchandisers, immersive training can reduce ramp time and errors in plants and in-store execution-but it's a secondary lever compared to optimizing assets and flows.",
      "justification": "Coca-Cola runs large, distributed operations that require consistent execution-from plant operations to warehouse processes and in-store merchandising. AR/VR can be used to train staff on safety, equipment operation, loading patterns, and merchandising standards, which improves quality and reduces incidents. However, its financial impact is still smaller than predictive maintenance, robotics, and digital twins, making it a Good complementary investment.",
      "links": [
        {
          "url": "https://kpmg.com/xx/en/our-insights/operations/ai-blockchain-transform-supply-chain-performance.html",
          "note": "AR/VR & smart supply chain context"
        }
      ]
    }
  },
  "Nike": {
    "genai-copilot": {
      "investmentGrade": "Good",
      "consultantResponse": "Design, merchandising, finance, and supply chain teams all live in decks, briefs, and analysis. GenAI copilots will speed up planning and coordination, but they're an amplifier-not the main engine of faster concept-to-shelf.",
      "justification": "Nike is heavily leaning into data and AI across digital, product, and operations, including using AI assistants for analysis and content inside its digital business. Copilots would reduce friction in document-heavy workflows (line planning, buying, financial scenarios), but the biggest gains against lead time and inventory come from core data platforms and supply-chain technologies, so this is Good rather than Great.",
      "links": [
        {
          "url": "https://digitaldefynd.com/IQ/ways-nike-use-ai/",
          "note": ""
        },
        {
          "url": "https://aiexpert.network/case-study-how-nike-is-leveraging-ai-across-its-operations/",
          "note": ""
        }
      ]
    },
    "customer-service-ai": {
      "investmentGrade": "Good",
      "consultantResponse": "You have a big consumer service footprint, but your primary bottleneck isn't contact-center cost-it's matching inventory and demand. AI service is helpful, just not the key lever for your strategic goal.",
      "justification": "Nike uses AI across ecommerce and digital experiences (recommendations, chat, sizing, etc.) to deepen engagement and support customers. That improves satisfaction and reduces friction, but the core target metrics-cycle time and excess inventory-are primarily driven by planning, supply chain, and product operations, making this a Good supporting bet.",
      "links": [
        {
          "url": "https://xgentech.net/blogs/resources/nike-ai-ecommerce-strategy",
          "note": ""
        },
        {
          "url": "https://digitaldefynd.com/IQ/ways-nike-use-ai/",
          "note": ""
        }
      ]
    },
    "predictive-maintenance": {
      "investmentGrade": "Good",
      "consultantResponse": "Predictive maintenance on key equipment in footwear/apparel manufacturing and DCs can reduce downtime and protect throughput, but much of that capex sits with contract manufacturers and 3PLs, not directly on your P&L.",
      "justification": "AI predictive maintenance is widely used in manufacturing and food/beverage to cut unplanned downtime and improve OEE. Nike's ecosystem of partner factories and automated DCs would benefit, but because many assets are owned by suppliers/logistics partners, the direct, Nike-booked ROI is more diffuse than for pure inventory/demand systems, so we rate this Good.",
      "links": [
        {
          "url": "https://www.oracle.com/scm/ai-predictive-maintenance/",
          "note": "context"
        },
        {
          "url": "https://oxmaint.com/industries/food-manufacturing/quality-inspection-robots-beverage",
          "note": ""
        }
      ]
    },
    "computer-vision-quality": {
      "investmentGrade": "Great",
      "consultantResponse": "You launch thousands of SKUs across footwear and apparel; every quality or labeling issue becomes excess or discounted inventory. Computer vision on lines and in DCs to catch defects and packaging errors early hits both scrap and cycle time.",
      "justification": "AI vision is now standard in high-volume manufacturing and packaging to detect defects, label errors, and packaging/safety issues at line speed, dramatically reducing escapes and rework. For Nike, better first-pass yield and fewer quality-driven delays mean less obsolete stock and smoother flow through factories and DCs, tightly aligned to the \"less excess, faster to shelf\" goal-hence Great.",
      "links": [
        {
          "url": "https://oxmaint.com/industries/food-manufacturing/quality-inspection-robots-beverage",
          "note": ""
        },
        {
          "url": "https://www.imec.org/ai-powered-quality-control-how-to-catch-defects-before-your-customers-do/",
          "note": ""
        }
      ]
    },
    "digital-twin": {
      "investmentGrade": "Good",
      "consultantResponse": "Digital twins of footwear/apparel factories, DCs, and the global network would let you test sourcing and flow scenarios before changing reality. It strongly supports the strategy, but Nike is already very advanced here via existing planning tech.",
      "justification": "Nike has been building a \"digital-first\" supply chain, tripling digital capacity and using advanced demand sensing and inventory optimization across a multi-node network. A full digital-twin program (plants, DCs, network) would enhance scenario planning, but much of that value is already being captured via AI-driven planning and simulation tools; we treat this as a Good, high-value complement rather than one of the three flagship bets.",
      "links": [
        {
          "url": "https://www.cips.org/knowledge-and-insight/how-nike-transformed-supply-chains-to-survive-covid",
          "note": ""
        },
        {
          "url": "https://supplychaindigital.com/news/the-ai-advantage-supply-chains-evolve-for-rapid-response",
          "note": ""
        }
      ]
    },
    "robotics-cell": {
      "investmentGrade": "Good",
      "consultantResponse": "You already use robotics in DCs and automated picking. Additional robotics cells for case handling and palletizing help, but they're more about labor efficiency and ergonomics than cycle-time and inventory strategy.",
      "justification": "Nike is investing in a digital-first supply chain, including automation and robotics in distribution (e.g., large automated facilities with picking robots). More robotics can improve handling speed and safety, but the core strategic levers are demand sensing, allocation, and upstream quality. We therefore treat robotics as Good but not a top-three capital program in this game.",
      "links": [
        {
          "url": "https://aiexpert.network/case-study-how-nike-is-leveraging-ai-across-its-operations/",
          "note": ""
        }
      ]
    },
    "aiops": {
      "investmentGrade": "Good",
      "consultantResponse": "As more of your business runs on digital (apps, ecommerce, planning tools), AIOps helps keep these platforms stable. That indirectly supports faster cycles, but it's an infrastructure play, not the primary business lever.",
      "justification": "Nike's digital sales and tech stack (apps, analytics, demand sensing, digital supply chain) have grown rapidly, and the company is partnering with major IT and services players to modernize its infrastructure. AIOps fits that trajectory and reduces incidents that could slow planning and fulfillment, but the value is indirect versus AI platforms and supply-chain analytics, so we rate it Good.",
      "links": [
        {
          "url": "https://aiexpert.network/case-study-how-nike-is-leveraging-ai-across-its-operations/",
          "note": ""
        }
      ]
    },
    "blockchain-traceability": {
      "investmentGrade": "Great",
      "consultantResponse": "You face counterfeiting risks, labor/sustainability scrutiny, and complex multi-tier sourcing. Blockchain traceability improves origin proof, ESG reporting, and anti-counterfeit controls-directly supporting brand, compliance, and better allocation decisions.",
      "justification": "Blockchain and similar technologies are being applied in supply chains to improve transparency, traceability, and ESG data across complex global networks. For Nike-where provenance of cotton, leather, and factory practices matter to regulators and consumers-traceability supports risk-managed sourcing, more confident buying, and better alignment of \"clean\" inventory to high-value channels, which ties into both inventory quality and brand protection. That makes it a Great strategic bet.",
      "links": [
        {
          "url": "https://www.intuz.com/blog/ai-and-blockchain-in-supply-chain-management",
          "note": ""
        },
        {
          "url": "https://www.frontiersin.org/journals/sustainability/articles/10.3389/frsus.2025.1584580/full",
          "note": ""
        }
      ]
    },
    "ai-platform": {
      "investmentGrade": "Great",
      "consultantResponse": "This is the backbone for everything else: demand sensing, allocation, inventory optimization, personalization, and even design analytics. If you want to cut excess inventory and lead time, you need a strong, shared AI/data platform.",
      "justification": "Nike has aggressively invested in AI-driven demand sensing and inventory optimization (e.g., via Celect acquisition), compressing planning cycles from months to minutes and moving toward hyper-local prediction. These capabilities rely on robust data and ML foundations that integrate sales, digital signals, supply chain, and consumer data. Given Nike's DTC and digital-first strategy, strengthening this platform is one of the most powerful ways to reduce stock imbalances and shorten concept-to-shelf-hence Great.",
      "links": [
        {
          "url": "https://sparkco.ai/blog/nikes-advanced-demand-sensing-beyond-excel-forecasts",
          "note": ""
        },
        {
          "url": "https://d3.harvard.edu/platform-digit/submission/nike-just-do-it-with-data-science-and-demand-sensing/",
          "note": ""
        }
      ]
    },
    "ar-vr-training": {
      "investmentGrade": "Good",
      "consultantResponse": "With a huge global retail and operations workforce, AR/VR can help train store staff, DC operators, and even factory partners faster and more consistently-but it's a secondary lever versus planning and supply-chain AI.",
      "justification": "AR/VR is widely used in supply chains for training, picking assistance, and simulation, improving accuracy and reducing ramp-up time. For Nike, immersive training for store associates (merchandising, storytelling) and operations staff (DC processes, safety) could support better execution, but the direct effect on the specific KPIs (cycle time and excess inventory) is smaller than the chosen Great investments, so this stays in the Good bucket.",
      "links": [
        {
          "url": "https://www2.deloitte.com/us/en/insights/focus/technology-and-the-future-of-work/virtual-reality-in-corporate-training.html",
          "note": ""
        }
      ]
    }
  },
  "Caterpillar": {
    "genai-copilot": {
      "investmentGrade": "Good",
      "consultantResponse": "Engineering, service, finance, and product teams deal with complex documentation and analysis. GenAI copilots can speed troubleshooting guides, proposals, and internal reports, but they're an enabler-not the primary lever on customer uptime.",
      "justification": "Caterpillar is already using GenAI internally to summarize technical information and accelerate advisory workflows like condition monitoring reports for connected assets. This improves internal efficiency and decision speed, but compared to predictive services and autonomy its impact on direct uptime and service cost is more indirect, so we rate it Good.",
      "links": [
        {
          "url": "https://www.caterpillar.com/en/news/caterpillarNews/2024/future-of-ai-at-caterpillar.html",
          "note": ""
        }
      ]
    },
    "customer-service-ai": {
      "investmentGrade": "Good",
      "consultantResponse": "You support dealers and end-customers globally with complex equipment. AI assistants and analytics can help service teams answer questions faster and prioritize issues, but uptime still depends mostly on machine intelligence and field execution.",
      "justification": "Caterpillar is rolling out Cat AI Assistant as a conversational, AI-driven helper that taps Helios platform data to answer questions and recommend service and parts, both off-board and in cab. That clearly helps support and dealer productivity, yet the biggest step-change in uptime comes from embedded predictive maintenance and autonomy, so this is a strong Good.",
      "links": [
        {
          "url": "https://www.caterpillar.com/en/news/corporate-press-releases/h/ai-powered-future.html",
          "note": ""
        },
        {
          "url": "https://www.caterpillar.com/en/news/corporate-press-releases/h/cat-nvidia-collab.html",
          "note": ""
        }
      ]
    },
    "predictive-maintenance": {
      "investmentGrade": "Great",
      "consultantResponse": "This is core to your value prop: using data from millions of connected machines to see failures early, schedule service proactively, and keep iron working.",
      "justification": "Caterpillar has millions of connected assets and uses AI-driven condition monitoring and predictive maintenance to cut unplanned downtime by ~30% and maintenance cost by ~20% for customers. This directly drives higher uptime and lower cost per operating hour-the exact strategic objective-so it's clearly a Great investment.",
      "links": [
        {
          "url": "https://digitaldefynd.com/IQ/ways-caterpillar-using-ai/",
          "note": ""
        },
        {
          "url": "https://www.caterpillar.com/en/news/caterpillarNews/2024/future-of-ai-at-caterpillar.html",
          "note": ""
        }
      ]
    },
    "computer-vision-quality": {
      "investmentGrade": "Good",
      "consultantResponse": "Vision systems on your own production lines and potentially on customer sites can improve build quality and safety, which indirectly supports uptime, but it's not as central as predictive analytics or autonomy.",
      "justification": "Caterpillar uses sensors, digital twins, and analytics to optimize manufacturing and detect issues across its factories and supply chain, and industry practice shows AI vision cuts defects and improves quality for heavy equipment and parts. Better quality reduces field failures, but compared to predictive maintenance and autonomy it's a second-order lever, so Good.",
      "links": [
        {
          "url": "https://digitaldefynd.com/IQ/ways-caterpillar-using-ai/",
          "note": ""
        },
        {
          "url": "https://www.imec.org/ai-powered-quality-control-how-to-catch-defects-before-your-customers-do/",
          "note": ""
        }
      ]
    },
    "digital-twin": {
      "investmentGrade": "Great",
      "consultantResponse": "Digital twins of factories and even job sites let you design and simulate production, service, and deployment scenarios to get the right machines, configurations, and parts where they're needed-faster and more reliably.",
      "justification": "Caterpillar is building physically accurate digital twins of factories on NVIDIA Omniverse and OpenUSD to simulate and optimize layouts, forecasting, and scheduling before making physical changes. They are also piloting site-level digital twins to test construction scheduling and material needs. These twins support shorter lead times, better parts availability, and smoother deployment of autonomous fleets, all of which underpin higher customer uptime-hence Great.",
      "links": [
        {
          "url": "https://www.caterpillar.com/en/news/corporate-press-releases/h/cat-nvidia-collab.html",
          "note": ""
        },
        {
          "url": "https://techcrunch.com/2026/01/07/caterpillar-taps-nvidia-to-bring-ai-to-its-construction-equipment/",
          "note": ""
        }
      ]
    },
    "robotics-cell": {
      "investmentGrade": "Poor",
      "consultantResponse": "Robotic cells in your own plants help your cost structure, but your customers' uptime problem is mostly solved by smarter machines and services, not by adding more factory robots.",
      "justification": "Caterpillar is using advanced automation, robotics, and AI in manufacturing, but its primary strategic AI push is around autonomous mining/construction fleets and predictive services, not incremental robotics cells for internal production. For the customer-facing objective (uptime and service cost), this is relatively indirect, so we mark it Poor in this game context.",
      "links": [
        {
          "url": "https://klover.ai/caterpillar-ai-strategy-analysis-of-dominance-in-construction-mining-energy-rail/",
          "note": ""
        }
      ]
    },
    "aiops": {
      "investmentGrade": "Good",
      "consultantResponse": "As more of your value runs through digital platforms (Helios, VisionLink, MineStar, AI Factory), AIOps helps keep those services stable-but it's infrastructure, not the main story customers see.",
      "justification": "Caterpillar has invested heavily in digital platforms and cloud/AI infrastructure to support condition monitoring, VisionLink fleet management, and AI Factory-enabled manufacturing and supply-chain optimization. Using AIOps to monitor and remediate issues in these stacks is important to keep digital services reliable, but it acts behind the scenes, so Good.",
      "links": [
        {
          "url": "https://digitaldefynd.com/IQ/ways-caterpillar-using-ai/",
          "note": ""
        },
        {
          "url": "https://www.caterpillar.com/en/news/corporate-press-releases/h/cat-nvidia-collab.html",
          "note": ""
        }
      ]
    },
    "blockchain-traceability": {
      "investmentGrade": "Poor",
      "consultantResponse": "Your biggest differentiators are autonomy, analytics, and service. Traceability is interesting, but it's not where you create the most value today versus other options on the table.",
      "justification": "Public material on Caterpillar's digital strategy emphasizes AI, autonomy, digital twins, and predictive maintenance as core pillars of its data platform and AI roadmap, not blockchain-based provenance or settlement systems. While traceability could matter for some components or ESG reporting, it's far from the primary route to more uptime or lower service cost, so Poor for this exercise.",
      "links": [
        {
          "url": "https://digitaldefynd.com/IQ/ways-caterpillar-using-ai/",
          "note": "context"
        }
      ]
    },
    "ai-platform": {
      "investmentGrade": "Good",
      "consultantResponse": "You already treat connected equipment and Helios as an AI flywheel. Strengthening that platform is crucial, but in this game we're focusing your 'Great' bets where customers see the most direct, tangible impact.",
      "justification": "Caterpillar has over a million connected assets and a Helios unified data platform feeding AI across predictive maintenance, fleet optimization, autonomy, and manufacturing; an NVIDIA AI Factory underpins many of these workloads. In reality this platform is foundational, but for the classroom simulation we've reserved Great for the most visible, story-friendly customer outcomes, so we classify this as a high-importance Good.",
      "links": [
        {
          "url": "https://klover.ai/caterpillar-ai-strategy-analysis-of-dominance-in-construction-mining-energy-rail/",
          "note": ""
        },
        {
          "url": "https://www.caterpillar.com/en/news/corporate-press-releases/h/ai-powered-future.html",
          "note": ""
        }
      ]
    },
    "ar-vr-training": {
      "investmentGrade": "Great",
      "consultantResponse": "Your machines are complex and operate in hazardous environments. AR/VR and digital-twin-based training for operators and technicians can rapidly upskill people, improve safety, and reduce repair times-directly helping uptime and service cost.",
      "justification": "Caterpillar uses digital twins, VR, and related tools for virtual prototyping and to aid maintenance and operations training, improving development speed and enabling safer, more effective operator education. In an environment with skills gaps and remote locations (mines, large construction sites), immersive training and remote assist reduce errors and truck downtime, which strongly supports the strategic targets-making this a Great bet.",
      "links": [
        {
          "url": "https://www.cxotalk.com/episode/technology-and-innovation-strategy-with-the-cto-of-caterpillar",
          "note": ""
        },
        {
          "url": "https://www.caterpillar.com/en/news/corporate-press-releases/h/ai-powered-future.html",
          "note": ""
        }
      ]
    }
  }
};
