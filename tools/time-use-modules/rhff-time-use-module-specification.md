# RHFF Time-Use Module Specification

**Version:** 0.1 review draft · 22 December 2026  
**Primary domain:** M2 — Care & Time Justice  
**Status:** Not approved for participant use

## 1. Purpose and scope

This specification defines a reusable design pattern for individual time-use data within RHFF studies. It may be used to examine unpaid care, domestic activity, paid work, resource-management tasks, travel, waiting, rest and discretionary activity.

It does not define a validated national time-use instrument. It does not establish a typical day from one observation, measure all household members, establish the quality of care, or determine whether a participant's allocation of time is fair or freely chosen.

## 2. Unit and respondent

The default unit is **one individual over one stated reference period**. Each participant completes their own diary or gives their own account through an approved accessible mode.

Do not treat a household head, caregiver, spouse or community representative as a proxy for every other person's time. If a study needs several individual diaries, create separate records and justify the linkage and privacy controls. Never expose one participant's private record to another household member.

The default population in the current instrument drafts is consenting adults. A study involving children or another population requiring additional safeguards needs a separately designed protocol and qualified ethical review; do not extend this template by assumption.

## 3. Reference period and capture mode

Select one primary method and document why it fits the question:

| Method | Strength | Limitation |
|---|---|---|
| Episode-based diary | Records start/end and task sequence; can capture short resource tasks | Requires participant effort and clear time boundaries |
| Fixed interval grid | Easier to scan for whole-day coverage | Can miss short tasks and may oversimplify simultaneous activities |
| Short retrospective recall | Lower administration burden | More exposed to recall error and rounding |

For a 24-hour diary, define the start and end explicitly. A calendar-day record from 00:00 to 24:00 is a possible convention; a locally appropriate anchored 24-hour period may be used if pre-specified. Do not mix conventions in one dataset.

Choose the interval resolution or episode detail through cognitive and feasibility testing. Fifteen- or 30-minute prompts may be considered, but neither is universally appropriate. Short water, fuel or care episodes may require event recording, provided the burden and recall method are tested.

Record whether the diary is self-completed, interviewer-assisted or completed using another approved accessible mode. Record assistance without recording unnecessary details about disability or health.

## 4. Activity classification

Begin with broad, mutually understandable categories, then adapt with participants and relevant time-use specialists. The following is a starting taxonomy, not a required universal code list.

| Suggested code | Activity family | Examples to consider |
|---|---|---|
| SLP | Sleep and rest | Main sleep, naps, resting while awake |
| PCA | Personal care | Eating, bathing, dressing, personal maintenance |
| UDW | Unpaid domestic work | Cooking, cleaning, laundry, repairs, household administration |
| UPC | Unpaid care | Direct care, accompanying, supervising or supporting another person |
| PWR | Paid employment | Formal or informal paid work, job search where relevant |
| SUB | Subsistence and productive activity | Farming, livestock, gathering, own-account production |
| EDU | Education and learning | School, study, skills training |
| RSC | Resource-system activity | Water, fuel, food or energy collection, management, treatment and storage |
| TRV | Travel | Travel to work, services, markets, school or resource sources |
| WAI | Waiting | Queues, delayed services, waiting for transport or a resource |
| COM | Community, civic and faith activity | Voluntary association, public participation, religious or community service |
| LEI | Leisure and social life | Recreation, social visits, hobbies and chosen discretionary activity |
| DIG | Digital activity | Communication, learning, access to services, entertainment or online work |
| OTH | Other / participant-defined | Activity not represented in the agreed categories |

A study may use a recognized classification where suitable. If categories are adapted, preserve a crosswalk to the original classification and document what changed. An activity can be both domestic and resource-related; choose a primary category and use a separate tag rather than counting the same minutes twice.

## 5. Primary and simultaneous activity

Record one primary activity for each interval or episode. Where the method permits, record one or more simultaneous secondary activities separately—for example, supervising a child while preparing food.

Do not add secondary activity minutes to primary activity totals. If simultaneous activity is central to the research question, define the coding and analysis approach before collection. Distinguish direct care, supervisory responsibility and being available/on-call only where participants understand the distinctions and the study can protect privacy.

