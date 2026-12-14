/** The row with this name: the exact spelling if there is one, else any case. */
export const findByName = <T extends { name: string }>(
  rows: T[],
  name: string,
) =>
  rows.find((row) => row.name === name) ??
  rows.find((row) => row.name.toLowerCase() === name.toLowerCase());
