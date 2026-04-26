# crashiq-agent

TypeScript package для расследования крашей мобильных приложений через **pi-coding-agent SDK**.

## Основная идея

- Запускается агент через SDK `@mariozechner/pi-coding-agent` (не через бинарь).
- Агент должен использовать `gh` CLI для работы с GitHub (issue/PR/comments/related issues).
- Логика извлечения title/body/stacktrace вне агента **не делается**.
- Промпт задается внешним файлом и может быть заменен (`--prompt-file`).
- Результаты расследования сохраняются артефактами:
  - `investigation.md` — отчет расследования,
  - `fix.patch` — unified diff отдельно,
  - `meta.json` — метаданные запуска (включая commit, prompt и параметры),
  - `agent.log.jsonl` — лог событий агента (thinking/tool calls/events).

## Требования окружения

- Node.js 20+
- `gh` CLI установлен и авторизован в окружении расследования
- доступ к LLM-провайдеру, настроенному для pi-coding-agent

## Установка

```bash
npm install
```

## Проверки качества

```bash
npm test
npm run lint
npm run typecheck
```

Для полного прогона:

```bash
npm run verify
```

## Сборка

```bash
npm run build
```

## Запуск

```bash
node dist/cli.js \
  --issue-url https://github.com/<owner>/<repo>/issues/<number> \
  --repo-path /path/to/repo \
  --prompt-file ./prompts/default-investigation.md \
  --output-dir /tmp/crashiq-artifacts
```

### Ключевые параметры CLI

- `--issue-url` (обязательно)
- `--repo-path` (по умолчанию `cwd`)
- `--prompt-file` (по умолчанию `./prompts/default-investigation.md`)
- `--output-dir` (по умолчанию `<repo>/.crashiq/<timestamp>`)
- `--engine` (по умолчанию `pi-sdk`)
- `--model` (зарезервировано для будущих движков)
- `--thinking-level` (зарезервировано для будущих движков)
- `--var.<name> <value>` дополнительные переменные шаблона промпта

## Расширяемость движков

Пакет изначально построен с абстракцией движка (`src/engines`).
Сейчас реализован `pi-sdk`, но можно добавить и другие движки (Claude SDK/CLI, OpenAI Agent SDK и т.д.) без изменения формата артефактов.

## Промпт

По умолчанию используется `prompts/default-investigation.md`, но его можно полностью заменить своим файлом через `--prompt-file`.

Шаблонизация промпта выполняется через библиотеку **Mustache** (без кастомного regex-парсинга).
