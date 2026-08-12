---

description: "Executable task list for overdue todo item support"
---

# Tasks: Support for Overdue Todo Items

**Input**: Design documents from `specs/001-overdue-todos/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/overdue-todo-ui.md`, `quickstart.md`

**Tests**: Required by the project constitution for every behavior change. Write each story's tests first and confirm they fail for the expected missing behavior before implementation.

**Organization**: Tasks are grouped by user story so the P1 visual indicator can ship as the MVP and P2 dynamic updates can be validated as a separate increment.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel after its listed prerequisites because it touches a different file
- **[Story]**: Maps work to User Story 1 (`US1`) or User Story 2 (`US2`)
- Every task names the exact file or files it changes or validates

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish a clean baseline using the repository's existing React/Jest workspace; no new dependency or project initialization is required.

- [ ] T001 Run the existing frontend baseline test command defined in packages/frontend/package.json and record any pre-existing failures before feature work

**Checkpoint**: Existing frontend tests have a known baseline and no dependency changes are planned.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Confirm the existing boundaries are sufficient before story implementation.

No additional foundational code is required. The existing Todo payload, React component tree, CSS theme tokens, and Jest setup already support both stories. Do not add a database field, API response field, date library, timer, or component-local overdue state.

**Checkpoint**: User story work can begin against the existing frontend architecture.

---

## Phase 3: User Story 1 - Spot overdue todos at a glance (Priority: P1) - MVP

**Goal**: Visually and accessibly distinguish incomplete todos with a due date before the client's current local date, while leaving completed, today, future, and undated todos unmarked.

**Independent Test**: Render a mixed list containing past/incomplete, past/completed, today, future, and undated todos; only the past/incomplete todo displays `Overdue` and the `overdue` card modifier.

### Tests for User Story 1

> Write these tests first and confirm they fail because overdue classification and presentation do not exist yet.

- [ ] T002 [P] [US1] Add deterministic classification tests for past, today, future, completed, missing, and invalid due dates in packages/frontend/src/utils/__tests__/todoDate.test.js
- [ ] T003 [P] [US1] Add observable TodoCard tests for overdue text, modifier class, retained due date, accessible status, and non-overdue exclusions in packages/frontend/src/components/__tests__/TodoCard.test.js
- [ ] T004 [P] [US1] Add an API-loaded mixed-list integration test proving only eligible todos show overdue status in packages/frontend/src/__tests__/App.test.js

### Implementation for User Story 1

- [ ] T005 [US1] Implement local YYYY-MM-DD normalization, strict date-only validation, and pure isTodoOverdue(todo, currentDate) classification in packages/frontend/src/utils/todoDate.js
- [ ] T006 [P] [US1] Add static overdue card accent and status styling with existing danger and spacing tokens for light/dark themes in packages/frontend/src/App.css
- [ ] T007 [US1] Integrate isTodoOverdue into packages/frontend/src/components/TodoCard.js so eligible cards receive the modifier and visible accessible `Overdue` text without changing completion or action behavior
- [ ] T008 [US1] Run the focused US1 suites for packages/frontend/src/utils/__tests__/todoDate.test.js, packages/frontend/src/components/__tests__/TodoCard.test.js, and packages/frontend/src/__tests__/App.test.js and fix only US1 regressions

**Checkpoint**: User Story 1 is independently usable as the MVP and satisfies FR-001 through FR-005.

---

## Phase 4: User Story 2 - Overdue status updates automatically over time (Priority: P2)

**Goal**: Recompute overdue state from the current local date and latest todo props whenever the card is rendered, so no persisted or cached status becomes stale.

**Independent Test**: Render an incomplete todo due on the simulated current date, advance the simulated date by one day and rerender to see `Overdue`; separately rerender after completion or due-date changes and observe the indicator disappear or appear immediately.

### Tests for User Story 2

> Add these tests before any US2 adjustment and confirm they detect stale or UTC-based calculations.

- [ ] T009 [P] [US2] Add local-midnight and simulated next-day recomputation tests using injected current dates in packages/frontend/src/utils/__tests__/todoDate.test.js
- [ ] T010 [P] [US2] Add TodoCard rerender tests for completion, reopening, past-to-future edits, and future-to-past edits in packages/frontend/src/components/__tests__/TodoCard.test.js
- [ ] T011 [P] [US2] Add App integration tests proving toggle and edit API responses immediately replace the visible overdue state in packages/frontend/src/__tests__/App.test.js

### Implementation for User Story 2

