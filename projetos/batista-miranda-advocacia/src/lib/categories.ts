export const categoryLabels: Record<string, string> = {
  "direito-bancario": "Direito Bancário",
  "direito-tributario": "Direito Tributário",
};

export function getCategoryLabel(category: string): string {
  return categoryLabels[category] ?? category;
}
