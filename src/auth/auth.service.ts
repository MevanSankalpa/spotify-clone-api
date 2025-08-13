import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schemas/user.schema';
import { SignupInput } from './dto/signup.input';
import { v4 as uuidv4 } from 'uuid';
import { RefreshToken } from './schemas/auth-token.schema';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(RefreshToken.name)
    private refreshTokenModel: Model<RefreshToken>,
    private jwtService: JwtService,
  ) {}

  async signup(signupInput: SignupInput) {
    const { email, password, name }: SignupInput = signupInput;
    const existingUser = await this.userModel.findOne({ email });

    if (existingUser) {
      throw new ConflictException('Email already in use');
    }
    const hashedPassword: string = await bcrypt.hash(password, 10);

    const userId = uuidv4();

    const createdUser = new this.userModel({
      _id: userId,
      email,
      password: hashedPassword,
      name,
    });

    const newUser = await createdUser.save();

    if (!newUser || !newUser._id) {
      throw new ConflictException('User creation failed');
    }

    const token = await this.generateUserTokens(newUser._id);

    return {
      access_token: token.access_token,
      userId: newUser._id,
    };
  }

  async login(credentials: LoginDto) {
    const { email, password } = credentials;

    const user = await this.userModel.findOne({ email });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = await this.generateUserTokens(user._id);
    return {
      access_token: token.access_token,
      userId: user._id,
    };
  }

  async generateUserTokens(userId: string) {
    const payload = { sub: userId };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async validateToken(access_token: string): Promise<User | null> {
    try {
      const decoded = await this.jwtService.verifyAsync<{ sub: string }>(
        access_token,
      );
      if (!decoded || !decoded.sub) {
        return null;
      }
      return this.userModel.findById(decoded.sub).exec();
    } catch (error) {
      console.error('Token validation error:', error);
      return null;
    }
  }

  async validateUser(context: {
    req: { headers: { authorization: string } };
  }): Promise<User> {
    const access_token: string = context.req.headers.authorization?.split(
      ' ',
    )[1]
      ? context.req.headers.authorization?.split(' ')[1]
      : '';

    if (!access_token) {
      throw new UnauthorizedException('No access token provided');
    }

    const user = await this.validateToken(access_token);
    if (!user) {
      throw new UnauthorizedException('Invalid access token');
    }
    return user;
  }
}
