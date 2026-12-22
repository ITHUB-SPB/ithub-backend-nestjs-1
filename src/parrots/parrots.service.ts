import { Injectable } from '@nestjs/common';
import type { CreateParrotDto } from './dto/create-parrot.dto.js';
import type { UpdateParrotDto } from './dto/update-parrot.dto.js';
import type { Parrot } from './entities/parrot.entity.js';

@Injectable()
export class ParrotsService {
  private readonly parrots: Parrot[] = [];
  private nextId = 1;

  create({ name, breed }: CreateParrotDto): Parrot {
    const parrot = { id: this.nextId++, name, breed };
    this.parrots.push(parrot);
    return parrot;
  }

  findAll(): Parrot[] {
    return this.parrots;
  }

  findOne(id: number): Parrot | null {
    return this.parrots.find((parrot) => parrot.id === id) ?? null;
  }

  update(id: number, { name, breed }: UpdateParrotDto): Parrot | null {
    const parrot = this.findOne(id);
    if (!parrot) return null;
    if (name !== undefined) parrot.name = name;
    if (breed !== undefined) parrot.breed = breed;
    return parrot;
  }
}
