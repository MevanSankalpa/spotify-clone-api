import { Module } from '@nestjs/common';
import { PlaylistResolver } from './playlist.resolver';
import { PlaylistService } from './playlist.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Playlist, PlaylistSchema } from './schemas/playlist.schema';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Playlist.name, schema: PlaylistSchema },
    ]),
    AuthModule,
  ],
  providers: [PlaylistResolver, PlaylistService],
})
export class PlaylistModule {}
