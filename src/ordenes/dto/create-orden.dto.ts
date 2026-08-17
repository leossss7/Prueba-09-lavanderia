import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrdenDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  clienteId: number;

  @ApiPropertyOptional({ example: 'PENDIENTE' })
  @IsString()
  @IsOptional()
  estado?: string;

  @ApiPropertyOptional({ example: 45.00 })
  @IsNumber()
  @IsOptional()
  total?: number;
}