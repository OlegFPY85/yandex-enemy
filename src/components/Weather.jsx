 /**
 * Блок с погодой и прогнозом на день
 */
function Weather() {
  return (
    <div className="weather">
      <h3>Погода</h3>
      <div className="weather-current">+17°</div>
      <div className="weather-forecast">Утром +17, днём +20</div>
    </div>
  )
}

export default Weather