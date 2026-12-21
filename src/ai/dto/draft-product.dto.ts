import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class DraftProductDto {
  @IsString()
  @IsNotEmpty({ message: 'Deskripsi singkat produk tidak boleh kosong.' })
  @MinLength(10, { message: 'Masukkan minimal 10 karakter agar AI bisa membuat draf.' })
  @MaxLength(500, { message: 'Teks maksimal 500 karakter.' })
  prompt: string;
}