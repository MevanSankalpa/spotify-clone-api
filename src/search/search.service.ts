import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { SearchSongInput } from './dto/search-song.dto';
import { TrackDTO } from './dto/track.dto';
import { SpotifySearchResponse } from './dto/spoify-search-res.dto';

const SPOTIFY_AUTH_BASE_URL: string = 'https://accounts.spotify.com/';
const SPOTIFY_API_BASE_URL: string = 'https://api.spotify.com/v1/';

interface accessToken {
  data: {
    access_token: string;
    token_type: string;
    expires_in: number;
  };
}

@Injectable()
export class SearchService {
  private accessToken: string;
  private tokenExpiration: number;

  async getAuthCode(): Promise<void> {
    const client_id: string = process.env.SPOTIFY_CLIENT_ID || '';
    const client_secret: string = process.env.SPOTIFY_CLIENT_SECRET || '';

    const { data }: accessToken = await axios.post(
      SPOTIFY_AUTH_BASE_URL + 'api/token',
      {
        grant_type: 'client_credentials',
      },
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${client_id}:${client_secret}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    );

    if (!data || !data.access_token) {
      throw new Error('Failed to retrieve access token');
    }

    console.log('Access Token:', data.access_token);
    this.accessToken = data.access_token;
    this.tokenExpiration = Date.now() + data.expires_in * 1000;
  }

  async searchSongs(searchSongInput: SearchSongInput): Promise<TrackDTO[]> {
    if (!this.accessToken || Date.now() >= this.tokenExpiration) {
      await this.getAuthCode();
    }

    const { query, type }: SearchSongInput = searchSongInput;

    console.log('Searching for songs with query:', query, 'and type:', type);

    const response: SpotifySearchResponse = await axios.get(
      `${SPOTIFY_API_BASE_URL}search`,
      {
        params: {
          q: query,
          type: type,
        },
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
      },
    );

    if (
      !response.data ||
      !response.data.tracks ||
      !response.data.tracks.items
    ) {
      throw new Error('No tracks found');
    }

    console.log('Search results:', response.data.tracks.items);
    const tracks: TrackDTO[] = response.data.tracks.items.map((item) => ({
      id: item.id,
      name: item.name,
      artist: item.artists.map((singer) => singer.name).join(', '),
      duration: item.duration_ms,
      album: item.album ? item.album?.name : '',
      images: item.album && item.album.images ? item.album.images : [],
    }));
    console.log('Mapped tracks:', tracks);

    return tracks;
  }
}
