import { TodoService } from '../src/todos/todo.service';
import { TodoRepository } from '../src/todos/todo.repository.interface';
import { TodoEntity } from '../src/todos/todo.entity';
import { TodoStatus } from '../src/todos/todo-status.enum';

describe('TodoService', () => {
  let service: TodoService;
  let mockRepo: jest.Mocked<TodoRepository>;

  beforeEach(() => {
    mockRepo = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    service = new TodoService(mockRepo);
  });

  it('should create a todo', async () => {
    const input = { title: 'Test' } as Partial<TodoEntity>;
    const created = { id: '1', ...input, status: TodoStatus.PENDING } as TodoEntity;
    mockRepo.create.mockResolvedValueOnce(created);
    const result = await service.create(input);
    expect(result).toEqual(created);
    expect(mockRepo.create).toBeCalledWith(input);
  });

  it('should findById or throw', async () => {
    mockRepo.findById.mockResolvedValueOnce(null);
    await expect(service.findById('nope')).rejects.toThrow();
  });
});
