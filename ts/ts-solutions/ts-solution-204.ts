// Problem 204: Async Retry Utility

export async function retry<T>(
  task: (attempt: number) => Promise<T>,
  maxAttempts = 3,
  delayMs = 0,
): Promise<T> {
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1) {
    throw new RangeError(
      "maxAttempts must be a positive integer.",
    );
  }

  if (!Number.isFinite(delayMs) || delayMs < 0) {
    throw new RangeError(
      "delayMs must be a non-negative number.",
    );
  }

  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await task(attempt);
    } catch (error: unknown) {
      lastError = error;

      if (attempt < maxAttempts && delayMs > 0) {
        await new Promise<void>((resolve) => {
          setTimeout(resolve, delayMs);
        });
      }
    }
  }

  throw lastError;
}