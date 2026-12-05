import { beforeEach, describe, expect, it, vi } from "vitest";

const signInWithPassword = vi.hoisted(() => vi.fn());
vi.mock("../lib/supabase", () => ({
  supabase: { auth: { signInWithPassword } },
  isSupabaseEnabled: true,
  usesSupabase: () => false,
}));

import { signIn } from "../lib/auth";
import { isDemo, setDemo } from "../lib/demo";

function memoryStorage(): Storage {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  } as Storage;
}

describe("デモ中のタブからのログイン", () => {
  beforeEach(() => {
    vi.stubGlobal("sessionStorage", memoryStorage());
    vi.stubGlobal("localStorage", memoryStorage());
    setDemo(true);
  });

  it("成功したらデモを終える", async () => {
    signInWithPassword.mockResolvedValue({ error: null });
    expect(await signIn("a@example.com", "dummy")).toBeNull();
    expect(isDemo()).toBe(false);
  });

  it("失敗したときはデモのまま", async () => {
    signInWithPassword.mockResolvedValue({ error: { status: 400 } });
    expect(await signIn("a@example.com", "dummy")).not.toBeNull();
    expect(isDemo()).toBe(true);
  });
});
