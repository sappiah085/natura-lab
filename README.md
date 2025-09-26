```markdown
# Natura Dashboard

## Folder Structure
```
```
├── 📁 app/
│ ├── 🎨 globals.css
│ ├── 📄 layout.tsx
│ └── 📄 page.tsx
├── 📁 components/
│ ├── 📄 ai-assistant-section.tsx
│ ├── 📄 chart-section.tsx
│ ├── 📄 dashboard-header.tsx
│ ├── 📄 formula-section.tsx
│ ├── 📄 sales-chart.tsx
│ └── 📄 table-section.tsx
├── 📁 hooks/
│ ├── 📄 use-dashboard-store.ts
│ ├── 📄 useChartData.ts
│ └── 📄 useFilterBrands.ts
├── 📁 lib/
│ ├── 📄 data.ts
│ └── 📄 utils.ts
├── 📁 styles/
│ └── 🎨 globals.css
├── 📖 README.md
```
````

---

## Instructions

1. `cd natura-dashboard` after cloning or downloading
2. Run `npm install`
3. Run `npm run dev` to view on **localhost**

---

## Implementation

The project was divided into sections, each containing one or more components. This ensures modularity and adherence to the **SOLID principles**.

### Hooks
- **`useChartData`**
  Uses `useMemo` to memoize data formatting, preventing unnecessary re-renders and improving overall performance and readability.

- **`useFilterBrands`**
  Encapsulates filtering logic for brands and categories, keeping components lightweight and focused.

### Data Handling
- Null values are replaced with `0` to ensure charts render without breaking.
- This replacement occurs during data mapping, not in the global state, preserving it as the single source of truth.
- Advantages:
  - Tables clearly indicate missing data.
  - Calculations and chart plotting are simplified.

### Chart Data Structure
Datasets follow this structure:

```ts
{
  label: string;
  data: number[];
  borderColor: string;
  backgroundColor: string;
}
````

- Enables plotting categories of all brands across the date range.
- Filtering supports both brand-specific and category-specific selections.
- Cumulative week-over-week values are calculated during formatting when enabled.

### Design Approach

- Robust single implementation handles all filtering scenarios.
- Efficiency prioritized for chart and table rendering.

---

## AI Integration

The AI assistant extends the dashboard by:

- Generating reports
- Predicting sales trends
- Detecting anomalies
- Navigating views via natural language (e.g., switching between normal and cumulative)

```

```
