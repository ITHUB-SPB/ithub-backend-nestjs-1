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

  const kesha = { name: 'Кеша', breed: 'Ара' };
  const rio = { name: 'Рио', breed: 'Жако' };

  it('создаёт попугаев с разными ID', () => {
    expect(service.create(kesha)).toEqual({ id: 1, ...kesha });
    expect(service.create(rio)).toEqual({ id: 2, ...rio });
  });

  it('возвращает пустой список, затем все созданные записи', () => {
    expect(service.findAll()).toEqual([]);
    service.create(kesha);
    service.create(rio);
    expect(service.findAll()).toEqual([
      { id: 1, ...kesha },
      { id: 2, ...rio },
    ]);
  });

  it('находит попугая по ID или возвращает null', () => {
    service.create(kesha);
    service.create(rio);
    expect(service.findOne(2)).toEqual({ id: 2, ...rio });
    expect(service.findOne(3)).toBeNull();
  });

  it('обновляет только переданные поля и сохраняет изменения', () => {
    service.create(kesha);
    expect(service.update(1, { name: 'Гоша' })).toEqual({
      id: 1,
      name: 'Гоша',
      breed: 'Ара',
    });
    service.update(1, { breed: 'Жако' });
    expect(service.findOne(1)).toEqual({ id: 1, name: 'Гоша', breed: 'Жако' });
    expect(service.update(99, rio)).toBeNull();
    expect(service.findAll()).toHaveLength(1);
  });
});
