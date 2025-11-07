/**
 * Отдельная новостная статья с иконкой и текстом
 * @param {Object} props
 * @param {string} props.text - Текст новости
 * @param {string} props.icon - URL иконки (опционально)
 */
function NewsItem({ text, icon }) {
  return (
    <div className="news-item">
      {icon && <img src={icon} alt="" className="news-icon" />}
      <span className="news-text">{text}</span>
    </div>
  )
}

export default NewsItem