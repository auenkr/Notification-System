#!/bin/bash

# start web server(web/developer)
(cd web/developer && bun run dev) &

# start notifier(notifier)
(cd notifier/server && bun run build && bun run start) &

# start template server
(cd template && bun run build && bun run start) &

# start user validator server
(cd userValidator && bun run build && bun run start) &

# start worker orchestrator
(cd notifier/orchestrator && bun run build && bun run start) &

wait