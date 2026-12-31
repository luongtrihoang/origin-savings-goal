# 2. Libraries

| Library               | Used by                    | Instead of                                                                |
| --------------------- | -------------------------- | ------------------------------------------------------------------------- |
| `react-number-format` | `MoneyInput` only          | Our own caret handling when separators appear while typing                |
| `date-fns`            | `shared/lib/month.ts` only | Our own month arithmetic: the 31st, year changes                          |
| `@fontsource/*`       | `main.tsx`                 | A request to Google Fonts                                                 |
| `sass` 1.x            | styles                     | Plain CSS. Vite 8 does not accept Sass 2 yet                              |
| Biome                 | lint, format               | ESLint and Prettier: `typescript-eslint` does not accept TypeScript 7 yet |
| Vitest Browser Mode   | component tests            | jsdom, which has no `dialog.showModal()` and no real caret                |

A date picker component was considered for "Reach goal by". They open a calendar, while the mockup
steps month by month, so `MonthStepper` is ours and only the date arithmetic is a library's.
