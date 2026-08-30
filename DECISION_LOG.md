# Decision Log — Skylark Intelligence

## Goal and assumptions

I interpreted the task as executive decision support, not a generic chatbot. An answer therefore needs a direct conclusion, decision-relevant metrics, context, and visible caveats. I assumed the exports become separate Monday.com boards and their titles remain broadly stable. The integration is read-only and fetches current board data for each request.

The Deals export has 346 rows, including duplicated headers, 181 missing deal values, 318 missing actual close dates, and 258 missing probability labels. The Work Orders export has 177 rows, but its real header is stored as the first data row; many billing fields are sparse and quantity fields mix numbers with units. Absence is treated as unknown rather than zero unless zero is explicit.

## Technical choices and trade-offs

I chose one Next.js/TypeScript application because it supplies a responsive React interface and server API routes in one free deployable unit while keeping tokens off the browser. Monday's GraphQL API was chosen over MCP because it is direct, documented, easy to configure, and read-only in this implementation.

Gemini 2.5 Flash maps founder language into a small intent contract: pipeline or operations, normalized wording, and clarification need. Calculations are not delegated to the model. A deterministic analytics layer computes filters, totals, probability weighting, and coverage, making results reproducible. If Gemini fails, a rule-based classifier preserves availability. The trade-off is focused, high-value BI rather than unlimited ad-hoc analysis.

The normalizer matches titles after removing punctuation, spaces, and capitalization; parses currency and dates; removes duplicated header records; and reports coverage gaps. Monday pagination retrieves all items instead of assuming the first response is complete. Errors become actionable UI states.

## Leadership updates

I interpreted “prepare data for leadership updates” as a one-click meeting-ready snapshot rather than only a file export. It combines pipeline volume, known and weighted value, billing progress, receivables, delivery status, major signals, and quality caveats. The output is concise enough to paste into an email or operating review and is grounded in data fetched at that moment.

## With more time

I would add conversation memory, fiscal-quarter settings, configurable probability weights, evidence drawers, PDF/email export, schema discovery, caching with freshness controls, and end-to-end tests against a Monday sandbox. I would also flag stale deals, overdue receivables, and inconsistent status-stage combinations and build an evaluation suite for calculation accuracy, clarification quality, latency, and schema-change resilience.