## 6. Travel, waiting and transitions

Record travel and waiting separately when they answer the study question. Do not hide them inside the task duration. For resource activities, travel, queueing, collecting, carrying, treating, storing and managing a service interruption may be separate episodes.

Specify whether travel is one-way or return, whether accompaniment is recorded, and how interrupted or multi-purpose journeys are treated. Do not infer distance from time without a separate method.

## 7. Optional contextual variables

Collect only what is necessary and approved. Potential fields include:

- broad site code and reference date;
- day type (weekday, weekend, public holiday or locally defined day);
- collection mode and activity classification version;
- paid/unpaid status where relevant;
- broad location category, not precise household coordinates;
- resource-related activity tag;
- primary and secondary activity flags;
- whether the episode was reported, estimated or reconstructed.

Avoid names, contact details, exact address, precise GPS, detailed information about care recipients or unneeded sensitive attributes. Disaggregation variables require separate necessity, safety and disclosure review.

## 8. Data structure

A long-format episode record should include, where approved and relevant:

| Field | Meaning |
|---|---|
| record_id | Random unique row identifier |
| study_id / protocol_id | Approved study and protocol references |
| instrument_id / instrument_version | Exact instrument provenance |
| unit_type / unit_code | Individual unit and pseudonymous code |
| site_code | Broad, disclosure-reviewed site |
| observation_date / reference_period | Date and stated time-use window |
| activity_code / activity_label | Agreed primary category |
| secondary_activity_code | Optional simultaneous activity, kept separate |
| start_time / end_time | Local times with an explicit date-boundary rule |
| duration_minutes | Calculated from the recorded interval; never silently imputed |
| travel_minutes / waiting_minutes | Separate components when collected |
| value_unit / source_type | Unit and self-report/observation classification |
| response_status | Approved RHFF response state |
| instrument_notes_flag | Indicates a separately held note, not the note itself |

Align any exported observation with the [RHFF analysis data dictionary](../../research/analysis/rhff-data-dictionary.csv). Do not create a new incompatible schema for the existing scoring-free pipeline without a reviewed change.

## 9. Quality checks

For a complete 24-hour record:

- Confirm the reference period begins and ends as stated.
- Validate that each episode has a start, end and non-negative duration.
- Apply the pre-specified cross-midnight rule.
- Flag gaps and overlaps; do not fill them by guessing.
- Check that primary activity time does not exceed the full reference period.
- If the diary is intended to be exhaustive and non-overlapping, the primary activity total should reconcile to the length of the stated period; unresolved gaps are reported as missing coverage.
- Keep secondary activity time separate from the primary total.
- Check units and conversions, especially hours versus minutes.
- Keep missing, refused, not-applicable and technical-failure states distinct.
- Preserve original values and record corrections with provenance.

For incomplete diaries, report actual coverage. Never normalize a partial day to 24 hours unless a justified, pre-specified statistical method is approved and its assumptions are reported.

## 10. Interpretation

Useful descriptive outputs may include minutes per person per reference day by activity family, the distribution of recorded care time, travel and waiting components, and participant-reported time autonomy. These are not interchangeable constructs.

- More unpaid care time is not automatically worse; interpret with choice, adequacy, support, burden and context.
- Equal recorded time does not automatically establish fairness or equal power.
- Less time in an activity does not establish improved wellbeing.
- A single day does not establish seasonality or a typical weekly pattern.
- A diary does not establish care quality, service reliability or causal relationships.
- Household totals should not be inferred from one individual's record.

Use the RHFF indicator notes for RHFF-IND-017, RHFF-IND-018, RHFF-IND-019, RHFF-IND-021 and RHFF-IND-022. Do not calculate a time-poverty score or a composite RHFF score under v0.2.

## 11. Validation and approval

Before participant use, complete local relevance review, language and cognitive testing, accessibility review, feasibility and burden assessment, safeguarding review, protocol alignment and required independent ethics/licensing/site approvals. Record instrument and activity-code versions. A successful usability test does not validate an indicator or establish representativeness.
