# 2. Libraries

| Library               | Used by                    | Instead of                                                                                                                      |
| --------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `react-number-format` | `MoneyInput` only          | Our own caret handling when separators appear while typing                                                                      |
| `date-fns`            | `shared/lib/month.ts` only | Our own month arithmetic and formatting. Native `Date` could do it in a few more lines; the named, tested functions read better |
| `@fontsource/*`       | `main.tsx`                 | A request to Google Fonts                                                                                                       |
| `sass` 1.x            | styles                     | Plain CSS. Vite 8 does not accept Sass 2 yet                                                                                    |
| Biome                 | lint, format               | ESLint and Prettier: `typescript-eslint` does not accept TypeScript 7 yet                                                       |
| Vitest Browser Mode   | component tests            | jsdom, which has no `dialog.showModal()` and no real caret                                                                      |

A date picker component was considered for "Reach goal by". They open a calendar of days, while the
brief steps month by month. `MonthStepper` and its `MonthGrid` are ours, twelve months or
twelve years at a time, and only the date arithmetic is a library's.
