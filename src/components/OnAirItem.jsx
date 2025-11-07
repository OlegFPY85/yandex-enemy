/**
 * Элемент эфирной трансляции с названием и каналом
 * @param {Object} props
 * @param {string} props.title - Название трансляции
 * @param {string} props.channel - Название канала
 */
function OnAirItem({ title, channel }) {
  return (
    <div className="on-air-item">
      <span className="broadcast-title">{title}</span>
      <span className="broadcast-channel">{channel}</span>
    </div>
  )
}

export default OnAirItem