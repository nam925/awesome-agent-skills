// WaitlistStore: the storage behind POST /api/waitlist.
// Which real store to use is an open decision (SPEC section 10). This file ships
// an in-memory store (local dev, tests) and an Upstash Redis REST store that
// switches on automatically when UPSTASH_REDIS_REST_URL and _TOKEN are set
// (Vercel KV exposes the same variables).

import type { Tool } from '../../src/ui/waitlist/validate';

export interface WaitlistEntry {
  email: string;
  tools: Tool[];
  createdAt: string;
}

export interface WaitlistStore {
  /** Returns false when the email is already on the list. */
  add(entry: WaitlistEntry): Promise<boolean>;
  count(): Promise<number>;
}

export class MemoryStore implements WaitlistStore {
  private entries = new Map<string, WaitlistEntry>();
  async add(entry: WaitlistEntry) {
    if (this.entries.has(entry.email)) return false;
    this.entries.set(entry.email, entry);
    return true;
  }
  async count() {
    return this.entries.size;
  }
  all() {
    return [...this.entries.values()];
  }
  clear() {
    this.entries.clear();
  }
}

export class UpstashStore implements WaitlistStore {
  constructor(
    private url: string,
    private token: string,
  ) {}

  private async cmd<T>(...args: (string | number)[]): Promise<T> {
    const res = await fetch(this.url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${this.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
    if (!res.ok) throw new Error(`store error ${res.status}`);
    const data = (await res.json()) as { result: T };
    return data.result;
  }

  async add(entry: WaitlistEntry) {
    const added = await this.cmd<number>('HSETNX', 'waitlist', entry.email, JSON.stringify(entry));
    return added === 1;
  }

  async count() {
    return this.cmd<number>('HLEN', 'waitlist');
  }
}

let shared: WaitlistStore | undefined;

export function getStore(): WaitlistStore {
  if (shared) return shared;
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  shared = url && token ? new UpstashStore(url, token) : new MemoryStore();
  return shared;
}

export function setStore(store: WaitlistStore) {
  shared = store;
}
