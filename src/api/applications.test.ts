import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchApplications } from "./applications";

describe("fetchApplications", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("sets hasNext=true when Link header includes rel=next, and calls correct URL", async () => {
    const mockFetch = vi.spyOn(globalThis, "fetch" as any).mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1 }],
      headers: {
        get: (name: string) =>
          name.toLowerCase() === "link"
            ? '<http://localhost:3001/api/applications?_page=2&_limit=5>; rel="next"'
            : null,
      },
    } as any);

    const result = await fetchApplications(1);

    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:3001/api/applications?_page=1&_limit=5"
    );
    expect(result.hasNext).toBe(true);
  });
});
