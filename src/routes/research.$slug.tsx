import { ArrowLeft, ArrowUpRight, BookOpen, FileText, Sprout } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { MarkdownContent } from "@/components/markdown-content";
import { researchDocuments } from "@/lib/research-papers";

export const Route = createFileRoute("/research/$slug")({
  head: () => ({
    meta: [
      { title: "Research Paper — Regenerative Home Platform" },
      {
        name: "description",
        content: "Read working papers, evidence briefs and research resources from the Regenerative Home Platform.",
      },
    ],
  }),
  component: ResearchDocumentPage,
});

function ResearchDocumentPage() {
  const { slug } = Route.useParams();
  const document = researchDocuments.find((item) => item.slug === slug);

  if (!document) {
    return (
      <main className="research-page research-not-found">
        <div className="research-shell">
          <a className="research-backlink" href="/research"><ArrowLeft size={14} /> Back to research library</a>
          <span className="research-eyebrow research-eyebrow--dark">404 · DOCUMENT NOT FOUND</span>
          <h1>This document is not in the library.</h1>
          <p>It may have moved or the address may be incorrect.</p>
          <a className="research-action" href="/research">Explore the research library <ArrowUpRight size={15} /></a>
        </div>
      </main>
    );
  }

  const isBrief = document.kind === "Evidence brief";
  const isResource = document.kind === "Research resource";
  const categoryLabel = isBrief ? "Evidence brief" : isResource ? "Research resource" : "Working paper";
  const sourcePath = document.sourcePath ?? ("research/" + (isBrief ? "evidence-briefs/" : "papers/") + document.slug + ".md");

  return (
    <main className="research-page">
      <header className="research-header">
        <a className="research-brand" href="/" aria-label="Regenerative Home Platform home">
          <span className="research-brand__mark"><Sprout size={19} /></span>
          <span><strong>Regenerative Home</strong><small>RESEARCH PROGRAMME</small></span>
        </a>
        <nav aria-label="Research navigation">
          <a href="/">Home</a>
          <a href="/research">Research library</a>
        </nav>
        <a className="research-header__back" href="https://github.com/ObiwanKenobee/website-builder/tree/feat/research-paper-01-v02/research" target="_blank" rel="noreferrer">
          Source files <ArrowUpRight size={14} />
        </a>
      </header>

      <section className="paper-hero">
        <div className="research-shell">
          <a className="research-backlink" href="/research"><ArrowLeft size={14} /> Research library</a>
          <div className="paper-hero__meta">
            <span className="research-eyebrow"><span /> {isBrief ? "EVIDENCE SYNTHESIS" : isResource ? "RESEARCH METHODS & LITERATURE" : "REGENERATIVE HOUSEHOLD RESEARCH PAPERS"}</span>
            <span className="paper-kind">{isBrief ? <FileText size={13} /> : isResource ? <Sprout size={13} /> : <BookOpen size={13} />}{document.kind} · {document.number}</span>
          </div>
          <h1>{document.title}</h1>
          <p className="paper-hero__subtitle">{document.subtitle}</p>
          <div className="paper-hero__details">
            <span>VERSION {document.version ?? "0.1"}</span>
            <span>21 DECEMBER 2026</span>
            <span>{isBrief ? "EVIDENCE BRIEF · SOURCE-BASED" : isResource ? "RESEARCH RESOURCE · PROPOSED / CURATED" : "WORKING DRAFT · NOT PEER REVIEWED"}</span>
          </div>
        </div>
      </section>

      <div className="paper-layout research-shell">
        <aside className="paper-sidebar">
          <div className="paper-sidebar__card">
            <span className="research-eyebrow research-eyebrow--dark">IN THIS LIBRARY</span>
            <strong>{categoryLabel}</strong>
            <p>{document.theme}</p>
            <div className="paper-sidebar__divider" />
            <span className="paper-sidebar__label">KEYWORDS</span>
            <div className="paper-keywords">
              {document.keywords.map((keyword) => <span key={keyword}>{keyword}</span>)}
            </div>
          </div>
          <a className="paper-sidebar__link" href="/research"><ArrowLeft size={14} /> All research</a>
          <a className="paper-sidebar__link" href={"https://github.com/ObiwanKenobee/website-builder/blob/feat/research-paper-01-v02/" + sourcePath} target="_blank" rel="noreferrer">
            Markdown source <ArrowUpRight size={14} />
          </a>
        </aside>
        <article className="paper-content">
          <div className="paper-content__notice">
            <span><Sprout size={17} /></span>
            <p>
              {isBrief
                ? "This evidence brief summarizes a defined set of public sources. It is not a systematic review and should be read alongside the original publications."
                : isResource
                  ? "This research resource supports the working-paper programme. Check its stated scope and status; a protocol blueprint is not ethics approval, and a source matrix is not a systematic review."
                  : "This is a versioned working-paper draft, not a peer-reviewed publication. Its proposed frameworks require further literature review, empirical testing and community validation."}
            </p>
          </div>
          <MarkdownContent content={document.content} />
          <div className="paper-content__end">
            <span>END OF DOCUMENT</span>
            <a href="/research">Return to research library <ArrowUpRight size={14} /></a>
          </div>
        </article>
      </div>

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
