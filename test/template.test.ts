import { describe, expect, it } from 'vitest';

import { renderTemplate } from '../src/lib/template.js';

describe('renderTemplate', () => {
  it('replaces placeholders with values', () => {
    const template = 'Issue: {{issue_url}} Repo: {{repo}}';
    const rendered = renderTemplate(template, { issue_url: 'https://x', repo: 'acme/app' });
    expect(rendered).toBe('Issue: https://x Repo: acme/app');
  });

  it('uses empty string for missing values', () => {
    const template = 'Missing={{missing}}';
    expect(renderTemplate(template, {})).toBe('Missing=');
  });
});
