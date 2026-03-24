import type { JestConfigWithTsJest } from "ts-jest";

const config: JestConfigWithTsJest = {
  verbose: true,
  roots: ['./tests'],
  // transform: {
  //   "^.+\\.ts?$": [
  //     "ts-jest",
  //     {
  //       useESM: true,
  //       diagnostics: {
  //         ignoreCodes: [151002],
  //       }
  //     },
  //   ],
  // },
  // extensionsToTreatAsEsm: [".ts"],
  // moduleNameMapper: {
  //   "^(\\.{1,2}/.*)\\.js$": "$1",
  // },
};

export default config;