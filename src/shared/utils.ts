import { Image } from 'src/playlist/schemas/image.schema';
import { ImageDTO } from 'src/playlist/dto/image.dto';

export function generateRandomString(length: number): string {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function mapImageToDTO(image: Image): ImageDTO {
  return {
    url: image.url,
    height: image.height,
    width: image.width,
  };
}
