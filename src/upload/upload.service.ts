import { Injectable } from '@nestjs/common';
import { RagService } from '../rag/rag.service';

@Injectable()
export class UploadService {
  constructor(private readonly ragService: RagService) {}

  async ingestFile(filePath: string, originalName: string): Promise<void> {
    await this.ragService.ingestDocument(filePath, originalName);
  }
}