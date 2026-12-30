import { serve } from '@hono/node-server'

import authorRoutes from "./route/author.ts";
import { Hono } from 'hono';
import { env } from './data/env.ts';

const app = new Hono();

app.route("/authors",authorRoutes);

serve({
  fetch: app.fetch,
  port: env.PORT,
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
