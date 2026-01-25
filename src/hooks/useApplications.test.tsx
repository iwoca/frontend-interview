import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { useApplications } from "./useApplications";

describe("useApplications", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should initialize with correct default values", async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    const { result } = renderHook(() => useApplications());

    expect(result.current.applications).toEqual([]);
    expect(result.current.initialLoading).toBe(true);
    expect(result.current.hasMore).toBe(true);
    expect(result.current.error).toBe(null);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });

  it("should fetch applications on mount", async () => {
    const mockData = [
      { id: 1, company: "Test Co", first_name: "John", last_name: "Doe" },
      { id: 2, company: "Test Inc", first_name: "Jane", last_name: "Smith" },
      { id: 3, company: "Test LLC", first_name: "Bob", last_name: "Johnson" },
      { id: 4, company: "Test Corp", first_name: "Alice", last_name: "Williams" },
      { id: 5, company: "Test Ltd", first_name: "Charlie", last_name: "Brown" },
    ];

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const { result } = renderHook(() => useApplications());

    await waitFor(() => {
      expect(result.current.initialLoading).toBe(false);
    });

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:3001/api/applications?_page=1&_limit=5"
    );
    expect(result.current.applications).toEqual(mockData);
    expect(result.current.hasMore).toBe(true);
  });

  it("should set hasMore to false when less than 5 items are returned", async () => {
    const mockData = [
      { id: 1, company: "Test Co", first_name: "John", last_name: "Doe" },
    ];

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const { result } = renderHook(() => useApplications());

    await waitFor(() => {
      expect(result.current.initialLoading).toBe(false);
    });

    expect(result.current.hasMore).toBe(false);
  });

  it("should handle load more correctly", async () => {
    const firstPageData = [
      { id: 1, company: "Test Co 1" },
      { id: 2, company: "Test Co 2" },
      { id: 3, company: "Test Co 3" },
      { id: 4, company: "Test Co 4" },
      { id: 5, company: "Test Co 5" },
    ];

    const secondPageData = [
      { id: 6, company: "Test Co 6" },
      { id: 7, company: "Test Co 7" },
    ];

    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => firstPageData,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => secondPageData,
      });

    const { result } = renderHook(() => useApplications());

    await waitFor(() => {
      expect(result.current.initialLoading).toBe(false);
    });

    expect(result.current.applications).toHaveLength(5);

    result.current.handleLoadMore();

    await waitFor(() => {
      expect(result.current.applications).toHaveLength(7);
    });

    expect(result.current.applications).toEqual([
      ...firstPageData,
      ...secondPageData,
    ]);
    expect(result.current.hasMore).toBe(false);
  });

  it("should handle fetch errors", async () => {
    const errorMessage = "Failed to fetch applications: 500 Internal Server Error";

    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
    });

    const { result } = renderHook(() => useApplications());

    await waitFor(() => {
      expect(result.current.error).toBe(errorMessage);
    });

    expect(result.current.initialLoading).toBe(false);
    expect(result.current.loading).toBe(false);
  });

  it("should handle network errors", async () => {
    (global.fetch as any).mockRejectedValueOnce(new Error("Network error"));

    const { result } = renderHook(() => useApplications());

    await waitFor(() => {
      expect(result.current.error).toBe("Network error");
    });

    expect(result.current.initialLoading).toBe(false);
  });

  it("should retry fetching on retry", async () => {
    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: "Internal Server Error",
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 1, company: "Test Co" }],
      });

    const { result } = renderHook(() => useApplications());

    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
    });

    result.current.retry();

    await waitFor(() => {
      expect(result.current.error).toBe(null);
    });

    await waitFor(() => {
      expect(result.current.applications).toHaveLength(1);
    });

    expect(result.current.initialLoading).toBe(false);
  });

  it("should clear error when retrying", async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: "Not Found",
    });

    const { result } = renderHook(() => useApplications());

    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
    });

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    result.current.retry();

    await waitFor(() => {
      expect(result.current.error).toBe(null);
    });
  });
});
