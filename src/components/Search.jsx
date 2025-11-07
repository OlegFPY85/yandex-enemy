/**
 * Поисковая строка с примером запроса
 */
function Search() {
  return (
    <div className="search">
      <input type="text" placeholder="Найдётся всё. Например, фаза луны сегодня" />
      <button>Найти</button>
    </div>
  )
}

export default Search