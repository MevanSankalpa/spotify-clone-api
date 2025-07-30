import { ImageDTO } from './image.dto';

interface SpotifyTrack {
  id: string;
  name: string;
  album: {
    images: ImageDTO[];
  } | null;
}

export interface SpotifySearchResponse {
  data: { tracks: { items: SpotifyTrack[] | null } };
}
