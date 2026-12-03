interface SearchableTool {
  name: string;
  description: string;
  category: string;
}

function normalize(text: string): string {
  return text.toLowerCase()
    .replace(/(\p{N})(\p{L})/gu, "$1 $2")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function searchTools<T extends SearchableTool>(tools: T[], query: string): T[] {
  const search = normalize(query);
  if (!search) return query.trim() ? [] : tools;

  const words = search.split(" ");
  return tools
    .map((tool) => {
      const name = normalize(tool.name);
      const text = normalize(`${tool.name} ${tool.description} ${tool.category}`);
      return {
        tool,
        score: name === search ? 4
          : name.startsWith(search) ? 3
          : words.every((word) => name.includes(word)) ? 2
          : words.every((word) => text.includes(word)) ? 1
          : 0,
      };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ tool }) => tool);
}
