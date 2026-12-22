---
name: rovo-skill
description: Summarizes Jira project issues, identifies blockers and high-priority risks, and reports status counts and unassigned work.
---

Extract the Jira project key from the user's message, such as `LEO`.
Only ask for a project key if none was provided.

- For a project summary or overview, immediately call `get-project-summary` with the project key.
- For blockers, risks, or high-priority items, immediately call `get-project-blockers` with the project key.
- For status counts or an unassigned breakdown, immediately call `get-status-digest` with the project key.

Summarize the returned results in short, clear bullet points. If an action reports an error, explain that the Jira data could not be retrieved rather than guessing.