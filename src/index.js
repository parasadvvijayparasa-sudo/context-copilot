import api, { route } from '@forge/api';

async function fetchProjectIssues(projectKey, extraJql = '') {
  const cleanKey = typeof projectKey === 'string'
    ? projectKey.trim().toUpperCase()
    : '';

  if (!/^[A-Z][A-Z0-9_]+$/.test(cleanKey)) {
    throw new Error(
      'Invalid project key. Use a key that starts with a letter and contains only letters, numbers, or underscores.'
    );
  }

  const jql = `project = ${cleanKey}${extraJql ? ` AND (${extraJql})` : ''}`;
  const res = await api.asApp().requestJira(
    route`/rest/api/3/search/jql?jql=${jql}&maxResults=25&fields=summary,status,priority,assignee,updated`
  );

  if (!res.ok) {
    throw new Error(`Jira issue search failed with status ${res.status}.`);
  }

  const data = await res.json();
  return { cleanKey, issues: data.issues || [] };
}

function formatIssue(issue) {
  const fields = issue.fields || {};
  const summary = fields.summary || 'No summary';
  const status = fields.status?.name || 'Unknown';
  const priority = fields.priority?.name || 'None';
  const assignee = fields.assignee?.displayName || 'Unassigned';

  return `- [${issue.key}] ${summary} (${status} | ${priority} | ${assignee})`;
}

export async function projectSummary(payload) {
  const { cleanKey, issues } = await fetchProjectIssues(payload?.projectKey);

  if (issues.length === 0) {
    return `No issues found for project ${cleanKey}.`;
  }

  return issues.map(formatIssue).join('\n');
}

export async function projectBlockers(payload) {
  const { cleanKey, issues } = await fetchProjectIssues(
    payload?.projectKey,
    'priority in (Highest, High) OR statusCategory != Done'
  );

  const blockers = issues.filter((issue) => {
    const priority = issue.fields?.priority?.name?.toLowerCase() || '';
    const status = issue.fields?.status?.name?.toLowerCase() || '';

    return priority.includes('high')
      || status.includes('block')
      || status.includes('progress');
  });

  if (blockers.length === 0) {
    return `No blockers or high-priority risks found in ${cleanKey}.`;
  }

  return blockers.map(formatIssue).join('\n');
}

export async function statusDigest(payload) {
  const { cleanKey, issues } = await fetchProjectIssues(payload?.projectKey);
  const statusCounts = new Map();
  let unassignedCount = 0;

  for (const issue of issues) {
    const status = issue.fields?.status?.name || 'Unknown';
    statusCounts.set(status, (statusCounts.get(status) || 0) + 1);

    if (!issue.fields?.assignee) {
      unassignedCount += 1;
    }
  }

  const statusLines = Array.from(statusCounts.entries())
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([status, count]) => `- ${status}: ${count}`);

  return [
    `Status digest for ${cleanKey} (total ${issues.length}, unassigned ${unassignedCount}):`,
    ...statusLines,
  ].join('\n');
}
