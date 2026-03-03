export async function onRequest(context) {
  const { request, env } = context;
  const COUNTER_KEY = 'profile_views';

  try {
    let count = parseInt(await env.COUNTER.get(COUNTER_KEY) || '0');
    count++;
    await env.COUNTER.put(COUNTER_KEY, count.toString());

    return new Response(JSON.stringify({ count }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Internal error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}