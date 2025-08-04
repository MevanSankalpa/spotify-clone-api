import { InputType, Field, Int } from '@nestjs/graphql';
import { IImage } from './image.dto';

@InputType()
export class ImageInputDTO implements IImage {
  @Field()
  url: string;

  @Field(() => Int, { nullable: true })
  height?: number;

  @Field(() => Int, { nullable: true })
  width?: number;
}
