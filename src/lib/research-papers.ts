import householdInfrastructure from "../../research/papers/household-as-infrastructure.md?raw";
import povertySystems from "../../research/papers/poverty-as-systems-failure.md?raw";
import emotionalInfrastructure from "../../research/papers/emotional-infrastructure.md?raw";
import fewNexus from "../../research/papers/few-nexus-household.md?raw";
import aiCoordination from "../../research/papers/ai-household-coordination.md?raw";
import intergenerationalEconomies from "../../research/papers/intergenerational-economies.md?raw";
import faithCommunityTrust from "../../research/papers/faith-community-trust.md?raw";
import measuringFlourishing from "../../research/papers/measuring-flourishing-africa.md?raw";
import kenyaCareEconomy from "../../research/evidence-briefs/kenya-household-care-economy.md?raw";
import povertyClimate from "../../research/evidence-briefs/poverty-and-climate-hazards-2025.md?raw";
import householdInfrastructureSourceMatrix from "../../research/literature-review/household-as-infrastructure-source-matrix.md?raw";
import householdPilotProtocol from "../../research/methods/household-infrastructure-pilot-protocol.md?raw";

export type ResearchKind = "Working paper" | "Evidence brief" | "Research resource";

export interface ResearchDocument {
  slug: string;
  title: string;
  subtitle: string;
  kind: ResearchKind;
  number: string;
  theme: string;
  summary: string;
  keywords: string[];
  content: string;
  version?: string;
  sourcePath?: string;
}

