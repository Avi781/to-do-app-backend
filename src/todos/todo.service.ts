import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { TodoRepository } from './todo.repository.interface';
import { TodoEntity } from './todo.entity';
import { TodoStatus } from './todo-status.enum';

@Injectable()
export class TodoService {
  constructor(@Inject('TodoRepository') private readonly repo: TodoRepository) {}

  create(data: Partial<TodoEntity>): Promise<TodoEntity> {
    return this.repo.create(data);
  }

  async findAll(status?: TodoStatus): Promise<TodoEntity[]> {
    return this.repo.findAll(status);
  }

  async findById(id: string): Promise<TodoEntity> {
    const todo = await this.repo.findById(id);
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async update(id: string, data: Partial<TodoEntity>): Promise<TodoEntity> {
    try {
      return await this.repo.update(id, data);
    } catch (err) {
      throw new NotFoundException('Todo not found');
    }
  }

  async delete(id: string): Promise<void> {
    await this.findById(id);
    await this.repo.delete(id);
  }
}
