import { UsecaseException } from './usecase.exception';

export class UserNotFoundUsecaseException extends UsecaseException {
  public constructor(message: string, description: string, context: string) {
    super(message, description, context);
    this.name = UserNotFoundUsecaseException.name;
  }
}
