import { UserGateway } from 'src/domain/repositories/user.gateway';
import { JwtService } from 'src/infra/services/jwt/jwt.service';
import { Utils } from 'src/shared/utils/utils';
import { UserNotFoundUsecaseException } from 'src/usecases/exceptions/user-not-found.usecase.exception';
import { Usecase } from 'src/usecases/usecase';

export type LoginUserInput = {
  email: string;
  password: string;
};

export type LoginUserOutput = {
  token: string;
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
      throw new UserNotFoundUsecaseException(
        `User with email ${email} not found or password is incorrect`,
        `Credenciais inválidas`,
        LoginUserUseCase.name,
      );
    }

    const isPasswordValid = user.comparePassword(password);
    if (!isPasswordValid) {
      throw new UserNotFoundUsecaseException(
        `User with email ${email} not found or password is incorrect`,
        `Usuário não encontrado ou senha incorreta`,
      );
    }

    const token = this.jwtService.generateToken({ userId: user.getId() });
    return { token };
  }
}
