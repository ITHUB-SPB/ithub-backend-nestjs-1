import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { ParrotsModule } from '../src/parrots/parrots.module.js';

describe('Валидация попугаев', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [ParrotsModule] }).compile();
    app = module.createNestApplication();
    await app.init();
  });

  afterAll(() => app.close());

  it('возвращает ошибки обоих полей при создании', async () => {
    const response = await request(app.getHttpServer()).post('/parrots')
      .send({ name: 5, breed: '' }).expect(422);

    expect(response.body).toEqual({
      statusCode: 422,
      message: {
        formErrors: [],
        fieldErrors: {
          name: expect.arrayContaining(['Задайте имя']),
          breed: expect.arrayContaining([expect.any(String)]),
        },
      },
    });
  });

  it('возвращает общую ошибку, если вместо объекта передан массив', async () => {
    const response = await request(app.getHttpServer()).post('/parrots').send([]).expect(422);
    expect(response.body.message).toEqual({
      formErrors: ['Тело запроса должно быть объектом'],
      fieldErrors: {},
    });
  });

  it('использует тот же формат при обновлении', async () => {
    const response = await request(app.getHttpServer()).patch('/parrots/1')
      .send({ breed: '' }).expect(422);
    expect(response.body).toEqual({
      statusCode: 422,
      message: { formErrors: [], fieldErrors: { breed: [expect.any(String)] } },
    });
  });

  it('принимает корректные данные', async () => {
    const parrot = { name: 'Rio', breed: 'Macaw' };
    const response = await request(app.getHttpServer()).post('/parrots').send(parrot).expect(201);
    expect(response.body).toEqual({ ...parrot, id: expect.any(Number) });
  });
});
