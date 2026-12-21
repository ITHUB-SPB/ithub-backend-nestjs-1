import { ApiProperty } from '@nestjs/swagger';

export class Dog {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Бобик' })
  name: string;

  @ApiProperty({ example: 3 })
  age: number;
}