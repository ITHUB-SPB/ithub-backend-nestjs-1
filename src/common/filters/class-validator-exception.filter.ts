import {
  Catch,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import type { ValidationError } from 'class-validator';
import type { Response } from 'express';
import { ClassValidatorException } from '../exceptions/class-validator.exception.js';

// Как и z.flattenError, группируем ошибки вложенных полей по первому ключу.
function messages(error: ValidationError): string[] {
  return [
    ...Object.values(error.constraints ?? {}),
    ...(error.children ?? []).flatMap(messages),
  ];
}

@Catch(ClassValidatorException)
export class ClassValidatorExceptionFilter implements ExceptionFilter<ClassValidatorException> {
  catch(exception: ClassValidatorException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const statusCode = exception.getStatus();
    const formErrors = [...exception.formErrors];
    const fieldErrors: Record<string, string[]> = Object.create(null);

    for (const error of exception.errors) {
      const target = error.property
        ? (fieldErrors[error.property] ??= [])
        : formErrors;
      target.push(...messages(error));
    }

    response.status(statusCode).json({
      statusCode,
      message: { formErrors, fieldErrors },
    });
  }
}
