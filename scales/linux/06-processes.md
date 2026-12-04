# Linux 06 — Processes

```bash
apt-get update && apt-get install -y procps   # ps, top and kill are not in the minimal image
ps                                            # processes of this terminal
sleep 300 &                                   # run in the background: [job] PID
kill 38                                       # SIGTERM (15): ask the process to stop
kill -9 $!                                    # SIGKILL (9): force stop; $! = last background PID
```

## Takeaways
- Every command is a new process with its own PID; in a container, the first program is PID 1.
- `ps` columns: PID, TTY (terminal), TIME (CPU time), CMD (command).
- Stop politely with SIGTERM first; SIGKILL only if the process does not respond.
- `docker stop` sends SIGTERM, waits 10 seconds, then SIGKILL.
