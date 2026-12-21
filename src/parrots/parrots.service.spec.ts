import { Test, TestingModule } from '@nestjs/testing';
import { ParrotsService } from './parrots.service.js';

describe('ParrotsService', () => {
  let service: ParrotsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ParrotsService],
    }).compile();

    service = module.get<ParrotsService>(ParrotsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // дописать автотест (1 балл)
  it('сервис реализует создание попугая', async () => {
    const created = await service.create({
      name: 'Кеша',
      breed: 'Красный',
    } as any);

    expect(created).toBeDefined();
    expect(created.name).toBe('Кеша');
    expect(created.breed).toBe('Красный');
    expect(created.id).toBeGreaterThan(0);
  });

  // дописать автотест (1 балл)
  it('сервис реализует получение списка попугаев', async () => {
    await service.create({ name: 'Кеша', breed: 'Красный' } as any);

    const list = await service.findAll();

    expect(Array.isArray(list)).toBe(true);
    expect(list.length).toBeGreaterThan(0);
    expect(list[0].name).toBe('Кеша');
  });

  // дописать автотест (1 балл)
  it('сервис реализует получение попугая по id', async () => {
    const created = await service.create({ name: 'Кеша', breed: 'Красный' } as any);

    const found = await service.findOne(created.id);

    expect(found).toBeDefined();
    expect(found!.id).toBe(created.id);
    expect(found!.name).toBe('Кеша');
  });

  // дописать автотест (1 балл)
  it('сервис реализует обновление попугая', async () => {
    const created = await service.create({ name: 'Кеша', breed: 'Красный' } as any);

    const updated = await service.update(created.id, {
      name: 'Гоша',
      breed: 'Синий',
    } as any);

    expect(updated).toBeDefined();
    expect(updated!.name).toBe('Гоша');
    expect(updated!.breed).toBe('Синий');

    const foundAfter = await service.findOne(created.id);
    expect(foundAfter!.name).toBe('Гоша');
  });
});