import { UserGateway } from 'src/domain/repositories/user.gateway';
import { UserNotFoundUsecaseException } from 'src/usecases/exceptions/user-not-found.usecase.exception';
import { Usecase } from 'src/usecases/usecase';

export type FindUserInput = {
  id: string;
};

export type FindUserOutput = {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
};

export class FindUserUsecase implements Usecase<FindUserInput, FindUserOutput> {
  public constructor(private userGateway: UserGateway) {}

  public async execute(input: FindUserInput): Promise<FindUserOutput> {
    const { id } = input;

    const user = await this.userGateway.findById(id);
    if (!user) {
      throw new UserNotFoundUsecaseException(
        `User with id ${id} not found in ${FindUserUsecase.name}`,
        `Usuário não encontrado`,
        FindUserUsecase.name,
      );
    }

    const output = {
      id: user.getId(),
      email: user.getEmail(),
      createdAt: user.getCreatedAt(),
      updatedAt: user.getUpdatedAt(),
    };

    return output;
  }
}
