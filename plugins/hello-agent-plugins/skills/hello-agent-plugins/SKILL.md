---
name: hello-agent-plugins
description: Demonstrate the hello-agent-plugins MCP server by greeting someone. Use when a user asks for a sample-plugin greeting.
---

When a user asks for a greeting, call the `hello` tool from this plugin's MCP server with the person's name. If the user has not said who to greet, ask for a name first. Return the tool's greeting without claiming success if the tool is unavailable or fails.
