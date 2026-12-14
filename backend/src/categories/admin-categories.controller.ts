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
import {
  type CreateCategory,
  createCategorySchema,
  type UpdateCategory,
  updateCategorySchema,
} from './categories.schemas.js';
import { CategoriesService } from './categories.service.js';

/** For the dashboard: signed-in users only. */
@Controller('admin/categories')
export class AdminCategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  list() {
    return this.categories.list({ publishedOnly: false });
  }

  @Post()
  create(@Body({ schema: createCategorySchema }) body: CreateCategory) {
    return this.categories.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body({ schema: updateCategorySchema }) body: UpdateCategory,
  ) {
    return this.categories.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.categories.remove(id);
  }
}
