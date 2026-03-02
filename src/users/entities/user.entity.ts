import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Todos } from 'src/todos/entities/todos.entity';

@ObjectType()
export class User {
  @Field({ description: 'Id of the user' })
  id: string;

  @Field(() => String, {
    description: 'The first name of the user',
  })
  firstName: string;

  @Field(() => String, {
    description: 'The last name of the user',
  })
  lastName: string;

  @Field(() => String, {
    description: 'The email of the user',
  })
  email: string;

  @Field(() => Int, {
    nullable: true,
    description: 'The age of the user',
  })
  age?: number;

  @Field(() => [Todos])
  todos: Todos[];
}

// the data types in typescript
// number, string, boolean

// graphql uses primative data types
// instead of number it uses int and float
