import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoHandler from '../TodoHandler';

const mockNavigate = jest.fn();
const mockAxios = {
  get: jest.fn().mockResolvedValue({data: {todos: []}}),
  post: jest.fn(),
  delete: jest.fn(),
};
const mockToaster = {error: jest.fn(), success: jest.fn()};

jest.mock('../../../api/axiosInstance', () => ({
  __esModule: true,
  default: {
    get: (...args: any[]) => mockAxios.get(...args),
    post: (...args: any[]) => mockAxios.post(...args),
    delete: (...args: any[]) => mockAxios.delete(...args),
  },
}));
jest.mock('../../ui/toaster', () => ({
  toaster: {
    error: (...args: any[]) => mockToaster.error(...args),
    success: (...args: any[]) => mockToaster.success(...args),
  },
}));
jest.mock('react-i18next', () => ({
  useTranslation: () => ({t: (key: string) => key}),
}));
jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));
jest.mock('../../../assets/logo.svg', () => 'logo.svg');
jest.mock('../TodoCard', () => {
  return function MockTodoCard({
    todo,
    onToggle,
    onEdit,
    onDelete,
  }: {
    todo: any;
    onToggle: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
  }) {
    return (
      <div data-testid={`todo-${todo.id}`}>
        <span>{todo.title}</span>
        <button onClick={() => onToggle(todo.id)}>toggle</button>
        <button onClick={() => onEdit(todo.id)}>edit</button>
        <button onClick={() => onDelete(todo.id)}>delete</button>
      </div>
    );
  };
});

const makeTodo = (overrides = {}) => ({
  id: '1',
  title: 'Test task',
  description: '',
  createdAt: '2024-01-01',
  completed: false,
  userId: 'u1',
  ...overrides,
});

describe('TodoHandler', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAxios.get.mockResolvedValue({data: {todos: []}});
  });

  it('renders empty state when no pending todos', async () => {
    mockAxios.get.mockResolvedValueOnce({data: {todos: []}});
    render(<TodoHandler />);

    await waitFor(() => {
      expect(screen.getByText('dashboard.emptyTitle')).toBeInTheDocument();
    });
  });

  it('renders pending and completed sections', async () => {
    mockAxios.get.mockResolvedValueOnce({
      data: {
        todos: [
          makeTodo({id: '1', title: 'Pending task', completed: false}),
          makeTodo({id: '2', title: 'Done task', completed: true}),
        ],
      },
    });

    render(<TodoHandler />);

    await waitFor(() => {
      expect(screen.getByText('Pending task')).toBeInTheDocument();
      expect(screen.getByText('Done task')).toBeInTheDocument();
    });

    expect(screen.getByText('dashboard.pending')).toBeInTheDocument();
    expect(screen.getByText('dashboard.completed')).toBeInTheDocument();
  });

  it('toggles a todo from pending to completed', async () => {
    mockAxios.get.mockResolvedValue({
      data: {todos: [makeTodo({id: '1', completed: false})]},
    });
    mockAxios.post.mockResolvedValueOnce({data: {}});

    render(<TodoHandler />);
    const user = userEvent.setup();

    await waitFor(() => expect(screen.getByText('Test task')).toBeInTheDocument());

    await user.click(screen.getByText('toggle'));

    expect(mockAxios.post).toHaveBeenCalledWith('/api/todo/1/complete');
  });

  it('deletes a todo', async () => {
    mockAxios.get.mockResolvedValue({
      data: {todos: [makeTodo({id: '1'})]},
    });
    mockAxios.delete.mockResolvedValueOnce({data: {}});

    render(<TodoHandler />);
    const user = userEvent.setup();

    await waitFor(() => expect(screen.getByText('Test task')).toBeInTheDocument());

    await user.click(screen.getByText('delete'));

    expect(mockAxios.delete).toHaveBeenCalledWith('/api/todo/1');

    await waitFor(() => {
      expect(screen.queryByText('Test task')).not.toBeInTheDocument();
    });
  });

  it('navigates to edit page on edit', async () => {
    mockAxios.get.mockResolvedValue({
      data: {todos: [makeTodo({id: '1'})]},
    });

    render(<TodoHandler />);
    const user = userEvent.setup();

    await waitFor(() => expect(screen.getByText('Test task')).toBeInTheDocument());

    await user.click(screen.getByText('edit'));

    expect(mockNavigate).toHaveBeenCalledWith('/todo/1/edit');
  });

  it('shows toast on fetch error', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    mockAxios.get.mockRejectedValue(new Error('Network error'));

    render(<TodoHandler />);

    await waitFor(() => {
      expect(mockToaster.error).toHaveBeenCalled();
    });
    consoleSpy.mockRestore();
  });
});
