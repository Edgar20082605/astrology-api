const Router = require('express-promise-router')
const astrologer = require('../astrologer')
const jpl = require('../astrologer/jpl')

const router = new Router()

router.get('/', async (req, res) => res.status(200).json({ message: 'Welcome to Astrology api!' }))

router.get('/horoscope', async (req, res) => {
  const date = typeof req.query.time === 'string' ? new Date(req.query.time) : null
  const { latitude, longitude, houseSystem } = req.query
  if (!date || !Number.isFinite(date.getTime())) {
    return res.status(400).json({ error: 'Indica una fecha y hora válidas.' })
  }

  const chart = astrologer.natalChart(date, latitude, longitude, houseSystem)
  try {
    const positions = await jpl.positions(date)
    const astros = { ...chart.astros }

    positions.forEach(({ key, longitude }) => {
      const grados = longitude % 30
      const gradosEnteros = Math.floor(grados)
      const minutosCompletos = (grados - gradosEnteros) * 60
      const minutos = Math.floor(minutosCompletos)
      const segundos = Math.floor((minutosCompletos - minutos) * 60)
      astros[key] = {
        ...astros[key],
        name: key,
       position: { longitude, degrees: gradosEnteros, minutes: minutos, seconds: segundos },
        sign: Math.floor(longitude / 30) + 1
      }
    })

    res.status(200).json({
      data: { ...chart, astros },
      fuente: 'JPL Horizons DE441 (planetas principales); Swiss Ephemeris (puntos adicionales); zodiaco tropical'
    })
  } catch (error) {
    res.status(502).json({ error: `No se pudieron obtener las efemérides JPL: ${error.message}` })
  }
})

router.get('/jpl/positions', async (req, res) => {
  const date = typeof req.query.time === 'string' ? new Date(req.query.time) : null
  if (!date || !Number.isFinite(date.getTime())) {
    return res.status(400).json({ error: 'Indica una fecha y hora válidas.' })
  }

  try {
    const positions = await jpl.positions(date)
    res.status(200).json({
      timestamp: positions[0].timestamp,
      fuente: `JPL Horizons (${positions[0].source}), zodiaco tropical`,
      planetas: positions.map(({ key, longitude }) => ({ key, longitude }))
    })
  } catch (error) {
    res.status(502).json({ error: `No se pudieron obtener las efemérides JPL: ${error.message}` })
  }
})

module.exports = router
