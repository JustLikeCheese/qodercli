# Default palette

These brand-neutral sRGB values use fixed slots. Use the same slot for a series
in both themes and in every related view.

| Role           | Light     | Dark      |
| -------------- | --------- | --------- |
| Chart surface  | `#FFFFFF` | `#191919` |
| Primary text   | `#20242A` | `#F3F5F7` |
| Secondary text | `#525963` | `#BEC4CD` |
| Grid           | `#E2E6EC` | `#383E46` |
| Categorical 1  | `#4852BA` | `#6265F4` |
| Categorical 2  | `#C27C1B` | `#AD6F24` |
| Categorical 3  | `#2AA16E` | `#22A28D` |
| Categorical 4  | `#901E66` | `#BC316D` |
| Categorical 5  | `#4940CB` | `#7F4BCC` |
| Categorical 6  | `#A69037` | `#AC9F25` |
| Categorical 7  | `#DE1FD7` | `#BC09C9` |
| Categorical 8  | `#3CA607` | `#51862D` |

The full sets pass adjacent-pair checks on their documented surfaces. The
first four slots in each set also pass all-pair checks. Use shape or direct
labels when the plotted marks mix more than four categories and retest the
exact set that appears together.

For a sequential scale, use light-theme `#5999D1`, `#2E78B8`, `#1E5895`,
`#10396B`, or dark-theme `#296BA6`, `#3386C9`, `#54A5E6`, `#83C4FA`.
Order the steps from weakest to strongest emphasis. Label the scale.
For a diverging scale, use a labeled neutral midpoint with separate blue and
orange ramps that reach comparable visual strength at each end.

Run `scripts/validate_palette.js` or `scripts/validate_palette.py` against the
surface and mode used by the chart. Supply colors in slot order. Copy this
table into your project's design references and replace its values when using
a brand palette.
