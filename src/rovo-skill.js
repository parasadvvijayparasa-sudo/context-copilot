import { projectSummary } from './index';

export async function messageLogger(payload) {
  const message = payload.message || '';
  const projectKeyMatch = message.match(/\b[A-Z][A-Z0-9]*-[A-Z0-9]+\b/i);
  const projectKey = payload.projectKey || (projectKeyMatch ? projectKeyMatch[1] : '');

  if (!projectKey) {
    return 'Project key not found in the request.';
  }

  return projectSummary({ projectKey });
}
