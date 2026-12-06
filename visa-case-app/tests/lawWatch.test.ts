import { describe, expect, it } from "vitest";
import saved from "../scripts/law-versions.json";
import { check, diffLaw, pickVersions } from "../scripts/law-watch.mjs";

const OLD = "356M50000010054_20261001_508M60000010047";
const NOW = "356M50000010054_20261116_508M60000010052";
const NEXT = "356M50000010054_20270401_507M60000010045";
const body = {
  revisions: [
    { law_revision_id: NEXT, current_revision_status: "UnEnforced" },
    { law_revision_id: NOW, current_revision_status: "CurrentEnforced" },
    { law_revision_id: OLD, current_revision_status: "PreviousEnforced" },
  ],
};
const law = { law_id: "356M50000010054", title: "施行規則", current: NOW, upcoming: [NEXT] };
const reply = (json: unknown, status = 200) => async () => new Response(JSON.stringify(json), { status });

describe("法令の版の確認", () => {
  it("現施行の版と未施行の版を取り出し、想定外の応答は失敗にする", () => {
    expect(pickVersions(body)).toEqual({ current: NOW, upcoming: [NEXT] });
    expect(() => pickVersions({ revisions: [] })).toThrow();
    expect(() => pickVersions({ revisions: [{ law_revision_id: "x", current_revision_status: "CurrentEnforced" }] })).toThrow();
  });

  it("版の交代、未施行の版の増減を知らせる", () => {
    expect(diffLaw(law, pickVersions(body))).toEqual([]);
    expect(diffLaw({ ...law, current: OLD, upcoming: [] }, pickVersions(body))).toHaveLength(2);
    expect(diffLaw(law, { current: null, upcoming: [] })).toHaveLength(2);
  });

  it("同じなら成功、違いや取得の失敗は失敗にする", async () => {
    expect((await check([law], reply(body))).ok).toBe(true);
    expect((await check([{ ...law, current: OLD }], reply(body))).ok).toBe(false);
    const failed = await check([law], reply({}, 503));
    expect(failed.ok).toBe(false);
    expect(failed.report).toContain("HTTP 503");
  });

  it("控えの版の ID は、法令IDと対応している", () => {
    for (const l of saved) for (const id of [l.current, ...l.upcoming]) expect(id.startsWith(`${l.law_id}_`)).toBe(true);
  });
});
