import { Field, InputType } from '@nestjs/graphql';
import { ImageInputDTO } from './image-input.dto';

@InputType()
export class TrackInputDTO {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field(() => [ImageInputDTO], { nullable: true })
  images: ImageInputDTO[];
}
