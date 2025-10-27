# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Client-side Summary Tool

This project includes a purely frontend summary utility (no backend calls) to generate brief summaries from transcripts.

- Location: `src/services/summary.js`
- UI Component: `src/components/SummaryTool.jsx`
- Integration example: `src/pages/CompanyDashboard.jsx` (under the "Full Transcript" field when creating a query)

How to use in code:

```js
import { summarizeText } from "./src/services/summary";

const summary = summarizeText(longText, { maxSentences: 3 });
```

Component usage:

```jsx
<SummaryTool
  initialTranscript={transcript}
  onSummary={({ summary, headline }) => setSummary(summary)}
  compact
/>
```

