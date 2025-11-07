import NewsItem from './NewsItem'

/**
 * Список новостных статей
 */
function NewsList() {
  const news = [
    { id: 1, text: "Путин упростил получение автомобильных номеров" },
    { id: 2, text: "В команде Зеленского раскрыли план реформ на Украине" },
    { id: 3, text: "«Турпомощь» прокомментировала гибель десятков россиян в Анталье" },
    { id: 4, text: "Суд закрыл дело Демпартии США против России" },
    { id: 5, text: "На Украине призвали создать ракеты для удара по Москве" }
  ]

  return (
    <div className="news-list">
      {news.map(item => (
        <NewsItem key={item.id} text={item.text} />
      ))}
    </div>
  )
}

export default NewsList