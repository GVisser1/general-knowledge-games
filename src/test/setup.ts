import { cleanup } from "@testing-library/react";
import { afterEach } from "vite-plus/test";

// Testing Library only cleans up by itself when the test functions are globals, which they aren't here.
afterEach(() => {
  cleanup();
  localStorage.clear();
});
