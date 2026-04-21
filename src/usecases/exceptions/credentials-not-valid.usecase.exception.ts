import { Exception } from 'src/shared/exceptions/exception';

export class CredentialsNotValidUsecaseException extends Exception {
  constructor(
    internalMessage: string,
    externalMessage = 'Credenciais inválidas',
    context = 'CredentialsNotValidUsecaseException',
  ) {
    super(internalMessage, externalMessage, context);
    this.name = CredentialsNotValidUsecaseException.name;
  }
}
