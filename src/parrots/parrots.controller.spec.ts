import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ParrotsController } from './parrots.controller.js';
import { ParrotsService } from './parrots.service.js';

describe('ParrotsController', () => {
  let controller: ParrotsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ParrotsController],
      providers: [ParrotsService],
    }).compile();

    controller = module.get<ParrotsController>(ParrotsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  const dto = { name: 'Кеша', breed: 'Ара' };

  it('создаёт попугая', () => {
    expect(controller.create(dto)).toEqual({ id: 1, ...dto });
  });

  it('возвращает список попугаев', () => {
    controller.create(dto);
    expect(controller.findAll()).toEqual([{ id: 1, ...dto }]);
  });

  it('возвращает попугая по ID', () => {
    controller.create(dto);
    expect(controller.findOne(1)).toEqual({ id: 1, ...dto });
  });

  it('изменяет породу попугая, сохраняя его имя', () => {
    controller.create(dto);
    expect(controller.update(1, { breed: 'Какаду' })).toEqual({
      id: 1,
      name: 'Кеша',
      breed: 'Какаду',
    });
  });

  it('выбрасывает 404 при поиске или изменении отсутствующей записи', () => {
    expect(() => controller.findOne(99)).toThrow(NotFoundException);
    expect(() => controller.update(99, dto)).toThrow(NotFoundException);
  });
});
