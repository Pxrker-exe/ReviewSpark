'use server';

/**
 * @fileOverview Summarizes negative feedback and suggests canned responses for business owners.
 *
 * - summarizeNegativeFeedbackAndSuggestResponse - A function that handles the summarization and response suggestion process.
 * - SummarizeNegativeFeedbackAndSuggestResponseInput - The input type for the summarizeNegativeFeedbackAndSuggestResponse function.
 * - SummarizeNegativeFeedbackAndSuggestResponseOutput - The return type for the summarizeNegativeFeedbackAndSuggestResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNegativeFeedbackAndSuggestResponseInputSchema = z.object({
  feedbackText: z
    .string()
    .describe('The negative feedback text provided by the customer.'),
});
export type SummarizeNegativeFeedbackAndSuggestResponseInput = z.infer<
  typeof SummarizeNegativeFeedbackAndSuggestResponseInputSchema
>;

const SummarizeNegativeFeedbackAndSuggestResponseOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the negative feedback sentiment.'),
  suggestedResponses: z
    .array(z.string())
    .describe('An array of suggested canned responses for the business owner.'),
});
export type SummarizeNegativeFeedbackAndSuggestResponseOutput = z.infer<
  typeof SummarizeNegativeFeedbackAndSuggestResponseOutputSchema
>;

export async function summarizeNegativeFeedbackAndSuggestResponse(
  input: SummarizeNegativeFeedbackAndSuggestResponseInput
): Promise<SummarizeNegativeFeedbackAndSuggestResponseOutput> {
  return summarizeNegativeFeedbackAndSuggestResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeNegativeFeedbackAndSuggestResponsePrompt',
  input: {schema: SummarizeNegativeFeedbackAndSuggestResponseInputSchema},
  output: {schema: SummarizeNegativeFeedbackAndSuggestResponseOutputSchema},
  prompt: `You are an AI assistant helping business owners respond to negative customer feedback.

  Summarize the sentiment of the following feedback and suggest 3 canned responses that the business owner can use to reply to the customer.

  Feedback: {{{feedbackText}}}

  Summary:
  Suggested Responses:`,
});

const summarizeNegativeFeedbackAndSuggestResponseFlow = ai.defineFlow(
  {
    name: 'summarizeNegativeFeedbackAndSuggestResponseFlow',
    inputSchema: SummarizeNegativeFeedbackAndSuggestResponseInputSchema,
    outputSchema: SummarizeNegativeFeedbackAndSuggestResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
