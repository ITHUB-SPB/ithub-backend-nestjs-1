import { UnprocessableEntityException } from '@nestjs/common';
import type { ValidationError } from 'class-validator';

export class ClassValidatorException extends UnprocessableEntityException {
  constructor(readonly errors: ValidationError[]) {
    super('Некорректный формат данных');
  }
}
