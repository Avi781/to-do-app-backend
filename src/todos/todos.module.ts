import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoEntity } from './todo.entity';
import { TypeOrmTodoRepository } from './repository/todo.typeorm.repository';
import { TodoService } from './todo.service';
import { TodoController } from './todo.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TodoEntity])],
  providers: [
    { provide: 'TodoRepository', useClass: TypeOrmTodoRepository },
    TodoService
  ],
  controllers: [TodoController]
})
export class TodosModule { }
