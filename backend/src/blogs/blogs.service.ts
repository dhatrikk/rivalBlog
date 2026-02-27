import {
  Injectable,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class BlogsService {
  constructor(private prisma: PrismaService) {}

  async create(
    userId: number,
    title: string,
    content: string,
    isPublished: boolean,
  ) {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, '-');

    const existingSlug = await this.prisma.blog.findUnique({
      where: { slug },
    });

    if (existingSlug) {
      throw new ForbiddenException('Slug already exists');
    }

    return this.prisma.blog.create({
      data: {
        title,
        content,
        slug,
        isPublished,
        userId,
      },
    });
  }

  async update(
    userId: number,
    blogId: number,
    title: string,
    content: string,
    isPublished: boolean,
  ) {
    const blog = await this.prisma.blog.findUnique({
      where: { id: blogId },
    });

    if (!blog) {
      throw new ForbiddenException('Blog not found');
    }

    if (blog.userId !== userId) {
      throw new ForbiddenException('You are not the owner');
    }

    const newSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, '-');

    return this.prisma.blog.update({
      where: { id: blogId },
      data: {
        title,
        content,
        slug: newSlug,
        isPublished,
      },
    });
  }

  async delete(userId: number, blogId: number) {
    const blog = await this.prisma.blog.findUnique({
      where: { id: blogId },
    });

    if (!blog) {
      throw new ForbiddenException('Blog not found');
    }

    if (blog.userId !== userId) {
      throw new ForbiddenException('You are not the owner');
    }

    return this.prisma.blog.delete({
      where: { id: blogId },
    });
  }

  async likeBlog(userId: number, blogId: number) {
    try {
      await this.prisma.like.create({
        data: {
          userId,
          blogId,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new BadRequestException('You already liked this blog');
      }
      throw error;
    }

    return this.prisma.like.count({
      where: { blogId },
    });
  }

  async unlikeBlog(userId: number, blogId: number) {
    await this.prisma.like.delete({
      where: {
        userId_blogId: {
          userId,
          blogId,
        },
      },
    });

    return this.prisma.like.count({
      where: { blogId },
    });
  }

  async addComment(
  userId: number,
  blogId: number,
  content: string,
) {
  const blog = await this.prisma.blog.findUnique({
    where: { id: blogId },
  });

  if (!blog || !blog.isPublished) {
    throw new ForbiddenException('Cannot comment on this blog');
  }

  return this.prisma.comment.create({
    data: {
      content,
      userId,
      blogId,
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
        },
      },
    },
  });
}

async getComments(blogId: number) {
  return this.prisma.comment.findMany({
    where: { blogId },
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: {
          id: true,
          email: true,
        },
      },
    },
  });
}

async getMyBlogs(userId: number) {
  return this.prisma.blog.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}
}
