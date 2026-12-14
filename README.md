# Beyond Compliance

A short, accessible learning experience about the gap between meeting a minimum requirement and being resilient when conditions change. It uses the 1912 Titanic disaster as a carefully sourced case study, then invites learners to apply the ideas to modern organizations.

The site distinguishes the historical record from present-day interpretation. It does not suggest that modern AI existed on the Titanic or caused any part of the disaster, and it treats historical analogies as prompts for reflection—not proof that different incidents are equivalent.

## View the site

The learning site is published on GitHub Pages: <https://buildforequality.github.io/beyond-compliance/>.

To preview it locally, open `index.html` in a browser, or serve the repository:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Learning experience

- **Historical timeline:** A concise account of the ice messages, collision, sinking, and inquiry findings.
- **Evidence and interpretation:** Historical statements are labeled and linked to inquiry records; organizational lessons are presented separately.
- **Scenario exercise:** A fictional AI-assisted invoice-screening rollout asks learners to choose how they would respond to a recurring warning. It returns a discussion prompt, not a score or prediction.

The scenario has no underlying probability or performance metric. Its responses are qualitative prompts about escalation, independent review, operating limits, and decision ownership. It collects no data.

## Source notes

- The historical boat figures, times, inquiry findings, and period regulations are drawn from the 1912 British formal investigation, *Loss of the steamship “Titanic”* (Command paper Cd. 6352). The Internet Archive copy is a digitized reproduction of the official report: [read the report](https://archive.org/details/losssteamshipti00titgoog).
- The U.S. Senate investigation is represented in an edition of its official hearing transcripts: [*The Titanic disaster hearings: the official transcripts of the 1912 Senate investigation*](https://archive.org/details/titanicdisasterh00kunt). This is a 1998 reprint of selected testimony and evidence, not the original 1912 government printing.

The British inquiry is the primary source for the specific claims used in the lesson. Its recorded total of 2,201 people aboard is reported as the inquiry's tally; historical counts can differ across records. Interpretive claims about modern organizations are explicitly presented as applications, not as findings of the inquiries.

## Checks

Run the focused page-content tests with Python 3:

```sh
python3 -m unittest discover -s tests
```

The site uses only HTML, CSS, and browser JavaScript; the tests and site have no package dependencies, external APIs, or build step.
