import Logo from '@/components/logo'
import { PATHS } from '@/lib/const'
import { Link } from 'react-router-dom'
import user from '@/lib/data/user.json'
import { getInitials } from '@/lib/utils'

export default function Header() {
  return (
    <header className="border-b bg-white border-neutral-200 py-4">
      <div className="flex justify-between items-center max-w-lg md:max-w-2xl mx-auto">
        <Link to={PATHS.home} aria-label="Inicio">
          <Logo />
        </Link>
        <Link
          to={PATHS.profile}
          aria-label="Mi perfil"
          className="rounded-full bg-indigo-600 size-9 grid place-content-center text-indigo-100"
        >
          {getInitials(user.name)}
        </Link>
      </div>
    </header>
  )
}
