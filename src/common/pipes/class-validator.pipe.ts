import { Injectable, type ArgumentMetadata, type PipeTransform } from '@nestjs/common'

import { validate } from 'class-validator'
import { plainToInstance } from 'class-transformer'
import { ClassValidatorException } from '../exceptions/class-validator.exception.js'


@Injectable()
export class ClassValidatorPipe implements PipeTransform {
    async transform(value: unknown, metadata: ArgumentMetadata) {
        const types: Function[] = [String, Number, Boolean, Array, Object]

        if (!metadata.metatype) {
            return value
        }

        if (types.includes(metadata.metatype)) {
            return value
        }

        if (value === null || typeof value !== 'object' || Array.isArray(value)) {
            throw new ClassValidatorException([{
                property: '',
                constraints: { isObject: 'Тело запроса должно быть объектом' },
            }])
        }

        const object = plainToInstance(metadata.metatype, value)
        const errors = await validate(object)

        if (errors.length) {
            throw new ClassValidatorException(errors)
        }

        return value
    }
}
