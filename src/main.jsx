import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ShareContext from './contextAPI/ShareContext.jsx'
import RouterGuardContext from './contextAPI/RouterGuardContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId='693191207849-teu25da5tom4f5t42gopn4sslrj6o48m.apps.googleusercontent.com'>
      <ShareContext>
        <RouterGuardContext>
          <App />
        </RouterGuardContext>
      </ShareContext>
    </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
