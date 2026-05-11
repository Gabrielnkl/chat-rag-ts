import { Body, Controller, Post } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async handleChat(@Body() body: any): Promise<any> {
    console.log('Raw request body:', JSON.stringify(body, null, 2));
    const sessionId = body?.sessionId || 'default-session';
    
    // Normalize: convert single 'message' string to 'messages' array
    const normalizedBody = {
      ...body,
      messages: body?.messages || (body?.message ? [{ role: 'user', content: body.message }] : [])
    };
    
    const response = await this.chatService.chat(normalizedBody, sessionId);
    return response;
  }
}
