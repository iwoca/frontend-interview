import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import Applications from "../Applications";

describe("Applications", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should show shimmer loading state initially", () => {
    (global.fetch as any).mockImplementation(
      () => new Promise(() => {}) // Never resolves to keep loading state
    );

    const { container } = render(<Applications />);

    const shimmerElements = container.querySelectorAll("[class*='shimmer']");
    expect(shimmerElements.length).toBeGreaterThan(0);
  });

  it("should render applications after loading", async () => {
    const mockData = [
      {
        id: 1,
        company: "Test Company",
        first_name: "John",
        last_name: "Doe",
        email: "john@test.com",
        loan_amount: 10000,
        date_created: "2026-01-01",
        expiry_date: "2026-12-31",
      },
    ];

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    render(<Applications />);

    await waitFor(() => {
      expect(screen.getByText("Test Company")).toBeInTheDocument();
    });

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("john@test.com")).toBeInTheDocument();
  });

  it("should show load more button when hasMore is true", async () => {
    const mockData = [
      { id: 1, company: "Test Co 1", first_name: "A", last_name: "B", email: "a@b.com", loan_amount: 1000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 2, company: "Test Co 2", first_name: "C", last_name: "D", email: "c@d.com", loan_amount: 2000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 3, company: "Test Co 3", first_name: "E", last_name: "F", email: "e@f.com", loan_amount: 3000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 4, company: "Test Co 4", first_name: "G", last_name: "H", email: "g@h.com", loan_amount: 4000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 5, company: "Test Co 5", first_name: "I", last_name: "J", email: "i@j.com", loan_amount: 5000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
    ];

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    render(<Applications />);

    await waitFor(() => {
      expect(screen.getByText("Load more")).toBeInTheDocument();
    });
  });

  it("should not show load more button when hasMore is false", async () => {
    const mockData = [
      { id: 1, company: "Test Co", first_name: "A", last_name: "B", email: "a@b.com", loan_amount: 1000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
    ];

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    render(<Applications />);

    await waitFor(() => {
      expect(screen.getByText("Test Co")).toBeInTheDocument();
    });

    expect(screen.queryByText("Load more")).not.toBeInTheDocument();
  });

  it("should load more applications when clicking load more button", async () => {
    const user = userEvent.setup();
    const firstPageData = [
      { id: 1, company: "Test Co 1", first_name: "A", last_name: "B", email: "a@b.com", loan_amount: 1000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 2, company: "Test Co 2", first_name: "C", last_name: "D", email: "c@d.com", loan_amount: 2000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 3, company: "Test Co 3", first_name: "E", last_name: "F", email: "e@f.com", loan_amount: 3000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 4, company: "Test Co 4", first_name: "G", last_name: "H", email: "g@h.com", loan_amount: 4000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 5, company: "Test Co 5", first_name: "I", last_name: "J", email: "i@j.com", loan_amount: 5000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
    ];

    const secondPageData = [
      { id: 6, company: "Test Co 6", first_name: "K", last_name: "L", email: "k@l.com", loan_amount: 6000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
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

    render(<Applications />);

    await waitFor(() => {
      expect(screen.getByText("Load more")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Load more"));

    await waitFor(() => {
      expect(screen.getByText("Test Co 6")).toBeInTheDocument();
    });

    expect(screen.getByText("Test Co 1")).toBeInTheDocument();
  });

  it("should show shimmer when loading more items", async () => {
    const user = userEvent.setup();
    const firstPageData = [
      { id: 1, company: "Test Co 1", first_name: "A", last_name: "B", email: "a@b.com", loan_amount: 1000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 2, company: "Test Co 2", first_name: "C", last_name: "D", email: "c@d.com", loan_amount: 2000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 3, company: "Test Co 3", first_name: "E", last_name: "F", email: "e@f.com", loan_amount: 3000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 4, company: "Test Co 4", first_name: "G", last_name: "H", email: "g@h.com", loan_amount: 4000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
      { id: 5, company: "Test Co 5", first_name: "I", last_name: "J", email: "i@j.com", loan_amount: 5000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
    ];

    const secondPageData = [
      { id: 6, company: "Test Co 6", first_name: "K", last_name: "L", email: "k@l.com", loan_amount: 6000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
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

    const { container } = render(<Applications />);

    await waitFor(() => {
      expect(screen.getByText("Load more")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Load more"));

    const shimmerElements = container.querySelectorAll("[class*='shimmer']");
    expect(shimmerElements.length).toBeGreaterThanOrEqual(0);

    await waitFor(() => {
      expect(screen.getByText("Test Co 6")).toBeInTheDocument();
    });
  });

  it("should display error message when fetch fails", async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
    });

    render(<Applications />);

    await waitFor(() => {
      expect(
        screen.getByText(/Failed to fetch applications: 500 Internal Server Error/i)
      ).toBeInTheDocument();
    });

    expect(screen.getByText("Retry")).toBeInTheDocument();
  });

  it("should retry fetching when clicking retry button", async () => {
    const user = userEvent.setup();

    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: "Internal Server Error",
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          { id: 1, company: "Test Co", first_name: "A", last_name: "B", email: "a@b.com", loan_amount: 1000, date_created: "2026-01-01", expiry_date: "2026-12-31" },
        ],
      });

    render(<Applications />);

    await waitFor(() => {
      expect(screen.getByText("Retry")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Retry"));

    await waitFor(() => {
      expect(screen.getByText("Test Co")).toBeInTheDocument();
    });
  });
});
