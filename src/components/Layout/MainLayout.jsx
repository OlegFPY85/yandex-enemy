import Header from '../Header'
import Navigation from '../Navigation'
import NewsList from '../NewsList'
import ExchangeRates from '../ExchangeRates'
import Search from '../Search'
import Sidebar from './Sidebar'

/**
 * Основной layout страницы с расположением всех блоков
 */
function MainLayout() {
  return (
    <div className="app">
      <Header />
      <Navigation />
      <div className="main-content">
        <div className="content">
          <NewsList />
          <ExchangeRates />
        </div>
        <Sidebar />
      </div>
      <Search />
    </div>
  )
}

export default MainLayout