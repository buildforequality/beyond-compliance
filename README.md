# Beyond Compliance

An accessible learning experience about the gap between meeting a minimum requirement and being resilient when conditions change. A carefully sourced Titanic case study leads into a practical, fictional business tabletop exercise.

The site separates the historical record from modern interpretation. It does not suggest AI existed or was involved in the historical incident. Historical analogies are prompts for discussion, not proof that different incidents are identical.

## View the site

The learning site is published on GitHub Pages: <https://buildforequality.github.io/beyond-compliance/>.

To preview it locally, open `index.html` in a browser, or serve the repository:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Learning and tabletop exercise

- **Historical timeline:** A concise account of ice messages, collision, foundering, boat capacity, and the inquiry’s findings.
- **Evidence versus application:** Links to the 1912 British formal investigation appear with the relevant claims; modern organizational lessons are labeled separately.
- **Facilitated tabletop:** Set a team, business service, facilitator role, decision authority, and impact area. Facilitation notes outline preparation, cross-functional participation, and a 15–20 minute flow. Work through three injects: a pre-release warning, an operational signal, and pressure to decide whether to resume.
- **Decision record:** For each stage, select a response and record an accountable role, review date, evidence or stop trigger, and any unresolved concern or dissent. The completed record can be printed or downloaded as Markdown for review in your organization’s approved tracking system.

The fictional AI-assisted invoice-screening scenario is a discussion aid, not a forecast, risk score, or prescribed policy. Options surface trade-offs; they do not have one universally correct answer. The export is a draft exercise artifact, not an approved incident plan.

### Privacy and operational use

The site has no backend, external APIs, analytics, or account requirement. Session details stay in page memory and are cleared when the page is reloaded or the exercise is ended. They are not sent to a server. Use roles rather than personal names, and do not enter confidential, customer, payment, or other sensitive information. Downloaded records should be handled under your organization’s data-handling rules. Before operational use, replace exercise assumptions with verified facts and approved procedures, then confirm owners and deadlines with the people responsible.

## Source notes

- The historical boat figures, times, inquiry findings, and period regulations are drawn from the 1912 British formal investigation, *Loss of the steamship “Titanic”* (Command paper Cd. 6352). The Internet Archive copy is a digitized reproduction of the official report: [read the report](https://archive.org/details/losssteamshipti00titgoog).
- The U.S. Senate investigation is represented in an edition of its official hearing transcripts: [*The Titanic disaster hearings: the official transcripts of the 1912 Senate investigation*](https://archive.org/details/titanicdisasterh00kunt). This is a 1998 reprint of selected testimony and evidence, not the original 1912 government printing.

The British inquiry is the primary source for the specific historical claims in the lesson. Its recorded total of 2,201 people aboard is reported as the inquiry’s tally; historical counts can differ across records. Interpretive claims about modern organizations are applications, not findings of the inquiries.

## Checks

Run the focused content and tabletop structure tests with Python 3:

```sh
python3 -m unittest discover -s tests
```

The site uses only HTML, CSS, and browser JavaScript; there are no package dependencies or build step.
