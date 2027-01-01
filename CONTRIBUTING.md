# Contributing

Thanks for helping improve this collection. Corrections and new templates are both welcome.

## Add a template

1. Check the [README](README.md) to make sure a similar template does not exist.
2. Add one file to the matching folder in `templates/`. Use a lowercase name with hyphens, such as `crash-report.md`. YAML issue forms go in `templates/forms/`.
3. Add a row to the matching table in the README, and update the total near the top.
4. Run the tests.

A Markdown template needs `name`, `about`, `title` and `labels` in its front matter. Put guidance in HTML comments so that it does not appear in the submitted issue.

Please submit the template itself rather than a link to another repository. Contribute only text that you wrote or have permission to share under the [MIT license](LICENSE). Templates that need their own license or copyright notice are not accepted, because everything here should be simple to copy under one license. Promotional links are not accepted either.

Files in `.github/ISSUE_TEMPLATE/` are the active templates for this repository, so new templates do not belong there.

## Run the tests

You need Node.js 22 or later.

```sh
npm ci
npm test
```

The same tests run on every pull request.

## Release a plugin update

Maintainers: raise `version` in `.claude-plugin/plugin.json` and add a matching section to [CHANGELOG.md](CHANGELOG.md). Installed users receive changes only when the version changes.
