import manuscript from '../manuscript/first-draft.md?raw';
import { readSpreads } from './manuscript.js';

export const title = 'Ship It Before Dinner!';
export const pages = readSpreads(manuscript);

export const characters = [
  { name: 'June', description: 'An inventor with one more idea.', scene: 'june' },
  { name: 'The lemonade bot', description: 'A box, a skate, and a job to do.', scene: 'lemonade-bot' },
  { name: 'Max', description: 'June’s little brother and first customer.', scene: 'max' },
  { name: 'Mom', description: 'She knows when it’s time for dinner.', scene: 'mom' },
];
