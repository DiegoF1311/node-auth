import { Validators } from "../../../config";

export class RegisterUserDto {
  private constructor(
    public name: string,
    public email: string,
    public password: string,
  ) {};

  static create(object: { [key: string]: any; }): [(string | undefined)?, RegisterUserDto?] {

    const { name, email, password } = object;

    if (!name) return ['Name is required'];
    if (!email) return ['Email is required'];
    if (!password) return ['Password is required'];

    if (!Validators.email.test(email)) return ['Email is invalid'];
    if (password.length < 6) return ['Password must be at least 6 characters long'];

    const dto = new RegisterUserDto(name, email, password);
    return [undefined, dto];
  };
};