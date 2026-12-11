import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter} from 'react-router'
import { RouterProvider } from 'react-router'
import PageLogin from './pages/login/login.jsx'
import PageDashbord from './pages/dashbord/dashbord.jsx'
import PageCliente from './pages/cliente/cliente.jsx'
import PageServicos from './pages/servicos/servicos.jsx'
import PageAtendimentos from './pages/atedimentos/atedimentos.jsx'

const router = createBrowserRouter ([
  {path: "/", element: <PageLogin/>},
  {path: "/dashbord", element: <PageDashbord/>},
  {path: "/cliente", element: <PageCliente/>},
  {path: "/servicos", element: <PageServicos/>},
  {path: "/atendimentos", element: <PageAtendimentos/>}
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
