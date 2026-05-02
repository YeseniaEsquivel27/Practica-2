import { IsEmail, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class ClienteResponseDto {
  id!: number;
  identificacion!: string;
  nombre!: string;
  telefono!: string;
  email!: string;
  direccion!: string;
  activo!: boolean;
}

export class createUpdateClienteDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  identificacion!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nombre!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  telefono!: string;

  @IsEmail()
  @IsNotEmpty()
  @MaxLength(100)
  email!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  direccion!: string;
}
