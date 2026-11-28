import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';

const projectRoot = path.resolve(__dirname, '..');

/** Absolute path of a project file, e.g. fromProjectRoot("data/files/sample.txt"). */
export function fromProjectRoot(relativePath: string): string {
  return path.resolve(projectRoot, relativePath);
}

/** Reads a JSON file. The path is relative to the project root, e.g. "data/login.json". */
export function readJson<T>(relativePath: string): T {
  const content = fs.readFileSync(path.resolve(projectRoot, relativePath), 'utf-8');
  return JSON.parse(content) as T;
}

/** Reads a CSV file with a header row into objects keyed by column name. */
export function readCsv<T>(relativePath: string): T[] {
  const content = fs.readFileSync(path.resolve(projectRoot, relativePath), 'utf-8');
  return parse(content, { columns: true, skip_empty_lines: true, trim: true }) as T[];
}
