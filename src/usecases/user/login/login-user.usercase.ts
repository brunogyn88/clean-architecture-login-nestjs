import { UserGateway } from 'src/domain/repositories/user.gateway';
import { JwtService } from 'src/infra/services/jwt/jwt.service';
import { CredentialsNotValidUsecaseException } from 'src/usecases/exceptions/credentials-not-valid.usecase.exception';
import { Usecase } from 'src/usecases/usecase';

export type LoginUserInput = {
  email: string;
  password: string;
};

export type LoginUserOutput = {
  authToken: string;
  refreshToken: string;
};

export class LoginUserUseCase implements Usecase<
  LoginUserInput,
  LoginUserOutput
> {
  constructor(
    private readonly userGateway: UserGateway,
    private readonly jwtService: JwtService,
  ) {}

  public async execute(input: LoginUserInput): Promise<LoginUserOutput> {
    const { email, password } = input;
    const user = await this.userGateway.findByEmail(email);
    if (!user) {
      throw new CredentialsNotValidUsecaseException(
        `User with email ${email} not found or password is incorrect`,
        `Credenciais inválidas`,
        LoginUserUseCase.name,
      );
    }

    const isPasswordValid = user.comparePassword(password);
    if (!isPasswordValid) {
      throw new CredentialsNotValidUsecaseException(
        `Password ${password} for user with email ${email} and id ${user.getId()} is incorrect in ${LoginUserUseCase.name}`,
        `Credenciais inválidas`,
        LoginUserUseCase.name,
      );
    }

    const authToken = await this.jwtService.generateAuthToken(user.getId());

    const refreshToken = await this.jwtService.generateRefreshToken(
      user.getId(),
    );

    const output: LoginUserOutput = {
      authToken,
      refreshToken,
    };

    return output;
  }
}
