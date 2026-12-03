import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { Agent, fetch as undiciFetch } from 'undici'

// Local/dev ThoughtSpot clusters are often reachable only over HTTPS with a
// self-signed cert, which the browser trusts (via a manual security
// exception) but Node's fetch rejects by default. Scope the relaxed TLS
// check to just this dispatcher/agent instead of the process-wide
// NODE_TLS_REJECT_UNAUTHORIZED env var, so it never weakens other requests.
const insecureAgent = new Agent({ connect: { rejectUnauthorized: false } })

const reactPath = path.resolve(__dirname, 'node_modules/react')
const reactDomPath = path.resolve(__dirname, 'node_modules/react-dom')

// Set USE_HTTP=1 (or HTTP=1) to run dev server over plain HTTP.
// Default: HTTPS using local certs in ./certs/.
const useHttp = process.env.USE_HTTP === '1' || process.env.HTTP === '1'

const keyPath = path.resolve(__dirname, 'certs/localhost-key.pem')
const certPath = path.resolve(__dirname, 'certs/localhost.pem')
const certsExist = fs.existsSync(keyPath) && fs.existsSync(certPath)

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      {
        name: 'ts-auth-server',
        configureServer(server) {
          server.middlewares.use(
            '/api/get-token',
            async (req: IncomingMessage, res: ServerResponse) => {
              const secretKey = env.TS_SECRET_KEY
              const username = env.TS_USERNAME

              const url = new URL(req.url!, `http://${req.headers.host}`)
              const host = url.searchParams.get('host')

              if (!secretKey || !username || !host) {
                res.statusCode = 400
                res.setHeader('Content-Type', 'application/json')
                res.end(
                  JSON.stringify({
                    error: 'Set TS_SECRET_KEY and TS_USERNAME in .env',
                  })
                )
                return
              }

              try {
                const tokenRes = await undiciFetch(
                  `${host}/callosum/v1/session/auth/token`,
                  {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams({
                      secret_key: secretKey,
                      username,
                      access_level: 'FULL',
                    }),
                    dispatcher: host.startsWith('https:') ? insecureAgent : undefined,
                  }
                )

                if (!tokenRes.ok) {
                  const body = await tokenRes.text()
                  res.statusCode = tokenRes.status
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({ error: body }))
                  return
                }

                const token = await tokenRes.text()
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ token }))
              } catch (err) {
                res.statusCode = 500
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: String(err) }))
              }
            }
          )
        },
      },
    ],
    resolve: {
      alias: {
        react: reactPath,
        'react-dom': reactDomPath,
      },
    },
    server: {
      https:
        useHttp || !certsExist
          ? false
          : {
              key: fs.readFileSync(keyPath),
              cert: fs.readFileSync(certPath),
            },
    },
  }
})
