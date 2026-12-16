const readline = require('node:readline');

const latestProtocolVersion = '2025-03-26';
const supportedProtocolVersions = new Set([latestProtocolVersion, '2024-11-05']);
const serverInfo = { name: 'hello-agent-plugins', version: '1.0.0' };
let initialized = false;

function send(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function sendError(id, code, message) {
  send({ jsonrpc: '2.0', id, error: { code, message } });
}

const input = readline.createInterface({ input: process.stdin });
input.on('line', (line) => {
  let message;
  try {
    message = JSON.parse(line);
  } catch {
    sendError(null, -32700, 'Parse error');
    return;
  }

  if (!message || message.jsonrpc !== '2.0' || typeof message.method !== 'string') {
    sendError(message?.id ?? null, -32600, 'Invalid request');
    return;
  }

  if (message.id === undefined) {
    if (message.method === 'notifications/initialized') {
      initialized = true;
    }
    return;
  }

  const { id } = message;
  if (message.method === 'initialize') {
    const requestedVersion = message.params?.protocolVersion;
    send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: supportedProtocolVersions.has(requestedVersion)
          ? requestedVersion
          : latestProtocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo,
      },
    });
    return;
  }

  if (!initialized) {
    sendError(id, -32002, 'Server not initialized');
    return;
  }

  if (message.method === 'ping') {
    send({ jsonrpc: '2.0', id, result: {} });
  } else if (message.method === 'tools/list') {
    send({
      jsonrpc: '2.0',
      id,
      result: {
        tools: [
          {
            name: 'hello',
            description: 'Return a friendly greeting for a person.',
            inputSchema: {
              type: 'object',
              properties: { name: { type: 'string', minLength: 1 } },
              required: ['name'],
              additionalProperties: false,
            },
          },
        ],
      },
    });
  } else if (message.method === 'tools/call') {
    const { name, arguments: args } = message.params ?? {};
    if (name !== 'hello' || typeof args?.name !== 'string' || !args.name.trim()) {
      sendError(id, -32602, 'Expected tool "hello" with a non-empty name argument');
    } else {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: `Hello, ${args.name.trim()}!` }],
        },
      });
    }
  } else {
    sendError(id, -32601, 'Method not found');
  }
});
