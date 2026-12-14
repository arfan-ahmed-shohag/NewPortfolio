import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { type CompanyInput, companySchema } from './companies.schemas.js';
import { CompaniesService } from './companies.service.js';

/** For the dashboard: signed-in users only. */
@Controller('admin/companies')
export class CompaniesController {
  constructor(private readonly companies: CompaniesService) {}

  @Get()
  list() {
    return this.companies.list();
  }

  @Post()
  create(@Body({ schema: companySchema }) body: CompanyInput) {
    return this.companies.create(body);
  }

  @Patch(':id')
  rename(
    @Param('id', ParseUUIDPipe) id: string,
    @Body({ schema: companySchema }) body: CompanyInput,
  ) {
    return this.companies.rename(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.companies.remove(id);
  }
}
