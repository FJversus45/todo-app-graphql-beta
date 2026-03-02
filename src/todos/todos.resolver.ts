import {
  Args,
  Context,
  Mutation,
  Query,
  Resolver,
  Subscription,
} from '@nestjs/graphql';
import { TodosService } from './todos.service';
import { Todos } from './entities/todos.entity';
import { TodosInput } from './dto/todos.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/users/guards/jwt-auth.guard';
import { PubSub } from 'graphql-subscriptions';

const pubSub = new PubSub();

@Resolver(() => Todos)
export class TodosResolver {
  constructor(private readonly todosService: TodosService) {}

  @UseGuards(JwtAuthGuard)
  @Mutation(() => Todos)
  createTodo(@Args('createTodo') todosInput: TodosInput, @Context() context) {
    // context
    const userId = context.req.user.id;
    console.log(userId);

    const todo = this.todosService.createTodo(todosInput, userId);
    pubSub.publish('todoAdded', {
      todoAdded: todo,
    });
    return todo;
  }

  @UseGuards(JwtAuthGuard)
  @Query(() => Todos, { name: 'todo' })
  viewTodo(@Args('viewTodo') todosId: number, @Context() context) {
    const userId = context.req.user.Id;
    return this.todosService.viewTodo(userId, todosId);
  }

  @UseGuards(JwtAuthGuard)
  @Query(() => [Todos], { name: 'todos' })
  viewAllTodos(@Context() context) {
    const userId = context.req.user.id;
    return this.todosService.viewAllTodo(userId);
  }

  @Mutation(() => Todos)
  updateTodo(
    @Args('updateTodo') todosInput: TodosInput,
    userId: string,
    todosId: number,
  ) {
    return this.todosService.updateTodo(todosInput, userId, todosId);
  }

  @Mutation(() => Todos)
  deleteTodo(@Args('deleteTodo') userId: string, todoId: number) {
    return this.todosService.deleteTodo(todoId, userId);
  }

  @Subscription(() => Todos)
  todoAdded() {
    return pubSub.asyncIterableIterator('todoAdded');
  }
}
