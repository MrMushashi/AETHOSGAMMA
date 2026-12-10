// Route all /api/* requests through the existing Express router.
// Keeping one router preserves the current API paths and middleware.
export { default } from "../server";
