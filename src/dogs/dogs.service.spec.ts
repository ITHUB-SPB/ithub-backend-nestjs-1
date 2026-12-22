import { Test, TestingModule } from '@nestjs/testing';
import { DogsService } from './dogs.service.js';

describe('DogsService', () => {
  let service: DogsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DogsService],
    }).compile();

    service = module.get<DogsService>(DogsService);
  });

  it('провайдер определен', () => {
    expect(service).toBeDefined();
  });

  it('сервис возвращает массив собак', () => {
    const dogs = [{ id: 1, name: 'rex', age: 3 }];
    expect(service.findAll()).toStrictEqual(dogs);
  });

  it('сервис реализует добавление собаки', () => {
    const newDog = { id: 2, name: 'alf', age: 10 };
    expect(service.create('alf', 10)).toStrictEqual(newDog);
  });

  it('ищет по части имени без учёта регистра и пробелов по краям', () => {
    const dog = service.create('Альф', 2);
    expect(service.findAll(' ЛЬ ')).toEqual([dog]);
    expect(service.findAll('  ')).toHaveLength(2);
    expect(service.findAll('Jack')).toEqual([]);
  });

  it('возвращает собаку по ID или null', () => {
    expect(service.findOne(1)).toEqual({ id: 1, name: 'rex', age: 3 });
    expect(service.findOne(99)).toBeNull();
  });

  it('обновляет возраст только указанной собаки', () => {
    service.create('Jack', 5);
    const updated = { id: 1, name: 'rex', age: 0 };
    expect(service.update(1, 0)).toEqual(updated);
    expect(service.findOne(1)).toEqual(updated);
    expect(service.findOne(2)?.age).toBe(5);
    expect(service.update(99, 3)).toBeNull();
  });
});
