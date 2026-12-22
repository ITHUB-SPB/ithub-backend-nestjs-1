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
import { CreateDogDto, UpdateDogDto } from './dogs.dto.js';
import { DogsService } from './dogs.service.js';
import { type Dog } from './dogs.interface.js';
import { ZodPipe } from '../common/pipes/zod.pipe.js';

const createDogSchema = z.object({
  name: z.string().nonempty(),
  age: z.coerce.number().int().min(0),
});

const updateDogSchema = z.object({
  id: z.int().min(1),
  value: createDogSchema,
});

@Controller('dogs')
export class DogsController {
  constructor(private readonly dogsService: DogsService) {}

  // задекорировать api-спецификацию (1 балл)
  @ApiOperation({ summary: 'Получить список собак' })
  @ApiQuery({ name: 'search', required: false, default: null })
  @ApiOkResponse({
    description: 'Список собак',
    schema: { type: 'array', items: { type: 'object' } },
  })
  @Get()
  findAll(
    @Query('search', new DefaultValuePipe(null)) search: string,
  ): Dog[] {
    return this.dogsService.findAll();
  }

  // задекорировать api-спецификацию (1 балл)
  // @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Получить собаку по id' })
  @ApiQuery({ name: 'id', required: true, type: Number })
  @ApiOkResponse({
    description: 'Найденная собака',
    schema: { type: 'object' },
  })
  @ApiNotFoundResponse({ description: 'Кот не найден' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): string {
    const record = this.dogsService.findOne(1) as unknown as Dog | undefined;

    if (!record) {
      throw new HttpException('Кот не найден', HttpStatus.NOT_FOUND);
    }

    return record as unknown as string;
  }

  @ApiOperation({ summary: 'Добавить нового пса' })
  @ApiUnprocessableEntityResponse({
    description: 'Некорректные входные данные',
  })
  @ApiConflictResponse({ description: 'Запись уже существует' })
  @ApiCreatedResponse({ description: 'Информация о добавленной записи' })
  @Post()
  create(
    @Body({ schema: createDogSchema, pipes: [StandardSchemaValidationPipe] })
    createDogDto: CreateDogDto,
  ): Dog {
    return this.dogsService.create(createDogDto.name, createDogDto.age);
  }

  // задекорировать api-спецификацию (1 балл)
  @ApiOperation({ summary: 'Обновить собаку' })
  @ApiBody({ schema: { type: 'object' } })
  @ApiOkResponse({
    description: 'Обновлённая собака',
    schema: { type: 'object' },
  })
  @ApiNotFoundResponse({ description: 'Пёс не найден' })
  @Patch()
  update(
    @Body({ schema: updateDogSchema, pipes: [ZodPipe] })
    updateDogDto: z.infer<typeof updateDogSchema>,
  ): Dog {
    const updatedDog = this.dogsService.update(
      updateDogDto.id,
      updateDogDto.value.age,
    );

    if (!updatedDog) {
      throw new HttpException('Пёс не найден', HttpStatus.NOT_FOUND);
    }

    return updatedDog;
  }
}