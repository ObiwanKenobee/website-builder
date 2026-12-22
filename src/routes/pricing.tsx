import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  HandHeart,
  Layers3,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import "../pricing.css";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing & Economic Model — Regenerative Home Platform" },
      {
        name: "description",
        content:
          "How the Regenerative Home Platform keeps core knowledge open and funds responsible research, community access and institutional implementation.",
      },
      {
        property: "og:title",
        content: "Pricing & Economic Model — Regenerative Home Platform",
      },
      {
        property: "og:description",
        content:
          "Open knowledge. Funded implementation. A transparent public-interest model for household and community flourishing.",
      },
    ],
  }),
  component: PricingPage,
});

const engagementModels = [
  {
    number: "01",
    icon: BookOpen,
    label: "OPEN KNOWLEDGE",
    title: "Public research & tools",
    price: "Open access · No charge",
    description:
      "The shared foundation remains accessible. People can read, study, adapt and build on the research and software under their published licences.",
    includes: [
      "Research papers and evidence briefs",
      "RHFF frameworks, methods and learning resources",
      "Open-source software and reusable components",
    ],
    status: "Available now",
    statusTone: "open",
  },
  {
    number: "02",
    icon: HandHeart,
    label: "COMMUNITY ACCESS",
    title: "Community learning & participation",
    price: "Sponsored · Not billed to households",
    description:
      "Community participation is resourced through grants, public programmes or institutional sponsors—not paid for by households whose lives are being studied or supported.",
    includes: [
      "Facilitation and locally adapted learning",
      "Translation, accessibility and participant support",
      "Community review and return of findings",
    ],
    status: "Partner-funded",
    statusTone: "sponsored",
  },
  {
    number: "03",
    icon: Sprout,
    label: "RESEARCH PARTNERSHIPS",
    title: "Research, measurement & evaluation",
    price: "Scoped budget · Agreed deliverables",
    description:
      "Universities, funders and public-interest institutions can resource defined research work, with methods, limitations and responsibilities agreed before delivery.",
    includes: [
      "Evidence reviews and research design",
      "Indicator adaptation and methods support",
      "Evaluation planning, learning and reporting",
    ],
    status: "Scoped collaboration",
    statusTone: "scoped",
  },
  {
    number: "04",
    icon: Building2,
    label: "INSTITUTIONAL DELIVERY",
    title: "Programme & implementation support",
    price: "Fixed-scope proposal",
    description:
      "Institutions can commission bounded work to translate evidence into practice. Each proposal must identify the delivery team, partners, safeguards and measurable outputs.",
    includes: [
      "Service and systems mapping",
      "Programme design and capacity building",
      "Facilitation, implementation planning and learning",
    ],
    status: "Scoped collaboration",
    statusTone: "scoped",
  },
  {
    number: "05",
    icon: Layers3,
    label: "DIGITAL INFRASTRUCTURE",
    title: "Hosted services & institutional support",
    price: "Not offered as a subscription yet",
    description:
      "Managed hosting, secure multi-organisation workspaces, integrations and service support may become recurring services after the technical and governance readiness gates are met.",
    includes: [
      "Secure hosting, backups and maintenance",
      "Role-based access and institutional workflows",
      "Support commitments and service-level terms",
    ],
    status: "Future offering",
    statusTone: "future",
  },
];

const budgetComponents = [
  {
    title: "People & delivery",
    description:
      "Research, facilitation, engineering, project management and specialist time required for the agreed scope.",
  },
  {
    title: "Community participation",
    description:
      "Fair compensation, accessible venues, childcare where appropriate, translation, transport and community feedback.",
  },
  {
    title: "Field operations",
    description:
      "Travel, local logistics, materials, connectivity and any approved fieldwork costs.",
  },
  {
    title: "Ethics & data stewardship",
    description:
      "Independent review, safeguarding, permissions, privacy controls, secure handling and responsible data management.",
  },
  {
    title: "Technology & maintenance",
    description:
      "Hosting, integration, software maintenance, security work and support where these are part of the agreed service.",
  },
  {
    title: "Learning & accountability",
    description:
      "Monitoring, evaluation, reporting, accessible return of findings and documented lessons for future work.",
  },
];

