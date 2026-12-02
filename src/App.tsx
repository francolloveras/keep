import { PATHS } from '@/lib/const'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '@/routes/home'
import Profile from '@/routes/profile'
import ComingSoon from '@/routes/coming-soon'
import NotFound from '@/routes/not-found'
import Cards from '@/routes/cards'
import Services from '@/routes/services'

export default function App() {
  return (
    <Routes>
      <Route path={PATHS.home} element={<Dashboard />} />
      <Route path={PATHS.expenses} element={<ComingSoon title="Mis gastos" />} />
      <Route path={PATHS.services} element={<Services />} />
      <Route path={PATHS.cards} element={<Cards />} />
      <Route path={PATHS.profile} element={<Profile />} />
      <Route path={PATHS.settings} element={<ComingSoon title="Configuración" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
