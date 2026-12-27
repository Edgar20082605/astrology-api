const https = require('https')

const HORIZONS_URL = 'https://ssd.jpl.nasa.gov/api/horizons.api'
const PLANETS = [
  { key: 'sun', command: '10' },
  { key: 'moon', command: '301' },
  { key: 'mercury', command: '199' },
  { key: 'venus', command: '299' },
  { key: 'mars', command: '499' },
  { key: 'jupiter', command: '599' },
  { key: 'saturn', command: '699' },
  { key: 'uranus', command: '799' },
  { key: 'neptune', command: '899' },
  { key: 'pluto', command: '999' }
]
const positionsCache = new Map()

const alignToMinute = date => new Date(Math.floor(date.getTime() / 60000) * 60000)

const requestJson = url => new Promise((resolve, reject) => {
  const request = https.get(url, { headers: { accept: 'application/json' } }, response => {
    let body = ''
    response.setEncoding('utf8')
    response.on('data', chunk => { body += chunk })
    response.on('end', () => {
      if (response.statusCode < 200 || response.statusCode >= 300) {
        reject(new Error(`JPL Horizons respondió con HTTP ${response.statusCode}.`))
        return
      }

      try {
        resolve(JSON.parse(body))
      } catch (error) {
        reject(new Error('JPL Horizons devolvió una respuesta JSON no válida.'))
      }
    })
  })

  request.setTimeout(15000, () => {
    request.destroy(new Error('La conexión con JPL Horizons excedió el tiempo de espera.'))
  })
  request.on('error', reject)
})

const parsePosition = (result, planet, timestamp) => {
  const dataBlock = result.match(/\$\$SOE([\s\S]*?)\$\$EOE/)
  if (!dataBlock) throw new Error(`JPL no devolvió una posición para ${planet.key}.`)

  const row = dataBlock[1].split(/\r?\n/).find(line => line.trim())
  if (!row) throw new Error(`JPL devolvió una respuesta vacía para ${planet.key}.`)

  const numericValues = row.split(',')
    .map(field => field.trim())
    .filter(field => field !== '' && Number.isFinite(Number(field)))
  const longitude = Number(numericValues[numericValues.length - 2])
  if (!Number.isFinite(longitude)) {
    throw new Error(`No se pudo interpretar la longitud tropical de ${planet.key} devuelta por JPL.`)
  }

  const source = result.match(/Target body name:.*?\{source:\s*([^}]+)\}/)
  return {
    key: planet.key,
    longitude: ((longitude % 360) + 360) % 360,
    source: source ? source[1].trim() : 'JPL Horizons',
    timestamp
  }
}

const fetchPosition = async (planet, date) => {
  const end = new Date(date.getTime() + 60000)
  const url = new URL(HORIZONS_URL)
  const parameters = {
    format: 'json',
    COMMAND: planet.command,
    OBJ_DATA: 'NO',
    MAKE_EPHEM: 'YES',
    EPHEM_TYPE: 'OBSERVER',
    CENTER: '500@399',
    START_TIME: date.toISOString(),
    STOP_TIME: end.toISOString(),
    STEP_SIZE: '1m',
    QUANTITIES: '31',
    CSV_FORMAT: 'YES'
  }
  Object.entries(parameters).forEach(([key, value]) => url.searchParams.set(key, value))

  const response = await requestJson(url)
  if (response.error) throw new Error(`JPL Horizons: ${response.error}`)
  if (typeof response.result !== 'string') {
    throw new Error('JPL Horizons devolvió una respuesta que no se pudo interpretar.')
  }
  return parsePosition(response.result, planet, date.toISOString())
}

const getPosition = (planet, date) => {
  const timestamp = alignToMinute(date).toISOString()
  const cacheKey = `${planet.key}:${timestamp}`
  if (positionsCache.has(cacheKey)) return positionsCache.get(cacheKey)

  const request = fetchPosition(planet, new Date(timestamp))
  positionsCache.set(cacheKey, request)
  return request.then(position => {
    positionsCache.set(cacheKey, Promise.resolve(position))
    if (positionsCache.size > 100) {
      positionsCache.delete(positionsCache.keys().next().value)
    }
    return position
  }).catch(error => {
    positionsCache.delete(cacheKey)
    throw error
  })
}

const positions = async date => {
  if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
    throw new Error('La fecha solicitada para JPL no es válida.')
  }

  const timestamp = alignToMinute(date)
  const results = []
  for (const planet of PLANETS) {
    results.push(await getPosition(planet, timestamp))
  }
  return results
}

module.exports = { positions }
