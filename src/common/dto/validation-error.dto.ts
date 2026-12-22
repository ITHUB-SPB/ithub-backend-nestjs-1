import { ApiProperty } from '@nestjs/swagger';

class ValidationMessagesDto {
  @ApiProperty({ type: [String], example: [] })
  formErrors: string[];

  @ApiProperty({
    type: 'object',
    additionalProperties: { type: 'array', items: { type: 'string' } },
    example: { name: ['Укажите имя'] },
  })
  fieldErrors: Record<string, string[]>;
}

export class ValidationErrorDto {
  @ApiProperty({ type: 'integer', example: 422 })
  statusCode: number;

  @ApiProperty({ type: ValidationMessagesDto })
  message: ValidationMessagesDto;
}
