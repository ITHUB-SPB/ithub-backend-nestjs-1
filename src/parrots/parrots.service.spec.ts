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
  it('сервис реализует создание попугая', () => {
    const newParrot = { name: 'kesha', age: 2, breed: 'ara' };
    expect(service.create(newParrot)).toBe('kesha');
  });

  // дописать автотест (1 балл)
  it('сервис реализует получение списка попугаев', () => {
    expect(service.findAll()).toBe('parrots list');
  });

  // дописать автотест (1 балл)
  it('сервис реализует получение попугая по id', () => {
    expect(service.findOne(1)).toBe('kesha');
  });

  // дописать автотест (1 балл)
  it('сервис реализует обновление попугая', () => {
    const updateDto = { name: 'kesha', age: 3, breed: 'ara' };
    expect(service.update(1, updateDto)).toBe('kesha updated');
  });
});