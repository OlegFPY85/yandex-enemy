/**
 * Элемент телепрограммы с временем, названием и каналом
 * @param {Object} props
 * @param {string} props.time - Время показа
 * @param {string} props.title - Название передачи
 * @param {string} props.channel - Название канала
 */
function TVProgramItem({ time, title, channel }) {
  return (
    <div className="tv-program-item">
      <span className="program-time">{time}</span>
      <span className="program-title">{title}</span>
      <span className="program-channel">{channel}</span>
    </div>
  )
}

export default TVProgramItem