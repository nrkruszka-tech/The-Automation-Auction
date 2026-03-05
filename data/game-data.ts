import { COMPANIES, CompanyName, FitRating, Technology } from "@/lib/types";
import { COMPANY_RESEARCH } from "@/data/research-data";

export { COMPANIES };

export const TOTAL_BUDGET = 75;
export const CONSULTANT_TOKEN_LIMIT = 2;

export const TECHNOLOGIES: Technology[] = [
  {
    id: "genai-copilot",
    name: "GenAI Knowledge Worker Copilot",
    cost: 20,
    businessDescription:
      '"Smart helper" for office work that accelerates writing, research, and documentation.',
    businessDescriptionDetailed:
      '"Smart helper" for office work. It reads company documents and helps people write emails, reports, and presentations faster, or even draft code. It saves time and reduces busywork for knowledge workers.',
    technicalDescription:
      "Deploys large language models (LLMs) with retrieval-augmented generation (RAG) over enterprise content so employees can draft documents, summarize meetings, generate code, and answer questions inside tools like email, Office, and dev environments. Requires data connectors, guardrails, and identity/permission integration.",
    valueFocus: "accelerating knowledge-work productivity across teams"
  },
  {
    id: "customer-service-ai",
    name: "Customer Service AI & Analytics",
    cost: 15,
    businessDescription:
      "Uses AI to help call centers and support teams resolve customer issues faster.",
    businessDescriptionDetailed:
      "Uses AI to help call centers and support teams. Bots can answer simple questions, summarize calls, and suggest what to do next so agents solve problems faster and customers have a better experience.",
    technicalDescription:
      "Combines conversational AI (chatbots/voicebots), speech-to-text, and analytics models that classify intents, predict churn/NPS, and recommend next best actions. Integrates with CRM/contact center platforms and uses historical interaction data to continuously optimize.",
    valueFocus: "improving customer response speed and service consistency"
  },
  {
    id: "predictive-maintenance",
    name: "Predictive Maintenance & Asset Analytics",
    cost: 25,
    businessDescription:
      "Predicts equipment failures with sensor data so maintenance happens before breakdowns.",
    businessDescriptionDetailed:
      "Uses data from machines (like temperature, vibration, run time) to predict when they'll break. That lets companies fix equipment before it fails, reducing downtime and repair costs.",
    technicalDescription:
      "Ingests time-series sensor/SCADA/IoT data from critical equipment into a data platform; trains ML models (anomaly detection, survival analysis) to estimate remaining useful life and failure probability, feeding alerts and work orders into EAM/CMMS systems.",
    valueFocus: "preventing downtime and extending asset life"
  },
  {
    id: "computer-vision-quality",
    name: "Computer Vision Quality & Safety",
    cost: 20,
    businessDescription:
      "AI-powered cameras detect defects, safety issues, and operational risks in real time.",
    businessDescriptionDetailed:
      'Cameras plus AI that "watch" production lines, warehouses, or stores to spot defects, safety issues, or theft. It helps improve quality and reduce accidents without adding more people.',
    technicalDescription:
      "Uses cameras plus deep learning models (CNNs, vision transformers) to detect defects, classify objects, measure compliance (e.g., PPE), and track activity in real time. Often runs at the edge with GPUs; integrates with MES/WMS and alerting systems.",
    valueFocus: "raising quality assurance and operational safety"
  },
  {
    id: "digital-twin",
    name: "Operations / Factory Digital Twin",
    cost: 30,
    businessDescription:
      "A virtual replica of operations used to test scenarios before real-world rollout.",
    businessDescriptionDetailed:
      'A detailed virtual copy of a factory, supply chain, or network. Leaders can test "what if" scenarios (change a shift, add a line, reroute trucks) on the digital version first, then roll out the best idea in real life.',
    technicalDescription:
      "Builds a high-fidelity digital model of physical operations (plants, logistics, networks) using simulation engines, real-time data feeds, and scenario modeling. Allows experimentation with layouts, schedules, and policies before implementing them in the real world.",
    valueFocus: "optimizing complex operations before real-world rollout"
  },
  {
    id: "robotics-cell",
    name: "Robotics Automation Cell",
    cost: 35,
    businessDescription:
      "Robots automate repetitive and hazardous physical tasks in factories and warehouses.",
    businessDescriptionDetailed:
      "Robots that take over repetitive or dangerous physical tasks in factories or warehouses (like packing, lifting, or sorting). They increase throughput and consistency and can reduce workplace injuries.",
    technicalDescription:
      "Integrates industrial robots, end-effectors, PLCs, and vision systems, often designed and validated in simulation. Uses motion planning, safety systems, and sometimes AI-based perception for flexible tasks (e.g., picking, palletizing). Connects to MES/OT networks.",
    valueFocus: "automating repetitive physical workflows"
  },
  {
    id: "aiops",
    name: "AI-Driven IT Operations (AIOps)",
    cost: 15,
    businessDescription:
      "AI helps IT teams spot issues earlier and automate root-cause response workflows.",
    businessDescriptionDetailed:
      "AI that helps IT teams keep systems up and running. It spots issues early (before outages), finds root causes faster, and can automatically fix some problems, reducing downtime for apps and websites.",
    technicalDescription:
      "Aggregates logs, metrics, traces, and events across hybrid/multi-cloud environments into an observability platform; uses ML to detect anomalies, correlate incidents, and trigger automated runbooks for remediation. Integrates with ITSM and CI/CD tools.",
    valueFocus: "increasing reliability of digital systems and infrastructure"
  },
  {
    id: "blockchain-traceability",
    name: "Blockchain Supply Chain Traceability",
    cost: 20,
    businessDescription:
      "A tamper-resistant shared ledger tracking product origin and movement end to end.",
    businessDescriptionDetailed:
      "A shared, tamper-resistant record of where products came from and how they moved through the supply chain. It helps prove authenticity (e.g., ingredients, sustainability claims) and can simplify audits and recalls.",
    technicalDescription:
      "Implements a distributed ledger to record product and shipment events (origin, custody changes, certifications) with cryptographic integrity. Often combined with IoT tags/QR codes and smart contracts to automate compliance and provenance checks.",
    valueFocus: "improving end-to-end supply chain trust and traceability"
  },
  {
    id: "ai-platform",
    name: "AI Platform / Data & ML Foundation",
    cost: 30,
    businessDescription:
      "Core infrastructure that enables many AI initiatives across the enterprise.",
    businessDescriptionDetailed:
      'The "factory" that powers many AI projects. It pulls data into one place, cleans it, and gives teams the tools to build and run AI models safely and repeatedly, instead of doing one-off experiments.',
    technicalDescription:
      "Centralizes data (lake/lakehouse), feature stores, ML pipelines, and MLOps tooling to support multiple AI workloads. Provides standardized ingestion, transformation, model training, deployment, monitoring, and governance across business units.",
    valueFocus: "building enterprise-wide AI capability at scale"
  },
  {
    id: "ar-vr-training",
    name: "AR/VR Immersive Training & Remote Assist",
    cost: 15,
    businessDescription:
      "Immersive training and guided remote support for frontline workers.",
    businessDescriptionDetailed:
      "Headsets or phone-based tools that let workers practice tasks in a virtual environment or see step-by-step instructions overlaid on real equipment. It speeds up training and reduces errors in the field or plant.",
    technicalDescription:
      "Uses AR/VR headsets and 3D content tied to back-end systems to deliver guided procedures, simulations, and remote expert support. Often integrates with digital twins and IoT data for contextual overlays on real equipment.",
    valueFocus: "accelerating workforce training and field support"
  }
];

