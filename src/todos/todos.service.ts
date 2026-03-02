import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';
import { TodosInput } from './dto/todos.input';

@Injectable()
export class TodosService {
  constructor(private prismaService: PrismaService) {}
  async createTodo(TodosInput: TodosInput, userId: string) {
    console.log(`user: ${userId}`);
    const userExists = await this.prismaService.user.findUnique({
      where: {
        id: userId,
      },
    });
    if (!userExists) {
      throw new NotFoundException('User not found');
    }

    const myId = await this.prismaService.$transaction(async (tx) => {
      const lastTodo = await tx.todo.findFirst({
        where: { userId },
        orderBy: { myId: 'desc' },
        select: { myId: true },
      });

      return (lastTodo?.myId ?? 0) + 1;
    });

    const todo = await this.prismaService.todo.create({
      data: {
        title: TodosInput.title,
        body: TodosInput.body,
        userId,
        myId,
      },
      include: { user: true },
    });
    return todo;
  }
  async viewTodo(userId: string, todoId: number) {
    const userExists = await this.prismaService.user.findUnique({
      where: {
        id: userId,
      },
    });
    if (!userExists) {
      throw new NotFoundException('User not found');
    }
    const todo = await this.prismaService.todo.findUnique({
      where: {
        myId: todoId,
        userId: userId,
      },
    });
    if (!todo) {
      throw new NotFoundException('the todo for this id does not exist');
    }
    return {
      id: todo.myId,
      title: todo.title,
      body: todo.body,
    };
  }
  async viewAllTodo(userId: string) {
    const userExists = await this.prismaService.user.findUnique({
      where: {
        id: userId,
      },
    });
    if (!userExists) {
      throw new NotFoundException('User not found');
    }
    const todo = await this.prismaService.todo.findMany({
      where: {
        userId: userId,
      },
      include: {
        user: true,
      },
    });
    console.log('We reached here');
    return todo;
  }
  async updateTodo(TodosInput: TodosInput, userId: string, todoId: number) {
    const userExists = await this.prismaService.user.findUnique({
      where: {
        id: userId,
      },
    });
    if (!userExists) {
      throw new NotFoundException('User not found');
    }
    const todo = await this.prismaService.todo.updateMany({
      where: {
        myId: todoId,
        userId: userId,
      },
      data: {
        title: TodosInput.title,
        body: TodosInput.body,
      },
    });
    return todo;
  }

  async deleteTodo(todoId: number, userId: string) {
    const userExists = await this.prismaService.user.findUnique({
      where: {
        id: userId,
      },
    });
    if (!userExists) {
      throw new NotFoundException('User not found');
    }
    const todo = await this.prismaService.todo.delete({
      where: {
        myId: todoId,
      },
    });
    return todo;
  }
}
