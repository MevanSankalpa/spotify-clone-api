import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Playlist, PlaylistDocument } from './schemas/playlist.schema';
import { Track } from './schemas/track.schema';
import { Model } from 'mongoose';
import { CreatePlaylistInput } from './dto/create-playlist.input';
import { TrackInputDTO } from 'src/playlist/dto/add-track.input';
import { v4 as uuidv4 } from 'uuid';
import { AuthService } from 'src/auth/auth.service';

@Injectable()
export class PlaylistService {
  constructor(
    @InjectModel(Playlist.name) private playlistModel: Model<PlaylistDocument>,
    private readonly authService: AuthService,
  ) {}

  async create(
    createPlaylistInput: CreatePlaylistInput,
    context: { req: { headers: { authorization: string } } },
  ): Promise<Playlist> {
    const user = await this.authService.validateUser(context);

    const playlistId = uuidv4();
    const newPlatlist = new this.playlistModel({
      _id: playlistId,
      ...createPlaylistInput,
      userId: user._id,
    });
    return newPlatlist.save();
  }

  async findAll(context: {
    req: { headers: { authorization: string } };
  }): Promise<Playlist[]> {
    const user = await this.authService.validateUser(context);

    const userId = user._id;

    return this.playlistModel.find({ userId }).exec();
  }

  async findOne(
    id: string,
    context: {
      req: { headers: { authorization: string } };
    },
  ): Promise<Playlist | null> {
    const user = await this.authService.validateUser(context);

    const list = await this.playlistModel
      .findOne({ _id: id, userId: user._id })
      .exec();

    if (!list) {
      throw new Error(`Playlist with ID ${id} not found`);
    }

    return list;
  }

  async update(
    _id: string,
    updatePlaylistInput: CreatePlaylistInput,
    context: {
      req: { headers: { authorization: string } };
    },
  ): Promise<Playlist | null> {
    const user = await this.authService.validateUser(context);

    const updated = await this.playlistModel
      .findOneAndUpdate({ userId: user._id, _id }, updatePlaylistInput, {
        new: true,
      })
      .exec();

    if (!updated) {
      throw new Error(`Playlist with ID ${_id} not found`);
    }

    return updated;
  }

  async remove(
    _id: string,
    context: {
      req: { headers: { authorization: string } };
    },
  ): Promise<Playlist | null> {
    const user = await this.authService.validateUser(context);

    console.log('User details:', user);

    return this.playlistModel
      .findOneAndDelete({ userId: user._id, _id })
      .exec();
  }

  async addTrackToPlaylist(
    _id: string,
    song: TrackInputDTO,
    context: {
      req: { headers: { authorization: string } };
    },
  ): Promise<Playlist | null> {
    const user = await this.authService.validateUser(context);

    const playlist = await this.playlistModel
      .findOne({ userId: user._id, _id })
      .exec();
    if (!playlist) {
      throw new Error('Playlist not found');
    }
    if (!playlist.songs) {
      playlist.songs = [];
    }

    const possition = playlist.songs.length + 1;

    const exists = playlist.songs.some((track) => track.id === song.id);
    if (exists) {
      throw new Error('Song is already in the list');
    }

    playlist.songs.push({ ...song, images: song.images || [], possition });
    return playlist.save();
  }

  async removeTrackFromPlaylist(
    _id: string,
    songId: string,
    context: {
      req: { headers: { authorization: string } };
    },
  ): Promise<Playlist | null> {
    const user = await this.authService.validateUser(context);

    const playlist = await this.playlistModel
      .findOne({ userId: user._id, _id })
      .exec();
    if (!playlist) {
      throw new Error('Playlist not found');
    }
    if (!playlist.songs) {
      throw new Error('No songs in playlist');
    }
    playlist.songs = playlist.songs.filter((song) => song.id !== songId);
    return playlist.save();
  }

  async rearrangeTrack(
    _id: string,
    songID: string,
    possition: number,
    context: { req: { headers: { authorization: string } } },
  ): Promise<Playlist | null> {
    const user = await this.authService.validateUser(context);

    const playlist = await this.playlistModel
      .findOne({ userId: user._id, _id })
      .exec();
    if (!playlist) {
      throw new Error('Playlist not found');
    }

    const selectedSong = playlist.songs.find((song) => song.id == songID);

    if (!selectedSong) {
      throw new Error('The song cannot be idetified.');
    }

    playlist.songs = playlist.songs
      .map((song) => {
        if (song.id == songID) {
          return { ...song, possition };
        } else if (selectedSong.possition > possition) {
          if (
            possition <= song.possition &&
            song.possition < selectedSong.possition
          ) {
            return { ...song, possition: song.possition + 1 };
          } else {
            return song;
          }
        } else {
          if (
            possition >= song.possition &&
            song.possition > selectedSong.possition
          ) {
            return { ...song, possition: song.possition - 1 };
          } else {
            return song;
          }
        }
      })
      .filter((s): s is Track => s !== undefined);

    return playlist.save();
  }
}