function PricingPage() {
  return (
    <main className="pricing-page">
      <header className="site-header pricing-header">
        <div className="container site-header__inner">
          <Link className="brand" to="/" aria-label="Regenerative Home Platform home">
            <span className="brand__mark">
              <Sprout size={19} strokeWidth={1.8} />
              <span />
            </span>
            <span className="brand__name">
              <strong>Regenerative Home</strong>
              <small>PLATFORM</small>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Main navigation">
            <Link to="/">Home</Link>
            <Link to="/research/">Research library</Link>
            <a href="#model">Economic model</a>
          </nav>

          <a
            className="button button--small button--gold"
            href="mailto:secretariat@regenerativehome.org?subject=RHP%20partnership%20enquiry"
          >
            Discuss a partnership <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <section className="pricing-hero">
        <div className="pricing-hero__texture" aria-hidden="true" />
        <div className="container pricing-hero__content">
          <Link className="pricing-backlink" to="/">
            <ArrowLeft size={14} /> Back to the platform
          </Link>
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" />
            PRICING · PARTNERSHIPS · PUBLIC VALUE
          </span>
          <h1>
            Open knowledge.
            <br />
            <em>Funded implementation.</em>
          </h1>
          <p className="pricing-hero__lead">
            The knowledge commons stays open. Institutions and funders resource the
            specialised work of adapting evidence, supporting communities and putting
            responsible programmes into practice.
          </p>
          <div className="pricing-commitments" aria-label="Our economic commitments">
            <span><ShieldCheck size={16} /> No household participation fees</span>
            <span><ShieldCheck size={16} /> No sale of personal data</span>
            <span><ShieldCheck size={16} /> No subscription for prototype software</span>
          </div>
          <div className="pricing-hero__foot">
            <span>A PUBLIC-INTEREST KNOWLEDGE COMMONS</span>
            <span>BUILT FOR AFRICA · OPEN TO THE WORLD</span>
          </div>
        </div>
      </section>

      <section className="pricing-intro section">
        <div className="container pricing-intro__grid">
          <div>
            <span className="eyebrow eyebrow--dark">A DIFFERENT KIND OF PRICING PAGE</span>
            <h2>
              Pay for the work.
              <br />
              <em>Not for people's vulnerability.</em>
            </h2>
          </div>
          <div className="pricing-intro__copy">
            <p>
              RHP combines open research and open-source software with carefully scoped
              institutional work. We do not charge households to participate, sell access
              to their data or place the core framework behind a paywall.
            </p>
            <p>
              The current workspaces are local-first prototypes, not a hosted multi-user
              service. We therefore do not publish SaaS subscription tiers or pretend that
              production capabilities are already available.
            </p>
            <p className="pricing-intro__note">
              Current pricing status: institutional work is exploratory and must be scoped
              against a named delivery lead, accountable contracting arrangement, partner
              capacity and the approvals that apply.
            </p>
          </div>
        </div>
      </section>

      <section className="pricing-model-section section" id="model">
        <div className="container">
          <div className="pricing-section-heading">
            <span className="eyebrow eyebrow--dark">FIVE FUNDING PATHWAYS</span>
            <h2>One mission. <em>Different ways to resource it.</em></h2>
            <p>
              These are engagement pathways, not five subscription plans. Each has a
              different payer, purpose and readiness requirement.
            </p>
          </div>

          <div className="pricing-model-grid">
            {engagementModels.map((model) => {
              const Icon = model.icon;
              return (
                <article className="pricing-model-card" key={model.number}>
                  <div className="pricing-model-card__top">
                    <span className="pricing-model-card__number">{model.number}</span>
                    <span className="pricing-model-card__icon"><Icon size={20} /></span>
                  </div>
                  <span className="pricing-model-card__label">{model.label}</span>
                  <h3>{model.title}</h3>
                  <p className="pricing-model-card__price">{model.price}</p>
                  <p className="pricing-model-card__description">{model.description}</p>
                  <ul>
                    {model.includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <span className={`pricing-status pricing-status--${model.statusTone}`}>
                    {model.status}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pricing-principles section">
        <div className="container pricing-principles__layout">
          <div className="pricing-principles__intro">
            <span className="eyebrow eyebrow--light">THE ECONOMIC DESIGN</span>
            <h2>
              A model that protects
              <em> public value.</em>
            </h2>
            <p>
              Open access and financial sustainability are not opposites. The distinction
              is between knowledge that should circulate and the skilled, accountable work
              required to apply it well.
            </p>
          </div>
          <div className="pricing-principles__list">
            <article>
              <span>01</span>
              <div>
                <h3>Keep the commons open</h3>
                <p>
                  Research and knowledge materials remain available under their stated
                  licences; software remains reusable under Apache 2.0.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Fund participation properly</h3>
                <p>
                  Community time, accessibility, translation, safeguarding and return of
                  findings belong in the budget—not as invisible or unpaid labour.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Charge institutions for delivery</h3>
                <p>
                  Fees relate to expertise, implementation, training, integration,
                  maintenance and agreed outputs—not ownership of household information.
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h3>Make the money traceable</h3>
                <p>
                  Proposals distinguish restricted grant funds, contracted work,
                  pass-through expenses, shared overhead and any approved surplus.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="pricing-budget-section section">
        <div className="container">
          <div className="pricing-section-heading">
            <span className="eyebrow eyebrow--dark">HOW A REAL QUOTE IS BUILT</span>
            <h2>Transparent costs. <em>Agreed scope.</em></h2>
            <p>
              We will not invent a standard fee before delivery costs, capacity and
              responsibilities are known. A proposal should show the work behind the number.
            </p>
          </div>
          <div className="pricing-budget-grid">
            {budgetComponents.map((item, index) => (
              <article className="pricing-budget-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="pricing-budget-formula">
            <span>PRICING PRINCIPLE</span>
            <p>
              <strong>Engagement budget</strong> = delivery time + participation + field
              operations + safeguards + technology + learning + allocated overhead +
              justified contingency.
            </p>
            <small>
              Any margin, surplus or cross-subsidy must be disclosed and governed by an
              accountable contracting arrangement.
            </small>
          </div>
        </div>
      </section>

      <section className="pricing-readiness-section section">
        <div className="container pricing-readiness__grid">
          <div>
            <span className="eyebrow eyebrow--dark">WHY THERE ARE NO SOFTWARE TIERS YET</span>
            <h2>
              Readiness before
              <em> recurring fees.</em>
            </h2>
          </div>
          <div>
            <p>
              The current workspaces run locally in the browser. They do not yet provide
              hosted accounts, persistent institutional records, cross-device
              synchronisation, production support or a managed multi-tenant environment.
            </p>
            <p>
              Recurring institutional pricing should only follow demonstrated readiness:
              secure identity and access controls, tenant isolation, backups and recovery,
              documented data governance, support capacity, service terms and a tested
              operating-cost model.
            </p>
            <div className="pricing-readiness__gate">
              <ShieldCheck size={19} />
              <span>
                We will publish subscription plans when there is a service that can
                reliably and responsibly fulfil them.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="pricing-cta-section">
        <div className="container pricing-cta__inner">
          <div>
            <span className="eyebrow eyebrow--light">BUILD WITH US</span>
            <h2>Resource the work that <em>makes flourishing possible.</em></h2>
            <p>
              We welcome conversations with research institutions, public agencies,
              community organisations and funders interested in a clearly bounded,
              accountable collaboration.
            </p>
          </div>
          <div className="pricing-cta__actions">
            <a
              className="button button--gold"
              href="mailto:secretariat@regenerativehome.org?subject=RHP%20partnership%20enquiry"
            >
              Discuss a partnership <ArrowRight size={16} />
            </a>
            <Link className="button button--outline-light" to="/research/">
              Explore the research <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="site-footer pricing-footer">
        <div className="container site-footer__top">
          <Link className="brand brand--footer" to="/">
            <span className="brand__mark"><Sprout size={19} strokeWidth={1.8} /><span /></span>
            <span className="brand__name"><strong>Regenerative Home</strong><small>PLATFORM</small></span>
          </Link>
          <p>Open knowledge. Accountable partnerships. Shared flourishing.</p>
          <Link className="footer-link" to="/">
            Return to the platform <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="container site-footer__bottom">
          <span>© 2026 · REGENERATIVE HOME PLATFORM</span>
          <span>PUBLIC VALUE · COMMUNITY AGENCY · RESPONSIBLE DELIVERY</span>
        </div>
      </footer>
    </main>
  );
}
