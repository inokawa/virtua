import { defineConfig } from "vitest/config";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import vueJsx from "@vitejs/plugin-vue-jsx";
import solid from "@solidjs/vite-plugin";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import angular from "@analogjs/vite-plugin-angular";
import { playwright } from "@vitest/browser-playwright";
import type { BrowserCommandContext } from "vitest/node";
import type { SsrEntry } from "./spec/browser/index.js";

// Renders on the node side of vite, where the components can be compiled for the server
const ssrCommands = (entry: string) => ({
  ssrRender: async (
    { project }: BrowserCommandContext,
    ...args: Parameters<SsrEntry["render"]>
  ) => (await project.import<SsrEntry>(entry)).render(...args),
});

// These waits finish within a frame or two, so the default 50ms interval dominates them.
const browserPoll = { poll: { timeout: 2000, interval: 10 } };

// Serves a stylesheet with a delay, so that a test can insert elements while it is loading
const pendingStylesheet = (): Plugin => ({
  name: "pending-stylesheet",
  configureServer(server) {
    server.middlewares.use("/__pending.css", (_req, res) => {
      setTimeout(() => {
        res.setHeader("Content-Type", "text/css");
        res.end("");
      }, 300);
    });
  },
});

const testBrowser = (...browsers: ("chromium" | "firefox" | "webkit")[]) => ({
  enabled: true,
  headless: true,
  provider: playwright(),
  instances: browsers.map((browser) => ({ browser })),
  screenshotFailures: false,
});

export default defineConfig({
  test: {
    clearMocks: true,
    onConsoleLog: (log, type, entity) => {
      return !(
        entity?.project.config.browser.enabled &&
        type === "stderr" &&
        log.includes("ResizeObserver loop")
      );
    },
    projects: [
      {
        test: {
          name: "unit",
          dir: "src/core",
          environment: "node",
        },
      },
      {
        plugins: [react()],
        test: {
          name: "react",
          include: ["src/react/**/!(*.browser).spec.tsx"],
          environment: "jsdom",
          setupFiles: ["./spec/jsdom/setup.ts"],
        },
      },
      {
        plugins: [vueJsx()],
        test: {
          name: "vue",
          include: ["src/vue/**/!(*.browser).spec.tsx"],
          environment: "jsdom",
          // https://github.com/testing-library/vue-testing-library/issues/296
          globals: true,
          setupFiles: ["./spec/jsdom/setup.ts"],
        },
      },
      {
        plugins: [solid()],
        test: {
          name: "solid",
          include: ["src/solid/**/!(*.browser).spec.tsx"],
          environment: "jsdom",
          setupFiles: ["./spec/jsdom/setup.ts"],
        },
      },
      {
        plugins: [
          svelte({ compilerOptions: { experimental: { async: true } } }),
        ],
        test: {
          name: "svelte",
          include: ["src/svelte/**/!(*.browser).spec.ts"],
          environment: "jsdom",
          setupFiles: ["./spec/jsdom/setup.ts"],
        },
        resolve: {
          // Resolve svelte's client build so `mount` works in jsdom
          conditions: ["browser"],
        },
      },
      {
        plugins: [angular({ tsconfig: "tsconfig.angular.json" })],
        test: {
          name: "angular",
          include: ["src/angular/**/!(*.browser).spec.ts"],
          environment: "jsdom",
          setupFiles: ["./spec/jsdom/setup.ts", "./spec/setup.angular.ts"],
        },
      },
      {
        plugins: [react(), pendingStylesheet()],
        test: {
          name: "browser-core",
          expect: browserPoll,
          include: ["src/*.browser.spec.tsx"],
          browser: testBrowser("chromium", "firefox", "webkit"),
        },
      },
      {
        plugins: [react()],
        test: {
          name: "browser-react",
          expect: browserPoll,
          include: ["src/react/*.browser.spec.tsx"],
          browser: {
            ...testBrowser("chromium"),
            commands: ssrCommands("/spec/ssr/react.tsx"),
          },
        },
      },
      {
        plugins: [vueJsx()],
        test: {
          name: "browser-vue",
          expect: browserPoll,
          include: ["src/vue/*.browser.spec.tsx"],
          browser: {
            ...testBrowser("chromium"),
            commands: ssrCommands("/spec/ssr/vue.tsx"),
          },
        },
      },
      {
        plugins: [
          // The plugin compiles non-hydratable under vitest, but these specs hydrate the SSR HTML.
          solid({ solid: { hydratable: true } }),
        ],
        test: {
          name: "browser-solid",
          // Makes the plugin resolve the server build for the SSR entry. The tests themselves run in the browser.
          environment: "node",
          expect: browserPoll,
          include: ["src/solid/*.browser.spec.tsx"],
          browser: {
            ...testBrowser("chromium"),
            commands: ssrCommands("/spec/ssr/solid.tsx"),
          },
        },
      },
      {
        plugins: [
          svelte({ compilerOptions: { experimental: { async: true } } }),
        ],
        test: {
          name: "browser-svelte",
          expect: browserPoll,
          include: ["src/svelte/*.browser.spec.ts"],
          browser: {
            ...testBrowser("chromium"),
            commands: ssrCommands("/spec/ssr/svelte.ts"),
          },
        },
      },
      {
        plugins: [angular({ tsconfig: "tsconfig.angular.json" })],
        test: {
          name: "browser-angular",
          expect: browserPoll,
          include: ["src/angular/*.browser.spec.ts"],
          setupFiles: ["./spec/setup.angular.ts"],
          browser: {
            ...testBrowser("chromium"),
            commands: ssrCommands("/spec/ssr/angular.ts"),
          },
        },
      },
    ],
  },
});
