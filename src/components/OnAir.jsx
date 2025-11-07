import OnAirItem from './OnAirItem'

/**
 * Блок с текущими эфирными трансляциями
 */
function OnAir() {
  const broadcasts = [
    { id: 1, title: "Управление как искусство", channel: "Успех" },
    { id: 2, title: "Ночь. Мир в это время", channel: "earthTV" },
    { id: 3, title: "Андрей Возн...", channel: "Совершенно секретно" }
  ]

  return (
    <div className="on-air">
      <h3>Эфир</h3>
      {broadcasts.map(broadcast => (
        <OnAirItem key={broadcast.id} title={broadcast.title} channel={broadcast.channel} />
      ))}
    </div>
  )
}

export default OnAir