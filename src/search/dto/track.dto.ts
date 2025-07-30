import { ObjectType, Field } from '@nestjs/graphql';
import { ImageDTO } from './image.dto';

@ObjectType()
export class TrackDTO {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field(() => [ImageDTO], { nullable: true })
  images: ImageDTO[];
}
