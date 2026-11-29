# Prototype

Recommended when a design or behavioural decision is cheaper to settle by building a throwaway than by
asking. The prototype is an instrument, not the first draft of the product.

1. Resolve the capability `prototype` against `../references/capabilities.md`. Installed: read that
   file at the path it resolved to and follow it as written. Missing: follow steps 2 to 5 here and say
   the upstream shape did not run. Done when the layer that won is named.
2. Name the decision the prototype exists to make: a layout, an interaction, a density, or a behaviour,
   a timing, an approach. No decision means no prototype, and the work goes to `feature`. Done when the
   decision is one sentence.
3. Where the design space is open, gather references and let the user pick a direction before building.
   Skip this when the direction is already set. Done when a direction exists or is stated as fixed.
4. Build it in an isolated scratch directory, throwaway, with the lightest thing that renders the idea,
   and no production framework, tests or abstractions. Several alternatives go behind one switcher with
   each variant labelled. Done when the variants run.
5. Observe the thing being decided: screenshot each variant and drive its interaction on the real
   surface, or print the timing or output. The observation is the test here, not an assertion. Done when
   the evidence exists for each variant.
6. Present the variants, the tradeoffs and one recommendation, and hand the chosen direction to
   `feature` for the real build. Done when the reply says plainly that the prototype is throwaway.

Reply: the variants explored, the evidence per variant, the tradeoffs, the recommendation, the scratch
path, and every skipped step with its reason.
