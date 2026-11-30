import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { LibrosService } from './libros.service';
import { CreateLibroDto } from './dto/create-libro.dto';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';

@ApiTags('libros')
@Controller('libros')
export class LibrosController {
  constructor(private readonly librosService: LibrosService) {}

  @Post()
  create(@Body() createLibroDto: CreateLibroDto) {
    return this.librosService.create(createLibroDto);
  }

  @Get()
  findAll() {
    return this.librosService.findAll();
  }

  @Get('back')
  @ApiQuery({ name: 'q', required: false, description: 'Filtro de búsqueda por título o autor' })
  @ApiQuery({ name: 'sort', required: false, description: 'Ordenamiento por título (asc o desc)', enum: ['asc', 'desc'] })
  @ApiQuery({ name: 'page', required: false, description: 'Número de página', type: Number })
  async backend(@Req() req: Request) {
    const builder = await this.librosService.queryBuilder('libros');
    builder.leftJoinAndSelect('libros.categoria', 'categoria');

    if (req.query.q) {
      builder.where('libros.titulo LIKE :q OR libros.autor LIKE :q', { q: `%${req.query.q}%` });
    }

    const sort: any = req.query.sort;
    if (sort) {
      builder.orderBy('libros.titulo', sort.toUpperCase());
    }

    const page: number = parseInt(req.query.page as any) || 1;
    const limit = 10;
    builder.offset((page - 1) * limit).limit(limit);

    const total = await builder.getCount();

    return {
      data: await builder.getMany(),
      total,
      page,
      last_page: Math.ceil(total / limit),
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.librosService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateLibroDto: any) {
    return this.librosService.update(+id, updateLibroDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.librosService.remove(+id);
  }
}
