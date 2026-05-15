import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
    const newTask = new this.taskModel({
      ...createTaskDto,
      userId: new Types.ObjectId(userId), // Link task to user
    });
    return newTask.save();
  }

  async findAll(userId: string): Promise<Task[]> {
    // Only return tasks belonging to this user
    return this.taskModel.find({ userId: new Types.ObjectId(userId) }).exec();
  }

  async findOne(id: string, userId: string): Promise<Task> {
    const task = await this.taskModel.findOne({
      _id: id,
      userId: new Types.ObjectId(userId),
    }).exec();

    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto, userId: string): Promise<Task> {
    const task = await this.taskModel.findOneAndUpdate(
      { _id: id, userId: new Types.ObjectId(userId) },
      updateTaskDto,
      { new: true },
    ).exec();

    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  async delete(id: string, userId: string): Promise<Task> {
    const task = await this.taskModel.findOneAndDelete({
      _id: id,
      userId: new Types.ObjectId(userId),
    }).exec();

    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }
}