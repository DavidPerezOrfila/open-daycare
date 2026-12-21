import { expect, test } from "@playwright/test";
import { getChildSummaries } from "../app/_data/mock";
import { CHILDREN } from "./fixtures";

test("las fixtures de e2e coinciden con los niños del mock", () => {
  const summaries = getChildSummaries();

  expect(CHILDREN).toHaveLength(summaries.length);
  expect(CHILDREN.map((child) => child.slug)).toEqual(
    summaries.map((child) => child.slug),
  );
});
