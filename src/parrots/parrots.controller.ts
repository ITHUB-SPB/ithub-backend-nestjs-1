import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  UseFilters,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';
import { ValidationErrorDto } from '../common/dto/validation-error.dto.js';
import { ClassValidatorExceptionFilter } from '../common/filters/class-validator-exception.filter.js';
import { ClassValidatorPipe } from '../common/pipes/class-validator.pipe.js';
import { PositiveIdPipe } from '../common/pipes/positive-id.pipe.js';
import { CreateParrotDto } from './dto/create-parrot.dto.js';
import { UpdateParrotDto } from './dto/update-parrot.dto.js';
import { Parrot } from './entities/parrot.entity.js';
import { ParrotsService } from './parrots.service.js';

@ApiTags('Попугаи')
@UseFilters(ClassValidatorExceptionFilter)
@Controller('parrots')
export class ParrotsController {
  constructor(private readonly parrotsService: ParrotsService) {}

  @Post()
  @ApiOperation({ summary: 'Добавить попугая' })
  @ApiBody({ type: CreateParrotDto })
  @ApiCreatedResponse({ type: Parrot, description: 'Попугай добавлен' })
  @ApiUnprocessableEntityResponse({
    type: ValidationErrorDto,
    description: 'Ошибки в имени или породе',
  })
  create(@Body(ClassValidatorPipe) dto: CreateParrotDto): Parrot {
    return this.parrotsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Получить всех попугаев' })
  @ApiOkResponse({ type: [Parrot], description: 'Список попугаев' })
  findAll(): Parrot[] {
    return this.parrotsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Найти попугая по ID' })
  @ApiParam({ name: 'id', schema: { type: 'integer', minimum: 1 }, example: 1 })
  @ApiOkResponse({ type: Parrot, description: 'Найденный попугай' })
  @ApiBadRequestResponse({ description: 'Некорректный ID' })
  @ApiNotFoundResponse({ description: 'Попугай не найден' })
  findOne(@Param('id', PositiveIdPipe) id: number): Parrot {
    const parrot = this.parrotsService.findOne(id);
    if (!parrot) throw new NotFoundException('Попугай не найден');
    return parrot;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Изменить имя или породу попугая' })
  @ApiParam({ name: 'id', schema: { type: 'integer', minimum: 1 }, example: 1 })
  @ApiBody({ type: UpdateParrotDto, description: 'Укажите хотя бы одно поле' })
  @ApiOkResponse({ type: Parrot, description: 'Обновлённая запись' })
  @ApiBadRequestResponse({ description: 'Некорректный ID' })
  @ApiNotFoundResponse({ description: 'Попугай не найден' })
  @ApiUnprocessableEntityResponse({
    type: ValidationErrorDto,
    description: 'Некорректные данные для обновления',
  })
  update(
    @Param('id', PositiveIdPipe) id: number,
    @Body(ClassValidatorPipe) dto: UpdateParrotDto,
  ): Parrot {
    const parrot = this.parrotsService.update(id, dto);
    if (!parrot) throw new NotFoundException('Попугай не найден');
    return parrot;
  }
}
