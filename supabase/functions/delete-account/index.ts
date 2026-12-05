import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const allowedOrigins = new Set([
  'https://kurdzhirai.netlify.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
])

function getCorsHeaders(request: Request) {
  const origin = request.headers.get('Origin')
  const headers = new Headers({
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  })

  if (origin && allowedOrigins.has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin)
  }

  return headers
}

function jsonResponse(request: Request, status: number, data: Record<string, unknown>) {
  const headers = getCorsHeaders(request)
  headers.set('Content-Type', 'application/json; charset=utf-8')
  return new Response(JSON.stringify(data), { status, headers })
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: getCorsHeaders(request) })
  }

  if (request.method !== 'POST') {
    return jsonResponse(request, 405, { error: 'Method not allowed.' })
  }

  const authorization = request.headers.get('Authorization')
  if (!authorization) {
    return jsonResponse(request, 401, { error: 'Authorization required.' })
  }

  const url = Deno.env.get('SUPABASE_URL')
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!url || !serviceRoleKey) {
    return jsonResponse(request, 503, { error: 'Account deletion is not configured.' })
  }

  const admin = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  const token = authorization.replace(/^Bearer\s+/i, '')
  const { data: { user }, error: userError } = await admin.auth.getUser(token)
  if (userError || !user) {
    return jsonResponse(request, 401, { error: 'Invalid session.' })
  }

  const { error } = await admin.auth.admin.deleteUser(user.id)
  if (error) {
    console.error('[Delete Account Error]', error)
    return jsonResponse(request, 500, { error: 'Account deletion failed.' })
  }

  return jsonResponse(request, 200, { success: true })
})
