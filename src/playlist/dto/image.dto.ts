import { ObjectType, Field, Int } from '@nestjs/graphql';

export interface IImage {
  url: string;
  height?: number;
  width?: number;
}

@ObjectType()
export class ImageDTO implements IImage {
  @Field()
  url: string;

  @Field(() => Int, { nullable: true })
  height?: number;

  @Field(() => Int, { nullable: true })
  width?: number;
}
