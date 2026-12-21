import { Test, TestingModule } from '@nestjs/testing';
import { ParrotsController } from './parrots.controller.js';
import { ParrotsService } from './parrots.service.js';
import { CreateParrotDto } from './dto/create-parrot.dto.js';
import { UpdateParrotDto } from './dto/update-parrot.dto.js';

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
  it('реализовано создание попугая', async () => {
    const dto: CreateParrotDto = {
      name: 'Кеша',
      breed: 'Красный',
    };

    const created = await controller.create(dto);

    expect(created).toBeDefined();
    expect(created.name).toBe('Кеша');
    expect(created.breed).toBe('Красный');
    expect(created.id).toBeGreaterThan(0);
  });

  // дописать автотест (1 балл)
  it('реализовано получение списка попугаев', async () => {
    await controller.create({ name: 'Кеша', breed: 'Красный' });

    const list = await controller.findAll();

    expect(Array.isArray(list)).toBe(true);
    expect(list.length).toBeGreaterThan(0);
    expect(list[0].name).toBe('Кеша');
  });

  // дописать автотест (1 балл)
  it('реализовано получение попугая по id', async () => {
    const created = await controller.create({ name: 'Кеша', breed: 'Красный' });

    const found = await controller.findOne(created.id);

    expect(found).toBeDefined();
    expect(found.id).toBe(created.id);
    expect(found.name).toBe('Кеша');
  });

  // дописать автотест (1 балл)
  it('реализовано обновление попугая', async () => {
    const created = await controller.create({ name: 'Кеша', breed: 'Красный' });

    const updateDto: UpdateParrotDto = {
      name: 'Гоша',
      breed: 'Синий',
    };

    const updated = await controller.update(created.id, updateDto);

    expect(updated).toBeDefined();
    expect(updated.name).toBe('Гоша');
    expect(updated.breed).toBe('Синий');

    const foundAfter = await controller.findOne(created.id);
    expect(foundAfter.name).toBe('Гоша');
  });
});