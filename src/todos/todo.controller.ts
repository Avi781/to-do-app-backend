import { Controller, Post, Body, Get, Query, Param, Put, Delete } from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodoStatus } from './todo-status.enum';

@Controller('todos')
export class TodoController {
  constructor(private readonly service: TodoService) {}

  @Post()
  async create(@Body() dto: CreateTodoDto) {
    return this.service.create({ title: dto.title, description: dto.description });
  }

  @Get()
  async findAll(@Query('status') status?: TodoStatus) {
    return this.service.findAll(status as TodoStatus | undefined);
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateTodoDto) {
    return this.service.update(id, dto as any);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.service.delete(id);
    return { message: 'Deleted' };
  }
}
