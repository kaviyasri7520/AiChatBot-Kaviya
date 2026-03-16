import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('ask')
  async ask(@Body('question') question: string) {
    const answer = await this.aiService.askQuestion(question);

    return {
      question,
      answer,
    };
  }
}
