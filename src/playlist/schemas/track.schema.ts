import { Prop, Schema } from '@nestjs/mongoose';
import { Image } from './image.schema';

@Schema()
export class Track {
  @Prop({ required: true })
  id: string;

  @Prop()
  name: string;

  @Prop()
  position: number;

  @Prop()
  artist: string;

  @Prop()
  album: string;

  @Prop()
  duration: number;

  @Prop({ default: [] })
  images: Image[];
}
