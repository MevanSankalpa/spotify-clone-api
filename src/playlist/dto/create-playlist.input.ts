import { InputType, Field } from '@nestjs/graphql';
import { SongInput } from './song.input';

@InputType()
export class CreatePlaylistInput {
  @Field()
  name: string;

  @Field()
  description: string;

  @Field(() => [SongInput], { defaultValue: [] })
  songs: SongInput[];
}
