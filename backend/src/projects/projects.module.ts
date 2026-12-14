import { Module } from '@nestjs/common';
import { AdminProjectsController } from './admin-projects.controller.js';
import { AdminProjectsService } from './admin-projects.service.js';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';

@Module({
  controllers: [ProjectsController, AdminProjectsController],
  providers: [ProjectsService, AdminProjectsService],
})
export class ProjectsModule {}
