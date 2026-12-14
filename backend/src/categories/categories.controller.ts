import { Controller, Get } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { CategoriesService } from './categories.service.js';

/** For visitors of the portfolio. */
@Public()
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  list() {
    return this.categories.list({ publishedOnly: true });
  }
}
