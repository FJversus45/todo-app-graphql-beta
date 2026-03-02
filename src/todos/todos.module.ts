import { Module } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodosResolver } from './todos.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from 'src/users/guards/jwt.strategy';

@Module({
  providers: [TodosResolver, TodosService, JwtStrategy],
  exports: [TodosService],
  imports: [
    PrismaModule,
    PassportModule,
    JwtModule.register({
      secret: 'fola_is_a_good_boy',
      signOptions: {
        expiresIn: '1h',
      },
    }),
  ],
})
export class TodosModule {}
