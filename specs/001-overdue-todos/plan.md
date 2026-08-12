# Implementation Plan: Support for Overdue Todo Items

**Branch**: `001-overdue-todos` | **Date**: 2026-08-12 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-overdue-todos/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Compute overdue state in the React frontend whenever a todo card renders. A pure date utility will
classify an incomplete todo as overdue only when its ISO date-only `dueDate` precedes the client's
current local calendar date. `TodoCard` will expose that derived state through an accessible text
label and existing danger-color styling, while focused Jest and React Testing Library tests cover
date boundaries and immediate updates after changed props.

## Technical Context

**Language/Version**: JavaScript (Node.js/npm workspace; React 18.2 browser application)

**Primary Dependencies**: React 18.2, React DOM 18.2, existing CSS theme tokens; no new runtime dependency

**Storage**: Existing in-memory SQLite todo storage; no schema or persisted-state change

**Testing**: Jest via react-scripts, React Testing Library, jest-dom

**Target Platform**: Modern browsers listed in `packages/frontend/package.json`

**Project Type**: npm-workspace web application (React frontend and Express backend)

**Performance Goals**: Derive status synchronously during card render with no perceptible list delay;
users can identify overdue items within 2 seconds

**Constraints**: Client-local calendar date; today is not overdue; completed and undated todos are
never overdue; no persisted flag, API change, sorting, filtering, notification, or new dependency;
indicator cannot rely on color alone and must support light/dark themes

**Scale/Scope**: Single-user todo list; one utility, one existing card component, existing theme CSS,
and focused frontend tests

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Requirements-Faithful Todo Behavior — PASS**: The feature changes only display behavior for
  existing todos and preserves CRUD, persistence, ordering, and single-user scope.
- **II. Clear, Maintainable Boundaries — PASS**: Date classification is isolated in a pure frontend
  utility; `TodoCard` remains responsible for presenting one todo; the backend contract is unchanged.
- **III. Testable Quality Gates — PASS**: Utility boundary cases and observable card behavior will be
  covered by independent Jest/React Testing Library tests, including rerender behavior.
- **IV. Accessible, Consistent User Experience — PASS**: The design uses existing danger tokens,
  4-8px shape conventions, text plus color, and an accessible status announcement in both themes.
- **V. Simple, Durable Delivery — PASS**: The solution remains within React/CSS, adds no dependency,
  stores no derived state, and uses the existing npm test workflow.

**Pre-design gate result**: PASS. No constitutional exceptions require justification.

## Project Structure

### Documentation (this feature)

```text
specs/001-overdue-todos/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)
```text
packages/
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   └── services/
│   │       └── todoService.js
│   └── __tests__/
│       └── app.test.js
└── frontend/
├── src/
│   ├── components/
│   │   ├── TodoCard.js
│   │   └── __tests__/
│   │       └── TodoCard.test.js
│   ├── utils/
│   │   ├── todoDate.js
│   │   └── __tests__/
│   │       └── todoDate.test.js
│   └── App.css
└── package.json
```

**Structure Decision**: Keep the established frontend/backend npm workspace layout. The feature is
implemented entirely in `packages/frontend`: derived date logic belongs in a small utility,
presentation belongs in `TodoCard`, and visual treatment belongs in `App.css`. Existing backend
files are contract context only and require no changes.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations. Complexity tracking is not required.

## Post-Design Constitution Check

- **Requirements scope**: PASS. The data model keeps overdue derived and the UI contract adds no
  sorting, filtering, reminders, or persistence.
- **Boundaries**: PASS. Utility, component, and CSS responsibilities remain distinct.
- **Testing**: PASS. The quickstart and design specify focused unit/component checks plus the root
  regression suite.
- **Accessibility and design**: PASS. The contract requires visible text in addition to color and
  reuses theme tokens in light and dark modes.
- **Delivery simplicity**: PASS. No backend, database, dependency, or architecture change is planned.

**Post-design gate result**: PASS. No constitutional exceptions require justification.
