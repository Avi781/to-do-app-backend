import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { TodoEntity } from '../todo.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { TodoRepository } from '../todo.repository.interface';
import { TodoStatus } from '../todo-status.enum';

@Injectable()
export class TypeOrmTodoRepository implements TodoRepository {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly repo: Repository<TodoEntity>
  ) {}

  async create(todo: Partial<TodoEntity>): Promise<TodoEntity> {
    const entity = this.repo.create(todo);
    return this.repo.save(entity);
  }

  async findAll(status?: TodoStatus): Promise<TodoEntity[]> {
    const qb = this.repo.createQueryBuilder('t').orderBy('t.createdAt', 'DESC');
    if (status) qb.andWhere('t.status = :status', { status });
    return qb.getMany();
  }

  async findById(id: string): Promise<TodoEntity | null> {
    return this.repo.findOne({ where: { id } });
  }

  async update(id: string, data: Partial<TodoEntity>): Promise<TodoEntity> {
    await this.repo.update({ id }, data);
    const updated = await this.findById(id);
    if (!updated) throw new Error('Todo not found');
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete({ id });
  }
}
