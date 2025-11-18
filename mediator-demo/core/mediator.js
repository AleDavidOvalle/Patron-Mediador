// Mediator simple basado en eventos con registro de handlers por tópico
export class Mediator {
  constructor() {
    this.handlers = new Map(); // topic -> Set<fn>
    this.log = [];             // para que lo muestres en vivo
  }

  on(topic, fn) {
    if (!this.handlers.has(topic)) this.handlers.set(topic, new Set());
    this.handlers.get(topic).add(fn);
    return () => this.off(topic, fn);
  }

  off(topic, fn) {
    if (this.handlers.has(topic)) {
      this.handlers.get(topic).delete(fn);
    }
  }

  async emit(topic, payload) {
    this._pushLog(`→ ${topic}`, payload);
    const set = this.handlers.get(topic);
    if (!set || set.size === 0) return;

    // Ejecuta en secuencia para que se vea el flujo claro en la demo
    for (const fn of set) {
      await fn(payload, this);
    }
  }

  _pushLog(event, payload) {
    const line = { ts: new Date().toISOString(), event, payload };
    this.log.push(line);
    // Mantén el log corto para la demo
    if (this.log.length > 200) this.log.shift();
    console.log(`[${line.ts}] ${event}`, payload ?? '');
  }

  getLog() { return this.log; }
}
