const scenarios = {
  flood: {
    name: "Flood Scenario",
    base: 180,
    impact: "Flood impact zones updated."
  },

  heat: {
    name: "Extreme Heat",
    base: 95,
    impact: "Heat-risk areas updated."
  },

  storm: {
    name: "Severe Storm",
    base: 140,
    impact: "Storm impact zones updated."
  }
};

export function simulate(scenario, severity) {
  const selected = scenarios[scenario] || scenarios.flood;
  const level = Number(severity);

  return {
    name: selected.name,
    affected: Math.round(
      selected.base * level * (0.85 + Math.random() * 0.3)
    ),
    level: level,
    summary: selected.impact,
    resources: Math.max(25, 120 - level * 18)
  };
}
