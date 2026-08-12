import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoCard from '../TodoCard';

describe('TodoCard Component', () => {
  const mockTodo = {
    id: 1,
    title: 'Test Todo',
    dueDate: '2025-12-25',
    completed: 0,
    createdAt: '2025-11-01T00:00:00Z'
  };

  const mockHandlers = {
    onToggle: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers().setSystemTime(new Date(2026, 7, 12, 12));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render todo title and due date', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
    expect(screen.getByText(/December 25, 2025/)).toBeInTheDocument();
  });

  it('should render unchecked checkbox when todo is incomplete', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('should render checked checkbox when todo is complete', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('should call onToggle when checkbox is clicked', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(mockHandlers.onToggle).toHaveBeenCalledWith(mockTodo.id);
  });

  it('should show edit button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const editButton = screen.getByLabelText(/Edit/);
    expect(editButton).toBeInTheDocument();
  });

  it('should show delete button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const deleteButton = screen.getByLabelText(/Delete/);
    expect(deleteButton).toBeInTheDocument();
  });

  it('should call onDelete when delete button is clicked and confirmed', () => {
    window.confirm = jest.fn(() => true);
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const deleteButton = screen.getByLabelText(/Delete/);
    fireEvent.click(deleteButton);
    
    expect(mockHandlers.onDelete).toHaveBeenCalledWith(mockTodo.id);
  });

  it('should enter edit mode when edit button is clicked', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const editButton = screen.getByLabelText(/Edit/);
    fireEvent.click(editButton);
    
    expect(screen.getByDisplayValue('Test Todo')).toBeInTheDocument();
  });

  it('should apply completed class when todo is completed', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    const { container } = render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);
    
    const card = container.querySelector('.todo-card');
    expect(card).toHaveClass('completed');
  });

  it('should not render due date when dueDate is null', () => {
    const todoNoDate = { ...mockTodo, dueDate: null };
    render(<TodoCard todo={todoNoDate} {...mockHandlers} isLoading={false} />);
    
    expect(screen.queryByText(/Due:/)).not.toBeInTheDocument();
  });

  it('shows an accessible overdue status for an incomplete todo due before today', () => {
    const overdueTodo = { ...mockTodo, dueDate: '2026-08-11' };
    const { container } = render(<TodoCard todo={overdueTodo} {...mockHandlers} isLoading={false} />);

    expect(container.querySelector('.todo-card')).toHaveClass('overdue');
    expect(screen.getByText('Overdue')).toBeInTheDocument();
    expect(screen.getByText(/August 11, 2026/)).toBeInTheDocument();
  });

  it.each([
    ['completed', { dueDate: '2026-08-11', completed: 1 }],
    ['due today', { dueDate: '2026-08-12' }],
    ['due in the future', { dueDate: '2026-08-13' }],
    ['without a due date', { dueDate: null }],
  ])('does not show overdue status for a todo that is %s', (description, updates) => {
    const todo = { ...mockTodo, ...updates };
    const { container } = render(<TodoCard todo={todo} {...mockHandlers} isLoading={false} />);

    expect(container.querySelector('.todo-card')).not.toHaveClass('overdue');
    expect(screen.queryByText('Overdue')).not.toBeInTheDocument();
  });

  it('updates overdue status immediately when completion and due date props change', () => {
    const overdueTodo = { ...mockTodo, dueDate: '2026-08-11', completed: 0 };
    const { container, rerender } = render(
      <TodoCard todo={overdueTodo} {...mockHandlers} isLoading={false} />
    );

    expect(container.querySelector('.todo-card')).toHaveClass('overdue');

    rerender(<TodoCard todo={{ ...overdueTodo, completed: 1 }} {...mockHandlers} isLoading={false} />);
    expect(container.querySelector('.todo-card')).not.toHaveClass('overdue');

    rerender(<TodoCard todo={{ ...overdueTodo, dueDate: '2026-08-13' }} {...mockHandlers} isLoading={false} />);
    expect(container.querySelector('.todo-card')).not.toHaveClass('overdue');

    rerender(<TodoCard todo={overdueTodo} {...mockHandlers} isLoading={false} />);
    expect(container.querySelector('.todo-card')).toHaveClass('overdue');
  });
});
