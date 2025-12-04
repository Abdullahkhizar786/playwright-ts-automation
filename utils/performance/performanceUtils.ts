export async function measureExecutionTime(callback: () => Promise<void>) {
  const start = Date.now();
  await callback();
  const end = Date.now();
  return end - start;
}
