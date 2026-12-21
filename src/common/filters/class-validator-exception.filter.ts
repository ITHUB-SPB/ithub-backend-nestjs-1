import {
  Catch,
  ArgumentsHost,
  HttpStatus,
  type ExceptionFilter,
  BadRequestException,
} from '@nestjs/common';
import type { Response } from 'express';

@Catch(BadRequestException)
export class ClassValidatorExceptionFilter implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const statusCode = HttpStatus.UNPROCESSABLE_ENTITY;
    const exceptionResponse = exception.getResponse() as any;

    if (
      exceptionResponse &&
      typeof exceptionResponse === 'object' &&
      Array.isArray(exceptionResponse.message)
    ) {
      const fieldErrors: Record<string, string[]> = {};
      const formErrors: string[] = [];

      exceptionResponse.message.forEach((msg: string) => {
        const parts = msg.split(' ');
        const fieldName = parts[0];

        if (fieldName) {
          if (!fieldErrors[fieldName]) {
            fieldErrors[fieldName] = [];
          }
          fieldErrors[fieldName].push(msg);
        } else {
          formErrors.push(msg);
        }
      });

      response.status(statusCode).json({
        statusCode,
        message: {
          formErrors,
          fieldErrors,
        },
      });
      return;
    }

    response.status(HttpStatus.BAD_REQUEST).json(exceptionResponse);
  }
}