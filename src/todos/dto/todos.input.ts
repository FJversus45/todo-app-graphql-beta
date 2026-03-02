import { Field, InputType, Int } from '@nestjs/graphql';
import { IsNumber, IsString } from 'class-validator';

@InputType()
export class TodosInput {
  @Field()
  @IsString()
  title: string;

  @Field()
  @IsString()
  body: string;
}
