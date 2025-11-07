import TVProgramItem from './TVProgramItem'

/**
 * Блок с телепрограммой на текущий день
 */
function TVProgram() {
  const programs = [
    { id: 1, time: "02:00", title: "ТНТ. Best", channel: "ТНТ International" },
    { id: 2, time: "02:15", title: "Джинглики", channel: "Карусель INT" },
    { id: 3, time: "02:25", title: "Наедине со всеми", channel: "Первый" }
  ]

  return (
    <div className="tv-program">
      <h3>Телепрограмма</h3>
      {programs.map(program => (
        <TVProgramItem key={program.id} time={program.time} title={program.title} channel={program.channel} />
      ))}
    </div>
  )
}

export default TVProgram