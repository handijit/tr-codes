/**
 * Freezes a table and every row in it: every consumer shares the one table, so nobody may edit
 * it. Called once per table, under a pure annotation, so a bundler drops an unused table.
 */
const freezeRows = <Row extends object>(rows: Row[]): readonly Row[] => {
  for (const row of rows) Object.freeze(row);
  return Object.freeze(rows);
};

export { freezeRows };
