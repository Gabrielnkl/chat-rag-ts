import { z } from 'zod';

export const ChatMessageDto = z.object({
  role: z.enum([
    'user',
    'assistant',
    'system',
  ]),

  content: z.string(),
});
export type ChatMessageDto = z.infer<typeof ChatMessageDto>;

export const ChatRequestDto = z.object({
  sessionId: z.string(),

  messages: z.array(ChatMessageDto),
});

export type ChatRequestDto = z.infer<typeof ChatRequestDto>;

export const ChatResponseDto = z.object({
  content: z.string().describe(
    "The assistant's response"
  ),
});

export type ChatResponseDto =
  z.infer<typeof ChatResponseDto>;