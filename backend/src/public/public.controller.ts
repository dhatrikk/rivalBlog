import { Controller, Get, Param } from '@nestjs/common';
import { PublicService } from './public.service';
import { Query } from '@nestjs/common';


@Controller('public')
export class PublicController {
  constructor(private publicService: PublicService) {}

  @Get('blogs/:slug')
  async getBlogBySlug(@Param('slug') slug: string) {
    return this.publicService.getBlogBySlug(slug);
  }


@Get('feed')
async getFeed(
  @Query('page') page = '1',
  @Query('limit') limit = '10',
) {
  return this.publicService.getFeed(
    Number(page),
    Number(limit),
  );
}
}