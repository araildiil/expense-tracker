const API_URL = 'https://open.er-api.com/v6/latest';

export async function getRate(req, res) {
  const currency = req.params.currency.toUpperCase();
  if (!/^[A-Z]{3}$/.test(currency)) {
    return res.status(400).json({ error: 'currency must be a 3-letter code' });
  }

  let data;
  try {
    const response = await fetch(`${API_URL}/${currency}`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Rate API status ${response.status}`);
    data = await response.json();
  } catch {
    return res.status(502).json({ error: 'Exchange rate service is unavailable' });
  }

  if (data['error-type'] === 'unsupported-code') {
    return res.status(404).json({ error: 'Currency not found' });
  }
  if (data.result !== 'success' || typeof data.rates?.KZT !== 'number') {
    return res.status(502).json({ error: 'Exchange rate service is unavailable' });
  }

  res.json({
    currency,
    rate: data.rates.KZT,
    base: 'KZT',
    updatedAt: data.time_last_update_utc,
  });
}
