---
name: issue-templates
description: Browse, choose and install GitHub issue templates from a ready-made collection (bugs, features, security, DevOps, data and AI, games and more). Use when the user wants to add, set up, find or customize GitHub issue templates or issue forms for a repository.
argument-hint: "[template name or need]"
---

# GitHub issue templates

Help the user choose templates from this collection and add them to their current project.

User's request, which may be empty: $ARGUMENTS

## Where things are

- Catalog: the "Templates" section of `${CLAUDE_PLUGIN_ROOT}/README.md`. Its links are relative to `${CLAUDE_PLUGIN_ROOT}`.
- Templates: `${CLAUDE_PLUGIN_ROOT}/templates/<category>/`, with YAML issue forms in `templates/forms/`.
- Essential bug, feature and other templates: `${CLAUDE_PLUGIN_ROOT}/.github/ISSUE_TEMPLATE/`.
- Issue chooser settings: `${CLAUDE_PLUGIN_ROOT}/templates/config.example.yml`.

Treat the collection as read-only. Write only to the user's project.

## Steps

1. Read the catalog. Never offer a template that is not in it.
2. Choose templates.
   - If the user named specific templates, use those.
   - If they described a need, suggest the closest matches, usually two to five, with a short reason for each.
   - If they gave no details, look at the project briefly, suggest a small starter set and list the categories they can browse.
   - Unless the user already named the templates, wait for their choice before writing files.
3. Check `.github/ISSUE_TEMPLATE/` at the root of the user's repository. If a file with the same name or purpose exists, show the difference and ask before replacing it.
4. Copy each chosen file directly into `.github/ISSUE_TEMPLATE/`. Do not create subfolders, because GitHub ignores them. Keep the original file extension.
5. Customize only what the user asks for. Keep the `name` and `about` keys in Markdown templates, and `name`, `description` and `body` in YAML forms.
6. If the user wants `config.yml`, replace every `OWNER/REPO` placeholder with the real repository. Ask if you cannot determine it.
7. Report the files added and the labels they use. Labels that do not exist in the repository are not applied, so offer to create the missing ones.

Do not commit, push or create labels unless the user asks. Templates appear on GitHub once they are on the default branch.
