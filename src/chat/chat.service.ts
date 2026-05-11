import { MemorySaver } from "@langchain/langgraph";
import { BadRequestException, Injectable } from '@nestjs/common';
import { createAgent } from 'langchain';
import { RagService } from '../rag/rag.service';

@Injectable()
export class ChatService {
  private agent: any;

  constructor(private readonly ragService: RagService) {

    const ragTool = this.ragService.getRagTool();

    const checkpointer = new MemorySaver();
    this.agent = createAgent({
      model:"gpt-4o-mini",
      tools: [ragTool],
      checkpointer,
      systemPrompt: "You are a helpful assistant. Be concise and accurate.",
    });
  }

  async chat(request: any, sessionId: string): Promise<any> {
    console.log(
    "REQUEST MESSAGES:",
    JSON.stringify(request?.messages, null, 2)
  );

    if (!request?.messages || !Array.isArray(request.messages) || request.messages.length === 0) {
      throw new BadRequestException('Request must contain a messages array with at least one message');
    }

    const response = await this.agent.invoke({ messages: [{ role: "user", content: request.messages[0].content }] },
    { configurable: { thread_id: sessionId } });
  
    return response;
    }
}
