# Quickstart: Validate Overdue Todo Items

## Prerequisites

- Node.js and npm available in the development container
- Dependencies installed from the repository root
- System/client date known for manual date-boundary checks

The behavior under test is defined in [contracts/overdue-todo-ui.md](contracts/overdue-todo-ui.md),
and entity rules are summarized in [data-model.md](data-model.md).

## Setup

From the repository root:

```bash
npm install
```

## Automated Validation

Run the focused frontend suite:

```bash
npm run test:frontend
```

Expected outcome: utility and `TodoCard` tests pass for past, today, future, missing, completed, and
invalid due dates. Component rerender tests prove that changed completion and due-date props update
the visible overdue status immediately.

Run the complete workspace regression suite:

```bash
npm test
```

Expected outcome: frontend and backend suites pass, confirming the feature does not change the API,
persistence behavior, or existing todo workflows.

Build the frontend as the available production compile/lint check:

```bash
npm run build --workspace=frontend
```

Expected outcome: the production bundle compiles without errors or lint failures.

## Manual End-to-End Validation

Start both workspaces:

```bash
npm start
```

Open the frontend URL printed by React, then create or edit todos for these scenarios. Use date-picker
values relative to the client device's current date.

| Scenario | Todo setup | Expected result |
|---|---|---|
| Past and incomplete | Due date before today; unchecked | Card shows visible `Overdue` status and danger accent |
| Past and complete | Due date before today; checked | No overdue status or accent |
| Due today | Due date equals today; unchecked | No overdue status or accent |
| Future | Due date after today; unchecked | No overdue status or accent |
| No due date | Due date omitted; unchecked | No overdue status or accent |

## Immediate Update Scenarios

1. Mark a visibly overdue todo complete. The overdue text and accent disappear in the same interaction.
2. Reopen that past-due todo. The overdue text and accent return in the same interaction.
3. Edit an incomplete overdue todo to today or a future date. The indicator disappears after save.
4. Edit an incomplete future/undated todo to a past date. The indicator appears after save.
5. Reload the list after the local calendar advances beyond a todo's due date. The todo is classified
   as overdue without changing stored data.

## Accessibility and Theme Checks

- Verify the word `Overdue` remains visible and readable, so status is not conveyed by color alone.
- Navigate card controls by keyboard and confirm existing visible focus behavior remains intact.
- Switch between light and dark themes and confirm the status text and accent remain legible.
- Confirm the card layout does not shift or overlap at mobile width and the action buttons remain usable.
