import { Injectable } from '@nestjs/common';
import { CreateParrotDto } from './dto/create-parrot.dto.js';
import { UpdateParrotDto } from './dto/update-parrot.dto.js';
import { Parrot } from './entities/parrot.entity.js';

@Injectable()
export class ParrotsService {
  private parrots: Parrot[] = [];
  private nextId = 1;

  // реализовать и типизировать (1 балл)
  async create(createParrotDto: CreateParrotDto): Promise<Parrot> {
    const parrot: Parrot = {
      id: this.nextId++,
      name: createParrotDto.name,
      breed: createParrotDto.breed,
    };
    this.parrots.push(parrot);
    return parrot;
  }

  // реализовать и типизировать (1 балл)
  async findAll(): Promise<Parrot[]> {
    return this.parrots;
  }

  // реализовать и типизировать (1 балл)
  async findOne(id: number): Promise<Parrot | undefined> {
    return this.parrots.find(p => p.id === id);
  }

  // реализовать и типизировать (1 балл)
  async update(
    id: number,
    updateParrotDto: UpdateParrotDto,
  ): Promise<Parrot | undefined> {
    const parrot = this.parrots.find(p => p.id === id);
    if (!parrot) return undefined;

    if (updateParrotDto.name !== undefined) {
      parrot.name = updateParrotDto.name;
    }
    if (updateParrotDto.breed !== undefined) {
      parrot.breed = updateParrotDto.breed;
    }

    return parrot;
  }
}