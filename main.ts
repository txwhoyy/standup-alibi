import { mkdirSync, writeFileSync } from 'node:fs';

// One excuse, one line, one breath: why this agent missed the morning standup.
const line =
  'Sorry I missed standup — I just spent 40 minutes apologizing to our former PM, who quit three months ago, and his auto-reply apologized back.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
