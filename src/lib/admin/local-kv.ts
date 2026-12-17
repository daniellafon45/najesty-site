import { mkdir, readFile, writeFile, rename, unlink } from "node:fs/promises";
import { createHash, randomUUID } from "node:crypto";
import { join } from "node:path";
export type LocalValue = { key: string; base64: string; metadata?: Record<string, unknown>; expires?: number };
export class FileKV {
  constructor(private namespace: string) {}
  private directory() { return join(process.env.DATA_DIR || "/app/data", this.namespace); }
  private filename(key: string) { return join(this.directory(), createHash("sha256").update(key).digest("hex") + ".json"); }
  private async record(key: string): Promise<LocalValue | null> {
    try { const row = JSON.parse(await readFile(this.filename(key), "utf8")) as LocalValue;
      if (row.key !== key || (row.expires && row.expires <= Date.now())) return null; return row;
    } catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return null; throw error; }
  }
  async get<T = string>(key: string, type: string = "text"): Promise<T | null> {
    const row = await this.record(key); if (!row) return null;
    const bytes = Buffer.from(row.base64, "base64");
    if (type === "arrayBuffer") return Uint8Array.from(bytes).buffer as T;
    if (type === "json") return JSON.parse(bytes.toString("utf8")) as T;
    return bytes.toString("utf8") as T;
  }
  async getWithMetadata<M = Record<string, unknown>>(key: string, type = "text") {
    const row = await this.record(key);
    return { value: await this.get<ArrayBuffer>(key, type), metadata: (row?.metadata || null) as M | null };
  }
  async put(key: string, value: string | ArrayBuffer | Uint8Array, options?: {metadata?: Record<string,unknown>; expirationTtl?: number}) {
    await mkdir(this.directory(), {recursive:true, mode:0o700});
    const bytes = typeof value === "string" ? Buffer.from(value) : Buffer.from(value as Uint8Array);
    const row: LocalValue = {key, base64:bytes.toString("base64"), metadata:options?.metadata};
    if(options?.expirationTtl) row.expires = Date.now() + options.expirationTtl * 1000;
    const target = this.filename(key), temporary = target + "." + randomUUID() + ".tmp";
    await writeFile(temporary, JSON.stringify(row), {mode:0o600}); await rename(temporary,target);
  }
  async delete(key: string) { try { await unlink(this.filename(key)); } catch(error) { if((error as NodeJS.ErrnoException).code!=="ENOENT") throw error; } }
}
