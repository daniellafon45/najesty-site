import { DurableObject } from 'cloudflare:workers';

type RecordWithExpiry = { value: string; expiresAt: number };
const key = 'record';

export class NajestyAdminState extends DurableObject {
  async read(): Promise<string | null> {
    const record = await this.ctx.storage.get<RecordWithExpiry>(key);
    return record && record.expiresAt > Date.now() ? record.value : null;
  }

  async write(value: string, ttl: number): Promise<void> {
    const expiresAt = Date.now() + ttl * 1000;
    await this.ctx.storage.put(key, { value, expiresAt });
    await this.ctx.storage.setAlarm(expiresAt);
  }

  async remove(): Promise<void> {
    await this.ctx.storage.delete(key);
    await this.ctx.storage.deleteAlarm();
  }

  async increment(ttl: number): Promise<void> {
    await this.ctx.storage.transaction(async (storage) => {
      const record = await storage.get<RecordWithExpiry>(key);
      const value = record && record.expiresAt > Date.now() ? Number(record.value) : 0;
      const expiresAt = Date.now() + ttl * 1000;
      await storage.put(key, { value: String(value + 1), expiresAt });
      await storage.setAlarm(expiresAt);
    });
  }

  async alarm(): Promise<void> {
    const record = await this.ctx.storage.get<RecordWithExpiry>(key);
    if (record && record.expiresAt <= Date.now()) await this.ctx.storage.delete(key);
    else if (record) await this.ctx.storage.setAlarm(record.expiresAt);
  }
}
