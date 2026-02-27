import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BlogsModule } from './blogs/blogs.module';
import { PublicModule } from './public/public.module';

@Module({
  imports: [PrismaModule, AuthModule, BlogsModule, PublicModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
