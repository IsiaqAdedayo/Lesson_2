import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
  Headers,
} from '@nestjs/common';
import { CreatePropertyDto } from './dto/createPrperty.dto';
import { PropertyService } from './property.service';
// import { IdParamDto } from './dto/idParam.dto';
import { ParseIdPipe } from './pipes/parseIdpipe';
import { HeadersDto } from './dto/headers.dto';
import { RequestHeader } from './pipes/request-header';

@Controller('property')
export class PropertyController {
  constructor(private readonly propertyService: PropertyService) {}

  @Get()
  findAll() {
    return this.propertyService.findAll();
  }

  @Post()
  // @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })) // whitelist: true will remove any property that is not in the DTO and forbidNonWhitelisted: true will throw an error if any property that is not in the DTO is found
  create(@Body() body: CreatePropertyDto) {
    return body;
    // return this.propertyService.create(body);
  }

  @Get(':id')
  @UsePipes(new ValidationPipe())
  findOne(@Param('id', ParseIntPipe) id: number) {
    // ParseIntPipe is used to convert the id from string to number
    return this.propertyService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIdPipe) id: number,
    @Body()
    body: CreatePropertyDto,
    // @Headers('host') headers: HeadersDto, // Headers is used to get the headers from the request
    @RequestHeader(new ValidationPipe({ validateCustomDecorators: true }))
    header: HeadersDto,
  ) {
    return header;
  }
}
