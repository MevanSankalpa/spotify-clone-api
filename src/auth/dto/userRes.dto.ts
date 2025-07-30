import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class UserResDto {
  @Field()
  userId: string;

  @Field()
  accessToken: string;

  @Field()
  refreshToken: string;
}
