// Structural constraints for the default CLI settings. See FORMAT.md for
// cross-question and normalized checks that still need the validator.
const text = { type: 'string', pattern: '\\S' };

export const bankSchema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  title: 'TechPSC MCQ question bank',
  type: 'object',
  required: ['questions'],
  properties: {
    questions: {
      type: 'array',
      minItems: 1,
      items: {
        type: 'object',
        required: ['options', 'answer'],
        anyOf: [{ required: ['question'] }, { required: ['q'] }],
        properties: {
          id: text,
          question: text,
          q: text,
          options: {
            type: 'array',
            minItems: 4,
            maxItems: 4,
            uniqueItems: true,
            items: text,
          },
          answer: { type: 'integer', minimum: 0, maximum: 3 },
        },
      },
    },
  },
};
