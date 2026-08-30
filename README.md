# Skylark Intelligence — Monday.com BI Agent

A read-only, founder-facing BI agent for Deals and Work Orders in Monday.com. It converts natural-language questions into auditable metrics, insights, charts, and explicit data-quality caveats.

## Capabilities

- Pipeline value, probability-weighted pipeline, stage maturity and close timing
- Sector and period filters; contract, billed, receivable and yet-to-bill totals
- Work-order execution health and blocked delivery signals
- One-click commercial + operational leadership update

## Architecture

```mermaid
flowchart LR
  U[Founder UI] --> A[Next API]
  A --> G[Gemini intent parser]
  A --> M[Monday GraphQL]
  M --> N[Normalization]
  N --> E[Deterministic analytics]
  G --> E
  E --> U
```

Gemini interprets domain, wording, sector, and time context. Monetary calculations remain deterministic. If Gemini is unavailable, a rule-based classifier preserves core operation. Every request fetches Monday.com dynamically; CSV rows are never embedded.

## Monday.com setup

1. Import `Deal funnel Data.xlsx - Deal tracker.csv` into a **Deals** board. Use the first row as headers and `Deal Name` as the item-name column.
2. Import `Work_Order_Tracker Data.xlsx - work order tracker.csv` into **Work Orders**. Ensure the row beginning `Deal name masked, Customer Name Code, Serial #...` becomes the header, not an item.
3. Recommended types: Numbers/Currency for money; Date for all dates; Status for status/stage/probability; Text for masked names, codes, serial, sector and work type.
4. Create a Monday API token from **Avatar → Administration → Connections → API**. This code only performs GraphQL queries and contains no mutation.
5. Copy each numeric board ID from its URL.

## Environment

```bash
MONDAY_API_TOKEN=your_read_token
MONDAY_DEALS_BOARD_ID=1234567890
MONDAY_WORK_ORDERS_BOARD_ID=2345678901
GEMINI_API_KEY=your_gemini_key
```

Never commit `.env`. Add values through encrypted host environment settings.

## Run and validate

```bash
npm ci
npm run dev
# production gates
npm run build
npm run lint
```

## Data resilience

- Column matching ignores punctuation, spacing and capitalization and supports aliases.
- Null-like strings become null; formatted currency is parsed; invalid dates remain null.
- Duplicate header rows are excluded by normalized item-name checks.
- Totals use valid numeric values only and disclose excluded-record counts.
- Monday pagination fetches the entire board in batches of 500.
- Authentication, board, API, empty-data and model failures produce actionable messages.

## API and evaluation

- `GET /api/status` — live connection, row counts and quality health
- `POST /api/query` with `{ "question": "..." }` — conversational BI
- `GET /api/leadership` — consolidated leadership snapshot

Try: “How's our Mining pipeline this quarter?”, “Compare pipeline by sector”, “What is our receivable and billing position?”, “How many work orders are blocked?”, and “Prepare a leadership update.”

## Security and limitations

The app is read-only by code design, but tokens inherit the issuing user's permissions; use a least-privilege service account. The six-hour prototype prioritizes reliable executive metrics over arbitrary SQL-like analysis or persistent chat history.
