# Monthly Cash Flow & Working-Capital Methodology

**Model:** RHP Financial Sustainability Model v0.2  
**Status:** Internal planning method; not a forecast or financing request  
**Currency:** KES

## Purpose

The 36-month schedule improves on an annual cash bridge by modelling collection timing, delivery outflows, reserve requirements and the financing draws that would be required to avoid a reserve breach.

## Default assumptions

| Assumption | Default |
|---|---:|
| Current-month collection share | 60% |
| Following-month collection share | 25% |
| Two-month lag share | 15% |
| Minimum unrestricted reserve | 3 months of fixed operating outflow |
| Revenue phasing | Even monthly, pending contract-specific schedules |
| Direct delivery cost timing | Paid in the month incurred |

The 60% / 25% / 15% collection pattern is a blended placeholder applied to all streams. Grants, research contracts and implementation contracts may have very different advance, milestone and reimbursement terms. Replace the blended assumption with signed payment schedules as soon as they exist.

## Core formulas

`CashReceipts_t = 0.60 × Revenue_t + 0.25 × Revenue_(t-1) + 0.15 × Revenue_(t-2)`

`UnfundedCash_t = UnfundedCash_(t-1) + CashReceipts_t − DirectCosts_t − FixedCosts_t − CapEx_t`

`Reserve_t = ReserveMonths × MonthlyFixedCosts_t`

`FinancingDraw_t = MAX(0, Reserve_t − PreFinancingCash_t)`

The workbook separately tracks the cash balance without external funding, the closing balance after hypothetical financing draws, cumulative modeled draws, receivables and cash above the selected reserve.

## Current illustrative base case

- Cumulative modeled financing draws by Month 36: approximately **KES 4.302 million**.
- Month 36 reserve target: **KES 1.0025 million**.
- Month 36 unfunded cash balance: approximately **negative KES 3.300 million**.
- Month 36 receivables: approximately **KES 499,583**.
- Cash above reserve after the hypothetical top-up: **KES 0**.

These are editable model outputs, not secured funding, available cash, actual results or a fundraising ask. The new monthly output differs from the retained annual cash bridge because the collection assumptions differ. Use the monthly schedule as the working-capital view until contract-specific terms are entered.

## Required controls

1. Update opening unrestricted cash to an evidenced balance.
2. Separate restricted grant cash from unrestricted operating cash.
3. Enter signed payment milestones and expected collection dates.
4. Include payroll dates, supplier terms, taxes, insurance, debt service and FX exposure where relevant.
5. Model delayed payments and overdue receivables separately.
6. Replace even revenue phasing with actual contract milestones.
7. Review reserve requirements with the accountable governing authority.

The workbook is a planning aid, not a substitute for reconciled accounts, an accountable finance owner or professional financial advice.
