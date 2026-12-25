declare module "papaparse" {
  export interface ParseResult<T> {
    data: T[];
    errors: Array<{
      type: string;
      code: string;
      message: string;
      row?: number;
    }>;
    meta: {
      delimiter: string;
      linebreak: string;
      aborted: boolean;
      truncated: boolean;
      fields?: string[];
    };
  }

  export interface ParseConfig<T> {
    header?: boolean;
    skipEmptyLines?: boolean | "greedy";
    dynamicTyping?: boolean;
    complete?: (results: ParseResult<T>) => void;
    error?: (error: Error) => void;
  }

  export interface UnparseConfig {
    quotes?: boolean;
    header?: boolean;
  }

  export function parse<T = Record<string, string>>(
    input: string | File,
    config?: ParseConfig<T>
  ): ParseResult<T>;

  export function unparse<T = Record<string, unknown>>(
    data: T[] | { fields: string[]; data: unknown[][] },
    config?: UnparseConfig
  ): string;

  const Papa: {
    parse: typeof parse;
    unparse: typeof unparse;
  };

  export default Papa;
}

