# Design principles

## Find the decision

Identify who is using the screen, what brought them here and what they need to accomplish. Look at the existing flow, available data, permissions and adjacent screens. Use the request to resolve priorities. Ask for clarification only when the remaining choice would materially change the outcome.

- A visitor evaluating a product needs a concrete benefit, credible evidence and a way to try it.
- A returning user often needs to resume work or see what changed. Keep recent work and frequent actions easy to reach.
- Someone investigating a problem needs evidence, scope and a safe way to act. Technical detail can be essential here.

Use these differences to decide what deserves space. For example, a first visit to a library might invite the user to import a file. Once files exist, search and the file list become more valuable than an introduction.

## Decide how much to change

For a new product, start with a representative task and realistic content. Try the same design with a first-time user and a returning user who has accumulated data. Let those cases guide the navigation, density and defaults before reusing the pattern elsewhere.

For maintenance, trace the route from its entry point through completion. Compare the nearest similar screen and inspect the shared component behind it. If the problem appears in one context, adjust that usage. If the shared component causes it, check the other consumers before changing its defaults.

For a redesign, preserve useful shortcuts, permissions and paths back to work in progress. Compare the old and new flows using the same task. Check whether the change resolves the original friction or simply moves it to a different step.

## Choose what to show

- Prioritize information that helps people decide or act. Add a summary metric only when it changes a decision. Keep a direct path to the underlying items.
- Group related actions near the objects they affect. Put occasional options behind a clearly labeled control. Keep costs, audience, permissions and irreversible consequences visible before commitment.
- Match the structure to the task. A comparison benefits from aligned values, editing benefits from uninterrupted working space, and exploration benefits from recognizable previews.
- Preserve working functionality when simplifying a screen. Keep role and account boundaries intact. Check whether removing a control would strand an existing workflow.

## Reveal detail when it matters

For example, an export form can show format and destination up front and group encoding options under “Advanced”. If a hidden option changes the output, summarize its current effect near the action. Expand the relevant section when validation fails so the user can reach the field. Keep essential technical details visible for audiences who use them on every run.

## Write for the audience

Use the terms people already see in the product. Name the outcome in the action label, such as “Save draft” or “Send invitation”. Include the affected object when there is room for doubt. Use plain language for common tasks and precise domain terms where the audience needs them.

Represent actual capabilities. Clearly identify samples, previews and unavailable features. Avoid fabricated activity, unsupported claims and controls that imply a change has happened.

## Review the result

Walk through one realistic task. Can someone tell where they are, what they can do, what will happen and whether it worked? Remove elements that compete with those answers without helping another important task.
