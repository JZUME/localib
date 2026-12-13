import legacy from "@vitejs/plugin-legacy"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA } from "vite-plugin-pwa"
import path from "path"

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		react(),
		legacy(),
		VitePWA({
			registerType: "prompt",
			devOptions: {
				enabled: false,
			},
			workbox: {
				cleanupOutdatedCaches: true,
				// The main bundles (notably the legacy build) exceed Workbox's 2 MiB
				// default. They must still be precached for the app to work offline.
				maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
			},
			includeAssets: ["*.png", "*.webp"],
		}),
	],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
})
