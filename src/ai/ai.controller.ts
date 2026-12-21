import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AiService } from './ai.service';
import { DraftProductDto } from './dto/draft-product.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @UseGuards(JwtAuthGuard)
  @Post('draft-product')
  draftProduct(@Body() dto: DraftProductDto) {
    return this.aiService.generateProductDraft(dto.prompt);
  }
}