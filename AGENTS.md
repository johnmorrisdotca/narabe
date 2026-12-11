# Agents: narabe

- **Ports.** Only 8800 to 8824 (this repo's block): 8800 demo and dev server, 8801 browser tests, 8802 pictures, 8803 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
