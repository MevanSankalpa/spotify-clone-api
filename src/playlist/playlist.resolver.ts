import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { PlaylistService } from './playlist.service';
import { Playlist } from './entities/playlist.entity';
import { CreatePlaylistInput } from './dto/create-playlist.input';
import { TrackInputDTO } from 'src/playlist/dto/add-track.input';

@Resolver(() => Playlist)
export class PlaylistResolver {
  constructor(private readonly playlistService: PlaylistService) {}

  @Query(() => [Playlist])
  async playlists(@Context() context): Promise<Playlist[]> {
    const lists = await this.playlistService.findAll(context);
    return lists;
  }

  @Query(() => Playlist)
  async findOnePlaylist(
    @Args('id', { type: () => String }) id: string,
    @Context() context: any,
  ): Promise<Playlist | null> {
    return this.playlistService.findOne(id, context);
  }

  @Mutation(() => Playlist)
  async createPlaylist(
    @Args('createPlaylistInput') createPlaylistInput: CreatePlaylistInput,
    @Context() context,
  ): Promise<Playlist> {
    const createdPlaylist = await this.playlistService.create(
      createPlaylistInput,
      context,
    );
    return createdPlaylist;
  }

  @Mutation(() => Playlist)
  async updatePlaylist(
    @Args('id') id: string,
    @Args('updatePlaylistInput') updatePlaylistInput: CreatePlaylistInput,
    @Context() context,
  ): Promise<Playlist | null> {
    return this.playlistService.update(id, updatePlaylistInput, context);
  }

  @Mutation(() => [Playlist])
  async removePlaylist(
    @Args('id') id: string,
    @Context() context,
  ): Promise<Playlist[] | null> {
    await this.playlistService.remove(id, context);
    const lists = await this.playlistService.findAll(context);

    return lists;
  }

  @Mutation(() => Playlist)
  async addTrackToPlaylist(
    @Args('id') id: string,
    @Args('song') song: TrackInputDTO,
    @Context() context,
  ): Promise<Playlist | null> {
    return this.playlistService.addTrackToPlaylist(id, song, context);
  }

  @Mutation(() => Playlist)
  async removeTrackFromPlaylist(
    @Args('id') id: string,
    @Args('songId') songId: string,
    @Context() context,
  ): Promise<Playlist | null> {
    return this.playlistService.removeTrackFromPlaylist(id, songId, context);
  }

  @Mutation(() => Playlist)
  async reArrangeSongs(
    @Args('id') id: string,
    @Args('songId') songId: string,
    @Args('possition') possition: number,
    @Context() context,
  ): Promise<Playlist | null> {
    return this.playlistService.rearrangeTrack(id, songId, possition, context);
  }
}
