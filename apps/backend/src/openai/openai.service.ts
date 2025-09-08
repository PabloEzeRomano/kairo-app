import { Injectable, BadRequestException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import OpenAI from "openai";

@Injectable()
export class OpenaiService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>("OPENROUTER_API_KEY"),
      baseURL: this.configService.get<string>("OPENROUTER_BASE_URL"),
    });
  }

  async generateTaskSuggestions(
    userInput: string,
    isPremium: boolean = false,
  ): Promise<string[]> {
    try {
      const maxSuggestions = isPremium ? 10 : 5;

      const completion = await this.openai.chat.completions.create({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a productivity assistant. Generate ${maxSuggestions} specific, actionable task suggestions based on the user's input. Each suggestion should be concise and actionable. Return only the task suggestions, one per line, without numbering or bullet points.`,
          },
          {
            role: "user",
            content: userInput,
          },
        ],
        max_tokens: 500,
        temperature: 0.7,
      });

      const suggestions =
        completion.choices[0]?.message?.content
          ?.split("\n")
          .filter((line) => line.trim().length > 0)
          .slice(0, maxSuggestions) || [];

      return suggestions;
    } catch (error) {
      throw new BadRequestException("Failed to generate task suggestions");
    }
  }

  async analyzeTask(taskDescription: string): Promise<{
    priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
    estimatedTime: string;
    suggestions: string[];
  }> {
    try {
      const completion = await this.openai.chat.completions.create({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `Analyze the given task and provide:
1. Priority level (LOW, MEDIUM, HIGH, URGENT)
2. Estimated time to complete
3. 3 actionable suggestions for better execution

Respond in JSON format:
{
  "priority": "MEDIUM",
  "estimatedTime": "2 hours",
  "suggestions": ["suggestion1", "suggestion2", "suggestion3"]
}`,
          },
          {
            role: "user",
            content: taskDescription,
          },
        ],
        max_tokens: 300,
        temperature: 0.3,
      });

      const response = completion.choices[0]?.message?.content;
      if (!response) {
        throw new Error("No response from AI");
      }

      return JSON.parse(response);
    } catch (error) {
      throw new BadRequestException("Failed to analyze task");
    }
  }
}
