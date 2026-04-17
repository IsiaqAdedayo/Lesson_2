import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';

export class CreatePropertyDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 10, { message: 'Name must be at least 2 characters long' })
  name: string;

  @IsString()
  @Length(2, 15, { groups: ['update'] })
  @Length(2, 10, { groups: ['create'] })
  @IsNotEmpty()
  description: string;

  @IsInt()
  @Type(() => Number)
  @IsNotEmpty()
  @IsPositive()
  price: number;

  @IsString()
  @IsNotEmpty()
  area: string;
}