export const TECHNOLOGY_BY_ID = Object.fromEntries(
  TECHNOLOGIES.map((technology) => [technology.id, technology])
);

export const COMPANY_CONTEXT: Record<CompanyName, string> = {
  "Coca-Cola": "global beverage manufacturing, packaging, and distribution operations",
  "Goldman Sachs": "financial services, digital workflows, and high-trust client operations",
  "4 Hands Brewing": "craft beverage production with quality control and customer experience priorities",
  BlackRock: "asset management, research productivity, and secure digital operations",
  Apple: "consumer hardware production at scale plus premium digital ecosystems",
  Caterpillar: "heavy industrial equipment manufacturing and field-service operations",
  Nike: "global brand operations spanning manufacturing quality, logistics, and customer demand"
};

export const COMPANY_OBJECTIVES: Record<CompanyName, string> = {
  "Goldman Sachs":
    "Cut front-to-back deal and trade cycle time by 30% while maintaining or reducing operational and compliance errors through advanced analytics and workflow automation.",
  BlackRock:
    "Manage 25% more assets under management with the same operations cost base by using AI and automation to streamline research, trading, and reporting.",
  Apple:
    "Reduce end-to-end supply chain cost per device by 8-10% and halve the impact of major disruptions (stock-out days) via smarter planning, traceability, and automation.",
  "4 Hands Brewing":
    "Increase production output and on-time deliveries by 20% while reducing ingredient loss and scrap by 10% through better forecasting and shop-floor automation.",
  "Coca-Cola":
    "Lower cost-to-serve per case by 10% while improving forecast accuracy and on-shelf availability by 5-10 percentage points using AI across planning and distribution.",
  Nike:
    "Shorten concept-to-shelf product cycle time by 25% and cut excess/obsolete inventory by 20% through better demand sensing and agile supply chain execution.",
  Caterpillar:
    "Increase customer equipment uptime by 20% and reduce service cost per operating hour by 10% through predictive maintenance, autonomy, and connected-machine data."
};

export const FIT_MATRIX: Record<CompanyName, Record<string, FitRating>> =
  Object.fromEntries(
    Object.entries(COMPANY_RESEARCH).map(([companyName, researchByTechnology]) => {
      const ratings = Object.fromEntries(
        Object.entries(researchByTechnology).map(([technologyId, entry]) => [
          technologyId,
          entry.investmentGrade
        ])
      );
      return [companyName, ratings];
    })
  ) as Record<CompanyName, Record<string, FitRating>>;
