import { UnprocessableEntityException } from '@nestjs/common';
import type { ValidationError } from 'class-validator';

export class ClassValidatorException extends UnprocessableEntityException {
  constructor(
    readonly errors: ValidationError[],
    readonly formErrors: string[] = [],
  ) {
    super('Некорректный формат данных', { cause: errors });
  }
}
