# Copilot Marketplace Playground

This repository is a small scaffold for a Copilot-style plugin marketplace.

## Layout

- `.github/plugin/marketplace.json` contains the marketplace catalog.
- `plugins/hello-default` is a mock plugin that uses the default `skills/<name>/SKILL.md` layout.
- `plugins/hello-custom` is a mock plugin that uses a custom skills path defined in its manifest.
- `plugins/hello-agent-plugins` is a portable Agent Plugins 1.1.0 sample with a skill, an MCP server, an icon, and a hook.

## Included marketplace entries

1. `hello-default` - local plugin using default skill discovery.
2. `hello-custom` - local plugin using `./custom-skills`.
3. `hello-agent-plugins` - local plugin with a display name, an icon, a skill, an MCP server, and a session-start hook.
4. `awesome-copilot` - external plugin pinned to `github/awesome-copilot` at `320bb9558fac4cf9c7c07e03fcdd21fda5041c96` with `path` set to `plugins/awesome-copilot`.

## Agent Plugins 1.1.0 sample

- The root [`plugin.json`](./plugins/hello-agent-plugins/plugin.json) references the canonical 1.1.0 schema and sets `displayName` to **Hello Agent Plugins**.
- Clients that display plugin icons discover [`assets/icon.png`](./plugins/hello-agent-plugins/assets/icon.png) by convention, not through a manifest field.
- The [`skills/hello-agent-plugins/SKILL.md`](./plugins/hello-agent-plugins/skills/hello-agent-plugins/SKILL.md) skill demonstrates the standard Agent Skills format and uses the sample MCP tool to greet someone.
- The root [`mcp.json`](./plugins/hello-agent-plugins/mcp.json) references the canonical Agent Plugins 1.1.0 MCP schema and configures a stdio server. It requires Node.js on `PATH`; the server exposes a `hello` tool.
- The root [`hooks.json`](./plugins/hello-agent-plugins/hooks.json) registers a `SessionStart` hook. It requires `node` on `PATH` and returns a fixed `additional_context` message for the new session without changing files or making network requests.

The sample requires a client that supports Agent Plugins 1.1.0 to load the portable manifest and the relevant skill, MCP, and hooks components. The marketplace catalog remains at `.github/plugin/marketplace.json`, and the older samples keep their Copilot-specific manifest layout.
