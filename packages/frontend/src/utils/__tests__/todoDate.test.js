import { isTodoOverdue } from '../todoDate';

describe('isTodoOverdue', () => {
  const currentDate = new Date(2026, 7, 12, 12);

  it('returns true for an incomplete todo with a past due date', () => {
    expect(isTodoOverdue({ dueDate: '2026-08-11', completed: 0 }, currentDate)).toBe(true);
  });

  it.each([
    ['due today', { dueDate: '2026-08-12', completed: 0 }],
    ['due in the future', { dueDate: '2026-08-13', completed: 0 }],
    ['completed', { dueDate: '2026-08-11', completed: 1 }],
    ['without a due date', { dueDate: null, completed: 0 }],
    ['with an invalid due date', { dueDate: '2026-02-30', completed: 0 }],
  ])('returns false for a todo %s', (description, todo) => {
    expect(isTodoOverdue(todo, currentDate)).toBe(false);
  });

  it('recomputes a todo due today as overdue on the next local calendar day', () => {
    const todo = { dueDate: '2026-08-12', completed: 0 };

    expect(isTodoOverdue(todo, new Date(2026, 7, 12, 23, 59))).toBe(false);
    expect(isTodoOverdue(todo, new Date(2026, 7, 13, 0, 1))).toBe(true);
  });

  it('uses the local calendar date at midnight rather than a UTC date string', () => {
    expect(isTodoOverdue({ dueDate: '2026-08-11', completed: 0 }, new Date(2026, 7, 12, 0, 1))).toBe(true);
    expect(isTodoOverdue({ dueDate: '2026-08-12', completed: 0 }, new Date(2026, 7, 12, 0, 1))).toBe(false);
  });
});