import { describeValue } from "../helpers/describe-value.helper";

const PATTERN = /^(\d{4})\.(0[1-9]|1[0-2])(?:\.(\d+))?$/;

const parse = (version: string, source: string): [number, number, number] => {
  const match = typeof version === "string" ? PATTERN.exec(version) : null;
  if (match === null) {
    throw new TypeError(
      `${source}: expected a codes version as "YYYY.MM" or "YYYY.MM.N", received ${
        typeof version === "string"
          ? JSON.stringify(version)
          : describeValue(version)
      }`
    );
  }
  return [Number(match[1]), Number(match[2]), Number(match[3] ?? 0)];
};

/** Compares two codes versions: negative when `a` is older, 0 when equal, positive when newer. */
const compareCodesVersion = (a: string, b: string): number => {
  const left = parse(a, "compareCodesVersion");
  const right = parse(b, "compareCodesVersion");
  for (let index = 0; index < 3; index += 1) {
    const difference = (left[index] as number) - (right[index] as number);
    if (difference !== 0) return Math.sign(difference);
  }
  return 0;
};

export default compareCodesVersion;
