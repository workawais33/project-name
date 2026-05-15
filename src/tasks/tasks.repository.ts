import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksRepository {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
    const newTask = new this.taskModel({
      ...createTaskDto,
      userId: new Types.ObjectId(userId),
    });
    return newTask.save();
  }

  async findAll(userId: string): Promise<Task[]> {
    return this.taskModel.find({ userId: new Types.ObjectId(userId) }).exec();
  }

  async findOne(id: string, userId: string): Promise<Task | null> {
    return this.taskModel.findOne({
      _id: id,
      userId: new Types.ObjectId(userId),
    }).exec();
  }

  async update(id: string, userId: string, updateTaskDto: UpdateTaskDto): Promise<Task | null> {
    return this.taskModel.findOneAndUpdate(
      { _id: id, userId: new Types.ObjectId(userId) },
      updateTaskDto,
      { new: true },
    ).exec();
  }

  async delete(id: string, userId: string): Promise<Task | null> {
    return this.taskModel.findOneAndDelete({
      _id: id,
      userId: new Types.ObjectId(userId),
    }).exec();
  }

  async count(userId: string): Promise<number> {
    return this.taskModel.countDocuments({ userId: new Types.ObjectId(userId) }).exec();
  }
}