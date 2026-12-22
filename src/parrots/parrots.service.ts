import { Injectable } from '@nestjs/common';
import { CreateParrotDto } from './dto/create-parrot.dto.js';
import { UpdateParrotDto } from './dto/update-parrot.dto.js';

interface Parrot {
  id: number;
  name: string;
  breed: string;
}

@Injectable()
export class ParrotsService {
  private parrots: Parrot[] = [];

  // реализовать и типизировать (1 балл)
  create(createParrotDto: CreateParrotDto): string {
    const lastId = this.parrots.length
      ? Math.max(...this.parrots.map(({ id }) => id))
      : 0;

    const newParrot: Parrot = {
      id: lastId + 1,
      name: createParrotDto.name,
      breed: createParrotDto.breed,
    };

    this.parrots.push(newParrot);
    return newParrot.name;
  }

  // реализовать и типизировать (1 балл)
  findAll(): string {
    if (this.parrots.length === 0) {
      return '';
    }
    return JSON.stringify(this.parrots);
  }

  // реализовать и типизировать (1 балл)
  findOne(id: number): string {
    const parrot = this.parrots.find((p) => p.id === id);
    if (!parrot) {
      return '';
    }
    return JSON.stringify(parrot);
  }

  // реализовать и типизировать (1 балл)
  update(id: number, updateParrotDto: UpdateParrotDto): string {
    const index = this.parrots.findIndex((p) => p.id === id);
    if (index === -1) {
      return '';
    }

    this.parrots[index] = {
      ...this.parrots[index],
      ...updateParrotDto,
    };

    return JSON.stringify(this.parrots[index]);
  }
}