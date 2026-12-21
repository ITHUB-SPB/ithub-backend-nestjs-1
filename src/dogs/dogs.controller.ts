import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  HttpException,
  Param,
  DefaultValuePipe,
  ParseIntPipe,
  Query,
  HttpStatus,
  StandardSchemaValidationPipe,
  UseGuards,
} from '@nestjs/common';
import {
  ApiQuery,
  ApiCreatedResponse,
  ApiConflictResponse,
  ApiUnprocessableEntityResponse,
  ApiOperation,
  ApiBody,
  ApiOkResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import * as z from 'zod';

import { CreateDogDto } from './dogs.dto.js';
import { DogsService } from './dogs.service.js';
import { Dog } from './dogs.interface.js';

import { ZodPipe } from '../common/pipes/zod.pipe.js';
import { AuthGuard } from '../common/guards/auth.guard.js';

const createDogSchema = z.object({
  name: z.string().nonempty(),
  age: z.coerce.number().int().min(0),
});

const updateDogSchema = z.object({
  id: z.number().int().min(1),
  value: z.object({
    name: z.string().nonempty().optional(),
    age: z.coerce.number().int().min(0).optional(),
  }),
});

@Controller('dogs')
export class DogsController {
  constructor(private readonly dogsService: DogsService) {}

  // задекорировать api-спецификацию (1 балл)
  // @ApiOperation, @ApiResponse
  @ApiOperation({ summary: 'Получить список собак' })
  @ApiQuery({ name: 'search', required: false, default: null })
  @ApiOkResponse({ description: 'Список собак', type: [Dog] })
  @Get()
  findAll(@Query('search', new DefaultValuePipe(null)) search: string): Dog[] {
    return this.dogsService.findAll(search);
  }

  // задекорировать api-спецификацию (1 балл)
  // @ApiOperation, @ApiQuery, @ApiResponse
  // @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Получить собаку по id' })
  @ApiQuery({ name: 'id', required: true })
  @ApiOkResponse({ description: 'Найденная собака', type: Dog })
  @ApiNotFoundResponse({ description: 'Собака не найдена' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Dog {
    const record = this.dogsService.findOne(id);

    if (!record) {
      throw new HttpException('Кот не найден', HttpStatus.NOT_FOUND);
    }

    return record;
  }

  @ApiOperation({ summary: 'Добавить нового пса' })
  @ApiBody({ description: 'Данные нового пса' })
  @ApiUnprocessableEntityResponse({ description: 'Некорректные входные данные' })
  @ApiConflictResponse({ description: 'Запись уже существует' })
  @ApiCreatedResponse({ description: 'Информация о добавленной записи', type: Dog })
  @Post()
  create(
    @Body({ schema: createDogSchema, pipes: [StandardSchemaValidationPipe] })
    createDogDto: CreateDogDto,
  ): Dog {
    return this.dogsService.create(createDogDto.name, createDogDto.age);
  }

  // задекорировать api-спецификацию (1 балл)
  // @ApiOperation, @ApiBody, @ApiResponse
  @ApiOperation({ summary: 'Обновить собаку' })
  @ApiBody({ description: 'Новые данные собаки', type: CreateDogDto })
  @ApiOkResponse({ description: 'Обновлённая собака', type: Dog })
  @ApiNotFoundResponse({ description: 'Собака не найдена' })
  @ApiUnprocessableEntityResponse({ description: 'Некорректные входные данные' })
  @Patch()
  update(
    @Body({ schema: updateDogSchema, pipes: [ZodPipe] })
    updateDogDto: z.infer<typeof updateDogSchema>,
  ): Dog {
    const updatedDog = this.dogsService.update(
      updateDogDto.id,
      updateDogDto.value,
    );

    if (!updatedDog) {
      throw new HttpException('Пёс не найден', HttpStatus.NOT_FOUND);
    }

    return updatedDog;
  }
}