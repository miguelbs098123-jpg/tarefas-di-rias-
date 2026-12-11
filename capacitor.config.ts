import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.dailytask.two",
  appName: "Daily Task 2.0",
  webDir: "dist/client",
  backgroundColor: "#0f0d14",
  plugins: {
    LocalNotifications: {
      iconColor: "#8b5cf6",
    },
  },
};

export default config;
