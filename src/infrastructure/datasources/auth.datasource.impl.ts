import { BcryptAdapter } from "../../config";
import { UserModel } from "../../data/mongodb";
import { AuthDataSource, CustomError, RegisterUserDto, User } from "../../domain";
import { LoginUserDto } from "../../domain/dtos/auth/login-user.dto";
import { UserMapper } from "../mappers/user.mapper";

type HashFunction = (password: string) => string;
type CompareFunction = (password: string, hashedPassword: string) => boolean;

export class AuthDatasourceImpl implements AuthDataSource {

  constructor(
    private readonly hashPassword: HashFunction = BcryptAdapter.hash,
    private readonly comparePassword: CompareFunction = BcryptAdapter.compare
  ) {};

  async login(loginUserDto: LoginUserDto): Promise<User> {
    const { email, password } = loginUserDto;
    try {
      const user = await UserModel.findOne({ email });
      if (!user) {
        throw CustomError.unauthorized('Invalid credentials');
      }

      if (!this.comparePassword(password, user.password)) {
        throw CustomError.unauthorized('Invalid credentials');
      }

      return UserMapper.userEntityFromObject(user);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServerError();
    }
  }
;

  async register(registerUserDto: RegisterUserDto): Promise<User> {
    const {name, email, password} = registerUserDto;

    try {
      const emailExists = await UserModel.findOne({ email });
      if (emailExists) {
        throw CustomError.badRequest('User already exists');
      }

      const user = await UserModel.create({
        name,
        email,
        password: this.hashPassword(password)
      });

      return UserMapper.userEntityFromObject(user);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServerError();
    }
  }
};