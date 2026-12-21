import { vi } from 'vitest';
import { Test, TestingModule } from '@nestjs/testing';
import { ParrotsController } from './parrots.controller.js';
import { ParrotsService } from './parrots.service.js';

describe('ParrotsController', () => {
  let controller: ParrotsController;
  let service: ParrotsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ParrotsController],
      providers: [ParrotsService],
    }).compile();

    controller = module.get<ParrotsController>(ParrotsController);
    service = module.get<ParrotsService>(ParrotsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  // дописать автотест (1 балл)
  it('реализовано создание попугая', () => {
    const newParrotDto = { name: 'kesha', age: 2, breed: 'ara' };
    const created = 'kesha';

    vi.spyOn(service, 'create').mockImplementation(() => created);

    expect(controller.create(newParrotDto)).toBe(created);
    expect(service.create).toHaveBeenCalled();
    expect(service.create).toHaveBeenCalledWith(newParrotDto);
    expect(service.create).toHaveReturnedWith(created);
  });

  // дописать автотест (1 балл)
  it('реализовано получение списка попугаев', () => {
    const parrots = 'parrots list';

    vi.spyOn(service, 'findAll').mockImplementation(() => parrots);
    expect(controller.findAll()).toBe(parrots);
    expect(service.findAll).toHaveBeenCalled();
  });

  // дописать автотест (1 балл)
  it('реализовано получение попугая по id', () => {
    const parrot = 'kesha';

    vi.spyOn(service, 'findOne').mockImplementation(() => parrot);
    expect(controller.findOne(1)).toBe(parrot);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  // дописать автотест (1 балл)
  it('реализовано обновление попугая', () => {
    const updatedParrot = 'kesha updated';

    vi.spyOn(service, 'update').mockImplementation(() => updatedParrot);

    const updateDto = { name: 'kesha', age: 3, breed: 'ara' };
    expect(controller.update(1, updateDto)).toBe(updatedParrot);
    expect(service.update).toHaveBeenCalledWith('1', updateDto);
    expect(service.update).toHaveReturnedWith(updatedParrot);
  });
});