import { Injectable } from '@nestjs/common';
import type { Dog } from './dogs.interface.js';

@Injectable()
export class DogsService {
  private readonly dogs: Dog[] = [{ id: 1, name: 'rex', age: 3 }];

  findAll(search?: string | null): Dog[] {
    const query = search?.trim().toLowerCase();
    if (!query) return this.dogs;
    return this.dogs.filter((dog) => dog.name.toLowerCase().includes(query));
  }

  findOne(id: number): Dog | null {
    return this.dogs.find((dog) => dog.id === id) ?? null;
  }

  create(name: string, age: number): Dog {
    const dog = { id: (this.dogs.at(-1)?.id ?? 0) + 1, name, age };
    this.dogs.push(dog);
    return dog;
  }

  update(id: number, newAge: number): Dog | null {
    const dog = this.findOne(id);
    if (!dog) return null;
    dog.age = newAge;
    return dog;
  }
}
