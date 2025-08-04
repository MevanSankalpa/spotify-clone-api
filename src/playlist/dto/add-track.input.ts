import { Field, InputType } from '@nestjs/graphql';
import { ImageInputDTO } from './add-image.input';

@InputType()
export class TrackInputDTO {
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

  @Field(() => [ImageInputDTO], { nullable: true })
  images: ImageInputDTO[];
}
