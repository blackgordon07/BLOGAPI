import { Body, Controller, Post, Get, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import type { Request } from 'express';
import { AuthGuard } from '@nestjs/passport';
import { AdminGuard } from 'src/auth/admin/admin.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(AuthGuard('jwt'), AdminGuard)
  @Get()
  getUsers() {
    return 'Welcome Admin';
  }

  @Post()
  create(@Body() body: CreateUserDto) {
    return this.usersService.createUser(body);
  }
}
