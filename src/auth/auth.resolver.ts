import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { User } from './entities/user.entity';
import { SignupInput } from './dto/signup.input';
import { LoginDto } from './dto/login.dto';

@Resolver(() => User)
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => User)
  async signup(@Args('signupInput') signupInput: SignupInput): Promise<User> {
    const newUser = await this.authService.signup(signupInput);
    return newUser;
  }

  @Mutation(() => User)
  async signin(@Args('credentials') credentials: LoginDto): Promise<User> {
    const user = await this.authService.login(credentials);
    return user;
  }
}
