import { IsInt, IsNotEmpty, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDetalleDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  ordenId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  servicioId: number;

  @ApiProperty({ example: 2 })
  @IsInt()
  @Min(1)
  cantidad: number;

  @ApiProperty({ example: 31.00 })
  @IsNumber()
  @Min(0)
  subtotal: number;
}