const FIELDS = ['food', 'travel', 'science', 'psychology', 'art', 'education', 'history', 'environment', 'health', 'music', 'architecture', 'sports', 'finance', 'language', 'gardening', 'transportation'];
const FORMATS = ['board game', 'mobile app', 'community event', 'physical product', 'public service', 'ritual', 'workshop', 'subscription box', 'marketplace', 'challenge', 'tool kit', 'experiment'];
const AUDIENCES = ['children', 'retirees', 'remote workers', 'small shop owners', 'commuters', 'new parents', 'students', 'neighbors', 'travelers', 'hobbyists', 'night-shift workers', 'strangers'];
const PROBLEMS = ['loneliness', 'wasted food', 'procrastination', 'information overload', 'noise', 'boredom', 'unused spaces', 'forgotten skills', 'decision fatigue', 'lost belongings', 'burnout', 'waiting in lines'];
const TWISTS = ['must work without electricity', 'must happen once a year', 'must be anonymous', 'must involve animals', 'must work in a single minute', 'must cost almost nothing', 'must involve strangers', 'must be playful', 'must work in reverse', 'must be seasonal'];

const pick = (items: string[]) => items[Math.floor(Math.random() * items.length)];

export const createIdeaPrompt = () => `Invent ONE specific, surprising idea using these ingredients.

Field: ${pick(FIELDS)}
Format: ${pick(FORMATS)}
Who it helps: ${pick(AUDIENCES)}
Starting problem: ${pick(PROBLEMS)}
Twist: ${pick(TWISTS)}

Rules:
- Solve the starting problem with a concrete mechanism: what someone actually does, builds or uses.
- Let the ingredients shape the idea, but don't just repeat their words.
- Use plain language. The title is 2-5 words and names the thing itself.
- The description is 2-3 sentences: what it is, how it works, why it is interesting.

Return only JSON: {"title": "...", "description": "..."}
`;
