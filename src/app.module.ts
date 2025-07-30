import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { MongooseModule } from '@nestjs/mongoose';
import { join } from 'path';
import { PlaylistModule } from './playlist/playlist.module';
import { SearchModule } from './search/search.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { JwtModule } from '@nestjs/jwt';

const uri =
  'mongodb+srv://user123:YkQLyjunH37WKYlQ@cluster0.yggrpg0.mongodb.net/spotify?retryWrites=true&w=majority&appName=Cluster0';
@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      context: ({ req }) => ({ req }),
    }),
    // JwtModule.register({
    //   secret: 'd9644e3fde511336b5d472d22a97464d',
    //   signOptions: { expiresIn: '1d' },
    // }),
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: 'd9644e3fde511336b5d472d22a97464d',
        signOptions: { expiresIn: '1d' },
      }),
    }),
    MongooseModule.forRoot(uri),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PlaylistModule,
    SearchModule,
    AuthModule,
  ],
})
export class AppModule {}
