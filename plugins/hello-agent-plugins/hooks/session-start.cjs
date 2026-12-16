const { readFileSync } = require('node:fs');

const event = JSON.parse(readFileSync(0, 'utf8'));
if (event?.hook_event_name !== 'SessionStart') {
  console.error('Expected a SessionStart event.');
  process.exitCode = 1;
} else {
  process.stdout.write(JSON.stringify({
    additional_context: 'The Hello Agent Plugins sample is active for this session.',
  }) + '\n');
}
