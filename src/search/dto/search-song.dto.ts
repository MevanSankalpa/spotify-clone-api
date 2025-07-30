import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class SearchSongInput {
  @Field()
  query: string;

  @Field(() => String, { defaultValue: 'track' })
  type: string;
}
