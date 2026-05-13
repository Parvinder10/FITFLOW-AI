import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import * as aiService from '../services/aiService';
import { AIResponse, EngagementLog } from '../models';

export const handleChat = async (req: AuthRequest, res: Response) => {
  try {
    const { message, history } = req.body;
    const userId = req.userId!;

    const result = await aiService.chatWithAI(message, history || []);

    // Log AI activity
    await AIResponse.create({
      userId,
      prompt: message,
      response: result.content!,
      latency: result.latency,
      tokens: result.tokens,
      status: 'success',
    });

    await EngagementLog.create({
      userId,
      action: 'ai_chat',
      outcome: 'success',
    });

    res.status(200).json({ content: result.content });
  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({ message: 'AI failed to respond' });
  }
};

export const getWorkoutSuggestions = async (req: AuthRequest, res: Response) => {
  try {
    const { goal, level } = req.body;
    const userId = req.userId!;

    const result = await aiService.generateWorkoutPlan(goal, level);

    await AIResponse.create({
      userId,
      prompt: `Workout Plan for ${goal} at ${level} level`,
      response: result.content!,
      latency: result.latency,
      tokens: result.tokens,
      status: 'success',
    });

    res.status(200).json({ content: result.content });
  } catch (error) {
    console.error('Workout Plan Error:', error);
    res.status(500).json({ message: 'Failed to generate workout plan' });
  }
};
