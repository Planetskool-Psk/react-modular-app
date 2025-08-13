import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  // Module federation remotes for auth, dashboard, and courses
  const authRemote =
    env.VITE_AUTH_REMOTE ?? env.VITE_AUTH_REMOTE_DEV ?? "http://localhost:5001/assets/remoteEntry.js";
  const dashboardRemote =
    env.VITE_DASHBOARD_REMOTE ?? env.VITE_DASHBOARD_REMOTE_DEV ?? "http://localhost:5002/assets/remoteEntry.js";
  const coursesRemote =
    env.VITE_COURSES_REMOTE ?? env.VITE_COURSES_REMOTE_DEV ?? "http://localhost:5003/assets/remoteEntry.js";

  return {
    plugins: [
      react(),
      tailwindcss(),
      federation({
        name: "shell",
        remotes: {
          auth: authRemote,
          dashboard: dashboardRemote,
          courses: coursesRemote
        },
        shared: {
          react: {
            singleton: true,
            requiredVersion: "^18.3.1"
          },
          "react-dom": {
            singleton: true,
            requiredVersion: "^18.3.1"
          },
          "react-router-dom": {
            singleton: true,
            requiredVersion: "^6.26.1"
          },
          "@acme/ui": {
            singleton: true
          },
          "@acme/shared": {
            singleton: true
          }
        }
      })
    ],
    server: { port: 5173 },
    build: {
      target: "esnext",
      cssCodeSplit: true,
      modulePreload: false, // recommended for federation
      rollupOptions: { output: { manualChunks: undefined } }
    }
  };
});
