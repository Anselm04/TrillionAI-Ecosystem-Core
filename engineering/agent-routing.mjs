// Pure routing policy. No provider invocation, credentials or spending.
export function selectAgent(task, agents, remainingMicros) {
  if (!Number.isSafeInteger(remainingMicros) || remainingMicros < 0 ||
      !task || !Array.isArray(task.capabilities) || typeof task.tenant !== 'string' ||
      !task.tenant || !Array.isArray(task.approvedProviders)) throw new Error('Invalid routing policy');
  return agents.filter(a => a.tenant === task.tenant && a.available === true &&
    task.approvedProviders.includes(a.provider) &&
    Array.isArray(a.capabilities) && task.capabilities.every(c => a.capabilities.includes(c)) &&
    Number.isSafeInteger(a.reservationMicros) && a.reservationMicros >= 0 &&
    a.reservationMicros <= remainingMicros &&
    (!task.checkpoint || a.checkpointFormats?.includes(task.checkpoint.format)))
    .sort((a,b) => a.reservationMicros-b.reservationMicros || a.provider.localeCompare(b.provider))[0] ?? null;
}
