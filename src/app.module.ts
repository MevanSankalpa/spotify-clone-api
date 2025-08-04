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

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      context: ({ req }) => ({ req }),
    }),

    JwtModule.registerAsync({
      useFactory: () => ({
        secret: process.env.JWT_SECRETE ? process.env.JWT_SECRETE : '',
        signOptions: { expiresIn: '1d' },
      }),
    }),

    MongooseModule.forRoot(
      process.env.DATABASE_URI ? process.env.DATABASE_URI : '',
    ),

    PlaylistModule,
    SearchModule,
    AuthModule,
  ],
})
export class AppModule {}
