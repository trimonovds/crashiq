import Mustache from 'mustache';

export function renderTemplate(template: string, variables: Record<string, string>): string {
  const previousEscape = Mustache.escape;
  Mustache.escape = (value: string) => value;
  try {
    return Mustache.render(template, variables);
  } finally {
    Mustache.escape = previousEscape;
  }
}
