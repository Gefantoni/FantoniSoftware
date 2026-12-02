// GET /api/ping → chamado 1x por dia pelo cron da Vercel.
// Faz uma consulta mínima no Supabase para o plano grátis não pausar o projeto.
// Não devolve nenhum dado do banco.
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ ok: false });
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  res.setHeader('Cache-Control', 'no-store');
  if (!url || !key) return res.status(500).json({ ok: false });
  try {
    const resp = await fetch(`${url}/rest/v1/leads?select=*&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!resp.ok) throw new Error(`Supabase ${resp.status}`);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Ping Supabase falhou:', err.message);
    return res.status(500).json({ ok: false });
  }
}
