# Repository Instructions

These instructions apply to the entire repository. Follow any more specific
instructions in a subdirectory as well, unless they conflict with the user's
request.

## Project Overview

This is a static educational website, primarily in Catalan, built with HTML,
CSS, and vanilla JavaScript. It provides exercises for primary-school children
aged 6–12. Browser tests use Playwright.

## Working Guidelines

- Inspect the relevant pages, scripts, and tests before making changes.
- Keep changes focused on the request. Follow the existing structure, naming,
  formatting, and browser-support patterns; avoid unrelated rewrites.
- Organize every exercise under its subject area (for example, English,
  mathematics, or geography). Follow the existing subject-based directory
  structure rather than adding exercises to an unrelated location.
- Design each complete exercise to print on a single A4 sheet. Check print
  layout as well as on-screen layout when changing an exercise.
- When reference material could accompany an exercise, ask the user whether it
  should be included. For example, ask whether a country list should appear
  with an exercise about European countries and capitals.
- Always communicate with the user in Catalan. Keep learner-facing content in
  the language and tone appropriate to the existing exercise.
- Be patient and encouraging with learners aged 6–12. If a learner is using
  AI, source code, or Git and gets stuck, explain the next steps in simple,
  age-appropriate language and help them make progress without assuming prior
  technical knowledge.
- Preserve educational correctness, including exercise answers, scoring, and
  map labels. Update related tests when behavior changes.
- Keep pages usable on different screen sizes and maintain semantic HTML,
  keyboard access, and clear labels when changing the interface.
- Avoid adding dependencies, frameworks, build steps, or generated files unless
  the task requires them.
- Do not commit or deploy unless explicitly asked.
- Never push directly to `master`. If the requester is not the GitHub
  repository owner, submit changes through a pull request rather than pushing
  changes directly to `master`. If ownership is unclear, do not push to
  `master`; ask the user or use a pull request.

## Validation

- Use Node.js 20 or later.
- Run `npm test` for changes that affect pages, scripts, or browser behavior.
- If a relevant test cannot be run, explain why; report only checks that were
  actually performed.

## Handoff

Summarize the changes and validation performed. Call out any remaining issues or
decisions needed from the user.
