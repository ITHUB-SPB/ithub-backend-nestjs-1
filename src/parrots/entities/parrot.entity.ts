import { ApiProperty } from '@nestjs/swagger';

export class Parrot {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Кеша' })
  name: string;

  @ApiProperty({ example: 'Красный' })
  breed: string;
}