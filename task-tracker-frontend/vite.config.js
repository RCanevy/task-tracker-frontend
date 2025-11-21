// vite.config.js
// ---------------------------------------------------------
// Vite configuration for React.
// This file is used for running and building the application.
// ---------------------------------------------------------

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
