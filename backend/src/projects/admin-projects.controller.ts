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
  Query,
} from '@nestjs/common';
import { AdminProjectsService } from './admin-projects.service.js';
import {
  type AdminProjectsQuery,
  adminProjectsQuerySchema,
  type CreateProject,
  createProjectSchema,
  type UpdateProject,
  updateProjectSchema,
} from './projects.schemas.js';

/** For the dashboard: signed-in users only. */
@Controller('admin/projects')
export class AdminProjectsController {
  constructor(private readonly projects: AdminProjectsService) {}

  @Get()
  list(@Query({ schema: adminProjectsQuerySchema }) query: AdminProjectsQuery) {
    return this.projects.list(query);
  }

  // Above `:id`, which would take "technologies" for an id.
  @Get('technologies')
  technologies() {
    return this.projects.technologies();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.projects.findById(id);
  }

  @Post()
  create(@Body({ schema: createProjectSchema }) body: CreateProject) {
    return this.projects.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body({ schema: updateProjectSchema }) body: UpdateProject,
  ) {
    return this.projects.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.projects.remove(id);
  }
}
