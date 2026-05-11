import { TextLoader } from "@langchain/classic/document_loaders/fs/text";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { tool } from '@langchain/core/tools';
import { OpenAIEmbeddings } from '@langchain/openai';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';
import { z } from 'zod';

@Injectable()
export class RagService implements OnModuleInit {
  private readonly logger = new Logger(RagService.name);
  private vectorStore: MemoryVectorStore | null = null;

  async onModuleInit() {
    // Initialize an empty in-memory vector store
    this.vectorStore = new MemoryVectorStore(new OpenAIEmbeddings());
    this.logger.log('Vector store initialized.');
  }

  async ingestDocument(filePath: string, originalName: string): Promise<void> {
    const ext = path.extname(originalName).toLowerCase();

    let loader;
    if (ext === '.pdf') {
      loader = new PDFLoader(filePath);
    } else if (ext === '.txt') {
      loader = new TextLoader(filePath);
    } else {
      throw new Error(`Unsupported file type: ${ext}`);
    }

    const docs = await loader.load();

    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });
    const chunks = await splitter.splitDocuments(docs);

    await this.vectorStore!.addDocuments(chunks);
    this.logger.log(`Ingested ${chunks.length} chunks from ${originalName}`);

    await fs.unlink(filePath);
  }

  // Exposes RAG as a LangChain tool the agent can call
  getRagTool() {
    return tool(
      async ({ query }: { query: string }) => {
        if (!this.vectorStore) return 'No documents uploaded yet.';

        const results = await this.vectorStore.similaritySearch(query, 4);

        if (results.length === 0) return 'No relevant content found in uploaded documents.';

        return results.map((r) => r.pageContent).join('\n\n---\n\n');
      },
      {
        name: 'document_search',
        description:
          'Search through uploaded documents (PDFs and text files) to answer questions about their content. ' +
          'Call this whenever the user asks about anything that might be in the uploaded files.',
        schema: z.object({
          query: z.string().describe('The search query to find relevant content'),
        }),
      },
    );
  }
}