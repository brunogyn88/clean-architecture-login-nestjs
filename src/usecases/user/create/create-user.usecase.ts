import { User } from 'src/domain/entities/user.entity';
import { UserGateway } from 'src/domain/repositories/user.gateway';
import { EmailAlreadyExistsUsecaseException } from 'src/usecases/exceptions/email-already-exists.usecase.exception';
import { Usecase } from 'src/usecases/usecase';

export type CreateUserInput = {
  email: string;
  password: string;
};

export type CreateUserOutput = {
  id: string;
};

export class CreateUserUsecase implements Usecase<
  CreateUserInput,
  CreateUserOutput
> {
  public constructor(private userGateway: UserGateway) {}

  public async execute(input: CreateUserInput): Promise<CreateUserOutput> {
    const { email, password } = input;

    const existingUser = await this.userGateway.findByEmail(email);
    if (existingUser) {
      throw new EmailAlreadyExistsUsecaseException(
        `Email ${email} already exists in ${CreateUserUsecase.name}`,
        `O email já está em uso`,
        CreateUserUsecase.name,
      );
    }

    const user = User.create({ email, password });

    await this.userGateway.create(user);

    const output = { id: user.getId() };

    return output;
  }
}
