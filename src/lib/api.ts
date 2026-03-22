import OpenAI from 'openai';
const client = new OpenAI({ apiKey: process.env.DEEPSEEK_API_KEY || '', baseURL: 'https://api.deepseek.com/v1' });

export async function generateRaciMatrix(params: {
  projectPhases: string; teamMembers: string; roles: string; decisionTypes: string;
}) {
  const prompt = `You are an expert project management consultant. Generate a formatted RACI matrix.

**Project Phases/Deliverables:** ${params.projectPhases}
**Team Members:** ${params.teamMembers}
**Roles:** ${params.roles}
**Decision Types:** ${params.decisionTypes}

RACI Legend:
- R = Responsible (does the work)
- A = Accountable (final decision maker)
- C = Consulted (provides input)
- I = Informed (kept updated)

Generate:
1. A well-formatted RACI matrix table with all tasks/deliverables as rows and team members as columns
2. Role-based guidance for scaling across larger teams
3. Decision-making framework
4. Escalation path suggestions

Format as a markdown table. Use color/text formatting to distinguish R/A/C/I.`;
  const response = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [{ role: 'system', content: 'You are an expert project management consultant specializing in accountability frameworks.' }, { role: 'user', content: prompt }],
    temperature: 0.5, max_tokens: 2500,
  });
  return response.choices[0].message.content || 'No response generated.';
}
