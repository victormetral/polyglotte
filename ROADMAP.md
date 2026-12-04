# Roadmap

> Where this conservatory is heading, from the basics to a deployed four-back-end application.
> Decisions are frozen and reviewed once a quarter (end of January, April, July and October).

## Horizons

| When | Goal | Certifications |
|---|---|---|
| **3 months** (Jan 2027) | Sessions 04–20: the basics in four languages, React and Linux; tests and CI from session 08; SQL from session 06 | React Junior · PCEP (Python) |
| **6 months** (Apr 2027) | Work-study begins (reduced pace); HTTP, databases, advanced OOP; the Repertoire starts: OpenAPI contract, SQL schema, React and Angular front ends, NestJS API | LFCA (Linux) · AWS Cloud Practitioner |
| **9 months** (Jul 2027) | FastAPI, Symfony and Spring Boot APIs under Docker Compose; deployment on AWS; OWASP Top 10 compared across the four back ends | React Mid-level · PCAP (Python) |
| **12 months** (Oct 2027) | Complete Repertoire: four back ends, CI/CD, logs and metrics | Docker · LFCS (Linux) |
| **24 months** (Oct 2028) | Go back end; Terraform and Kubernetes; hexagonal and microservice variants | AWS Solutions Architect · Terraform · OCP Java SE 25 |

## Sessions 04 to 25

| # | Scale (4 languages) | Algorithm | React · Angular etudes | Linux | SQL (+ Prisma) |
|---|---|---|---|---|---|
| 04 | Comparison operators | Larger of two numbers | Rendering a boolean | Comparisons (`test`, `[ ]`) | — |
| 05 | Conditions + review | Leap year | Conditional rendering | Permissions and users | — |
| 06 | Strings | Palindrome | Formatting text | Processes | PostgreSQL in Docker, `psql`, `SELECT` |
| 07 | Functions | Algo 03 variants as functions | Components and props | Packages, environment variables | `WHERE`, `ORDER BY`, `LIMIT` |
| 08 | Tests + CI | Testing the variants | Vitest + Testing Library | Bash scripts + ShellCheck (Linux 03–04 rewritten as scripts) | `INSERT`, `UPDATE`, `DELETE` |
| 09 | Arrays and lists | Reversing a list | Rendering lists | Pipes and filters | Aggregates (`COUNT`, `SUM`, `AVG`) |
| 10 | Loops + review | Maximum, sum 1 to n | State and events | Loops in Bash | `GROUP BY`, `HAVING` |
| 11 | Objects, dictionaries, maps | Counting occurrences | Object state | SSH and keys | `JOIN` |
| 12 | Classes and OOP (access modifiers, static) | Stack | Controlled forms | Services (`systemd`) | Constraints, keys, types |
| 13 | Errors and exceptions | Input validation | Displaying errors | Logs (`journalctl`) | Transactions |
| 14 | Modules and packages | Binary search | Splitting into modules | Networking | Indexes, `EXPLAIN ANALYZE` |
| 15 | Generics and interfaces (polymorphism) + review | Queue | Generic typed components | Storage | Views |
| 16 | Higher-order functions | Sorting | Filtering and sorting a list | Scheduled tasks (`cron`) | Subqueries |
| 17 | Files and JSON | Reading a CSV | Loading JSON | Archives and backups | Importing a CSV |
| 18 | Dates and times | Duration between two dates | Formatting dates (`Intl`) | `sudo` and advanced permissions | Dates and time zones |
| 19 | Asynchronous code | Recursion | Effects + HTTP requests | Docker CLI | CTEs (`WITH`) |
| 20 | HTTP client + review | Big O: comparing two solutions | Loading and error states | HTTP with `curl` | Window functions |
| 21 | HTTP server without a framework | Hand-made hash table | Routing | Reverse proxy (Nginx) | Modeling, normalization |
| 22 | Database access | Pagination | Form connected to an API | Secrets and `.env` files | Parameterized queries |
| 23 | Advanced OOP (inheritance, polymorphism, composition, SOLID) | Binary tree | Component composition | Firewall (`ufw`) | Roles and privileges (`GRANT`) |
| 24 | Design patterns | Graph traversal (BFS) | Shared state (context, services) | LFCA mock exam | Migrations (dbmate) |
| 25 | General review; the Repertoire begins | Review | React Junior mock exam | Review | Repertoire schema |

Each SQL session shows the Prisma equivalent of the hand-written query, for comparison.

## The Repertoire: a Practice Log

An API to track music practice: pieces, practice sessions, duration, tempo and progress. Built four times on the same contract and database:

- **Contract**: OpenAPI 3.1 (`repertoire/contract/openapi.yaml`)
- **Database**: one PostgreSQL schema, shared SQL migrations (dbmate)
- **Front ends**: React and Angular (TypeScript)
- **Back ends**: NestJS + Prisma · FastAPI + SQLAlchemy · Symfony + Doctrine · Spring Boot + JPA

## Tooling

| Language | Packages | Tests | Types / lint |
|---|---|---|---|
| TypeScript | npm | Vitest | tsc · ESLint · Prettier |
| PHP | Composer | PHPUnit | PHPStan · PHP-CS-Fixer |
| Java | Maven | JUnit 5 | javac · Spotless |
| Python | uv | pytest | mypy · Ruff |
| Bash | — | — | ShellCheck |
