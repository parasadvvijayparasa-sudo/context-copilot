# Context Copilot

**Context Copilot** is an Atlassian Forge + Rovo agent that summarizes Jira projects, flags blockers and risks, and generates status digests directly inside Ask Rovo.

Built for **Codegeist 2026**.

## Key Features / Rovo Actions

- **`get-project-summary`** — Retrieves a concise overview of issues in a Jira project.
- **`get-project-blockers`** — Finds blocked, in-progress, or high-priority issues that may need attention.
- **`get-status-digest`** — Reports issue counts by status and identifies unassigned work.
- **Graceful fallback handling** — Invalid or empty project keys receive a clear validation response, and missing Jira data or empty projects are reported without guessing.

## Tech Stack & Architecture

- **Atlassian Forge** — Hosts the app and resolves Rovo actions.
- **`rovo:agent`** — Provides the Context Copilot conversational agent in Ask Rovo.
- **`rovo:skill`** — Uses `skills/rovo-skill/SKILL.md` to route project questions to the appropriate Rovo action.
- **Jira REST API** — Retrieves Jira work data through the read-only `read:jira-work` scope.
- **Runs on Atlassian** — Designed to run within Atlassian's managed Forge runtime.

Context Copilot processes Jira project information in response to a Rovo request. It does not maintain a separate copy of Jira data or store personal data.

## Example Prompts

Try the demo project key `LEO`:

- "Summarize project LEO"
- "What blockers or risks exist in LEO?"
- "Give me a status digest for LEO"
- "How many unassigned issues are in LEO?"

To see the graceful fallback behavior, try an invalid or empty project key:

- "Summarize project XYZ"
- "Give me the blockers for XYZ"
- "Get a status digest for project "

## Privacy & Security

Context Copilot requests access only through the Jira `read:jira-work` scope. It uses read-only Jira REST API calls to retrieve project and issue data for the current request.

The app stores no personal data. No project or issue information is persisted in Forge storage, and this repository serves as the app's Privacy Policy reference.

## Local Development & Deploy

Run manifest and app validation:

```bash
forge lint
```

Deploy to the development environment:

```bash
forge deploy -e development
```

Deploy to the production environment:

```bash
forge deploy -e production
```

## Links

- **Devpost Installation Link:** https://developer.atlassian.com/console/install/43c0d8c7-f552-4752-99b4-baa3b78ba838?product=jira
- **YouTube Demo Video Link:** https://youtu.be/d74BB2yHxSw
