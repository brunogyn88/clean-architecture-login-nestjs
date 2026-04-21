import z from 'zod';
import { User } from '../entities/user.entity';
import { ZodUtils } from 'src/shared/utils/zod-utils';
import { ValidatorDomainException } from '../shared/exceptions/validator-domain.exception';
import { DomainException } from '../shared/exceptions/domain.exception';
import { Validator } from '../shared/validators/validator';

export class UserZodValidator implements Validator<User> {
  private constructor() {}

  public static create(): UserZodValidator {
    return new UserZodValidator();
  }

  public validate(user: User): void {
    try {
      this.getZodSchema().parse(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const message = ZodUtils.formatZodError(error);
        throw new ValidatorDomainException(
          `Error while validating user ${user.getId()}: ${message}`,
          `Os dados para criação do usuário estão inválidos: ${message}`,
          UserZodValidator.name,
        );
      }
      const err = error as Error;
      throw new DomainException(
        `Unexpected error while validating user ${user.getId()}: ${err.message}`,
        `Ocorreu um erro inesperado ao validar o usuário`,
        UserZodValidator.name,
      );
    }
  }

  private getZodSchema() {
    const zodSchema = z.object({
      id: z.uuid(),
      email: z.email(),
      password: z.string(),
      createdAt: z.date(),
      updatedAt: z.date(),
    });
    return zodSchema;
  }
}
