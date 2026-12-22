import {
  ArrowRight,
  ArrowUpRight,
  HandHeart,
  HeartHandshake,
  House,
  Laptop,
  Leaf,
  Sprout,
  UsersRound,
  Droplets,
  type LucideIcon,
} from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { HouseholdReflection } from "@/components/household-reflection";
import { HouseholdWorkspace } from "@/components/household-workspace";
import { CommunityDecisionStudio } from "@/components/community-decision-studio";
import { RhffMeasurementEngine } from "@/components/rhff-measurement-engine";
import {
  reflectionDomains,
  type ReflectionDomainId,
} from "@/lib/household-reflection";

const domainIcons: Record<ReflectionDomainId, LucideIcon> = {
  material: Droplets,
  care: HandHeart,
  relationships: HeartHandshake,
  resilience: Sprout,
  collective: UsersRound,
  digital: Laptop,
};

const systemNodes = [
  { label: "CARE", detail: "time & support", icon: HandHeart, position: "north" },
  { label: "WATER", detail: "resource security", icon: Droplets, position: "east" },
  { label: "AGENCY", detail: "digital rights", icon: Laptop, position: "south-east" },
  { label: "LIVELIHOODS", detail: "resilience", icon: Sprout, position: "south" },
  { label: "COMMUNITY", detail: "shared trust", icon: UsersRound, position: "west" },
  { label: "BELONGING", detail: "relationships", icon: HeartHandshake, position: "north-west" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Regenerative Home Platform — Flourishing begins at home" },
      {
        name: "description",
        content:
          "A research, policy and practice platform strengthening households as the foundations of human flourishing.",
      },
      { property: "og:title", content: "Regenerative Home Platform" },
      {
        property: "og:description",
        content:
          "Reimagining the household as foundational infrastructure for care, resource sovereignty and human flourishing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand" href="#top" aria-label="Regenerative Home Platform home">
            <span className="brand__mark"><House size={19} strokeWidth={1.8} /><span /></span>
            <span className="brand__name">
              <strong>Regenerative Home</strong>
              <small>PLATFORM</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Main navigation">
            <a href="#framework">Framework</a>
            <a href="#approach">Approach</a>
            <a href="#workspace">Workspace</a>
            <a href="#community-studio">Community</a>
            <a href="#reflection">Reflection</a>
            <a href="#measurement-engine">Measurement engine</a>
            <a href="/measurement">Data studio</a>
            <a href="/collection">Data entry</a>
            <a href="/measurement">Data Studio</a>
            <a href="/research">Research library</a>
            <Link to="/pricing">Pricing</Link>
          </nav>

          <Link className="button button--small button--outline-light" to="/research/">
            Explore research <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero__texture" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" />
              RESEARCH · POLICY · PRACTICE
            </div>
            <h1>Flourishing is built <em>at home.</em></h1>
            <p className="hero__lead">
              Every household is a living system—where care, resources, relationships and
              opportunity meet. We work to make that system visible, supported and regenerative.
            </p>
            <div className="hero__actions">
              <Link className="button button--gold" to="/research/">
                Explore the research <ArrowRight size={17} />
              </Link>
              <a className="button button--text-light" href="#reflection">
                Begin a reflection <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero__principles">
              <span><Leaf size={15} /> Household agency first</span>
              <span><House size={15} /> Systems, not silos</span>
              <span><HeartHandshake size={15} /> Community-led learning</span>
            </div>
          </div>

          <div className="hero__visual">
            <div className="systems-card">
              <div className="systems-card__topline">
                <span>THE HOUSEHOLD, RESEEN</span>
                <span><i /> ONE CONNECTED SYSTEM</span>
              </div>
              <div className="household-map" role="img" aria-label="A connected household system linking care, water, agency, livelihoods, community and belonging">
                <div className="household-map__ring household-map__ring--outer" />
                <div className="household-map__ring household-map__ring--inner" />
                <div className="household-map__lines" />
                <div className="household-map__core">
                  <span>THE FOUNDATION</span>
                  <House size={31} strokeWidth={1.25} />
                  <strong>HOUSEHOLD</strong>
                  <small>human flourishing</small>
                </div>
                {systemNodes.map((node) => {
                  const Icon = node.icon;
                  return (
                    <div className={`system-node system-node--${node.position}`} key={node.label}>
                      <span className="system-node__icon"><Icon size={17} strokeWidth={1.6} /></span>
                      <span className="system-node__label">{node.label}</span>
                      <span className="system-node__detail">{node.detail}</span>
                    </div>
                  );
                })}
              </div>
              <div className="systems-card__footer">
                <span>01 — MATERIAL</span>
                <span>02 — RELATIONAL</span>
                <span>03 — COLLECTIVE</span>
              </div>
            </div>
            <div className="hero__caption">
              <span className="hero__caption-mark"><Sprout size={17} /></span>
              <p>When the household is strengthened, the whole system has more room to flourish.</p>
            </div>
          </div>
        </div>
        <div className="hero__bottom container">
          <span>AN INTERDISCIPLINARY PLATFORM FOR HUMAN FLOURISHING</span>
          <span className="hero__bottom-line" />
          <span>BUILT FOR AFRICA · OPEN TO THE WORLD</span>
        </div>
      </section>

      <section className="manifesto section">
        <div className="container manifesto__grid">
          <div className="manifesto__label">
            <span className="eyebrow eyebrow--dark">THE CENTRAL IDEA</span>
            <span className="manifesto__number">01 / 03</span>
          </div>
          <div className="manifesto__content">
            <h2>The household is not a private residual. <em>It is the infrastructure on which everything depends.</em></h2>
            <p>
              Public policy often sees a household as a unit to count or a destination for
              services. We look inside the system: the care that sustains life, the resources
              that make dignity possible, and the relationships that turn individual effort
              into collective resilience.
            </p>
          </div>
        </div>
        <div className="container manifesto__signals">
          <div><span>01</span><strong>Make visible</strong><p>Recognise the work and resources that keep households going.</p></div>
          <div><span>02</span><strong>Connect the system</strong><p>See how care, livelihoods, ecology and technology shape one another.</p></div>
          <div><span>03</span><strong>Strengthen agency</strong><p>Put households and communities inside the decisions that affect them.</p></div>
        </div>
      </section>

      <section className="framework-section section" id="framework">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <span className="eyebrow eyebrow--dark">THE REGENERATIVE HOUSEHOLD FLOURISHING FRAMEWORK</span>
              <h2>Six dimensions.<br /><em>One connected life.</em></h2>
            </div>
            <p>
              Flourishing cannot be reduced to income or a single service. The framework
              brings six interdependent dimensions into view—so action can respond to the
              whole reality of household life.
            </p>
          </div>

          <div className="framework-grid">
            {reflectionDomains.map((domain, index) => {
              const Icon = domainIcons[domain.id];
              return (
                <article className="framework-card" key={domain.id}>
                  <div className="framework-card__top">
                    <span className="framework-card__index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="framework-card__icon"><Icon size={21} strokeWidth={1.6} /></span>
                  </div>
                  <h3>{domain.title}</h3>
                  <p>{domain.description}</p>
                  <a href="#reflection" aria-label={`Reflect on ${domain.title}`}>
                    Explore this dimension <ArrowUpRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>
          <p className="framework-note">
            The framework is a developing research and practice model. Indicators and
            measurement methods require participatory adaptation and validation in context.
          </p>
        </div>
      </section>

      <section className="approach-section section" id="approach">
        <div className="container approach__grid">
          <div className="approach__intro">
            <span className="eyebrow eyebrow--dark">FROM KNOWLEDGE TO PRACTICE</span>
            <h2>Better outcomes begin with <em>better ways of seeing.</em></h2>
            <p>
              We bring evidence, lived experience and practical experimentation into one
              learning cycle. Not an imported blueprint: a process shaped with the people
              who understand the place.
            </p>
            <a className="text-link" href="#participate">
              Help shape the work <ArrowRight size={16} />
            </a>
          </div>
          <div className="approach-steps">
            <article>
              <span className="approach-step__number">01</span>
              <div><h3>Listen & observe</h3><p>Understand lived realities, constraints, assets and aspirations before defining the problem.</p></div>
            </article>
            <article>
              <span className="approach-step__number">02</span>
              <div><h3>Co-design priorities</h3><p>Let households and communities shape the questions, safeguards and measures that matter.</p></div>
            </article>
            <article>
              <span className="approach-step__number">03</span>
              <div><h3>Test & learn</h3><p>Run grounded pilots, examine outcomes and make uncertainty visible.</p></div>
            </article>
            <article>
              <span className="approach-step__number">04</span>
              <div><h3>Share what works</h3><p>Translate credible learning into tools, policy and capabilities that others can adapt.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="reflection-section section" id="reflection">
        <div className="container">
          <div className="section-heading section-heading--reflection">
            <span className="eyebrow eyebrow--dark">A TOOL FOR SHARED UNDERSTANDING</span>
            <h2>Start with a more <em>human question.</em></h2>
            <p>
              What is supporting this household? What is under strain? What could change if
              the right people worked on it together?
            </p>
          </div>
          <HouseholdReflection />
        </div>
      </section>

      <section className="rhff-engine-section section" id="measurement-engine">
        <div className="container">
          <div className="section-heading section-heading--reflection">
            <span className="eyebrow eyebrow--dark">THE RHFF MEASUREMENT ENGINE · VERSION 0.2</span>
            <h2>Make evidence <em>usable.</em></h2>
            <p>
              Select a focused set of indicators, record the evidence behind them and learn
              across time—without turning people into a score. The engine keeps six measurement
              domains distinct from the eight research domains and the cross-cutting evidence layers.
            </p>
          </div>
          <RhffMeasurementEngine />
        </div>
      </section>

      <section className="workspace-section section" id="workspace">
        <div className="container">
          <div className="workspace-section__heading">
            <span className="eyebrow eyebrow--dark">THE FIRST FIELDWORK PRODUCT</span>
            <h2>Understand the household.<br /><em>Act with it, not around it.</em></h2>
            <p>
              A practical workspace for mapping strengths, naming constraints, expressing
              aspirations and agreeing on evidence-informed next steps. It is a working
              prototype, designed for conversation and learning.
            </p>
          </div>
          <HouseholdWorkspace />
        </div>
      </section>


      <section className="community-section section" id="community-studio">
        <div className="container">
          <div className="community-section__heading">
            <span className="eyebrow eyebrow--dark">THE SECOND FIELDWORK PRODUCT</span>
            <h2>From household insight to <em>community agency.</em></h2>
            <p>
              A facilitation studio for naming shared priorities, recognising existing
              capabilities, comparing possible responses and recording accountable decisions.
              Every theme begins with community voice; every decision keeps its uncertainty visible.
            </p>
          </div>
          <CommunityDecisionStudio />
        </div>
      </section>

      <section className="participate-section section" id="participate">
        <div className="container participate__inner">
          <div className="participate__copy">
            <span className="eyebrow eyebrow--light">AN INVITATION TO BUILD TOGETHER</span>
            <h2>Strong households.<br /><em>Regenerative communities.</em></h2>
            <p>
              This work needs researchers, practitioners, policymakers, technologists and
              community leaders—and, always, the knowledge of households themselves.
            </p>
            <a
              className="button button--gold"
              href="https://github.com/ObiwanKenobee/website-builder"
              target="_blank"
              rel="noreferrer"
            >
              Explore the open project <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="participate__seal" aria-hidden="true">
            <span className="participate__seal-ring" />
            <span className="participate__seal-center"><Leaf size={39} strokeWidth={1.2} /></span>
            <span className="participate__seal-word participate__seal-word--top">CARE</span>
            <span className="participate__seal-word participate__seal-word--right">AGENCY</span>
            <span className="participate__seal-word participate__seal-word--bottom">DIGNITY</span>
            <span className="participate__seal-word participate__seal-word--left">PLACE</span>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__top">
          <a className="brand brand--footer" href="#top">
            <span className="brand__mark"><House size={19} strokeWidth={1.8} /><span /></span>
            <span className="brand__name"><strong>Regenerative Home</strong><small>PLATFORM</small></span>
          </a>
          <p>Reimagining the household as foundational infrastructure for human flourishing.</p>
          <a className="footer-link" href="https://github.com/ObiwanKenobee/website-builder" target="_blank" rel="noreferrer">
            Open research repository <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="container site-footer__bottom">
          <span>© 2026 · REGENERATIVE HOME PLATFORM</span>
          <span>HOUSEHOLD AGENCY · COMMUNITY KNOWLEDGE · SHARED FLOURISHING</span>
        </div>
      </footer>
    </main>
  );
}
