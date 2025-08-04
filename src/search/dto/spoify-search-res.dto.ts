import { ImageDTO } from 'src/playlist/dto/image.dto';

interface SpotifyTrack {
  id: string;
  name: string;
  album: {
    images: ImageDTO[];
    name: string;
  } | null;
  artists: { name: string }[];
  duration_ms: number;
}

export interface SpotifySearchResponse {
  data: { tracks: { items: SpotifyTrack[] | null } };
}
