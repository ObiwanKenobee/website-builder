# Financial Model — RHP

**Model version:** 0.1 · **Prepared:** 22 December 2026 · **Currency:** KES  
**Classification:** Internal planning model; illustrative assumptions only.

## Workbook

The editable workbook is supplied separately as `RHP_Three_Year_Financial_Model_v0.1.xlsx`. It contains:

- **Executive Summary** — three-year KPIs, break-even revenue, capital requirement, and visual trend.
- **Assumptions** — editable scenario, revenue drivers, direct cost ratios, fixed operating costs and hosted-service readiness gate.
- **Unit Economics** — indicative cost floors for research and implementation engagements plus a sponsor-funded community cohort budget.
- **3Y Projection** — formula-driven revenue, direct delivery costs, contribution, operating result and capital investment.
- **Cash Flow** — simplified annual collection lag, outflows, closing cash and runway.
- **Scenario Analysis** — low, base and stretch sensitivity.
- **Read Me** — model boundaries and instructions.

The CSV files in this directory are the human-readable companion inputs and cost assumptions. Update them when assumptions change.

## Base-case output — not a forecast

| KES | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Revenue | 3,300,000 | 6,800,000 | 10,900,000 |
| Gross contribution | 990,000 | 2,190,000 | 3,680,000 |
| Operating result | (960,000) | (760,000) | (330,000) |
| Closing cash, opening at zero | (1,605,000) | (3,140,000) | (4,435,000) |

Under this editable planning case, Year 3 break-even revenue is approximately **KES 11.88 million**, compared with modeled revenue of KES 10.90 million. The revenue shortfall at the modeled contribution margin is approximately **KES 977,446**.

The simplified annual cash model indicates a cumulative external cash requirement of **KES 4.435 million**. An illustrative three-month Year 3 fixed-cost reserve is **KES 1.0025 million**, producing a combined capital-and-reserve indicator of **KES 5.4375 million**.

These are spreadsheet outputs from editable placeholders, not actual results, fundraising targets, signed opportunities or cash commitments. Annual cash periods do not establish peak monthly working capital; a monthly cash model is required before financing decisions.

## Scenario analysis

| Scenario | Revenue multiplier | Year 1 operating result | Year 2 operating result | Year 3 operating result |
|---|---:|---:|---:|---:|
| Low | 0.65x | (1,306,500) | (1,526,500) | (1,618,000) |
| Base | 1.00x | (960,000) | (760,000) | (330,000) |
| Stretch | 1.35x | (613,500) | 6,500 | 958,000 |

The stretch case holds fixed costs constant. It may therefore understate the staffing, contractor, governance, working-capital and systems capacity required to deliver greater volume.

## Indicative unit-cost outputs

- Research partnership engagement: **KES 510,000** cost-plus floor.
- Institutional implementation engagement: **KES 870,000** cost-plus floor.
- Sponsor-funded community learning cohort: **KES 176,000** programme budget.

The first two figures use editable costs and a target margin; they are not market-tested prices or quotations. The cohort amount is a programme funding requirement, never a fee payable by participating households.

## Model logic

- Revenue = grants/programme funding + research engagement budgets + implementation budgets + gated hosted-service income.
- Gross contribution = revenue less direct delivery costs.
- Operating result = gross contribution less fixed operating costs.
- Cash receipts assume 85% collection in the current year and the prior year's 15% receivable in the following year.
- Hosted-service revenue remains zero until the readiness switch is enabled.
- Scenario multipliers scale revenue and related direct delivery costs while holding fixed costs constant for sensitivity comparison.

## Required updates before external use

1. Replace all yellow inputs with actual payroll/contractor rates, partner quotations, field costs, technology costs and overhead.
2. Replace engagement counts and grant targets with a qualified pipeline and probability-weighted conversion assumptions.
3. Build a monthly cash model covering advance payments, milestones, delayed reimbursements, payables and restricted-fund balances.
4. Confirm the legal contracting entity, signatory, tax, VAT, payroll and regulatory obligations.
5. Validate accessibility, safeguarding, ethics and data-governance budgets with delivery partners.
6. Re-estimate unit costs from completed engagements and distinguish reimbursable expenses from professional fees.
7. Keep hosted-service revenue gated off until security, identity, tenant separation, persistence, backups, incident response, support and service terms are demonstrated.

**Decision rule:** This workbook is an internal scenario-planning and cost-discovery instrument. No figure should be published as a price or represented as an approved budget without review and authorization.
