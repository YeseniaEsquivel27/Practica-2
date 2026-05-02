import { Type } from "class-transformer";
import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from "class-validator";
import { EstadoEquipo } from "../enums/enums";

export class EquipoClienteResponseDto {
  id!: number;
  clienteId!: number;
  tipoEquipo!: string;
  marca!: string;
  modelo!: string;
  serie!: string;
  descripcionFalla?: string;
  fechaIngreso!: string;
  activo!: boolean;
  estadoEquipo!: string;
}

export class createUpdateEquipoClienteDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  clienteId!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  tipoEquipo!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  marca!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  modelo!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  serie!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  descripcionFalla?: string;

  @IsDateString()
  fechaIngreso!: string;

  @IsEnum(EstadoEquipo)
  estadoEquipo!: EstadoEquipo;
}