export const researchDocuments: ResearchDocument[] = [
  {
    slug: "household-as-infrastructure",
    title: "The Household as Infrastructure",
    subtitle: "A relational systems framework for research, public investment and human flourishing",
    kind: "Working paper",
    number: "01",
    theme: "Foundations",
    summary: "A systems lens for understanding the material resources, care, relationships, capabilities and external connections through which households sustain life and pursue opportunity.",
    keywords: ["household infrastructure", "social reproduction", "care", "capabilities", "development", "Kenya", "public investment"],
    content: householdInfrastructure,
    version: "0.2",
    sourcePath: "research/papers/household-as-infrastructure.md",
  },
  {
    slug: "poverty-as-systems-failure",
    title: "Poverty as Systems Failure",
    subtitle: "From isolated deprivation to interacting constraints on human capability",
    kind: "Working paper",
    number: "02",
    theme: "Development economics",
    summary: "A practical way to trace how infrastructure, services, labour markets, care, institutions and ecological conditions reinforce or interrupt deprivation.",
    keywords: ["poverty", "multidimensional", "systems", "capabilities", "social protection"],
    content: povertySystems,
  },
  {
    slug: "emotional-infrastructure",
    title: "Emotional Infrastructure",
    subtitle: "The relational conditions that sustain care, agency and belonging",
    kind: "Working paper",
    number: "03",
    theme: "Care and relationships",
    summary: "A proposed research concept for studying emotional safety, social connection, mutual support and the institutional conditions that enable belonging.",
    keywords: ["emotional wellbeing", "care", "belonging", "trust", "social infrastructure"],
    content: emotionalInfrastructure,
  },
  {
    slug: "few-nexus-household",
    title: "The Household Water–Energy–Food Nexus",
    subtitle: "Understanding resource interdependence from the household outward",
    kind: "Working paper",
    number: "04",
    theme: "Resource sovereignty",
    summary: "An adaptation of nexus thinking that connects water, energy, food, ecosystems, care and time use in everyday household life.",
    keywords: ["water", "energy", "food", "ecosystems", "climate resilience"],
    content: fewNexus,
  },
  {
    slug: "ai-household-coordination",
    title: "AI for Household Coordination",
    subtitle: "Designing assistive intelligence that strengthens agency rather than replacing it",
    kind: "Working paper",
    number: "05",
    theme: "Technology and agency",
    summary: "A rights-centred design agenda for AI tools that help people navigate services and coordinate voluntarily without building intrusive household profiles.",
    keywords: ["AI", "data sovereignty", "human agency", "digital public infrastructure", "privacy"],
    content: aiCoordination,
  },
  {
    slug: "intergenerational-economies",
    title: "Intergenerational Household Economies",
    subtitle: "How capabilities, assets and institutions shape opportunity across generations",
    kind: "Working paper",
    number: "06",
    theme: "Economic resilience",
    summary: "A framework for studying how education, health, care, assets, livelihoods and institutions shape opportunity between generations.",
    keywords: ["intergenerational mobility", "assets", "education", "care economy", "livelihoods"],
    content: intergenerationalEconomies,
  },
  {
    slug: "faith-community-trust",
    title: "Faith, Community and Trust",
    subtitle: "Understanding faith institutions as part of local development ecosystems",
    kind: "Working paper",
    number: "07",
    theme: "Collective capacity",
    summary: "A pluralistic approach to examining faith communities as possible partners in local support networks, with attention to inclusion and accountability.",
    keywords: ["faith communities", "trust", "social capital", "community development", "governance"],
    content: faithCommunityTrust,
  },
  {
    slug: "measuring-flourishing-africa",
    title: "Measuring Flourishing in Africa",
    subtitle: "A participatory, multidimensional and context-sensitive research agenda",
    kind: "Working paper",
    number: "08",
    theme: "Measurement and learning",
    summary: "A proposed measurement architecture that begins with a transparent dashboard and requires public justification and validation before any composite index.",
    keywords: ["human flourishing", "measurement", "Africa", "capabilities", "participatory research"],
    content: measuringFlourishing,
  },
  {
    slug: "kenya-household-care-economy",
    title: "Kenya's Household Care Economy",
    subtitle: "What the national care-needs assessment contributes to household-centred development",
    kind: "Evidence brief",
    number: "01",
    theme: "Kenya · Care economy",
    summary: "A focused reading of Kenya's National Care Needs Assessment and its implications for time use, care infrastructure, investment and county-level practice.",
    keywords: ["Kenya", "care economy", "time use", "UN Women", "5R framework"],
    content: kenyaCareEconomy,
  },
  {
    slug: "poverty-and-climate-hazards-2025",
    title: "Multidimensional Poverty and Climate Hazards",
    subtitle: "Reading the 2025 Global Multidimensional Poverty Index carefully",
    kind: "Evidence brief",
    number: "02",
    theme: "Global evidence · Climate",
    summary: "A careful interpretation of the 2025 Global MPI findings on overlapping poverty and climate-hazard exposure, including what subnational statistics can and cannot tell us.",
    keywords: ["multidimensional poverty", "climate hazards", "UNDP", "MPI", "resilience"],
    content: povertyClimate,
  },
  {
    slug: "household-infrastructure-source-matrix",
    title: "Household as Infrastructure: Source Matrix",
    subtitle: "A traceable map of concepts, evidence contributions and research limits",
    kind: "Research resource",
    number: "01",
    theme: "Literature review",
    summary: "A curated source matrix separating conceptual scholarship, global care-economy evidence and Kenya’s official time-use and household satellite-account statistics.",
    keywords: ["literature review", "evidence matrix", "infrastructure", "KNBS", "care economy", "social reproduction"],
    content: householdInfrastructureSourceMatrix,
    version: "0.1",
    sourcePath: "research/literature-review/household-as-infrastructure-source-matrix.md",
  },
  {
    slug: "household-infrastructure-pilot-protocol",
    title: "Household Infrastructure: Pilot Protocol Blueprint",
    subtitle: "A participatory mixed-methods design for testing the framework",
    kind: "Research resource",
    number: "02",
    theme: "Research methods",
    summary: "A proposed field-study blueprint covering research questions, site selection, instrument design, ethics, data governance, analysis and decision gates.",
    keywords: ["research protocol", "mixed methods", "fieldwork", "ethics", "community research", "data governance"],
    content: householdPilotProtocol,
    version: "0.1",
    sourcePath: "research/methods/household-infrastructure-pilot-protocol.md",
  },
];

export const workingPapers = researchDocuments.filter((document) => document.kind === "Working paper");
export const evidenceBriefs = researchDocuments.filter((document) => document.kind === "Evidence brief");
export const researchResources = researchDocuments.filter((document) => document.kind === "Research resource");
