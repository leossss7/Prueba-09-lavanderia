import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { DetallesOrdenService } from './detalles-orden.service';
import { CreateDetalleDto } from './dto/create-detalle.dto';
import { UpdateDetalleDto } from './dto/update-detalle.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('DetallesOrden')
@Controller('detalles-orden')
export class DetallesOrdenController {
  constructor(private readonly detallesOrdenService: DetallesOrdenService) {}

  @Post()
  create(@Body() dto: CreateDetalleDto) {
    return this.detallesOrdenService.create(dto);
  }

  @Get()
  findAll() {
    return this.detallesOrdenService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.detallesOrdenService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateDetalleDto) {
    return this.detallesOrdenService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.detallesOrdenService.remove(id);
  }
}