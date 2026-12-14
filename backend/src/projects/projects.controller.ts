import { Controller, Get, Param, Query } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import {
  type PublicProjectsQuery,
  publicProjectsQuerySchema,
} from './projects.schemas.js';
import { ProjectsService } from './projects.service.js';

/** For visitors of the portfolio. */
@Public()
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get()
  list(
    @Query({ schema: publicProjectsQuerySchema }) query: PublicProjectsQuery,
  ) {
    return this.projects.list(query);
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.projects.findBySlug(slug);
  }
}
