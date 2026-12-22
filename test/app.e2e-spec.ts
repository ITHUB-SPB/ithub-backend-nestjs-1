import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';

describe('Animals API (e2e)', () => {
  let app: INestApplication<App>;
  const api = () => request(app.getHttpServer());
  const parrot = { name: 'Кеша', breed: 'Ара' };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /health', async () => {
    await api().get('/health').expect(200, { ok: true });
  });

  it('создание, поиск и изменение возраста собаки', async () => {
    const dog = { name: 'Рекс', age: 4 };
    await api().post('/dogs').send(dog).expect(401);
    await api()
      .post('/dogs')
      .set('Authorization', 'Bearer test')
      .send(dog)
      .expect(201, { id: 2, ...dog });
    await api()
      .get('/dogs')
      .query({ search: 'ЕК' })
      .expect(200, [{ id: 2, ...dog }]);
    await api()
      .patch('/dogs')
      .send({ id: 2, value: 0 })
      .expect(200, { id: 2, name: dog.name, age: 0 });
    await api().get('/dogs/2').expect(200, { id: 2, name: dog.name, age: 0 });
  });

  it('создание, получение списка и частичное изменение попугая', async () => {
    await api().get('/parrots').expect(200, []);
    await api()
      .post('/parrots')
      .send(parrot)
      .expect(201, { id: 1, ...parrot });
    await api()
      .get('/parrots')
      .expect(200, [{ id: 1, ...parrot }]);
    const changed = { id: 1, name: 'Рио', breed: 'Ара' };
    await api().patch('/parrots/1').send({ name: 'Рио' }).expect(200, changed);
    await api().get('/parrots/1').expect(200, changed);
  });

  it('возвращает 400 для некорректного ID и 404 для отсутствующей записи', async () => {
    for (const path of ['/dogs', '/parrots']) {
      await api()
        .get(path + '/abc')
        .expect(400);
      await api()
        .get(path + '/0')
        .expect(400);
      await api()
        .get(path + '/99')
        .expect(404);
    }
    await api().patch('/parrots/1.5').send(parrot).expect(400);
    await api().patch('/parrots/99').send(parrot).expect(404);
    await api().patch('/dogs').send({ id: 99, value: 4 }).expect(404);
  });

  it('class-validator и Zod возвращают один формат с ошибками по полям', async () => {
    const parrots = await api()
      .post('/parrots')
      .send({ name: 2, breed: '' })
      .expect(422);
    const dogs = await api()
      .post('/dogs')
      .set('Authorization', 'Bearer test')
      .send({ name: '', age: -1 })
      .expect(422);
    for (const [response, field] of [
      [parrots, 'breed'],
      [dogs, 'age'],
    ] as const) {
      expect(response.body).toEqual({
        statusCode: 422,
        message: {
          formErrors: [],
          fieldErrors: {
            name: expect.arrayContaining([expect.any(String)]),
            [field]: expect.arrayContaining([expect.any(String)]),
          },
        },
      });
    }
    await api().get('/parrots').expect(200, []);
  });

  it('отклоняет ошибочные PATCH без изменения записей', async () => {
    await api().post('/parrots').send(parrot).expect(201);
    for (const body of [{}, { name: null }, { breed: '123' }, { id: 2 }, []]) {
      await api().patch('/parrots/1').send(body).expect(422);
    }
    await api()
      .get('/parrots/1')
      .expect(200, { id: 1, ...parrot });
    await api().patch('/dogs').send({ id: 1, value: -1 }).expect(422);
    await api().get('/dogs/1').expect(200, { id: 1, name: 'rex', age: 3 });
  });
});
