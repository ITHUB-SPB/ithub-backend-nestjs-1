import { ApiProperty } from '@nestjs/swagger';
import { CreateParrotDto } from '../dto/create-parrot.dto.js';

export class Parrot extends CreateParrotDto {
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  id: number;
}
