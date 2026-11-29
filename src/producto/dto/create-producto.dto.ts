import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateProductoDto {
  @ApiProperty({ description: 'Nombre del producto', example: 'Libro Especial' })
  @IsNotEmpty()
  @IsString()
  nombre!: string;

  @ApiProperty({ description: 'Precio del producto', example: 15.5, required: false })
  @IsOptional()
  @IsNumber()
  precio?: number;

  @ApiProperty({ description: 'Stock disponible', example: 20, required: false })
  @IsOptional()
  @IsNumber()
  stock?: number;

  @ApiProperty({ description: 'URL de la imagen', required: false })
  @IsOptional()
  @IsString()
  image?: string;

  @ApiProperty({ description: 'URL de la imagen (alias)', required: false })
  @IsOptional()
  @IsString()
  imagen?: string;

  @ApiProperty({ description: 'Descripción del producto', required: false })
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiProperty({ description: 'Estado activo o inactivo', example: true, required: false })
  @IsOptional()
  @IsBoolean()
  estado?: boolean;

  @ApiProperty({ description: 'ID de la categoría a la que pertenece', required: false })
  @IsOptional()
  @IsNumber()
  categoria_id?: number;
}
