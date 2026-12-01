import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import type { ValidationError } from 'class-validator';
import type { Response } from 'express';
import { ClassValidatorException } from '../exceptions/class-validator.exception.js';

function messagesFor(error: ValidationError): string[] {
  return [
    ...Object.values(error.constraints ?? {}),
    ...(error.children ?? []).flatMap(messagesFor),
  ];
}

@Catch(ClassValidatorException)
export class ClassValidatorExceptionFilter implements ExceptionFilter<ClassValidatorException> {
  catch(exception: ClassValidatorException, host: ArgumentsHost) {
    const formErrors: string[] = [];
    const fieldErrors: Record<string, string[]> = Object.create(null);

    for (const error of exception.errors) {
      const messages = messagesFor(error);
      if (error.property) {
        (fieldErrors[error.property] ??= []).push(...messages);
      } else {
        formErrors.push(...messages);
      }
    }

    const statusCode = exception.getStatus();
    host.switchToHttp().getResponse<Response>().status(statusCode).json({
      statusCode,
      message: { formErrors, fieldErrors },
    });
  }
}
