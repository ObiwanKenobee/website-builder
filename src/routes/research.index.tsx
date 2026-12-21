import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, FileText, Search, Sprout } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { evidenceBriefs, researchResources, workingPapers } from "@/lib/research-papers";

export const Route = createFileRoute("/research/")({
  head: () => ({
    meta: [
      { title: "Research Library — Regenerative Home Platform" },
      {
        name: "description",
        content:
          "Working papers and evidence briefs on household infrastructure, human flourishing and regenerative development.",
      },
    ],
  }),
  component: ResearchIndex,
});

function ResearchIndex() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredPapers = useMemo(
    () =>
      workingPapers.filter((paper) =>
        [paper.title, paper.subtitle, paper.summary, paper.theme, ...paper.keywords]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      ),
    [normalizedQuery],
  );

  const filteredResources = useMemo(
    () =>
      researchResources.filter((resource) =>
        [resource.title, resource.subtitle, resource.summary, resource.theme, ...resource.keywords]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      ),
    [normalizedQuery],
  );

  const filteredBriefs = useMemo(
    () =>
      evidenceBriefs.filter((brief) =>
        [brief.title, brief.subtitle, brief.summary, brief.theme, ...brief.keywords]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      ),
    [normalizedQuery],
  );

  return (
    <main className="research-page">
      <header className="research-header">
        <a className="research-brand" href="/" aria-label="Regenerative Home Platform home">
          <span className="research-brand__mark"><Sprout size={19} /></span>
          <span><strong>Regenerative Home</strong><small>RESEARCH PROGRAMME</small></span>
        </a>
        <nav aria-label="Research navigation">
          <a href="/">Home</a>
          <a href="#papers">Working papers</a>
          <a href="#evidence">Evidence briefs</a>
        </nav>
        <a className="research-header__back" href="https://github.com/ObiwanKenobee/website-builder/tree/feat/research-paper-01-v02/research" target="_blank" rel="noreferrer">
          Repository <ArrowUpRight size={14} />
        </a>
      </header>

      <section className="research-hero">
        <div className="research-shell">
          <a className="research-backlink" href="/"><ArrowLeft size={14} /> Back to the platform</a>
          <div className="research-hero__layout">
            <div>
              <span className="research-eyebrow"><span /> RESEARCH · POLICY · PRACTICE</span>
              <h1>Ideas become useful when they meet <em>evidence.</em></h1>
              <p>
                Explore the systems that shape household and community flourishing. This
                library brings together working papers, evidence reviews and questions for
                research in Africa and beyond.
              </p>
            </div>
            <div className="research-hero__stat">
              <strong>08</strong>
              <span>FOUNDATIONAL<br />WORKING PAPERS</span>
              <i />
              <strong>02</strong>
              <span>EVIDENCE BRIEFS</span>
              <i />
              <strong>02</strong>
              <span>RESEARCH RESOURCES</span>
            </div>
          </div>
          <div className="research-hero__foot">
            <span>RESEARCH LIBRARY · UPDATED 21 DECEMBER 2026</span>
            <span>OPEN RESEARCH LIBRARY</span>
          </div>
        </div>
      </section>

      <section className="research-library research-shell">
        <div className="research-library__intro">
          <div>
            <span className="research-eyebrow research-eyebrow--dark">THE RESEARCH PROGRAMME</span>
            <h2>Research that begins <em>at home.</em></h2>
            <p>
              The papers establish a shared vocabulary, synthesize selected literature and
              define questions for empirical work. They are starting points for scrutiny and
              collaboration, not claims of completed field validation.
            </p>
          </div>
          <label className="research-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search research</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search topics, papers and keywords"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                Clear
              </button>
            )}
          </label>
        </div>

        <div className="research-section-heading" id="papers">
          <div><span>01 / SERIES</span><h2>Working papers</h2></div>
          <p>Eight connected lenses for studying household systems and human flourishing.</p>
        </div>

        {filteredPapers.length ? (
          <div className="research-card-grid">
            {filteredPapers.map((paper) => (
              <article className="research-card" key={paper.slug}>
                <div className="research-card__top">
                  <span className="research-card__number">{paper.number}</span>
                  <span className="research-tag">{paper.theme}</span>
                </div>
                <div className="research-card__body">
                  <span className="research-card__kind"><BookOpen size={13} /> WORKING PAPER</span>
                  <h3>{paper.title}</h3>
                  <p className="research-card__subtitle">{paper.subtitle}</p>
                  <p className="research-card__summary">{paper.summary}</p>
                </div>
                <div className="research-card__bottom">
                  <span>V0.1 · DRAFT</span>
                  <a href={`/research/${paper.slug}`}>Read paper <ArrowUpRight size={15} /></a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="research-empty">No working papers match “{query}”. Try another topic or keyword.</p>
        )}

        <div className="research-section-heading research-section-heading--briefs" id="evidence">
          <div><span>02 / EVIDENCE</span><h2>Evidence briefs</h2></div>
          <p>Focused readings of public evidence, with scope, limitations and implications made explicit.</p>
        </div>
        {filteredBriefs.length ? (
          <div className="research-brief-grid">
            {filteredBriefs.map((brief) => (
              <article className="research-brief" key={brief.slug}>
                <span className="research-brief__icon"><FileText size={20} /></span>
                <div>
                  <span className="research-card__kind">EVIDENCE BRIEF · {brief.number}</span>
                  <h3>{brief.title}</h3>
                  <p>{brief.summary}</p>
                  <a href={`/research/${brief.slug}`}>Read evidence brief <ArrowRight size={15} /></a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="research-empty">No evidence briefs match “{query}”.</p>
        )}

        <div className="research-section-heading research-section-heading--briefs" id="resources">
          <div><span>03 / METHODS & LITERATURE</span><h2>Research resources</h2></div>
          <p>Traceable source reviews and practical research-design documents supporting the paper series.</p>
        </div>
        {filteredResources.length ? (
          <div className="research-brief-grid">
            {filteredResources.map((resource) => (
              <article className="research-brief" key={resource.slug}>
                <span className="research-brief__icon"><BookOpen size={20} /></span>
                <div>
                  <span className="research-card__kind">RESEARCH RESOURCE · {resource.number}</span>
                  <h3>{resource.title}</h3>
                  <p>{resource.summary}</p>
                  <a href={"/research/" + resource.slug}>Open resource <ArrowRight size={15} /></a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="research-empty">No research resources match “{query}”.</p>
        )}
        <div className="research-integrity">
          <div className="research-integrity__mark"><Sprout size={21} /></div>
          <div>
            <strong>Evidence before certainty.</strong>
            <p>
              These are versioned working drafts, not peer-reviewed publications. Each paper
              distinguishes established sources from proposed concepts and open research
              questions. Review the references and limitations before using a claim in policy
              or practice.
            </p>
          </div>
          <a href="https://github.com/ObiwanKenobee/website-builder/tree/feat/research-paper-01-v02/research" target="_blank" rel="noreferrer">
            View source files <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      <footer className="research-footer">
        <div className="research-shell">
          <a className="research-brand" href="/">
            <span className="research-brand__mark"><Sprout size={19} /></span>
            <span><strong>Regenerative Home</strong><small>PLATFORM</small></span>
          </a>
          <span>HOUSEHOLD AGENCY · COMMUNITY KNOWLEDGE · SHARED FLOURISHING</span>
        </div>
      </footer>
    </main>
  );
}
