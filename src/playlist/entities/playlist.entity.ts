import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class Image {
  @Field()
  url: string;

  @Field({ nullable: true })
  width?: number;

  @Field({ nullable: true })
  height?: number;
}

@ObjectType()
export class Track {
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

  @Field(() => [Image])
  images: Image[];
}

@ObjectType()
export class Playlist {
  @Field(() => ID)
  _id: string;

  @Field()
  name: string;

  @Field()
  description: string;

  @Field(() => [Track])
  songs: Track[];

  @Field()
  userId: string;
}
