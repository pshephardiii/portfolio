export interface ProfessionalApplication {
  id: string;
  name: string;
  audience: string;
  description: string;
  contribution: string;
}

export interface RemyntEngineeringProject {
  id: string;
  category: string;
  title: string;
  problem: string;
  contribution: string;
  significance: string;
  technicalNotes: string[];
}

export const remyntWebsite = 'https://getremynt.com/';

// Drafted from Paul's supplied source brief. Metrics and unconfirmed release
// claims are intentionally excluded; the website is not yet published.
export const professionalApplications: ProfessionalApplication[] = [
  {
    id: 'partner-portal',
    name: 'Partner Portal',
    audience: 'Creditor & partner teams',
    description: 'Account visibility, payments, reporting and collaboration.',
    contribution:
      'I redesigned reporting, dashboards and navigation, added account search and detail views, and implemented configurable roles and permissions across the UI and API.',
  },
  {
    id: 'admin-portal',
    name: 'Admin Portal',
    audience: 'Internal operations',
    description: 'Account, partner, workflow and configuration management.',
    contribution:
      'I built administrative workflows for licensing, action items, invitations, feature requests and account closure, and exposed reusable QA scenarios through server commands.',
  },
  {
    id: 'customer-web-app',
    name: 'Customer Web App',
    audience: 'Customers',
    description: 'Debt repayment and payment-plan management.',
    contribution:
      'I enabled payment-method changes without recreating plans, deferred PayPal subscription activation until explicit consent, and built the closed-account experience and supporting backend flow.',
  },
  {
    id: 'marketing-website',
    name: 'Marketing Website',
    audience: 'Public-facing',
    description: 'The public, Contentful-driven introduction to Remynt.',
    contribution:
      'I configured Contentful components and implemented their code counterparts, built the cookie consent banner, and integrated Customer.io analytics initialization.',
  },
];

export const remyntFeaturedProjects: RemyntEngineeringProject[] = [
  {
    id: 'partner-modernization',
    category: 'Product experience & access control',
    title: 'A more useful partner workspace.',
    problem:
      'Partners needed clearer account information, more flexible reporting and better ways to collaborate with the internal team.',
    contribution:
      'I expanded an initial set of improvement requests into a broader portal redesign. I designed the reporting architecture and implemented its backend, built account and payment-history views, and connected partner feature requests to administrative review.',
    significance:
      'The work connected the partner experience, administrative workflows and backend behavior, with room to extend reporting through additional handlers.',
    technicalNotes: [
      'A common report runner handles predefined datasets. The early custom report builder supports aggregations and date ranges, with results rendered as tables or charts and accompanied by report summaries.',
      'I proactively identified the need for configurable access and chose a hybrid role/permission model. Roles provide defaults; individual permissions can add or remove privileges. Route and action permissions are enforced in both the API and UI, and AdminWeb manages the configuration.',
      'I also implemented the partner invitation flow using the Auth0 API, alongside creditor-contact editing and UI-triggered invitations. Partner data access is subject to security validation.',
    ],
  },
  {
    id: 'qa-automation',
    category: 'Self-initiated developer tooling',
    title: 'Make complex release scenarios repeatable.',
    problem:
      'Testing some releases meant manually editing database records, waiting for scheduled jobs and coordinating third-party events before the actual behavior could be checked.',
    contribution:
      'I identified the setup bottleneck and built reusable QA scenarios in the backend, available through the Admin Portal’s server-command system. Scenarios prepare their own data, exercise the relevant workflow and clean up test records.',
    significance:
      'This made difficult scenarios easier to reproduce and reduced the manual setup surrounding release testing.',
    technicalNotes: [
      'Scenario execution can invoke scheduled-job handlers directly, optionally bypass third-party calls and simulate webhook events where appropriate. This avoids waiting for external timing just to reach the state under test.',
      'The administrative entry point reuses the shared API’s application behavior. Scenario-specific data setup and cleanup are part of the workflow, rather than a separate set of manual database instructions.',
    ],
  },
  {
    id: 'state-licensing',
    category: 'Business rules & auditability',
    title: 'Turn state licensing into application behavior.',
    problem:
      'Changes to state-level licensing affect whether debt can be collected and which customer functionality should remain accessible.',
    contribution:
      'I independently designed the technical solution: license-number fields, collectibility derived from region settings, administrative viewing and editing, an audit trail, and customer-access updates when a region becomes non-collectible.',
    significance:
      'The implementation connected configuration changes to the customer experience while retaining a record of administrative changes.',
    technicalNotes: [
      'The region data model stores licensing information, while application behavior derives collectibility from the configured settings. Administrative changes are audited and flow through to affected customer access.',
      'Related work included region-specific disclosure rendering for Waypoint emails and PostGrid letters. I also implemented debt-validation notice reconciliation that checks Waypoint delivery status and sends a PostGrid fallback letter when needed.',
    ],
  },
];

export const remyntSupportingWork = [
  {
    title: 'Payment lifecycle & recovery',
    summary:
      'I extended payment-failure and cancellation handling across application data, PayPal and customer communications.',
    details: [
      'Failure handling includes thresholds, customer and Slack notifications, Customer.io updates, and scheduled-payment cancellation in both systems. A failed payment and a cancelled payment are handled as distinct states.',
      'I also implemented scheduled reminders and receipt delivery: successful payment updates create pending notifications, then a scheduled job sends receipts in batches using email or PostGrid letters according to preferences.',
    ],
  },
  {
    title: 'Debt imports & data modeling',
    summary:
      'I extended CSV import and reconciliation for creditor-supplied customer and debt records, including a reusable import-batch system.',
    details: [
      'Validation checks existing customers, duplicate debt accounts and address changes. Customer-identifying information is stored in Skyflow, while debt-related records are stored in PostgreSQL. Creditor-specific formats still require configuration.',
      'I independently designed a backwards-compatible expansion for multiple debts and co-borrowers, retaining the existing primary-customer field and adding optional co-borrower IDs. Hardship reporting and primary-debtor communications received separate handling.',
    ],
  },
  {
    title: 'Operational integrations',
    summary:
      'I connected marketing and operational tools to application workflows, with documentation that other teams could use.',
    details: [
      'For Customer.io voicemail campaigns, I built a webhook receiver that resolves a customer identifier and invokes DropCowboy. I wrote a Notion guide with screenshots and reusable JSON payload templates so marketing could configure campaigns independently.',
      'I built cross-application action items, including backend entities, administrative creation and update forms, and partner-facing updates. Account closure coordinates audited administrative initiation, data updates, subscription cancellation and communication preferences.',
    ],
  },
];
