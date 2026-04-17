import { Injectable } from '@nestjs/common';

@Injectable()
export class PropertyService {
  findAll() {
    return 'This is all the property service';
  }

  findOne(id: number) {
    return `This is a single property service with id ${id}`;
  }

  create(body: any) {
    return 'This is a single property service with body ' + body;
  }
}
