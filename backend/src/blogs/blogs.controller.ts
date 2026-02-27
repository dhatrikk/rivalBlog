import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { BlogsService } from './blogs.service';
import { JwtGuard } from '../auth/jwt/jwt.guard';
import { Patch, Param } from '@nestjs/common';
import { Delete } from '@nestjs/common';
import { Get, Request } from '@nestjs/common';


@Controller('blogs')
export class BlogsController {
  constructor(private blogsService: BlogsService) {}

  @Post()
  @UseGuards(JwtGuard)
  async create(
    @Req() req: any,
    @Body('title') title: string,
    @Body('content') content: string,
    @Body('isPublished') isPublished: boolean,
  ) {
    const userId = req.user.userId;

    return this.blogsService.create(userId, title, content, isPublished);
  }

  @Patch(':id')
  @UseGuards(JwtGuard)
  async update(
    @Req() req: any,
    @Param('id') id: string,
    @Body('title') title: string,
    @Body('content') content: string,
    @Body('isPublished') isPublished: boolean,
  ) {
    const userId = req.user.userId;

    return this.blogsService.update(
      userId,
      Number(id),
      title,
      content,
      isPublished,
    );
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  async delete(@Req() req: any, @Param('id') id: string) {
    const userId = req.user.userId;

    return this.blogsService.delete(userId, Number(id));
  }

  @Post(':id/like')
  @UseGuards(JwtGuard)
  async like(@Req() req: any, @Param('id') id: string) {
    const userId = req.user.userId;

    const count = await this.blogsService.likeBlog(userId, Number(id));

    return { likeCount: count };
  }

  @Delete(':id/like')
  @UseGuards(JwtGuard)
  async unlike(@Req() req: any, @Param('id') id: string) {
    const userId = req.user.userId;

    const count = await this.blogsService.unlikeBlog(userId, Number(id));

    return { likeCount: count };
  }


@Post(':id/comments')
@UseGuards(JwtGuard)
async addComment(
  @Req() req: any,
  @Param('id') id: string,
  @Body('content') content: string,
) {
  const userId = req.user.userId;

  return this.blogsService.addComment(
    userId,
    Number(id),
    content,
  );
}

@Get(':id/comments')
async getComments(@Param('id') id: string) {
  return this.blogsService.getComments(Number(id));
}

@UseGuards(JwtGuard)
@Get('my')
getMyBlogs(@Request() req) {
  return this.blogsService.getMyBlogs(req.user.userId);
}
}
