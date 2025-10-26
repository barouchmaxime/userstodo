import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { UserCard} from "./UserCard";

describe("UserCard", () => {
  it("renders username and name", () => {
    render(
      <UserCard
        id={1}
        name="John Doe"
        username="johndoe"
        isSelected={false}
        onSelect={vi.fn()}
      />
    );

    // Vérifie que le username est dans <h2>
    expect(screen.getByText("johndoe")).toBeInTheDocument();
    // Vérifie que le nom est dans <p>
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    // Vérifie le bouton
    expect(screen.getByText("Show TODOs")).toBeInTheDocument();
  });

  it("calls onSelect when clicked", () => {
    const handleClick = vi.fn();
    render(
      <UserCard
        id={1}
        name="John Doe"
        username="johndoe"
        isSelected={false}
        onSelect={handleClick}
      />
    );

    fireEvent.click(screen.getByText("Show TODOs"));
    expect(handleClick).toHaveBeenCalledOnce();
  });
});
