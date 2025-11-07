/**
 * Элемент популярного раздела с названием и описанием
 * @param {Object} props
 * @param {string} props.title - Название раздела
 * @param {string} props.description - Описание раздела
 */
function PopularLinkItem({ title, description }) {
  return (
    <div className="popular-link-item">
      <span className="link-title">{title}</span>
      <span className="link-description"> — {description}</span>
    </div>
  )
}

export default PopularLinkItem