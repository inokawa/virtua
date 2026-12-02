import { mergeConfig } from "vite";
import * as path from "node:path";

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = process.env.STORYBOOK_VUE
  ? {
      stories: ["../stories/vue/**/*.stories.@(js|jsx|ts|tsx)"],
      addons: ["@storybook/addon-docs"],
      framework: {
        name: "@storybook/vue3-vite",
        options: {},
      },
      viteFinal: async (config) => {
        const { default: vue } = await import("@vitejs/plugin-vue");
        const { default: vueJsx } = await import("@vitejs/plugin-vue-jsx");

        return mergeConfig(config, {
          plugins: [vue(), vueJsx({ optimize: true })],
        });
      },
    }
  : process.env.STORYBOOK_SOLID
    ? {
        stories: ["../stories/solid/**/*.stories.@(js|jsx|ts|tsx)"],
        addons: ["@storybook/addon-docs"],
        framework: {
          name: "storybook-solidjs-vite",
          options: {},
        },
        viteFinal: async (config) => {
          const { default: solid } = await import("@solidjs/vite-plugin");

          return mergeConfig(config, {
            plugins: [solid()],
          });
        },
      }
    : process.env.STORYBOOK_SVELTE
      ? {
          stories: ["../stories/svelte/**/*.stories.@(js|jsx|ts|tsx)"],
          addons: ["@storybook/addon-docs"],
          framework: {
            name: "@storybook/svelte-vite",
            options: {
              // FIXME: [storybook:svelte-docgen-plugin] Expression expected
              docgen: false,
            },
          },
          viteFinal: async (config) => {
            const { svelte, vitePreprocess } =
              await import("@sveltejs/vite-plugin-svelte");

            return mergeConfig(config, {
              plugins: [svelte({ preprocess: vitePreprocess() })],
            });
          },
        }
      : process.env.STORYBOOK_ANGULAR
        ? {
            stories: ["../stories/angular/**/*.stories.@(js|jsx|ts|tsx)"],
            addons: ["@storybook/addon-docs"],
            framework: {
              name: "@storybook/angular-vite",
              options: {
                // the preset defaults to ./.storybook/tsconfig.json, which is
                // not for angular only
                tsconfig: "tsconfig.angular.stories.json",
              },
            },
          }
        : {
            stories: ["../stories/react/**/*.stories.@(js|jsx|ts|tsx)"],
            addons: ["@storybook/addon-docs"],
            framework: {
              name: "@storybook/react-vite",
              options: {},
            },
            viteFinal: async (config) => {
              const { default: react } = await import("@vitejs/plugin-react");

              return mergeConfig(config, {
                plugins: [react()],
                // FIXME: ✘ [ERROR] Failed to resolve entry for package "virtua". The package may have incorrect main/module/exports specified in its package.json. [plugin vite:dep-scan]
                resolve: {
                  alias: {
                    virtua: path.resolve(
                      import.meta.dirname,
                      "../node_modules/virtua",
                    ),
                  },
                },
              });
            },
            ...(process.env.STORYBOOK_DEPLOY && {
              refs: {
                vue: {
                  title: "Vue",
                  url: "/virtua/vue",
                },
                solid: {
                  title: "Solid",
                  url: "/virtua/solid",
                },
                svelte: {
                  title: "Svelte",
                  url: "/virtua/svelte",
                },
                angular: {
                  title: "Angular",
                  url: "/virtua/angular",
                },
              },
            }),
          };

/** @type { import('@storybook/react-vite').StorybookConfig } */
export default {
  ...config,
  storySorts: [
    {
      order: [
        "basics",
        ["VList", "Virtualizer", "WindowVirtualizer", "VGrid", "VMasonry"],
        "advanced",
        "comparisons",
      ],
    },
  ],
  features: {
    // It observes document.body with a new ResizeObserver on every DOM mutation and fires ResizeObserver error in stories
    highlight: false,
  },
};
