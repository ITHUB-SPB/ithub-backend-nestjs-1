export class CreateDogDto {
  name: string;
  age: number;
}

export class UpdateDogDto {
  id: number;
  value: {
    name?: string;
    age?: number;
  };
}