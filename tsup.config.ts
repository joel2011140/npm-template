import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
  },
  treeshake: true,
  sourcemap: true,
  minify: true,
  clean: true,
  dts: false,
  splitting: false,
  format: ["esm", "cjs"],
  external: ["react", "react-dom"],
});