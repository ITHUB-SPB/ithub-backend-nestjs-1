import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  ParseIntPipe,
  HttpException,
  HttpStatus,
  UseFilters,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiUnprocessableEntityResponse,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';
import { ParrotsService } from './parrots.service.js';
import { CreateParrotDto } from './dto/create-parrot.dto.js';
import { UpdateParrotDto } from './dto/update-parrot.dto.js';
import { ClassValidatorPipe } from '../common/pipes/class-validator.pipe.js';
import { ClassValidatorExceptionFilter } from '../class-validator-exception.filter.js';
import type { Parrot } from './entities/parrot.entity.js';

@Controller('parrots')
export class ParrotsController {
  constructor(private readonly parrotsService: ParrotsService) { }

  // задекорировать api-спецификацию, дописать возвращаемый тип (1 балл);
  // 
  // реализовать фильтр для обработки исключений, выбрасываемых пайпом 
  // `class-validator.pipe.ts`, по аналогии с фильтром `zod-exception.filter.ts`, 
  // для стандартизации формата ответов в случае ошибок валидации (1 балл);

  @ApiOperation({ summary: 'Создать нового попугая' })
  @ApiBody({ type: CreateParrotDto })
  @ApiCreatedResponse({ description: 'Созданный попугай', type: Object })
  @ApiUnprocessableEntityResponse({ description: 'Ошибка валидации' })
  @UseFilters(ClassValidatorExceptionFilter)
  @Post()
  create(@Body(ClassValidatorPipe) createParrotDto: CreateParrotDto): Parrot {
    return this.parrotsService.create(createParrotDto);
  }

  // задекорировать api-спецификацию, дописать возвращаемый тип  (1 балл)
@ApiOperation({ summary: 'Получить список попугаев' })
  @ApiOkResponse({
    description: 'Список попугаев',
    schema: { type: 'array', items: { type: 'string' } },
  })
  @Get()
  findAll(): string {
    return this.parrotsService.findAll();
  }
  // задекорировать api-спецификацию (1 балл)
  // валидировать id, добавить возвращаемый тип (1 балл)
  // в случае отсутствия записи выбрасывать верное исключение (1 балл)
  @ApiOperation({ summary: 'Получить попугая по id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Найденный попугай', schema: { type: 'object' } })
  @ApiNotFoundResponse({ description: 'Попугай не найден' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Parrot {
    const parrot = this.parrotsService.findOne(id);

    if (!parrot) {
      throw new HttpException('Попугай не найден', HttpStatus.NOT_FOUND);
    }

    return parrot;
  }

  // задекорировать api-спецификацию (1 балл)
  // валидировать id и тело запроса, добавить возвращаемый тип (1 балл)
  // в случае отсутствия записи выбрасывать верное исключение (1 балл)
  @ApiOperation({ summary: 'Обновить попугая' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateParrotDto })
  @ApiOkResponse({ description: 'Обновлённый попугай', schema: { type: 'object' } })
  @ApiNotFoundResponse({ description: 'Попугай не найден' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ClassValidatorPipe) updateParrotDto: UpdateParrotDto,
  ): Parrot {
    const updatedParrot = this.parrotsService.update(id, updateParrotDto);

    if (!updatedParrot) {
      throw new HttpException('Попугай не найден', HttpStatus.NOT_FOUND);
    }

    return updatedParrot;
  }
}