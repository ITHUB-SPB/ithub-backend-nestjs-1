import { ApiProperty } from '@nestjs/swagger';
import type { Dog } from './dogs.interface.js';

export class CreateDogDto {
  @ApiProperty({ example: 'Рекс', minLength: 1 })
  name: string;

  @ApiProperty({ type: 'integer', minimum: 0, example: 3 })
  age: number;
}

export class DogDto extends CreateDogDto implements Dog {
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  id: number;
}

export class UpdateDogDto {
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  id: number;

  @ApiProperty({
    type: 'integer',
    minimum: 0,
    description: 'Новый возраст',
    example: 4,
  })
  value: number;
}
