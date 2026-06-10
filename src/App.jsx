import Navbar from './components/Navbar'
import AppRoutes from './routes/AppRouters';
import Footer from './components/Footer'
import ScrollToTop from './pages/ScolleringTop';
function App() {
  return (
    <>
    <ScrollToTop/>
    <Navbar/>
    <AppRoutes/>
    <Footer/>
    </>
  )
}

export default App;
