import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { DataTable, type Column } from "./DataTable";

type Row = { id: number; name: string; age: number };

const data: Row[] = [
  { id: 1, name: "B", age: 30 },
  { id: 2, name: "A", age: 20 },
];

const columns: Column<Row>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

describe("DataTable", () => {
  it("renders rows", () => {
    render(<DataTable<Row> data={data} columns={columns} />);
    expect(screen.getByText("B")).toBeInTheDocument();
    expect(screen.getByText("A")).toBeInTheDocument();
  });

  it("sorts by column when header clicked", () => {
    render(<DataTable<Row> data={data} columns={columns} />);
    const header = screen.getByText("Name");
    fireEvent.click(header); // sort asc
    const cells = screen.getAllByRole("cell");
    expect(cells[0].textContent).toBe("A"); // first row is now A
  });
});
