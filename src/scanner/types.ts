/** Shape of data/deprecations.json. See data/deprecations.schema.json and tests/schema.test.ts. */
export type EntryKind = "model" | "endpoint" | "feature";
export type PatternType = "literal" | "regex";

export interface DeprecationEntry {
  /** Unique, stable id: `<provider>:<item>`. */
  id: string;
  provider: string;
  /** Human-readable name of the model, endpoint or feature. */
  item: string;
  kind: EntryKind;
  /** How `pattern` is matched. Defaults to "literal". */
  pattern_type?: PatternType;
  /**
   * literal: an exact, case-sensitive id, matched only as a whole token (so `gpt-5` does not match `gpt-5-mini` or `gpt-5.1`).
   * regex: a JavaScript regular expression source (no flags; matched case-sensitively, globally).
   */
  pattern: string;
  /** ISO date (YYYY-MM-DD) the provider gives for shutdown / retirement. */
  retire_date: string;
  replacement: string;
  /** Official provider page the entry was taken from. */
  source_url: string;
  /** ISO date the source page was last read. */
  last_checked: string;
  notes?: string;
}

export interface DeprecationData {
  $schema?: string;
  schema_version: number;
  data_version: string;
  data_date: string;
  sources?: Record<string, string>;
  entries: DeprecationEntry[];
}

export type Status = "retired" | "retiring";

export interface Finding {
  entry: DeprecationEntry;
  status: Status;
  /** Whole days from `today` to the retire date (negative once retired). */
  days_until: number;
  match: string;
  /** 0-based offset into the scanned text. */
  index: number;
  /** 1-based line and column. */
  line: number;
  column: number;
  /** The full source line containing the match (trimmed to 200 chars). */
  excerpt: string;
  /** Optional label for where the text came from (file path etc.). */
  file?: string;
}
