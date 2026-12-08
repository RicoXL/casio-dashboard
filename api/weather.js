module.exports = async function(req, res) {
  const url = 'https://api.open-meteo.com/v1/forecast' +
    '?latitude=33.1592&longitude=129.7228' +
    '&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_direction_10m' +
    '&hourly=temperature_2m,weather_code,precipitation_probability,is_day' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max' +
    '&temperature_unit=fahrenheit' +
    '&wind_speed_unit=mph' +
    '&timezone=Asia%2FTokyo' +
    '&forecast_days=7';
  try {
    const r = await fetch(url);
    if (!r.ok) throw Error('Weather provider unavailable');
    const data = await r.json();
    res.setHeader('Cache-Control', 's-maxage=300');
    res.status(200).json(data);
  } catch (e) {
    res.status(502).json({error: 'Weather unavailable'});
  }
};
