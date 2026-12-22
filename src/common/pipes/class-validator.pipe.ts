import {
  Injectable,
  type ArgumentMetadata,
  type PipeTransform,
} from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { ClassValidatorException } from '../exceptions/class-validator.exception.js';

@Injectable()
export class ClassValidatorPipe implements PipeTransform {
  async transform(value: unknown, { metatype }: ArgumentMetadata) {
    const types: Function[] = [String, Number, Boolean, Array, Object];
    if (!metatype || types.includes(metatype)) return value;

    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new ClassValidatorException(
        [],
        ['Тело запроса должно быть объектом'],
      );
    }

    const dto = plainToInstance(metatype, value);
    const errors = await validate(dto, {
      whitelist: true,
      forbidNonWhitelisted: true,
      validationError: { target: false, value: false },
    });

    if (errors.length) throw new ClassValidatorException(errors);
    if (Object.keys(value).length === 0) {
      throw new ClassValidatorException([], ['Укажите хотя бы одно поле']);
    }
    return dto;
  }
}
