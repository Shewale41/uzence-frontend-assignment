import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { InputField } from "./InputField";

describe("InputField", () => {
  it("renders with label", () => {
    render(<InputField label="Email" placeholder="you@company.com" />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("shows error when invalid", () => {
    render(<InputField label="Email" invalid errorMessage="Required" />);
    expect(screen.getByText("Required")).toBeInTheDocument();
  });
});
