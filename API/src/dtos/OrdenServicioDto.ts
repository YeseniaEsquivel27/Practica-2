import { Type } from "class-transformer";
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from "class-validator";
import { EstadoOrden, PrioridadOrden } from "../enums/enums";

export class OrdenServicioResponseDto {
  id!: number;
  numeroOrden!: string;
  clienteId!: number;
  equipoClienteId!: number;
  tecnicoId!: number;
  creadoPor!: number;
  activo!: boolean;
  estadoOrden!: string;
  prioridad!: string;
  diagnostico?: string;
  solucion?: string;
  costoManoObra!: number;
  costoRepuestos!: number;
  total!: number;
  fechaCreacion!: string;
  fechaAsignacion?: string;
  fechaFinalizacion?: string;
}

export class createUpdateOrdenServicioDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  numeroOrden!: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  clienteId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  equipoClienteId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  tecnicoId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  creadoPor!: number;

  @IsEnum(EstadoOrden)
  estadoOrden!: EstadoOrden;

  @IsEnum(PrioridadOrden)
  prioridad!: PrioridadOrden;

  @IsOptional()
  @IsString()
  diagnostico?: string;

  @IsOptional()
  @IsString()
  solucion?: string;

  @Type(() => Number)
  @IsNumber()
  costoManoObra!: number;

  @Type(() => Number)
  @IsNumber()
  costoRepuestos!: number;

  @Type(() => Number)
  @IsNumber()
  total!: number;

  @IsDateString()
  fechaCreacion!: string;

  @IsOptional()
  @IsDateString()
  fechaAsignacion?: string;

  @IsOptional()
  @IsDateString()
  fechaFinalizacion?: string;
}
