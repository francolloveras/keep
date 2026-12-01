import Logo from '@/components/logo'
import { PATHS } from '@/lib/const'

export default function Header() {
  return (
    <header className="border-b bg-white border-neutral-200 py-4">
      <div className="flex justify-between items-center max-w-lg md:max-w-2xl mx-auto">
        <a href={PATHS.home}>
          <Logo />
        </a>
        <a href={PATHS.profile} className="rounded-full bg-indigo-600 size-8 grid place-content-center text-indigo-100">
          FL
        </a>
      </div>
    </header>
  )
}
