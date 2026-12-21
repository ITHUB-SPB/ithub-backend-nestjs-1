import { Injectable } from '@nestjs/common';
import { Dog } from './dogs.interface.js';

@Injectable()
export class DogsService {
  private dogs: Dog[] = [];

  findAll(search?: string): Dog[] {
    if (!search) return this.dogs;
    return this.dogs.filter(d =>
      d.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: number): Dog | undefined {
    return this.dogs.find(d => d.id === id);
  }

  create(name: string, age: number): Dog {
    const newDog: Dog = {
      id: this.dogs.length + 1,
      name,
      age,
    };
    this.dogs.push(newDog);
    return newDog;
  }

  update(
    id: number,
    value: { name?: string; age?: number },
  ): Dog | undefined {
    const dog = this.dogs.find(d => d.id === id);
    if (!dog) return undefined;

    if (value.name !== undefined) dog.name = value.name;
    if (value.age !== undefined) dog.age = value.age;

    return dog;
  }
}