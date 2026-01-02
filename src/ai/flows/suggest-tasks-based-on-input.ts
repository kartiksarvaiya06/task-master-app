'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting tasks based on user input and time of day.
 *
 * - suggestTasksBasedOnInput - A function that suggests tasks based on user input and time of day.
 * - SuggestTasksBasedOnInputInput - The input type for the suggestTasksBasedOnInput function.
 * - SuggestTasksBasedOnInputOutput - The return type for the suggestTasksBasedOnInput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTasksBasedOnInputInputSchema = z.object({
  userInput: z.string().describe('The user input to base the task suggestions on.'),
  timeOfDay: z.string().describe('The current time of day (e.g., morning, afternoon, evening, night).'),
});
export type SuggestTasksBasedOnInputInput = z.infer<typeof SuggestTasksBasedOnInputInputSchema>;

const SuggestTasksBasedOnInputOutputSchema = z.object({
  suggestedTasks: z.array(z.string()).describe('An array of suggested tasks based on the user input and time of day.'),
});
export type SuggestTasksBasedOnInputOutput = z.infer<typeof SuggestTasksBasedOnInputOutputSchema>;

export async function suggestTasksBasedOnInput(input: SuggestTasksBasedOnInputInput): Promise<SuggestTasksBasedOnInputOutput> {
  return suggestTasksBasedOnInputFlow(input);
}

const suggestTasksBasedOnInputPrompt = ai.definePrompt({
  name: 'suggestTasksBasedOnInputPrompt',
  input: {schema: SuggestTasksBasedOnInputInputSchema},
  output: {schema: SuggestTasksBasedOnInputOutputSchema},
  prompt: `You are a helpful task suggestion assistant. Based on the user's input and the time of day, suggest a few relevant tasks for their to-do list. Time of Day: {{{timeOfDay}}}. User Input: {{{userInput}}}. Return only suggested tasks, nothing else.`,
});

const suggestTasksBasedOnInputFlow = ai.defineFlow(
  {
    name: 'suggestTasksBasedOnInputFlow',
    inputSchema: SuggestTasksBasedOnInputInputSchema,
    outputSchema: SuggestTasksBasedOnInputOutputSchema,
  },
  async input => {
    const {output} = await suggestTasksBasedOnInputPrompt(input);
    return output!;
  }
);
