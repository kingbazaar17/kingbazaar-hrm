import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {nitro} from "nitro/vite"
import basicSsl from "@vitejs/plugin-basic-ssl"
const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [devtools(),tailwindcss(), tanstackStart(), viteReact(), basicSsl(), nitro()],
  server : {
    // allowedHosts : ["192.168.29.146", "localhost"],
    strictPort : true,
    host : "0.0.0.0",
    // allowedHosts : ["kingbazar.hrm"]
  }
})

export default config
