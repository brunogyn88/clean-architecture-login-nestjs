import { ServiceException } from '../../exceptions/service.exception';
import { JwtService } from '../jwt.service';

export class JasonwebtokenJwtService extends JwtService {
  private authSecret: string;
  private refreshSecret: string;

  public constructor() {
    super();

    if (!process.env.JWT_AUTH_SECRET || !process.env.JWT_REFRESH_SECRET) {
      throw new ServiceException(
        `JWT_AUTH_SECRET and JWT_REFRESH_SECRET not set in environment variables`,
        `Houve um erro interno, tente novamente mais tarde.`,
        JasonwebtokenJwtService.name,
      );
    }

    this.authSecret = process.env.JWT_AUTH_SECRET;
    this.refreshSecret = process.env.JWT_REFRESH_SECRET;
  }
  public async generateAuthToken(userId: string): Promise<string> {
    // Implementação usando a biblioteca Jasonwebtoken
    return 'authToken';
  }

  public async generateRefreshToken(userId: string): Promise<string> {
    // Implementação usando a biblioteca Jasonwebtoken
    return 'refreshToken';
  }

  public async generateAuthTokenWithRefreshToken(
    refreshToken: string,
  ): Promise<GenerateAuthTokenWithRefreshTokenOutput> {
    // Implementação usando a biblioteca Jasonwebtoken
    return {
      authToken: 'newAuthToken',
      userId: 'userId',
    };
  }
}
