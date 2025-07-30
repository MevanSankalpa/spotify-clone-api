import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Playlist, PlaylistDocument } from './schemas/playlist.schema';
import { Model } from 'mongoose';
import { CreatePlaylistInput } from './dto/create-playlist.input';
import { TrackInputDTO } from 'src/search/dto/track-input.dto';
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

    console.log('User details:', user);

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

    console.log('User details:', user);

    return this.playlistModel.find({ userId }).exec();
  }

  async findOne(
    id: string,
    context: {
      req: { headers: { authorization: string } };
    },
  ): Promise<Playlist | null> {
    const user = await this.authService.validateUser(context);

    console.log('User details:', user);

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

    console.log('User details:', user);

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

    console.log('User details:', user);

    const playlist = await this.playlistModel
      .findOne({ userId: user._id, _id })
      .exec();
    if (!playlist) {
      throw new Error('Playlist not found');
    }
    if (!playlist.songs) {
      playlist.songs = [];
    }
    playlist.songs.push({ ...song, images: song.images || [] });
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

    console.log('User details:', user);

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
}
