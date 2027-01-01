# github-issue-template-collection

[![Test](https://github.com/FahimFBA/github-issue-template-collection/actions/workflows/test.yml/badge.svg)](https://github.com/FahimFBA/github-issue-template-collection/actions/workflows/test.yml)

Collections of a lot of Issue Templates for your GitHub repository

[![Demo: a vague issue, the 64 templates, and the Claude Code plugin adding two of them to a repository](assets/demo.gif)](https://www.youtube.com/watch?v=ISA6_24ldt8)

[Watch the demo with sound on YouTube](https://www.youtube.com/watch?v=ISA6_24ldt8) (28 seconds), or [download the silent MP4](https://github.com/FahimFBA/github-issue-template-collection/raw/main/assets/demo.mp4) (3.3 MB).

This collection has 64 templates for software, operations, community, data, games, hardware and more.

## How to use

1. Pick a template from the list below.
2. Copy the file into `.github/ISSUE_TEMPLATE/` in your repository. Put it directly in that folder, because GitHub does not read subfolders.
3. Edit the title, labels and questions to suit your project. Create any labels that do not exist yet, or GitHub will not apply them.
4. Commit to your default branch. The template then appears under **Issues → New issue**.

Pick only the few templates you need, since a long list makes it harder to open an issue. To add contact links or turn off blank issues, start from [config.example.yml](templates/config.example.yml).

## Use with Claude Code

Install this collection as a plugin, and Claude can help you choose templates and copy them into your project. Run these commands in Claude Code:

```text
/plugin marketplace add FahimFBA/github-issue-template-collection
/plugin install issue-templates@github-issue-template-collection
```

Then open your project and describe what you need:

```text
/issue-templates:issue-templates bug report and incident templates for a web API
```

You can also leave out the description to get suggestions, or just ask Claude to add issue templates.

## Templates

### Essentials

These are also the active templates for this repository.

| Template | Use it to |
| --- | --- |
| [🪲 Bug Report](.github/ISSUE_TEMPLATE/bug_report.md) | Report a bug |
| [💡 Feature Request](.github/ISSUE_TEMPLATE/feature_request.md) | Suggest a feature |
| [⚡ Other](.github/ISSUE_TEMPLATE/other_issue.md) | Report anything that does not fit another category |

### Bugs and defects

| Template | Use it to |
| --- | --- |
| [💥 Crash Report](templates/bugs/crash-report.md) | Report an application crash or unexpected exit |
| [⏪ Regression](templates/bugs/regression.md) | Report something that worked in an earlier version |
| [🐌 Performance Issue](templates/bugs/performance-issue.md) | Report slowness or high resource use |
| [🎨 UI Bug](templates/bugs/ui-bug.md) | Report a visual or layout problem |
| [🎲 Flaky Test](templates/bugs/flaky-test.md) | Report a test that passes and fails without code changes |
| [🧩 Compatibility Issue](templates/bugs/compatibility-issue.md) | Report a problem on one platform, browser or dependency version |
| [🗃️ Data Loss or Corruption](templates/bugs/data-integrity.md) | Report missing, duplicated or incorrect stored data |

### Features and ideas

| Template | Use it to |
| --- | --- |
| [✨ Enhancement](templates/features/enhancement.md) | Improve something that already exists |
| [👤 User Story](templates/features/user-story.md) | Describe a need from the user's point of view |
| [🔌 Integration Request](templates/features/integration-request.md) | Request support for another tool or service |
| [🔗 API Change Proposal](templates/features/api-change.md) | Propose a new or changed API |
| [📜 Request for Comments](templates/features/rfc.md) | Propose a substantial change for discussion |

### Documentation and translation

| Template | Use it to |
| --- | --- |
| [📝 Documentation Error](templates/documentation/documentation-error.md) | Report incorrect, outdated or unclear documentation |
| [📚 Documentation Request](templates/documentation/documentation-request.md) | Ask for documentation that does not exist yet |
| [🌍 Translation](templates/documentation/translation.md) | Add or correct a translation |
| [⛓️ Broken Link](templates/documentation/broken-link.md) | Report a dead or misdirected link |

### Questions and support

| Template | Use it to |
| --- | --- |
| [❓ Question](templates/support/question.md) | Ask how something works |
| [📦 Installation Problem](templates/support/installation-help.md) | Get help with installing or upgrading |
| [💬 General Feedback](templates/support/feedback.md) | Share your experience with the project |

### Security and privacy

| Template | Use it to |
| --- | --- |
| [🔒 Security Contact Request](templates/security/security-contact-request.md) | Ask for a private channel to report a vulnerability |
| [🛡️ Security Hardening](templates/security/security-hardening.md) | Suggest a preventive security improvement |
| [🚨 Vulnerable Dependency](templates/security/vulnerable-dependency.md) | Report a dependency with a published advisory |
| [🕵️ Privacy Concern](templates/security/privacy-concern.md) | Raise a concern about data collection or handling |

### Accessibility

| Template | Use it to |
| --- | --- |
| [♿ Accessibility Issue](templates/accessibility/accessibility-issue.md) | Report a barrier for people with disabilities |

### Engineering and maintenance

| Template | Use it to |
| --- | --- |
| [✅ Task](templates/engineering/task.md) | Track a small, well-defined piece of work |
| [🗺️ Epic](templates/engineering/epic.md) | Group related issues under one larger goal |
| [♻️ Refactor](templates/engineering/refactor.md) | Improve code structure without changing behavior |
| [🏗️ Technical Debt](templates/engineering/technical-debt.md) | Record a shortcut that needs repayment |
| [⬆️ Dependency Update](templates/engineering/dependency-update.md) | Plan a dependency upgrade |
| [🌅 Deprecation](templates/engineering/deprecation.md) | Plan the removal of a feature or API |
| [🧪 Test Coverage](templates/engineering/test-coverage.md) | Request tests for untested behavior |
| [🔬 Research Spike](templates/engineering/spike.md) | Time-box an investigation |
| [🏛️ Architecture Decision](templates/engineering/architecture-decision.md) | Record a significant technical decision |

### DevOps and operations

| Template | Use it to |
| --- | --- |
| [🚦 CI Failure](templates/devops/ci-failure.md) | Report a broken build or pipeline |
| [🔥 Incident Report](templates/devops/incident-report.md) | Coordinate a live outage or degradation |
| [🔍 Postmortem](templates/devops/postmortem.md) | Learn from an incident without blame |
| [🚀 Deployment](templates/devops/deployment.md) | Plan and track a deployment |
| [🖥️ Infrastructure Change](templates/devops/infrastructure-change.md) | Request or plan a change to infrastructure |

### Project and release management

| Template | Use it to |
| --- | --- |
| [🏷️ Release Checklist](templates/project/release-checklist.md) | Prepare and publish a release |
| [🗓️ Meeting](templates/project/meeting-notes.md) | Share an agenda and record decisions |
| [🗳️ Decision Needed](templates/project/decision-needed.md) | Ask the team to choose between options |
| [🔄 Retrospective](templates/project/retrospective.md) | Review a sprint, release or project |

### Community and governance

| Template | Use it to |
| --- | --- |
| [🌱 Good First Issue](templates/community/good-first-issue.md) | Describe a task for a new contributor |
| [🎉 Event Proposal](templates/community/event-proposal.md) | Propose a meetup, workshop or hackathon |
| [🙋 Maintainer Application](templates/community/maintainer-application.md) | Apply or nominate someone to help maintain the project |
| [🌟 Project Showcase](templates/community/showcase.md) | Share something built with this project |
| [🤝 Conduct Contact Request](templates/community/conduct-contact-request.md) | Ask for a private channel to raise a conduct concern |

### Data and AI

| Template | Use it to |
| --- | --- |
| [🤖 Model Behavior Issue](templates/data-and-ai/model-issue.md) | Report incorrect, biased or unsafe model output |
| [📊 Dataset Issue](templates/data-and-ai/dataset-issue.md) | Report a problem in a dataset |
| [⚗️ Experiment](templates/data-and-ai/experiment.md) | Plan and record an experiment |

### Games, hardware, design and content

| Template | Use it to |
| --- | --- |
| [🎮 Game Bug](templates/specialized/game-bug.md) | Report a gameplay, graphics or multiplayer bug |
| [⚖️ Game Balance](templates/specialized/game-balance.md) | Suggest a change to game balance |
| [🔧 Hardware or Firmware Issue](templates/specialized/hardware-issue.md) | Report a board, device or firmware problem |
| [🖌️ Design Request](templates/specialized/design-request.md) | Request an icon, mockup or other design work |
| [✍️ Content Proposal](templates/specialized/content-proposal.md) | Propose an article, video or tutorial |
| [🎓 Course Material Correction](templates/specialized/course-correction.md) | Report an error in a lesson or exercise |

### YAML issue forms

Forms with required fields and dropdowns.

| Form | Use it to |
| --- | --- |
| [🪲 Bug Report](templates/forms/bug-report.yml) | Report a reproducible problem |
| [💡 Feature Request](templates/forms/feature-request.yml) | Suggest a new capability |
| [📝 Documentation](templates/forms/documentation.yml) | Report a documentation problem or gap |
| [❓ Question](templates/forms/question.yml) | Ask how something works |
| [♿ Accessibility Issue](templates/forms/accessibility.yml) | Report an accessibility barrier |

## Contributing

Is a template missing? See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add one and run the tests. Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

To report a vulnerability, see the [security policy](SECURITY.md).

## License

[MIT](LICENSE), except the [Code of Conduct](CODE_OF_CONDUCT.md), which is adapted from the Contributor Covenant under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
