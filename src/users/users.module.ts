import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersResolver } from './users.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './guards/jwt.strategy';

@Module({
  providers: [UsersResolver, UsersService, JwtStrategy],
  imports: [
    PrismaModule,
    PassportModule, // passport module is what nestjs calls to run the jwt strategy
    JwtModule.register({
      secret: 'fola_is_a_good_boy',
      signOptions: {
        expiresIn: '1h',
      },
    }),
  ],
})
export class UsersModule {}
