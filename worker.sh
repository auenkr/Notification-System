#!/bin/bash

# start worker(email)
(cd notifier/worker/email && bun run build && bun run start) &

wait