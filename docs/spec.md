# Saving goal simulation: requirements

Source: the "Origin Frontend Take-Home Assignment" PDF. Each id appears in the title of at least one
test, and `pnpm check` fails when one is missing.

| Id  | Requirement                                                                   |
| --- | ----------------------------------------------------------------------------- |
| R1  | "Total amount" (`amount`) accepts numbers only                                |
| R2  | "Total amount" is shown as money: `3500.45` reads `3,500.45`                  |
| R3  | The monthly amount is recalculated when either input changes                  |
| R4  | "Reach goal by" (`reachDate`) accepts future months only                      |
| R5  | The arrow buttons move month by month                                         |
| R6  | With focus on the field, the Left and Right keys move month by month          |
| R7  | Monthly amount = total amount / total months                                  |
| R8  | A sentence states the deposits, the total and the month                       |
| R9  | Confirm opens a modal that summarises the plan                                |
| R10 | A plan worth $0 a month cannot be confirmed                                   |
| R11 | The page works on mobile and desktop, without WCAG violations found by axe    |
| R12 | The layout follows the mockup on mobile and desktop                           |
| R13 | A click on the month opens a grid to pick any future month (beyond the brief) |

## Where the brief is silent or contradicts itself

| Question                                                                      | Decision                                                                                                        |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| The PDF shows `$521`, the Figma preview `$520.83`                             | Cents are shown, because the input accepts them. Whole amounts drop `.00`                                       |
| The field says October 2021, the sentence October 2020                        | A slip in the mockup: both show the same value                                                                  |
| How are months counted?                                                       | Next month is one deposit, the current month is not counted                                                     |
| Rounding                                                                      | To the nearest cent. 48 deposits of $520.83 add up to $24,999.84                                                |
| The desktop picture in the brief and the Figma file differ slightly in colour | Figma wins. Token and text style names in `shared/styles` are the ones in that file                             |
| What does the modal look like?                                                | No mockup, so it reuses the card's colours and type                                                             |
| The mockup's grey (`#708797` on white) is below WCAG AA contrast              | The mockup wins. The axe test lets that one colour through and nothing else                                     |
| Which number format does the amount take?                                     | US only, as in the brief: comma for thousands, point for cents                                                  |
| When is "today" read?                                                         | Once, when the page loads                                                                                       |
| Is there a largest amount?                                                    | $999,999,999.99, so that it fits the layout. Digits beyond that are ignored                                     |
| Other keys in the month field                                                 | Up and Down work like Right and Left, Page Up and Page Down move a year. Enter confirms                         |
| Why a month grid, when the brief asks for arrows only?                        | Month by month, a goal ten years away is over 70 clicks from the start. At rest the field looks like the mockup |
