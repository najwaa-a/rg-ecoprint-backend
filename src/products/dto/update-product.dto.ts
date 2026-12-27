import { IsOptional, IsString, Min, MinLength, IsNumber } from 'class-validator';

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  @MinLength(3, { message: 'Nama produk minimal harus 3 karakter' })
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Harga produk harus lebih besar dari atau sama dengan 0' })
  price?: number;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Stok produk harus lebih besar dari atau sama dengan 0' })
  stock?: number;
}