import { LoginUserDto, RegisterUserDto } from "..";
import { User } from "../entities/user.entity";

export abstract class AuthRepository {
  abstract login(loginUserDto: LoginUserDto): Promise<User>;
  abstract register(registerUserDto: RegisterUserDto): Promise<User>;
};