import { Prop, Schema } from '@nestjs/mongoose';
import { IImage } from 'src/search/dto/image.dto';

@Schema()
export class Image implements IImage {
  @Prop()
  url: string;

  @Prop({ nullable: true })
  width?: number;

  @Prop({ nullable: true })
  height?: number;
}
