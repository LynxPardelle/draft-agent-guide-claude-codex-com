# Agent Lab authoring

Share [Agent Lab](https://agentlab.zoolandingpage.com.mx/) and its lesson paths. Keep the draft identifier and asset paths under `agent-guide-claude-codex.com`. The five approved public hostnames live in `site-config.json`. Regenerate every page after a canonical origin change, then verify HTTPS redirects from secondary hosts with a lesson path and campaign query.

This directory holds the lesson source and the native Zoolanding component generator. Edit the source modules, then run `node tools/guide/build.mjs` and `node --test tools/guide/guide.test.mjs` from the draft root. The build reads the shared site configuration and the existing default dialog settings. It refreshes the route manifest, shared loading preferences, page payloads, lesson Markdown, tutor prompts and example skills. The output must be reviewed and committed with its source. It needs no production script or new service.

- `core.mjs` defines the ordered units, the date-sensitive overview and common lessons.
- `claude.mjs`, `codex.mjs`, `bases.mjs`, `profundiza.mjs` and `practica.mjs` contain the tutorials and exercises.
- `archive.mjs` provides optional practice and diagram names. Keep references to retired diagrams out of the rendered content.
- `repaso.mjs` holds the ten review decks.
- `build.mjs` creates the course, search index, native interactions and companion resources under [materiales](../../materiales/tutor.md).

Before another edition, check vendor changelogs, eligibility and installation paths again. Update the date and examples together. When a lesson changes, compare its code blocks with the generated Markdown and review relevant examples with both positive and negative cases. Text links refer to the public main branch. Check them against the published edition after promotion.

Browser review includes direct URLs on desktop and mobile, search by typing and choosing a result, the answer and hint controls, a diagram dialog, the diagnostic choices, checklist completion and navigating between review decks. All interactive state is scoped to the current page.
