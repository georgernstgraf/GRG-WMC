/**
 * MUSTERLÖSUNG — nur für den Trainer, nicht für die Schülerin freigeben,
 * solange sie übt. Macht alle Tests in `arrays_test.ts` grün.
 */

export interface Product {
  name: string;
  price: number;
}

export function sum(numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

export function evens(numbers: number[]): number[] {
  return numbers.filter((n) => n % 2 === 0);
}

export function toUpperAll(words: string[]): string[] {
  return words.map((w) => w.toUpperCase());
}

export function longestWord(words: string[]): string {
  return words.reduce(
    (longest, word) => (word.length > longest.length ? word : longest),
    "",
  );
}

export function average(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  return sum(numbers) / numbers.length;
}

export function unique(words: string[]): string[] {
  return [...new Set(words)];
}

export function countWords(words: string[]): Record<string, number> {
  return words.reduce<Record<string, number>>((counts, word) => {
    counts[word] = (counts[word] ?? 0) + 1;
    return counts;
  }, {});
}

export function sortProductsByPrice(
  products: Product[],
  order: "asc" | "desc",
): Product[] {
  return [...products].sort((a, b) =>
    order === "asc" ? a.price - b.price : b.price - a.price
  );
}

export function flatten(nested: number[][]): number[] {
  return nested.flat();
}

export function chunk(numbers: number[], size: number): number[][] {
  if (size < 1) throw new Error("size muss mindestens 1 sein.");
  const blocks: number[][] = [];
  for (let i = 0; i < numbers.length; i += size) {
    blocks.push(numbers.slice(i, i + size));
  }
  return blocks;
}

export function reverseWords(sentence: string): string {
  return sentence.split(" ").reverse().join(" ");
}
