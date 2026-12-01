// Problem 201: Safe JSON Parsing

export type JsonParseResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export function safeJsonParse<T>(
  input: string,
  validator: (value: unknown) => value is T,
): JsonParseResult<T> {
  try {
    const parsed: unknown = JSON.parse(input);

    if (!validator(parsed)) {
      return {
        success: false,
        error: "Parsed JSON does not match the expected type.",
      };
    }

    return {
      success: true,
      data: parsed,
    };
  } catch {
    return {
      success: false,
      error: "Invalid JSON input.",
    };
  }
}