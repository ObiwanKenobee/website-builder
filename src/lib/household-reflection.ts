export const reflectionDomains = [
  {
    id: "material",
    title: "Material foundations",
    description: "Safe water, nutritious food, reliable energy, secure housing and sanitation.",
    prompt: "Which essential resource feels least secure, and who should help define a practical first step?",
  },
  {
    id: "care",
    title: "Care and time justice",
    description: "The time, support and recognition needed to care for children, elders and one another.",
    prompt: "Whose time is most stretched, and what could make care more fairly shared?",
  },
  {
    id: "relationships",
    title: "Relational wellbeing",
    description: "Emotional safety, belonging, trust, support and ways to resolve conflict.",
    prompt: "What would make it easier for people in this household to feel heard and supported?",
  },
  {
    id: "resilience",
    title: "Economic resilience",
    description: "Savings, assets, secure livelihoods, learning and choices across generations.",
    prompt: "What shock could most disrupt this household, and what capability would increase its room to respond?",
  },
  {
    id: "collective",
    title: "Collective capacity",
    description: "Mutual aid, community participation, shared stewardship and social trust.",
    prompt: "Which neighbours, groups or institutions could become genuine partners rather than distant providers?",
  },
  {
    id: "digital",
    title: "Digital agency",
    description: "Useful technology, informed choices, data rights and the power to question automated decisions.",
    prompt: "Where could technology return time or agency—and what information should remain under household control?",
  },
] as const;

export type ReflectionDomain = (typeof reflectionDomains)[number];
export type ReflectionDomainId = ReflectionDomain["id"];
export type ReflectionStatus = "supported" | "growing" | "strained";
export type ReflectionSelections = Partial<Record<ReflectionDomainId, ReflectionStatus>>;

export function summarizeReflection(selections: ReflectionSelections) {
  const explored = reflectionDomains.filter((domain) => selections[domain.id] !== undefined);

  return {
    total: reflectionDomains.length,
    explored: explored.length,
    supported: explored.filter((domain) => selections[domain.id] === "supported"),
    growing: explored.filter((domain) => selections[domain.id] === "growing"),
    strained: explored.filter((domain) => selections[domain.id] === "strained"),
  };
}
