import Weather from '../Weather'
import PopularLinks from '../PopularLinks'
import TVProgram from '../TVProgram'
import OnAir from '../OnAir'

/**
 * Боковая панель с дополнительной информацией
 */
function Sidebar() {
  return (
    <div className="sidebar">
      <Weather />
      <PopularLinks />
      <TVProgram />
      <OnAir />
    </div>
  )
}

export default Sidebar