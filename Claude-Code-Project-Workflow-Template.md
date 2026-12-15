# Reusable Claude Code Project Workflow

Use this template when starting a website or another software project with Claude Code. Fill in the project brief first, then work through the prompts in order. Review each milestone before moving to the next.

## 1. Project brief

Copy this section and replace the bracketed fields:

```text
Project name: [NAME]
Project type: [WEBSITE / WEB APP / MOBILE APP / API / AUTOMATION / OTHER]
Goal: [WHAT SHOULD THIS PROJECT DO?]
Target users: [WHO WILL USE IT?]
Problem to solve: [WHAT NEEDS TO BE BETTER OR POSSIBLE?]
Core requirements: [LIST THE ESSENTIAL FEATURES OR OUTCOMES]
Reference material: [URLS, FILES, SCREENSHOTS, OR NONE]
Existing repository or preferred stack: [REPOSITORY / TECHNOLOGY / NOT SURE]
Constraints: [TIMELINE, BUDGET, PLATFORM, COMPATIBILITY, OR OTHER]
Out of scope: [WHAT SHOULD NOT BE BUILT?]
Acceptance criteria: [HOW WILL WE KNOW THE WORK IS DONE?]
```

For a website, also provide any known brand direction, pages, content, assets, contact details, and integrations. For a non-website project, provide its important inputs, outputs, users, interfaces, and operating environment.

## 2. Prompt One: inspect and plan (no edits)

Paste this into Claude Code with the completed brief:

```text
I want to work on this project:

[PASTE THE COMPLETED PROJECT BRIEF]

First inspect the repository and relevant reference material. Do not edit files yet.

Report:
1. The existing architecture, tools, conventions, and important files.
2. Existing functionality or assets that should be reused or preserved.
3. Gaps, conflicts, risks, and information I need to clarify.
4. A proposed implementation plan broken into small, reviewable milestones.
5. Acceptance checks for each milestone.

Do not assume missing requirements or invent business facts. Do not replace unrelated work. Ask for clarification if a decision would significantly change the scope or implementation. Wait for my approval before making changes.
```

Review the findings, answer open questions, and approve or adjust the plan before continuing.

## 3. Prompt Two: implement one milestone

Use this prompt for the first approved milestone. Repeat it with the next milestone only after reviewing the previous result:

```text
Implement only this approved milestone:

[MILESTONE AND ITS ACCEPTANCE CRITERIA]

Follow the repository's existing patterns and preserve unrelated work. Keep the change focused, use appropriate types and validation, and report errors explicitly. Do not add unapproved features, dependencies, integrations, or infrastructure.

Before finishing:
- Run the smallest relevant existing tests, lint, build, or type-check commands.
- Fix issues caused by this change.
- Report changed files, validation results, assumptions, and anything blocked or incomplete.

Stop after this milestone and wait for my review.
```

## 4. Prompt Three: continue with the next milestone

After approving the previous milestone, paste:

```text
Continue with the next approved milestone from our plan:

[NEXT MILESTONE AND ITS ACCEPTANCE CRITERIA]

Build on the existing implementation; do not redo completed work or expand the scope. Follow the same repository conventions and validation requirements. Run the relevant checks, summarize the changes and results, and stop for review.
```

## 5. Prompt Four: final verification and handoff

When all approved milestones are implemented, paste:

```text
Review the completed project against the original brief, approved plan, and acceptance criteria:

[PASTE BRIEF OR REFER TO THE DISCUSSION]

Check the relevant behavior, edge cases, error states, accessibility or security considerations, and documentation. For a website, also check responsive layouts, navigation, forms, and page metadata where applicable. For other project types, check the relevant interfaces, data handling, and runtime conditions.

Fix only issues within the approved scope. Run the most relevant existing verification commands and report:
- What is complete
- Tests and checks run, with results
- Any remaining limitations, assumptions, or launch steps

Do not claim a check passed if it was not run.
```

## Working rules

- Keep each prompt focused on one phase or milestone.
- Inspect before editing; agree on the plan before implementation.
- Prefer small end-to-end slices that can be reviewed and tested.
- Use verified project facts and authorized reference assets.
- Protect secrets and personal data; do not put credentials in source code.
- Ask before destructive changes, external services, paid resources, or significant scope decisions.
- Reuse existing project conventions and run targeted checks after each milestone.

## Example

For the MAB Global website recreation, use this workflow with the project-specific brief in [Claude-Code-MAB-Global-Website-Prompt.md](./Claude-Code-MAB-Global-Website-Prompt.md).
