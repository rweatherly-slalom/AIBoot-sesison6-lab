# Phase 0 Research: Overdue Todo Items

## Decision 1: Compute overdue state in the frontend at render time

**Decision**: Derive overdue state in the React frontend whenever `TodoCard` renders. Do not add an
`overdue` field to SQLite records or API responses.

**Rationale**: The feature specification defines overdue as client-date-dependent, non-persisted
state. Rendering from current props means a completion or due-date update is reflected immediately
when the parent supplies the updated todo, while a later render also uses the then-current date. This
keeps the existing Express and SQLite contracts unchanged.

**Alternatives considered**:

- Persist an `overdue` column: rejected because it becomes stale and violates FR-006.
- Compute an API response field: rejected because the specification uses the displaying client's
  calendar date and requires no server timezone normalization.
- Store overdue in React state: rejected because it duplicates derivable state and can fall out of
  sync with todo props.

## Decision 2: Isolate classification in a pure date utility

**Decision**: Add `isTodoOverdue(todo, currentDate = new Date())` in a focused frontend utility. It
returns `true` only when `todo.completed` is false/zero, `todo.dueDate` is a valid ISO date-only value,
and that value is lexicographically earlier than a local `YYYY-MM-DD` string built from
`currentDate.getFullYear()`, `getMonth()`, and `getDate()`.

**Rationale**: HTML date inputs and the existing API use `YYYY-MM-DD`. Fixed-width ISO date-only
strings sort chronologically, avoiding time-of-day and UTC parsing behavior. Passing `currentDate`
keeps boundary tests deterministic without global timer mocks. A pure utility gives date rules one
responsibility and allows focused tests for all acceptance boundaries.

**Alternatives considered**:

- Compare `new Date(dueDate)` with `new Date()`: rejected because date-only strings parse at UTC
  midnight and include time-of-day, which can produce timezone boundary errors.
- Build today's value with `toISOString()`: rejected because it returns the UTC calendar date rather
  than the client's local calendar date near midnight.
- Add `date-fns` or another date library: rejected because this date-only comparison is small,
  dependency-free, and fully covered by the platform input contract.
- Inline the comparison in `TodoCard`: rejected because it couples boundary logic to presentation and
  makes focused deterministic testing harder.

## Decision 3: Use text plus existing danger styling for the indicator

**Decision**: Add an `overdue` modifier class to the todo card, retain the formatted due date, and
render a visible `Overdue` status label associated with that date. Style the card accent and status
with the existing `--danger-color` theme token in light and dark modes. Ensure assistive technology
receives the same status through readable text/semantics rather than a color-only signal.

**Rationale**: A static card accent is easy to scan and follows the existing modifier-class pattern
used by completed todos. The explicit text satisfies the constitution's accessibility requirement,
and existing tokens preserve the Halloween Material Design language without introducing a palette or
motion convention.

**Alternatives considered**:

- Red background only: rejected because it is visually heavy and relies on color.
- Icon only: rejected because meaning is less explicit and may not be announced accessibly.
- Animated pulse: rejected because UI guidance calls for minimal motion and urgency does not require
  animation.
- Sort overdue items first: rejected because sorting is outside scope and must preserve newest-first
  behavior.

## Decision 4: Test the utility boundary and observable card behavior

**Decision**: Add utility tests for past, today, future, missing, completed, and invalid due dates.
Add `TodoCard` tests that assert the visible status and card modifier, absence for non-overdue cases,
and removal/addition after rerendering with changed completion or due-date props.

**Rationale**: These tests directly cover FR-001 through FR-007 while keeping implementation details
replaceable. Rerender checks prove immediate derived-state updates without requiring backend changes.
The existing Jest, React Testing Library, and jest-dom stack already supports these checks.

**Alternatives considered**:

- Backend integration tests: rejected as the API behavior does not change.
- Snapshot tests: rejected because targeted role/text/class assertions describe behavior more clearly.
- End-to-end browser suite: rejected because project guidance keeps E2E testing out of initial scope.

## Clarification Resolution

All Technical Context fields are resolved, and the Phase 0 constitution gate passes without an
exception.
