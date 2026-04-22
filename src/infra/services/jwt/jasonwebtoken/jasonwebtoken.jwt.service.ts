import { RefreshTokenNotValidServiceException } from '../../exceptions/refresh-token-not-valid.service.exception';
import { ServiceException } from '../../exceptions/service.exception';
import {
  GenerateAuthTokenWithRefreshTokenOutput,
  JwtAuthPayload,
  JwtRefreshPayload,
  JwtService,
} from '../jwt.service';
import * as jsonwebtoken from 'jsonwebtoken';

export class JasonwebtokenJwtService extends JwtService {
  private authSecret: string;
  private refreshSecret: string;

  public constructor() {
    super();

    if (!process.env.JWT_AUTH_SECRET || !process.env.JWT_REFRESH_SECRET) {
      throw new ServiceException(
        `JWT_AUTH_SECRET and JWT_REFRESH_SECRET not set in environment variables ${JasonwebtokenJwtService.name}`,
        `Houve um erro interno, tente novamente mais tarde.`,
        JasonwebtokenJwtService.name,
      );
    }

    this.authSecret = process.env.JWT_AUTH_SECRET;
    this.refreshSecret = process.env.JWT_REFRESH_SECRET;
  }
  public generateAuthToken(userId: string): string {
    const payload = this.generateAuthTokenPayload(userId);

    const authToken = jsonwebtoken.sign(payload, this.authSecret, {
      expiresIn: '1h',
    });

    return authToken;
  }

  private generateAuthTokenPayload(userId: string): JwtAuthPayload {
    const payload: JwtAuthPayload = {
      userId,
    };
    return payload;
  }

  private generateRefreshTokenPayload(userId: string): JwtRefreshPayload {
    const payload: JwtRefreshPayload = {
      userId: userId,
    };
    return payload;
  }

  public generateRefreshToken(userId: string): string {
    const payload = this.generateRefreshTokenPayload(userId);

    const refreshToken = jsonwebtoken.sign(payload, this.refreshSecret, {
      expiresIn: '7d',
    });

    return refreshToken;
  }

  public generateAuthTokenWithRefreshToken(
    refreshToken: string,
  ): GenerateAuthTokenWithRefreshTokenOutput {
    try {
      const payload = jsonwebtoken.verify(
        refreshToken,
        this.refreshSecret,
      ) as JwtRefreshPayload;

      const userId = payload.userId;

      const authToken = this.generateAuthToken(userId);

      const output: GenerateAuthTokenWithRefreshTokenOutput = {
        authToken,
        userId,
      };

      return output;
    } catch (error) {
      if (error instanceof jsonwebtoken.TokenExpiredError) {
        throw new RefreshTokenNotValidServiceException(
          `Expired refresh token ${refreshToken} in ${JasonwebtokenJwtService.name}`,
          `Credenciais inválidas. Faça login novamente.`,
          JasonwebtokenJwtService.name,
        );
      }

      throw new RefreshTokenNotValidServiceException(
        `Invalid refresh token ${refreshToken} in ${JasonwebtokenJwtService.name}`,
        `Credenciais inválidas. Faça login novamente.`,
        JasonwebtokenJwtService.name,
      );
    }
  }
}
