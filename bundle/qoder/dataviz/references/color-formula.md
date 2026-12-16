# Use color for a defined task

Choose categorical hues for identity, a sequential lightness ramp for
magnitude, and a diverging ramp for values on either side of a meaningful
midpoint. Use an accent for the comparison the reader needs to see first.
Use a neutral line or surface for context.

Assign categories in the order given in the selected palette. Keep assignments
across charts and across light and dark modes. When categories exceed the
available slots, split the view or add distinct marker shapes or line styles.
Give continuous color scales labeled stops and name the midpoint.

Run either palette script with the color hexes and the actual surface. Check
adjacent categories for a series of neighboring marks. Use `--pairs all` when
any pair can overlap, touch, or be adjacent. Review the following results.

- Categorical lightness uses the selected theme's Oklab lightness band. Chroma
  must be at least 0.10 to serve as a hue in the default palette.
- Normal-vision separation must be at least 15 in Oklab distance multiplied by 100. Under simulated protan and deutan vision, below 6 fails and below 8
  calls for a label, shape, gap, or texture. The tritan result is reported
  alongside those checks.
- Aim for 3:1 or higher between meaningful marks and the surface. A categorical
  result below 3:1 calls for visible labels or a table. Text labels have their
  own contrast requirements.
- An ordered ramp uses one hue with a spread of at most 40 degrees. Supply the
  ramp in either lightness direction with steps of at least 0.06 and at least
  2:1 against the surface at its weakest point.
- Confirm hue order and that the actual plotted colors match documented tokens
  by inspecting the implementation. Check translucent colors after compositing.

The scripts calculate these properties for sRGB input. Always render the result
at its intended size and check that the key comparisons read in grayscale or
without color. The simulation is a diagnostic for palette adjustment.

- [Oklab conversion and perceptual coordinates](https://bottosson.github.io/posts/oklab/)
- [Machado's color vision simulation matrices, appendix A](https://www.inf.ufrgs.br/~oliveira/students_dissertations/Masters/Gustavo_Machado_Masters_thesis_UFRGS_2010.pdf#page=73)
- [W3C guidance for non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)
