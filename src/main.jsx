import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { ToastContainer } from 'react-toastify'
import RouteList from './routes.jsx'

import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouteList />
    </Provider>
    <ToastContainer
      theme="colored"
      position="top-center"
    />
  </StrictMode>,
)
