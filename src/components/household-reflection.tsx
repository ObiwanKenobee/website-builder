import { useMemo, useState } from "react";
import {
  Check,
  CircleHelp,
  HandHeart,
  HeartHandshake,
  Laptop,
  RotateCcw,
  Sprout,
  UsersRound,
  Droplets,
  type LucideIcon,
} from "lucide-react";

import {
  reflectionDomains,
  summarizeReflection,
  type ReflectionDomainId,
  type ReflectionSelections,
  type ReflectionStatus,
} from "@/lib/household-reflection";

const domainIcons: Record<ReflectionDomainId, LucideIcon> = {
  material: Droplets,
  care: HandHeart,
  relationships: HeartHandshake,
  resilience: Sprout,
  collective: UsersRound,
  digital: Laptop,
};

const statusOptions: { value: ReflectionStatus; label: string }[] = [
  { value: "supported", label: "Well supported" },
  { value: "growing", label: "Developing" },
  { value: "strained", label: "Under pressure" },
];

export function HouseholdReflection() {
  const [selections, setSelections] = useState<ReflectionSelections>({});
  const summary = useMemo(() => summarizeReflection(selections), [selections]);

  const updateSelection = (domainId: ReflectionDomainId, status: ReflectionStatus) => {
    setSelections((current) => ({ ...current, [domainId]: status }));
  };

  const resetReflection = () => setSelections({});

  return (
    <div className="reflection-tool">
      <div className="reflection-tool__intro">
        <div>
          <span className="eyebrow eyebrow--dark">A PRACTICAL STARTING POINT</span>
          <h3>Notice the whole picture.</h3>
          <p>
            Consider each part of household life. Choose the description that feels closest
            today; you can change any answer as the conversation develops.
          </p>
        </div>
        <div className="reflection-progress" aria-live="polite">
          <span className="reflection-progress__number">
            {String(summary.explored).padStart(2, "0")}
            <span> / {String(summary.total).padStart(2, "0")}</span>
          </span>
          <span className="reflection-progress__label">dimensions explored</span>
          <div
            className="reflection-progress__track"
            role="progressbar"
            aria-label="Dimensions explored"
            aria-valuemin={0}
            aria-valuemax={summary.total}
            aria-valuenow={summary.explored}
          >
            <span style={{ width: `${(summary.explored / summary.total) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="reflection-tool__body">
        <div className="reflection-domain-list">
          {reflectionDomains.map((domain, index) => {
            const Icon = domainIcons[domain.id];
            const selected = selections[domain.id];

            return (
              <article className={`reflection-domain ${selected ? `is-${selected}` : ""}`} key={domain.id}>
                <div className="reflection-domain__top">
                  <span className="reflection-domain__index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="reflection-domain__icon"><Icon size={19} strokeWidth={1.7} /></span>
                  {selected && <span className="reflection-domain__selected"><Check size={13} /> Selected</span>}
                </div>
                <h4>{domain.title}</h4>
                <p>{domain.description}</p>
                <fieldset className="reflection-options">
                  <legend className="sr-only">How is {domain.title.toLowerCase()} going?</legend>
                  {statusOptions.map((option) => (
                    <button
                      className={`reflection-option ${selected === option.value ? `is-active is-${option.value}` : ""}`}
                      type="button"
                      key={option.value}
                      aria-pressed={selected === option.value}
                      onClick={() => updateSelection(domain.id, option.value)}
                    >
                      <span className="reflection-option__dot" aria-hidden="true" />
                      {option.label}
                    </button>
                  ))}
                </fieldset>
              </article>
            );
          })}
        </div>

        <aside className="reflection-summary" aria-live="polite">
          <div className="reflection-summary__header">
            <span className="reflection-summary__icon"><CircleHelp size={18} /></span>
            <span className="eyebrow eyebrow--dark">YOUR REFLECTION</span>
          </div>

          {summary.explored === 0 ? (
            <div className="reflection-summary__empty">
              <h4>Start with what is true today.</h4>
              <p>
                There is no right answer. Begin with one dimension and build a more complete
                picture at your own pace.
              </p>
            </div>
          ) : (
            <>
              <div className="reflection-counts">
                <div>
                  <strong>{summary.supported.length}</strong>
                  <span>well supported</span>
                </div>
                <div>
                  <strong>{summary.growing.length}</strong>
                  <span>developing</span>
                </div>
                <div>
                  <strong>{summary.strained.length}</strong>
                  <span>under pressure</span>
                </div>
              </div>

              {summary.strained.length > 0 ? (
                <div className="reflection-summary__insights">
                  <h4>Questions worth bringing into the conversation</h4>
                  {summary.strained.map((domain) => (
                    <div className="reflection-prompt" key={domain.id}>
                      <span>{domain.title}</span>
                      <p>{domain.prompt}</p>
                    </div>
                  ))}
                </div>
              ) : summary.growing.length > 0 ? (
                <div className="reflection-summary__insights">
                  <h4>Build on what is already moving</h4>
                  {summary.growing.map((domain) => (
                    <div className="reflection-prompt" key={domain.id}>
                      <span>{domain.title}</span>
                      <p>{domain.prompt}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="reflection-summary__positive">
                  <Sprout size={21} />
                  <h4>Protect the conditions that are working.</h4>
                  <p>
                    Strong foundations deserve care too. Ask what is sustaining them and how
                    those strengths can be shared.
                  </p>
                </div>
              )}
            </>
          )}

          <button
            className="reflection-reset"
            type="button"
            onClick={resetReflection}
            disabled={summary.explored === 0}
          >
            <RotateCcw size={14} />
            Reset reflection
          </button>
        </aside>
      </div>

      <p className="reflection-privacy">
        <span aria-hidden="true"><Check size={13} /></span>
        Your selections stay in this page. Nothing is submitted, saved or sent to a server.
        This is a conversation aid—not a validated assessment or household score.
      </p>
    </div>
  );
}
