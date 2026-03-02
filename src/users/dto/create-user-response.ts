import { Field, ObjectType } from '@nestjs/graphql';
import { User } from '../entities/user.entity';

@ObjectType()
export class CreateUserResponse {
  @Field()
  token: string;

  @Field(() => User)
  user: User;
}
