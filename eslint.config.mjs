import next from "eslint-config-next/core-web-vitals";
import { globalIgnores } from "eslint/config";

const config = [...next, globalIgnores([".next/**", "script.js", "next-env.d.ts"])];

export default config;
