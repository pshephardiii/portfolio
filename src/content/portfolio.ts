export interface ProfessionalApplication {
  name: string;
  audience: string;
  description: string;
}

export const profile = {
  name: 'Paul Shephard',
  role: 'Software Engineer',
  github: 'https://github.com/pshephardiii',
  logicLabSource: 'https://github.com/pshephardiii/logiclab',
};

// Replace these neutral product summaries with Paul's reviewed contributions.
// Do not add private screenshots, metrics or links without approved source material.
export const professionalApplications: ProfessionalApplication[] = [
  {
    name: 'Marketing Website',
    audience: 'Public-facing',
    description: 'The public introduction to Remynt and its product.',
  },
  {
    name: 'Customer Web App',
    audience: 'Customer-facing',
    description: 'The customer experience within the Remynt platform.',
  },
  {
    name: 'Admin Portal',
    audience: 'Internal tools',
    description: 'The administrative side of the Remynt ecosystem.',
  },
  {
    name: 'Partner Portal',
    audience: 'Partner-facing',
    description: 'A dedicated application for Remynt partners.',
  },
];

export const logicLabCapabilities = [
  {
    title: 'Truth tables',
    description:
      'Build propositional formulas, complete tables and check answers.',
  },
  {
    title: 'Logical derivations',
    description:
      'Construct Fitch and dependency proofs with deterministic rule checking.',
  },
  {
    title: 'Truth trees',
    description:
      'Build semantic tableaux and assess whether an argument is valid.',
  },
];
