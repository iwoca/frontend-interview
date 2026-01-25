import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ApplicationShimmer from "./ApplicationShimmer";

describe("ApplicationShimmer", () => {
  it("should render shimmer placeholders for all fields", () => {
    const { container } = render(<ApplicationShimmer />);
    const shimmerElements = container.querySelectorAll("[class*='shimmer']");
    expect(shimmerElements.length).toBe(6); // 6 fields
  });

  it("should render all field labels", () => {
    const { container } = render(<ApplicationShimmer />);
    const labels = container.querySelectorAll("sub");
    expect(labels.length).toBe(6);
    
    const labelTexts = Array.from(labels).map((label) => label.textContent);
    expect(labelTexts).toContain("Company");
    expect(labelTexts).toContain("Name");
    expect(labelTexts).toContain("Email");
    expect(labelTexts).toContain("Loan Amount");
    expect(labelTexts).toContain("Application Date");
    expect(labelTexts).toContain("Expiry date");
  });

  it("should use SingleApplication styles", () => {
    const { container } = render(<ApplicationShimmer />);
    const applicationElement = container.querySelector("[class*='SingleApplication']");
    expect(applicationElement).toBeTruthy();
  });

  it("should render multiple shimmer components", () => {
    const { container } = render(
      <>
        <ApplicationShimmer />
        <ApplicationShimmer />
        <ApplicationShimmer />
      </>
    );
    
    const shimmerElements = container.querySelectorAll("[class*='shimmer']");
    expect(shimmerElements.length).toBe(18); // 6 fields × 3 components
  });
});
