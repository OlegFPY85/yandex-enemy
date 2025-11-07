import PopularLinkItem from './PopularLinkItem'

/**
 * Блок с популярными разделами и ссылками
 */
function PopularLinks() {
  const links = [
    { id: 1, title: "Недвижимость", description: "о сталинках" },
    { id: 2, title: "Маркет", description: "люстры и светильники" },
    { id: 3, title: "Авто", description: "привод 4x4 до 500 000" }
  ]

  return (
    <div className="popular-links">
      <h3>Посещаемое</h3>
      {links.map(link => (
        <PopularLinkItem key={link.id} title={link.title} description={link.description} />
      ))}
    </div>
  )
}

export default PopularLinks