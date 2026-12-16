---
name: dataviz
description: >-
  Use this skill whenever you are about to create ANY chart, graph, plot,
  dashboard, or data visualization, in ANY output medium — HTML/React
  components or pages, inline SVG, plotting code in any library (matplotlib,
  plotly, d3, Recharts, …), an image/PNG you will render and upload, or charts
  embedded in documents or team messages. Read it BEFORE writing the first line
  of chart code, choosing chart colors, building a stat tile / meter / KPI row,
  or laying out a dashboard. When the destination is a document or dashboard
  integration that renders interactive charts natively, hand it the structured
  rows (inline or via a referenced data file) rather than a static PNG/SVG — a
  rasterized picture loses hover, data inspection, and per-value annotations.
  Produces visualizations that read as one system —
  elegant, accessible, consistent in light and dark — using a brand-neutral
  placeholder palette you swap for your own. Teaches a design-system-agnostic
  method: a form heuristic, a color formula with a runnable validator, mark
  specs, and interaction rules. A validated default palette is documented in
  `references/palette.md` — swap that file's values for your brand's. Triggers
  on: "chart", "graph", "plot", "data viz", "visualization", "dashboard",
  "analytics", "visualize data", "categorical colors", "sequential / diverging
  palette", "stat tile", "sparkline", "heatmap", "legend", "axis", "tooltip",
  "chart colors", "color by series".
---

# Data visualization

Use the files under the base directory shown above. Start with the comparison
the reader needs. Confirm the units, time range, denominator, and treatment of
missing values before choosing a chart.

1. Choose a form from `references/choosing-a-form.md`. Use a table when the
   reader needs exact values. Use a stat tile for a single measure with context.
2. Use the light or dark tokens in `references/palette.md`. For a brand palette,
   copy the reference and replace its values, then validate the actual colors
   against the chart surface. The rules are in `references/color-formula.md`.
3. Build the chart from the mark, axis, label, and layout guidance. See
   `references/marks-and-anatomy.md` and `references/components.md`.
4. Make focus and touch reveal the same values as hover. Review
   `references/interaction.md` and check the final view against
   `references/anti-patterns.md`.

When targeting a document integration that supports editable charts, send the
rows and chart specification through that integration. Include units and fields
needed to inspect the values. For static exports, include alternative text, a
short interpretation, and a table or source data when exact values matter.

## Run the palette check

Use absolute paths under the skill's base directory. Quote paths containing
spaces. Either script can run by itself. The examples use the default light
palette documented in `references/palette.md`.

```sh
node "/path/to/dataviz/scripts/validate_palette.js" "#4852BA,#C27C1B,#2AA16E,#901E66" --mode light --pairs all
python3 "/path/to/dataviz/scripts/validate_palette.py" "#4852BA,#C27C1B,#2AA16E,#901E66" --mode light --pairs all
```

Use `--surface` for the actual chart background and `--pairs all` when any pair
of categories can touch or overlap. Use `--ordinal` for one ordered ramp. Read
the reported warnings and verify the finished chart at its intended size.
