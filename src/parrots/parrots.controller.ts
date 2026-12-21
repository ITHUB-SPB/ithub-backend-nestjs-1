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
  ApiTags,
} from '@nestjs/swagger';

import { ParrotsService } from './parrots.service.js';
import { CreateParrotDto } from './dto/create-parrot.dto.js';
import { UpdateParrotDto } from './dto/update-parrot.dto.js';
import { Parrot } from './entities/parrot.entity.js';
import { ClassValidatorPipe } from '../common/pipes/class-validator.pipe.js';
import { ClassValidatorExceptionFilter } from '../common/filters/class-validator-exception.filter.js';

@ApiTags('Попугаи')
@UseFilters(ClassValidatorExceptionFilter)
@Controller('parrots')
export class ParrotsController {
  constructor(private readonly parrotsService: ParrotsService) {}

  @ApiOperation({ summary: 'Создать нового попугая' })
  @ApiBody({ description: 'Данные нового попугая', type: CreateParrotDto })
  @ApiCreatedResponse({ description: 'Созданный попугай', type: Parrot })
  @ApiUnprocessableEntityResponse({ description: 'Некорректные входные данные' })
  @Post()
  create(
    @Body(ClassValidatorPipe) createParrotDto: CreateParrotDto,
  ): Promise<Parrot> {
    return this.parrotsService.create(createParrotDto);
  }

  @ApiOperation({ summary: 'Получить список попугаев' })
  @ApiOkResponse({ description: 'Список попугаев', type: [Parrot] })
  @Get()
  findAll(): Promise<Parrot[]> {
    return this.parrotsService.findAll();
  }

  @ApiOperation({ summary: 'Получить попугая по id' })
  @ApiParam({ name: 'id', description: 'Идентификатор попугая', type: Number })
  @ApiOkResponse({ description: 'Найденный попугай', type: Parrot })
  @ApiNotFoundResponse({ description: 'Попугай не найден' })
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Parrot> {
    const parrot = await this.parrotsService.findOne(id);

    if (!parrot) {
      throw new HttpException('Попугай не найден', HttpStatus.NOT_FOUND);
    }

    return parrot;
  }

  @ApiOperation({ summary: 'Обновить попугая' })
  @ApiParam({ name: 'id', description: 'Идентификатор попугая', type: Number })
  @ApiBody({ description: 'Новые данные попугая', type: UpdateParrotDto })
  @ApiOkResponse({ description: 'Обновлённый попугай', type: Parrot })
  @ApiNotFoundResponse({ description: 'Попугай не найден' })
  @ApiUnprocessableEntityResponse({ description: 'Некорректные входные данные' })
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ClassValidatorPipe) updateParrotDto: UpdateParrotDto,
  ): Promise<Parrot> {
    const updated = await this.parrotsService.update(id, updateParrotDto);

    if (!updated) {
      throw new HttpException('Попугай не найден', HttpStatus.NOT_FOUND);
    }

    return updated;
  }
}