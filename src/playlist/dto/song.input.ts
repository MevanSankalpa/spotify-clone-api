import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class SongInput {
  @Field()
  id: string;

  @Field()
  name: string;
}
