import { Module } from '@nestjs/common';
import { RagModule } from '../rag/rag.module';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';

@Module({
  imports: [RagModule],
  controllers: [UploadController],
  providers: [UploadService],
})
export class UploadModule {}