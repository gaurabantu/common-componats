import { arcPath } from "./utils";

describe("arcPath full turn (one slice = 100%)", () => {
  it("draws a visible circle instead of a zero-length arc", () => {
    const d = arcPath(100, 100, 50, 0, 360);
    expect(d).not.toBe("");
    // two half-circle arcs, not one arc back to its own start point
    expect(d.match(/ A /g)).toHaveLength(2);
    expect(d).toContain("150"); // reaches the bottom (cy + r)
  });

  it("draws a ring (outer + inner circle) for a donut", () => {
    const d = arcPath(100, 100, 50, 0, 360, 30);
    expect(d.match(/ A /g)).toHaveLength(4);
    expect(d.match(/M /g)).toHaveLength(2);
  });

  it("leaves partial slices unchanged", () => {
    expect(arcPath(100, 100, 50, 0, 90).match(/ A /g)).toHaveLength(1);
  });
});
