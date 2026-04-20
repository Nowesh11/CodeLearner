const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{ text: string }>;
    };
  }>;
}

export async function callGemini(prompt: string, apiKey: string): Promise<string> {
  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error?.error?.message || 'Gemini API error');
  }

  const data: GeminiResponse = await response.json();
  return data.candidates[0]?.content?.parts[0]?.text || '';
}

export async function generateQuestion(
  apiKey: string,
  language: string,
  topic: string,
  topicTitle: string,
  difficulty: string
): Promise<{ title: string; description: string; examples: string[]; hints: string[]; starterCode: string }> {
  const prompt = `You are a coding teacher. Generate a ${difficulty} difficulty coding question for a student learning ${language} programming.

Topic: ${topicTitle} (${topic})
Language: ${language}
Difficulty: ${difficulty}

Respond ONLY with valid JSON in this exact format (no markdown, no explanation):
{
  "title": "Question title here",
  "description": "Full problem description with clear requirements. Be specific and educational.",
  "examples": [
    "Example 1: Input: ... Output: ... Explanation: ...",
    "Example 2: Input: ... Output: ... Explanation: ..."
  ],
  "hints": [
    "Hint 1: Think about...",
    "Hint 2: Consider using..."
  ],
  "starterCode": "Complete starter code in ${language} with method signature and TODO comments"
}

Make it educational, progressively challenging for ${difficulty} level. Focus on the topic: ${topicTitle}.`;

  const text = await callGemini(prompt, apiKey);
  
  try {
    const cleaned = text.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return {
      title: `${topicTitle} Practice`,
      description: text.substring(0, 500),
      examples: ['See description above'],
      hints: ['Think step by step'],
      starterCode: `// Solve the problem below\n// Topic: ${topicTitle}\n`,
    };
  }
}

export async function reviewCode(
  apiKey: string,
  language: string,
  question: string,
  userCode: string,
  topic: string
): Promise<{ isCorrect: boolean; feedback: string; corrections: string; teaching: string; score: number }> {
  const prompt = `You are a strict but encouraging coding teacher reviewing a student's ${language} code.

QUESTION:
${question}

STUDENT'S CODE:
\`\`\`${language}
${userCode}
\`\`\`

TOPIC BEING TESTED: ${topic}

Review the code thoroughly. Check:
1. Correctness - Does it solve the problem?
2. Syntax errors - Any ${language} syntax issues?
3. Logic errors - Any bugs or edge cases missed?
4. Best practices - Is it following ${language} conventions?
5. Time/Space complexity - Is it efficient?

Respond ONLY with valid JSON (no markdown):
{
  "isCorrect": true or false,
  "score": number from 0-100,
  "feedback": "Encouraging, detailed feedback on what they did right and what to improve. Be specific.",
  "corrections": "If there are errors, show the corrected code here with explanations. If correct, write NONE.",
  "teaching": "Teach them something new related to this topic - a tip, pattern, or concept that will help them grow."
}`;

  const text = await callGemini(prompt, apiKey);
  
  try {
    const cleaned = text.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return {
      isCorrect: false,
      score: 50,
      feedback: text.substring(0, 400),
      corrections: 'Could not parse corrections.',
      teaching: 'Keep practicing!',
    };
  }
}

export async function generateSolution(
  apiKey: string,
  language: string,
  question: string,
  topic: string
): Promise<{ solution: string; explanation: string; complexity: string }> {
  const prompt = `You are a coding teacher. Provide a complete, well-commented solution for this ${language} problem.

QUESTION:
${question}

TOPIC: ${topic}
LANGUAGE: ${language}

Respond ONLY with valid JSON (no markdown):
{
  "solution": "Complete working ${language} code solution with detailed comments explaining each step",
  "explanation": "Step-by-step explanation of the approach and why this solution works",
  "complexity": "Time complexity: O(?), Space complexity: O(?) with explanation"
}`;

  const text = await callGemini(prompt, apiKey);
  
  try {
    const cleaned = text.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return {
      solution: `// Solution\n${text.substring(0, 500)}`,
      explanation: 'See the solution above.',
      complexity: 'Varies',
    };
  }
}

export async function explainConcept(
  apiKey: string,
  language: string,
  topic: string,
  topicTitle: string
): Promise<string> {
  const prompt = `You are a friendly coding teacher. Explain the concept of "${topicTitle}" in ${language} programming.

Format your response as clear, engaging text with:
1. What it is (simple definition)
2. Why it matters (real use cases)  
3. Key syntax/rules
4. A small code example
5. Common mistakes to avoid

Keep it concise but complete. Use simple language for a beginner/intermediate learner. Use markdown formatting.`;

  return callGemini(prompt, apiKey);
}
