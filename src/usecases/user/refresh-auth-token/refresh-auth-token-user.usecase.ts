import { UserGateway } from 'src/domain/repositories/user.gateway';
import { JwtService } from 'src/infra/services/jwt/jwt.service';
import { CredentialsNotValidUsecaseException } from 'src/usecases/exceptions/credentials-not-valid.usecase.exception';
import { Usecase } from 'src/usecases/usecase';

export type RefreshAuthTokenUserInput = {
  refreshToken: string;
};

export type RefreshAuthTokenUserOutput = {
  authToken: string;
};

export class RefreshAuthTokenUserUseCase implements Usecase<
  RefreshAuthTokenUserInput,
  RefreshAuthTokenUserOutput
> {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userGateway: UserGateway,
  ) {}

  public async execute(
    input: RefreshAuthTokenUserInput,
  ): Promise<RefreshAuthTokenUserOutput> {
    const { refreshToken } = input;

    const { authToken, userId } =
      await this.jwtService.generateAuthTokenWithRefreshToken(refreshToken);

    const user = await this.userGateway.findById(userId);

    if (!user) {
      throw new CredentialsNotValidUsecaseException(
        `User with id ${userId} not found for refresh token ${refreshToken} in ${RefreshAuthTokenUserUseCase.name}`,
        `Credenciais inválidas`,
        RefreshAuthTokenUserUseCase.name,
      );
    }

    const output: RefreshAuthTokenUserOutput = {
      authToken,
    };

    return output;
  }
}
