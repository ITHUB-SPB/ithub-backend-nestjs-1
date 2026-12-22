import {
  BadRequestException,
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
  UseFilters,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';
import { ValidationErrorDto } from '../common/dto/validation-error.dto.js';
import * as z from 'zod';
import { ZodExceptionFilter } from '../common/filters/zod-exception.filter.js';
import { PositiveIdPipe } from '../common/pipes/positive-id.pipe.js';
import { ZodPipe } from '../common/pipes/zod.pipe.js';
import { CreateDogDto, DogDto, UpdateDogDto } from './dogs.dto.js';
import type { Dog } from './dogs.interface.js';
import { DogsService } from './dogs.service.js';

const digits = z.string().regex(/^\d+$/).transform(Number);
const age = z.union([z.int().min(0), digits]).pipe(z.int().min(0));
const createDogSchema = z.object({
  name: z.string().trim().min(1).meta({ example: 'Рекс' }),
  age: age.meta({ example: 3 }),
});
const updateDogSchema = z.object({
  id: z
    .union([z.int().positive(), digits])
    .pipe(z.int().positive())
    .meta({ example: 1 }),
  value: age.meta({ description: 'Новый возраст', example: 4 }),
});

@ApiTags('Собаки')
@UseFilters(ZodExceptionFilter)
@Controller('dogs')
export class DogsController {
  constructor(private readonly dogsService: DogsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить собак или найти по части имени' })
  @ApiQuery({ name: 'search', required: false, type: String, example: 'rex' })
  @ApiOkResponse({ type: [DogDto], description: 'Список собак' })
  @ApiBadRequestResponse({ description: 'Ожидается одна строка поиска' })
  findAll(@Query('search') search?: string): Dog[] {
    if (search != null && typeof search !== 'string') {
      throw new BadRequestException('Укажите одну строку поиска');
    }
    return this.dogsService.findAll(search);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Найти собаку по ID' })
  @ApiParam({ name: 'id', schema: { type: 'integer', minimum: 1 }, example: 1 })
  @ApiOkResponse({ type: DogDto, description: 'Найденная собака' })
  @ApiBadRequestResponse({ description: 'Некорректный ID' })
  @ApiNotFoundResponse({ description: 'Собака не найдена' })
  findOne(@Param('id', PositiveIdPipe) id: number): Dog {
    const dog = this.dogsService.findOne(id);
    if (!dog) throw new NotFoundException('Собака не найдена');
    return dog;
  }

  @Post()
  @ApiOperation({ summary: 'Добавить собаку' })
  @ApiBearerAuth()
  @ApiBody({ type: CreateDogDto })
  @ApiCreatedResponse({ type: DogDto, description: 'Собака добавлена' })
  @ApiUnauthorizedResponse({ description: 'Отсутствует Bearer-токен' })
  @ApiUnprocessableEntityResponse({
    type: ValidationErrorDto,
    description: 'Некорректное имя или возраст',
  })
  create(
    @Body({ schema: createDogSchema, pipes: [ZodPipe] }) dto: CreateDogDto,
  ): Dog {
    return this.dogsService.create(dto.name, dto.age);
  }

  @Patch()
  @ApiOperation({ summary: 'Изменить возраст собаки' })
  @ApiBody({ type: UpdateDogDto })
  @ApiOkResponse({ type: DogDto, description: 'Обновлённая запись' })
  @ApiNotFoundResponse({ description: 'Собака не найдена' })
  @ApiUnprocessableEntityResponse({
    type: ValidationErrorDto,
    description: 'Некорректный ID или возраст',
  })
  update(
    @Body({ schema: updateDogSchema, pipes: [ZodPipe] }) dto: UpdateDogDto,
  ): Dog {
    const dog = this.dogsService.update(dto.id, dto.value);
    if (!dog) throw new NotFoundException('Собака не найдена');
    return dog;
  }
}
