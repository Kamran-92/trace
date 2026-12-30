import next from "eslint-config-next";
// Existing components sync localStorage/auth state in effects by design;
// report as warning rather than refactoring unrelated code (QA-07).
export default [...next,
  { ignores: [".next/**", "node_modules/**", "lib/images.js"] },
  { rules: { "react-hooks/set-state-in-effect": "warn" } }];
