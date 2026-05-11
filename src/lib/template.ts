import Mustache from 'mustache';

export function renderTemplate(template: string, variables: Record<string, string>): string {
  return Mustache.render(template, variables, undefined, {
    escape: (value) => String(value)
  });
}
