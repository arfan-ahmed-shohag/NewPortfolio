import { Injectable } from '@nestjs/common';

@Injectable()
export class ProjectsService {
    private readonly projects = [
        {
            id: 1,
            name: 'Project 1',
            description: 'Description for Project 1',
        },
        {
            id: 2,
            name: 'Project 2',
            description: 'Description for Project 2',
        },
    ];

    getAllProjects() {
        return this.projects;
    }

}
