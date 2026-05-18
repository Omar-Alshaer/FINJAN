const DEFAULT_TIMEOUT = 3500;

export async function withFirebaseTimeout<T>(operation: Promise<T>, label: string, timeout = DEFAULT_TIMEOUT): Promise<T> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const timer = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error(`${label} timed out after ${timeout}ms`)), timeout);
  });

  try {
    return await Promise.race([operation, timer]);
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

export function queueFirebaseWrite(operation: Promise<unknown>, label: string) {
  operation.catch((error) => {
    console.warn(`${label} did not finish immediately. It may retry when Firestore is reachable.`, error);
  });
}
