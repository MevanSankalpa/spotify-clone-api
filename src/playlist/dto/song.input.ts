import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class SongInput {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field()
  possition: number;

  @Field()
  artist: string;

  @Field()
  album: string;

  @Field()
  duration: number;
}
