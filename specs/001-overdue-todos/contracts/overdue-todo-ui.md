# UI Contract: Overdue Todo Presentation

## Scope

This contract defines the observable behavior of a rendered `TodoCard`. Existing REST endpoints and
payloads remain unchanged; clients continue receiving `id`, `title`, `dueDate`, `completed`, and
`createdAt`.

## Input Contract

`TodoCard` receives the existing todo object:

```json
{
  "id": 42,
  "title": "Submit report",
  "dueDate": "2026-08-11",
  "completed": 0,
  "createdAt": "2026-08-10 14:30:00"
}
```

The current date is obtained from the displaying client when overdue state is derived. It is not part
of the todo payload.

## Classification Contract

A rendered todo is overdue if and only if all conditions are true:

1. `completed` represents incomplete (`0`/false).
2. `dueDate` is present and valid as `YYYY-MM-DD`.
3. `dueDate` is strictly earlier than the current client-local `YYYY-MM-DD`.

Todos due today, due later, completed, undated, or invalidly dated are not overdue.

## Presentation Contract

For an overdue todo, the rendered card MUST:

- expose an `overdue` modifier class for theme styling;
- retain the human-readable due date;
- display the text `Overdue` as a status, so color is not the only signal;
- use existing danger-color theme tokens for the visual accent in light and dark modes;
- expose the overdue status to assistive technology without requiring pointer interaction.

For a non-overdue todo, the card MUST NOT expose the modifier or status text. Existing completion,
edit, delete, due-date, loading, and focus behavior remains unchanged.

## Update Contract

When the parent rerenders `TodoCard` with changed `completed` or `dueDate` props, classification and
presentation MUST reflect the new values in that same render. No additional API request, persisted
flag, refresh action, or component-local synchronization step is required.

When a view is rendered after the client's local date advances, classification MUST use the new local
date.

## Compatibility

- No endpoint, HTTP method, status code, request body, or response body changes.
- No SQLite migration or seed-data change.
- No change to newest-first list ordering.
- No sorting, filtering, notification, or reminder behavior.
