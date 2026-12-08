const temperature = document.getElementById("temperature")
const humidity = document.getElementById("humidity")
const vpd = document.getElementById("vpd")
const soilTemp = document.getElementById("soil-temp")
const soilMoist = document.getElementById("soil-hum")
const ppfd = document.getElementById("ppfd")

async function requestAPI() {
    try {
        const response = await fetch(`/api/live`)    
        if (!response.ok)     
            throw new Error("Fehler beim Response")
        const data = await response.json()
        return data
    } catch(error) {
        console.error(error)
    }
}

async function updateValues() {
    const measurements = await requestAPI()
    const tempMeasurement = measurements?.sensor_01?.measurements?.temperature?.value
    const humMeasurement = measurements?.sensor_01?.measurements?.humidity?.value
    const vpdMeasurement = measurements?.sensor_01?.measurements?.vpd?.value
    const soilTempMeasurement = measurements?.sensor_02?.measurements?.temperature?.value
    const soilMoistMeasurement = measurements?.sensor_04?.measurements?.moisture?.value
    const ppfdMeasurement = measurements?.sensor_03?.measurements?.ppfd?.value

    temperature.querySelector('.value').textContent = tempMeasurement ?? '–'
    humidity.querySelector('.value').textContent = humMeasurement ?? '–'
    vpd.querySelector('.value').textContent = vpdMeasurement ?? '–'
    soilTemp.querySelector('.value').textContent = soilTempMeasurement ?? '–'
    soilMoist.querySelector('.value').textContent = soilMoistMeasurement ?? '–'
    ppfd.querySelector('.value').textContent = ppfdMeasurement ?? '–'
}

/*APP START*/

updateValues()
setInterval(updateValues, 5000)
