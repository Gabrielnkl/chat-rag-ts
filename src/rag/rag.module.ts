import { Module } from '@nestjs/common';
import { RagService } from './rag.service';

@Module({
  providers: [RagService],
  exports: [RagService], // Export so UploadModule and ChatModule can use it
})
export class RagModule {}