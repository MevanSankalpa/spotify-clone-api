import { Resolver, Query, Args } from '@nestjs/graphql';
import { SearchService } from './search.service';
import { TrackDTO } from './dto/track.dto';
import { SearchSongInput } from './dto/search-song.dto';

@Resolver()
export class SearchResolver {
  constructor(private searchService: SearchService) {}

  @Query(() => [TrackDTO])
  async searchSpotify(
    @Args('searchSongInput') searchSongInput: SearchSongInput,
  ): Promise<TrackDTO[]> {
    const searchResponse =
      await this.searchService.searchSongs(searchSongInput);
    // console.log('Resolver Response:', searchResponse);
    return searchResponse;
  }
}
