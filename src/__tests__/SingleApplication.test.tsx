import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import SingleApplication from "../SingleApplication";

describe("SingleApplication", () => {
  const mockApplication = {
    id: 1,
    company: "Test Company Inc",
    first_name: "John",
    last_name: "Doe",
    email: "john.doe@test.com",
    loan_amount: 50000,
    date_created: "2026-01-15T10:00:00Z",
    expiry_date: "2026-12-31T23:59:59Z",
  };

  it("should render company name", () => {
    render(<SingleApplication application={mockApplication} />);
    expect(screen.getByText("Test Company Inc")).toBeInTheDocument();
  });

  it("should render full name", () => {
    render(<SingleApplication application={mockApplication} />);
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });

  it("should render email", () => {
    render(<SingleApplication application={mockApplication} />);
    expect(screen.getByText("john.doe@test.com")).toBeInTheDocument();
  });

  it("should render formatted loan amount", () => {
    render(<SingleApplication application={mockApplication} />);
    expect(screen.getByText(/50/)).toBeInTheDocument();
  });

  it("should render all field labels", () => {
    render(<SingleApplication application={mockApplication} />);
    expect(screen.getByText("Company")).toBeInTheDocument();
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("Loan Amount")).toBeInTheDocument();
    expect(screen.getByText("Application Date")).toBeInTheDocument();
    expect(screen.getByText("Expiry date")).toBeInTheDocument();
  });

  it("should apply email styling to email field", () => {
    const { container } = render(<SingleApplication application={mockApplication} />);
    const emailElement = container.querySelector("[class*='email']");
    expect(emailElement).toBeTruthy();
    expect(emailElement?.textContent).toBe("john.doe@test.com");
  });

  it("should render with different application data", () => {
    const anotherApplication = {
      id: 2,
      company: "Another Corp",
      first_name: "Jane",
      last_name: "Smith",
      email: "jane@example.com",
      loan_amount: 75000,
      date_created: "2026-01-20T10:00:00Z",
      expiry_date: "2027-01-20T23:59:59Z",
    };

    render(<SingleApplication application={anotherApplication} />);
    expect(screen.getByText("Another Corp")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();
    expect(screen.getByText("jane@example.com")).toBeInTheDocument();
  });
});
