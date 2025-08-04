import { ObjectType, Field } from '@nestjs/graphql';
import { ImageDTO } from 'src/playlist/dto/image.dto';

@ObjectType()
export class TrackDTO {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field()
  artist: string;

  @Field()
  album: string;

  @Field()
  duration: number;

  @Field(() => [ImageDTO], { nullable: true })
  images: ImageDTO[];
}
