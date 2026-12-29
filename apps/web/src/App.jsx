import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './router'
import RouteEffects from './router/RouteEffects.jsx'


function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <AppRoutes />
      <RouteEffects />
    </BrowserRouter>
  )
}

export default App 