- [ ] T012 [US2] Ensure packages/frontend/src/components/TodoCard.js invokes packages/frontend/src/utils/todoDate.js during every render using a fresh local date and contains no persisted, effect-managed, or component-local overdue state
- [ ] T013 [US2] Run the focused US2 suites for packages/frontend/src/utils/__tests__/todoDate.test.js, packages/frontend/src/components/__tests__/TodoCard.test.js, and packages/frontend/src/__tests__/App.test.js and fix only US2 regressions

**Checkpoint**: User Stories 1 and 2 satisfy FR-001 through FR-007 and remain independently testable at their documented boundaries.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Validate regression safety, production compilation, accessibility, themes, and responsive behavior across both stories.

- [ ] T014 Run the complete workspace regression suite defined in package.json and resolve only failures caused by changes under packages/frontend/src/
- [ ] T015 Execute the build and manual accessibility, light/dark theme, keyboard, and mobile-width scenarios documented in specs/001-overdue-todos/quickstart.md

**Checkpoint**: All automated checks pass and manual validation confirms the status remains readable, non-color-only, and layout-safe.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 - Setup**: Starts immediately and establishes the baseline.
- **Phase 2 - Foundational**: Depends on T001; requires no code changes and blocks accidental architecture expansion.
- **Phase 3 - User Story 1**: Starts after Phase 2 and delivers the MVP.
- **Phase 4 - User Story 2**: Depends on the US1 indicator and utility from T005-T007, then proves recomputation and immediate updates.
- **Phase 5 - Polish**: Depends on all selected story tasks.

### User Story Dependency Graph

```text
Setup (T001)
  -> Foundational boundary checkpoint
      -> US1: visual classification (T002-T008)
          -> US2: dynamic recomputation (T009-T013)
              -> Cross-cutting validation (T014-T015)
```

- **User Story 1 (P1)**: No dependency on another user story; it is the standalone MVP.
- **User Story 2 (P2)**: Builds on the US1 utility and indicator but has an independent date-advance and prop-rerender test criterion.

### Within User Story 1

1. Complete T002-T004 in parallel and confirm the new assertions fail.
2. Complete T005 and T006 in parallel after their corresponding tests exist.
3. Complete T007 after T005; it consumes the utility and presentation contract.
4. Complete T008 after T002-T007.

### Within User Story 2

1. Complete T009-T011 in parallel and confirm the new assertions expose any stale behavior.
2. Complete T012 after T009-T011, preserving the derived-state implementation.
3. Complete T013 after T012.

## Parallel Opportunities

### User Story 1

```text
Task T002: packages/frontend/src/utils/__tests__/todoDate.test.js
Task T003: packages/frontend/src/components/__tests__/TodoCard.test.js
Task T004: packages/frontend/src/__tests__/App.test.js
```

After those tests are written, these implementation tasks can proceed together:

```text
Task T005: packages/frontend/src/utils/todoDate.js
Task T006: packages/frontend/src/App.css
```

### User Story 2

```text
Task T009: packages/frontend/src/utils/__tests__/todoDate.test.js
Task T010: packages/frontend/src/components/__tests__/TodoCard.test.js
Task T011: packages/frontend/src/__tests__/App.test.js
```

These tasks are parallel only within their displayed group; tasks that revisit the same file across US1 and US2 remain sequential.

## Implementation Strategy

### MVP First

1. Complete T001 and the foundational boundary checkpoint.
2. Complete T002-T008 for User Story 1.
3. Stop and verify the mixed-list independent test.
4. Demo or deliver the accessible visual indicator without waiting for US2.

### Incremental Delivery

1. Deliver US1 classification and presentation as the P1 MVP.
2. Add US2 date-advance, completion, and edit recomputation coverage.
3. Run T014-T015 before review to validate the complete feature.

### Parallel Team Strategy

1. One developer establishes T001 and the boundary checkpoint.
2. For US1, separate developers can own utility tests/logic, component tests/integration, and CSS/App integration where marked `[P]`.
3. For US2, separate developers can add utility, component, and App integration tests in parallel, then one developer completes the render-time audit in T012.

## Notes

- `[P]` tasks touch separate files within their parallel group and have no dependency on another unfinished task in that group.
- Tests precede implementation in each story as required by the constitution.
- Overdue remains derived frontend state; backend and SQLite files are intentionally absent from implementation tasks.
- Preserve newest-first ordering and existing CRUD, theme, focus, loading, and error behavior.
- Commit after each task or coherent task group if the optional git hook is invoked separately.
