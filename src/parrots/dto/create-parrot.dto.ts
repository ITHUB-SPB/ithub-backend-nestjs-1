import { IsString, IsNotEmpty, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateParrotDto {
  @ApiProperty({ description: 'Имя попугая', example: 'Кеша' })
  @Matches(/^\p{L}+$/u, { message: 'Имя должно содержать только буквы' })
  @IsNotEmpty({ message: 'Укажите имя' })
  @IsString({ message: 'Имя должно быть строкой' })
  name: string;

  @ApiProperty({ description: 'Порода попугая', example: 'Ара' })
  @Matches(/^\p{L}+$/u, { message: 'Порода должна содержать только буквы' })
  @IsNotEmpty({ message: 'Укажите породу' })
  @IsString({ message: 'Порода должна быть строкой' })
  breed: string;
}
