import { Field, Int, ObjectType } from '@nestjs/graphql';
import { User } from 'src/users/entities/user.entity';

@ObjectType()
export class Todos {
  @Field({ description: 'The id of the todo' })
  id: string;

  @Field(() => Int, { description: 'The todo id of the todo' })
  myId: number;

  @Field({ description: 'The title of the todo.' })
  title: string;

  @Field({ description: 'The body of the todo' })
  body: string;

  @Field(() => User, { description: 'The user that created the todo' })
  user: User;
}
