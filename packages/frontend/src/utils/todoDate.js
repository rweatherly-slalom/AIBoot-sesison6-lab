const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const toLocalDateString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const isValidDateOnly = (dateString) => {
  if (typeof dateString !== 'string' || !DATE_ONLY_PATTERN.test(dateString)) {
    return false;
  }

  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

export const isTodoOverdue = (todo, currentDate = new Date()) => {
  if (!todo || todo.completed || !isValidDateOnly(todo.dueDate)) {
    return false;
  }

  return todo.dueDate < toLocalDateString(currentDate);
};