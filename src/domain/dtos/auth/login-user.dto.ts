import { Validators } from "../../../config";

export class LoginUserDto {
  constructor(
    public email: string,
    public password: string,
  ) {};

  static create(object: { [key: string]: any; }): [(string | undefined)?, LoginUserDto?] {

    const { email, password } = object;

    if (!email) return ['Email is required'];
    if (!password) return ['Password is required'];

    if (!Validators.email.test(email)) return ['Email is invalid'];
    if (password.length < 6) return ['Password must be at least 6 characters long'];

    const dto = new LoginUserDto(email, password);
    return [undefined, dto];
  };
};