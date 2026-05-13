import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateWorkoutPlan = async (userGoal: string, fitnessLevel: string) => {
  const prompt = `Create a personalized weekly workout plan for a user with the goal: "${userGoal}" and fitness level: "${fitnessLevel}". Format the response in clear sections with daily exercises.`;
  
  const startTime = Date.now();
  const response = await openai.chat.completions.create({
    model: 'gpt-4o', // or 'gpt-3.5-turbo'
    messages: [{ role: 'system', content: 'You are a professional fitness coach.' }, { role: 'user', content: prompt }],
  });
  const latency = Date.now() - startTime;

  return {
    content: response.choices[0].message.content,
    tokens: response.usage?.total_tokens || 0,
    latency,
  };
};

export const generateMotivationalMessage = async (userName: string, inactivityDays: number) => {
  const prompt = `Generate a short, motivational follow-up message for ${userName} who has been inactive for ${inactivityDays} days. Make it encouraging but firm.`;
  
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'system', content: 'You are an encouraging AI fitness assistant.' }, { role: 'user', content: prompt }],
  });

  return response.choices[0].message.content;
};

export const chatWithAI = async (message: string, history: any[]) => {
  const messages: any[] = [
    { role: 'system', content: 'You are FitFlow AI, a production-grade fitness engagement assistant. Provide professional, data-driven advice.' },
    ...history,
    { role: 'user', content: message }
  ];

  const startTime = Date.now();
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages,
  });
  const latency = Date.now() - startTime;

  return {
    content: response.choices[0].message.content,
    tokens: response.usage?.total_tokens || 0,
    latency,
  };
};
