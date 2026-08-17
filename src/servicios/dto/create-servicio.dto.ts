import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServicioDto {
  @ApiProperty({ example: 'Lavado de terno' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ example: 15.50 })
  @IsNumber()
  @Min(0)
  precioBase: number;
}