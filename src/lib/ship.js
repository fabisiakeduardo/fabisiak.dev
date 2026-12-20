// Tiny event bus between the terminal and the planet scene. The terminal emits,
// the scene listens and keeps a running count of absorbed impacts.
const listeners = new Set();

export const ship = {
  impacts: 0,
  emit(type) {
    for (const listener of listeners) listener(type);
  },
  on(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
