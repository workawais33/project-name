import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksRepository } from './tasks.repository';

@Injectable()
export class TasksService {
  constructor(
    private tasksRepository: TasksRepository, // ← Now using Repository
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: string) {
    return this.tasksRepository.create(createTaskDto, userId);
  }

  async findAll(userId: string) {
    return this.tasksRepository.findAll(userId);
  }

  async findOne(id: string, userId: string) {
    const task = await this.tasksRepository.findOne(id, userId);
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto, userId: string) {
    const task = await this.tasksRepository.update(id, userId, updateTaskDto);
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  async delete(id: string, userId: string) {
    const task = await this.tasksRepository.delete(id, userId);
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }
}