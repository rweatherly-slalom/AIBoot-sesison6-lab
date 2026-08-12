<!--
Sync Impact Report
- Version change: 0.0.0 -> 1.0.0
- Modified principles: scaffold placeholders -> I. Requirements-Faithful Todo Behavior;
	II. Clear, Maintainable Boundaries; III. Testable Quality Gates;
	IV. Accessible, Consistent User Experience; V. Simple, Durable Delivery
- Added sections: Technical Constraints; Development Workflow and Quality Gates
- Removed sections: none
- Follow-up TODOs: none
-->
# Todo App Constitution

## Core Principles

### I. Requirements-Faithful Todo Behavior
All changes MUST preserve the documented single-user todo scope: create, view, edit, toggle, and
confirmed deletion of todos with an optional due date. Changes MUST persist through the Express API,
and list ordering MUST remain newest first. Features outside the documented scope, including
authentication, multi-user behavior, categories, search, bulk operations, and reminders, require an
explicit requirements amendment. This keeps the product focused and prevents accidental contract
expansion.

### II. Clear, Maintainable Boundaries
Modules, functions, and React components MUST have one well-defined responsibility. Frontend code
MUST use the established React and CSS structure; backend code MUST keep HTTP application concerns
separate from todo business and persistence concerns. Shared behavior MUST be extracted only when it
removes real duplication, and public or critical functions MUST validate inputs at their boundaries.
Names, imports, indentation, line endings, and comments MUST follow `docs/coding-guidelines.md`.
These rules keep the monorepo understandable and changes locally reasoned.

### III. Testable Quality Gates
Every behavior change MUST include or update independent Jest tests that assert observable behavior,
not implementation details. Unit tests MUST cover focused components, functions, and services;
integration tests MUST cover affected frontend-to-backend interactions. Tests MUST use their own
setup and cleanup, mock external dependencies, and have descriptive names using Arrange-Act-Assert
where practical. Changes to critical user workflows MUST maintain full workflow coverage, and the
project MUST target at least 80% code coverage across packages. Tests are the executable record of
the todo contract.

### IV. Accessible, Consistent User Experience
User-facing changes MUST maintain the documented clean, single-column Halloween-themed Material
Design style, including the defined color, typography, spacing, and 4-8px shape conventions. All
interactive controls MUST be keyboard accessible, expose visible focus states, provide associated
labels or accessible names, and meet WCAG AA color contrast. Light/dark preference MUST persist via
local storage and honor the system preference on first visit. Consistency and accessibility are
functional requirements, not optional polish.

### V. Simple, Durable Delivery
The project MUST remain a React frontend and Node.js/Express backend managed through npm
workspaces unless an approved architecture change amends this Constitution. Implementations MUST
prefer clear, direct code over premature optimization, avoid circular dependencies, handle expected
failures with actionable user feedback, and avoid production console logging. Commits MUST be
atomic, use descriptive messages, and undergo lint and applicable test checks before review.
Simplicity makes the starter application easier to teach, operate, and extend.

## Technical Constraints

The application is a JavaScript monorepo with React, React DOM, CSS, Node.js, Express, Jest, and npm
workspaces. The frontend communicates with the backend REST API; todo data is global to one user and
all mutations are persisted by the existing backend mechanism. Database schema changes beyond basic
todo storage, mobile-specific optimization, and end-to-end testing are outside the initial scope.

## Development Workflow and Quality Gates

Work MUST begin by identifying the affected functional requirement and applicable UI and test
guidance. Developers MUST run relevant package tests and lint checks before review, then run the
root test suite when a change crosses package boundaries. Reviews MUST confirm scope, persistence,
error handling, accessibility, code organization, and tests. Pull requests MUST use feature branches
and describe the behavioral purpose of their atomic commits.

## Governance

This Constitution supersedes conflicting implementation preferences and process guidance. Amendments
MUST document the rationale, affected principles or sections, compatibility impact, and required
migration work, then receive project approval before adoption. Versioning follows semantic rules:
MAJOR for incompatible governance redefinitions or removals, MINOR for new principles or materially
expanded governance, and PATCH for clarifications and non-semantic refinements. Every review MUST
verify compliance with this Constitution and the governing guidance in `docs/`; exceptions require a
documented, approved rationale and a follow-up plan when the exception is temporary.

**Version**: 1.0.0 | **Ratified**: 2026-08-12 | **Last Amended**: 2026-08-12
