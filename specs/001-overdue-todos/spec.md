# Feature Specification: Support for Overdue Todo Items

**Feature Branch**: `001-overdue-todos`

**Created**: 2026-08-12

**Status**: Draft

**Input**: User description: "Support for Overdue Todo Items - Users need a clear, visual way to identify which todos have not been completed by their due date, so they can prioritize work and quickly spot overdue items without manually checking dates against today's date."

## Clarifications

### Session 2026-08-12

- No clarifications needed.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Spot overdue todos at a glance (Priority: P1)

As a todo application user, I want incomplete todos whose due date has passed to be visually distinguished in my todo list, so I can immediately identify which tasks need urgent attention without comparing dates manually.

**Why this priority**: This is the core value of the feature - without visual distinction, users gain no benefit. This alone delivers a usable MVP.

**Independent Test**: Create a todo with a due date in the past and leave it incomplete; verify it is visually marked as overdue in the list while todos with future or no due dates are not.

**Acceptance Scenarios**:

1. **Given** a todo with a due date earlier than today and marked incomplete, **When** the user views the todo list, **Then** the todo is visually marked as overdue (e.g., distinct styling/label).
2. **Given** a todo with a due date earlier than today and marked complete, **When** the user views the todo list, **Then** the todo is NOT marked as overdue.
3. **Given** a todo with a due date of today, **When** the user views the todo list, **Then** the todo is NOT marked as overdue.
4. **Given** a todo with a due date in the future, **When** the user views the todo list, **Then** the todo is NOT marked as overdue.
5. **Given** a todo with no due date set, **When** the user views the todo list, **Then** the todo is NOT marked as overdue.

---

### User Story 2 - Overdue status updates automatically over time (Priority: P2)

As a todo application user, I want a todo's overdue status to be determined dynamically based on the current date, so a task that becomes past-due while I'm using the app (or after returning to it later) is correctly flagged without any manual action.

**Why this priority**: Ensures the feature stays accurate over time and doesn't rely on stored/stale state, but is secondary to the base visual indicator working at all.

**Independent Test**: View a todo due "today" and confirm it is not overdue; simulate/advance to the next day and reload the list, confirming the same todo is now marked overdue.

**Acceptance Scenarios**:

1. **Given** a todo due today that is incomplete, **When** the current date advances past the due date and the list is viewed again, **Then** the todo is marked as overdue.
2. **Given** the todo list is displayed, **When** determining overdue status, **Then** the system compares each incomplete todo's due date against the current date at render/request time rather than a stored flag.

---

### Edge Cases

- A todo due exactly "today" is not overdue (only dates strictly before today count as overdue).
- A completed todo with a past due date is never shown as overdue, including immediately after being marked complete.
- A todo with no due date is never overdue.
- Marking an overdue todo complete immediately removes its overdue indicator.
- Editing a todo's due date to a future date removes the overdue indicator; editing it to a past date adds it (if incomplete).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST determine a todo as "overdue" when it is incomplete AND its due date is earlier than the current date.
- **FR-002**: System MUST NOT mark a todo as overdue if it has no due date set.
- **FR-003**: System MUST NOT mark a todo as overdue if it is marked complete, regardless of due date.
- **FR-004**: System MUST NOT mark a todo as overdue if its due date is today or in the future.
- **FR-005**: System MUST visually distinguish overdue todos from non-overdue todos in the todo list (e.g., distinct color, label, or icon).
- **FR-006**: Overdue status MUST be computed based on the current date at the time the list is displayed, not stored as persisted state, so it stays accurate as time passes.
- **FR-007**: Overdue status MUST update immediately when a todo's completion status or due date changes (e.g., toggling complete, editing due date).

### Key Entities

- **Todo**: Existing entity representing a task, with title, due date (optional), and completion status. This feature adds a derived, non-persisted "overdue" state computed from due date and completion status.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can visually identify all overdue todos in their list within 2 seconds of viewing it, without checking any dates manually.
- **SC-002**: 100% of incomplete todos with a past due date are shown with the overdue indicator; 0% of completed or future/no-due-date todos show it.
- **SC-003**: Overdue indicators reflect current completion/due-date state immediately (within the same interaction) after a user edits a todo or toggles its completion.

## Assumptions

- "Current date" refers to the date on the device/client displaying the todo list; no server timezone normalization is required beyond existing app behavior.
- The visual indicator is a styling/label change only; no new sorting, filtering, or notification behavior is introduced (per existing "no advanced features" constraint).
- No new data is persisted; overdue status is purely a computed/derived UI state.
