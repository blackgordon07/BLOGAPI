import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { PostDocument } from '../schemas/post.schema';
import { InjectModel } from '@nestjs/mongoose';
import { CreatePostDto } from 'src/users/dto/create-post.dto';
import { UpdatePostDto } from 'src/users/dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel('Post')
    private postModel: Model<PostDocument>,
  ) {}

  async create(data: CreatePostDto) {
    const post = new this.postModel(data);
    return await post.save();
  }

  async findAll() {
    return this.postModel.find().exec();
  }

  async update(id: string, data: UpdatePostDto) {
    // return this.postModel.findByIdAndUpdate(id, data, { new: true });
    const updatedPost = await this.postModel.findByIdAndUpdate(id, data, {
      new: true,
    });
    if (!updatedPost) {
      throw new NotFoundException('Post with Id not found');
    }
    return {
      message: 'Post updated',
      updatedPost,
    };
  }

  async delete(id: string) {
    const deletePost = await this.postModel.findByIdAndDelete(id);
    if (!deletePost) {
      throw new NotFoundException('Post with Id not found');
    }
    return {
      message: 'Post deleted',
    };
  }
}
