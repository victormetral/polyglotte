# 25. SQL voice from session 06, with PostgreSQL specifics and Prisma reading

- Date: 2026-11-23
- Status: Accepted

## Context
SQL basics were already known; starting at session 09 left parts A and B of each session unbalanced. FinancePilot uses Prisma.

## Decision
The SQL voice starts at session 06. Sessions aligned with a language topic stay in place (CSV import 17, dates 18, parameterized queries 22, migrations 24, schema 25); new slots cover CRUD, aggregates and roles. PostgreSQL specifics are taught inside these sessions, and each one shows the Prisma equivalent of the query.

## Consequences
Three more SQL sessions before the Repertoire; a direct link between hand-written SQL and the ORM used in FinancePilot.
