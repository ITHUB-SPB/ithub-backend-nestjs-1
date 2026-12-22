import { NotFoundException } from '@nestjs/common';
import { vi } from 'vitest';
import { Test, TestingModule } from '@nestjs/testing';
import { DogsController } from './dogs.controller.js';
import { DogsService } from './dogs.service.js';

describe('DogsController', () => {
  let controller: DogsController;
  let service: DogsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DogsController],
      providers: [DogsService],
    }).compile();

    controller = module.get<DogsController>(DogsController);
    service = module.get<DogsService>(DogsService);
  });

  it('контроллер определен', () => {
    expect(controller).toBeDefined();
  });

  it('возвращает массив собак', () => {
    const dogs = [{ id: 1, name: 'alf', age: 10 }];

    const findAll = vi.spyOn(service, 'findAll').mockReturnValue(dogs);
    expect(controller.findAll('alf')).toBe(dogs);
    expect(findAll).toHaveBeenCalledWith('alf');
  });

  it('добавляет и возвращает новую собаку', () => {
    const newDog = { id: 1, name: 'alf', age: 10 };

    const create = vi.spyOn(service, 'create').mockReturnValue(newDog);

    expect(controller.create(newDog)).toBe(newDog);
    expect(create).toHaveBeenCalled();
    expect(create).toHaveBeenCalledWith('alf', 10);
    expect(create).toHaveReturnedWith(newDog);
  });

  it('возвращает найденную собаку', () => {
    expect(controller.findOne(1)).toEqual({ id: 1, name: 'rex', age: 3 });
  });

  it('передаёт ID и новый возраст сервису и возвращает обновлённую собаку', () => {
    const update = vi.spyOn(service, 'update');
    expect(controller.update({ id: 1, value: 5 })).toEqual({
      id: 1,
      name: 'rex',
      age: 5,
    });
    expect(update).toHaveBeenCalledWith(1, 5);
  });

  it('выбрасывает 404 при поиске и изменении отсутствующей собаки', () => {
    expect(() => controller.findOne(99)).toThrow(NotFoundException);
    expect(() => controller.update({ id: 99, value: 4 })).toThrow(
      NotFoundException,
    );
  });
});
