import { Module } from '@nestjs/common';
import { BlogUserModule } from './blog-user/blog-user.module';
import { AuthenticationModule } from './authentication/authentication.module';
import { AuthenticationController } from './authentication.controller';
import { AuthenticationService } from './authentication.service';

@Module({
  imports: [BlogUserModule, AuthenticationModule],
  controllers: [AuthenticationController],
  providers: [AuthenticationService],
})
export class AppModule {}
