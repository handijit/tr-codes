/** The codes no reader knows their money by. */
const LABELS: ReadonlyMap<string, string> = /* @__PURE__ */ new Map([
  ["TRY", "TL"],
  ["HAS-G", "g has"],
]);

/**
 * How a Turkish reader sees a currency after an amount or in a label: the lira "TL", a gram of
 * fine gold "g has", any other currency its own code ("USD").
 */
const currencyLabelOf = (code: string): string => LABELS.get(code) ?? code;

export default currencyLabelOf;
