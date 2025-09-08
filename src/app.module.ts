import { Module, MiddlewareConsumer, NestModule,RequestMethod  } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodosModule } from './todos/todos.module';
import { JwtAuthMiddleware } from './common/middleware/jwt-auth.middleware';
import { AppDataSource } from './ormconfig';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: async () => AppDataSource.options,
    }),
    TodosModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtAuthMiddleware)
      .forRoutes({ path: 'todos', method: RequestMethod.ALL });
  }
}
