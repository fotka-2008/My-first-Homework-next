
import { add, list } from './commands.js';

const [command, ...args] = process.argv.slice(2);

const commands = {
  add: () => add(args.join(' ')),
  list
};

if (!commands[command]) {
  console.error(`Unknown command: ${command ?? '(none)'}. Use: add | list`);
  process.exit(1);
}

try {
  await commands[command]();
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
