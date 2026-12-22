import menu from './aiData/sampleData.json';
import answers from './aiData/sampleProductData.json';

export const FALLBACK = 'Sorry, I did not understand your query!';
export const PRODUCTS = menu.map((item) => item.question);
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

export function reply(text, product) {
  const found = menu.find((item) => norm(item.question) === norm(text));
  if (found) return { product: found.question, replies: [found.response] };
  const m = text.match(/^\s*(\d+)\s*(?:-|to)\s*(\d+)\s*$/i);
  const answer = m && product && answers.find((a) => a.question === `${product} ${+m[1]} - ${+m[2]}`);
  if (answer) return { product: null, replies: answer.response };
  return { product, replies: [FALLBACK] };
}
