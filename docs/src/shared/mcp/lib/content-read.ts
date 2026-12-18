import fs from 'node:fs';
import path from 'node:path';

export class McpContentReadUtility {
  static list(contentDir: string): string[] {
    if (!fs.existsSync(contentDir)) {
      return [];
    }

    return fs
      .readdirSync(contentDir)
      .filter((name) => name.endsWith('.md'))
      .map((name) => name.slice(0, -3))
      .sort();
  }

  static index(contentDir: string, topic: string): string | null {
    const file = path.join(contentDir, `${topic}.md`);

    if (!fs.existsSync(file)) {
      return null;
    }

    return fs.readFileSync(file, 'utf8');
  }
}
