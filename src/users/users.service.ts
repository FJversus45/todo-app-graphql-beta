import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserInput } from './dto/create-user.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}
  create(createUserInput: CreateUserInput) {
    const user = this.prisma.user.create({
      data: {
        firstName: createUserInput.firstName,
        lastName: createUserInput.lastName,
        email: createUserInput.email,
        password: createUserInput.password,
      },
    });
    return {
      user: user,
      token: this.generateToken(user),
    };
  }

  async login(email: string, password: string) {
    const userExists = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    // if (!userExists) {
    //   throw new UnauthorizedException();
    // }

    if (userExists && userExists.password === password) {
      return {
        token: this.generateToken(userExists),
        user: userExists,
      };
    }
  }

  findAll() {
    const user = this.prisma.user.findMany();
    return user;
  }

  findOne(email: string) {
    const user = this.prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        todos: true,
      },
    });
    return user;
  }

  remove(id: string) {
    return `This action removes a #${id} user`;
  }

  generateToken(user: any) {
    const payload = {
      id: user.id,
      email: user.email,
    };
    return this.jwtService.sign(payload);
  }
}
