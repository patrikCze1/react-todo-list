import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoForm from '../TodoForm';

const mockNavigate = jest.fn();
const mockAxios = {
  get: jest.fn().mockResolvedValue({data: {todo: {title: '', description: ''}}}),
  post: jest.fn(),
  put: jest.fn(),
};
let mockParams: Record<string, string> = {};

jest.mock('../../../api/axiosInstance', () => ({
  __esModule: true,
  default: {
    get: (...args: any[]) => mockAxios.get(...args),
    post: (...args: any[]) => mockAxios.post(...args),
    put: (...args: any[]) => mockAxios.put(...args),
  },
}));
jest.mock('../../ui/toaster', () => ({
  toaster: {error: jest.fn(), success: jest.fn()},
}));
jest.mock('react-i18next', () => ({
  useTranslation: () => ({t: (key: string) => key}),
}));
jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
  useParams: () => mockParams,
}));
jest.mock('../../../assets/icons/icon-backwards.svg', () => 'backwards.svg');
jest.mock('../../../assets/icons/icon-check.svg', () => 'check.svg');

describe('TodoForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockParams = {};
    mockAxios.get.mockResolvedValue({data: {todo: {title: '', description: ''}}});
  });


  it('renders create mode by default', () => {
    render(<TodoForm />);
    expect(screen.getByText('todoForm.heading')).toBeInTheDocument();
    expect(screen.getByText('todoForm.create')).toBeInTheDocument();
  });

  it('shows validation error when title is empty', async () => {
    render(<TodoForm />);
    const user = userEvent.setup();

    const submitBtn = screen.getByText('todoForm.create').closest('button')!;
    await user.click(submitBtn);

    expect(screen.getByText('todoForm.titleRequired')).toBeInTheDocument();
    expect(mockAxios.post).not.toHaveBeenCalled();
  });

  it('creates a todo and navigates home', async () => {
    mockAxios.post.mockResolvedValueOnce({data: {}});
    render(<TodoForm />);
    const user = userEvent.setup();

    const titleInput = document.querySelector('input[type="text"]')!;
    await user.type(titleInput, 'New task');

    const submitBtn = screen.getByText('todoForm.create').closest('button')!;
    await user.click(submitBtn);

    await waitFor(() => {
      expect(mockAxios.post).toHaveBeenCalledWith('/api/todo', {
        title: 'New task',
        description: undefined,
      });
    });
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  it('fetches and populates todo in edit mode', async () => {
    mockParams = {id: '123'};
    mockAxios.get.mockResolvedValue({
      data: {todo: {title: 'Existing', description: 'Some desc'}},
    });

    render(<TodoForm />);

    await waitFor(() => {
      expect(mockAxios.get).toHaveBeenCalledWith('/api/todo/123');
    });

    const titleInput = document.querySelector('input[type="text"]') as HTMLInputElement;
    await waitFor(() => {
      expect(titleInput.value).toBe('Existing');
    });

    expect(screen.getByText('todoForm.headingEdit')).toBeInTheDocument();
  });

  it('updates a todo in edit mode', async () => {
    mockParams = {id: '123'};
    mockAxios.get.mockResolvedValue({
      data: {todo: {title: 'Old title', description: ''}},
    });
    mockAxios.put.mockResolvedValueOnce({data: {}});

    render(<TodoForm />);
    const user = userEvent.setup();

    await waitFor(() => {
      expect((document.querySelector('input[type="text"]') as HTMLInputElement).value).toBe(
        'Old title'
      );
    });

    // Submit with the fetched title (verifies PUT is called with correct endpoint)
    const submitBtn = screen.getByText('todoForm.save').closest('button')!;
    await user.click(submitBtn);

    await waitFor(() => {
      expect(mockAxios.put).toHaveBeenCalledWith('/api/todo/123', {
        title: 'Old title',
        description: undefined,
      });
    });
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  it('navigates back when cancel/discard is clicked', async () => {
    render(<TodoForm />);
    const user = userEvent.setup();

    const discardBtn = screen.getByText('todoForm.discard');
    await user.click(discardBtn);

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});
