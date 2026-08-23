import Logo from '@/components/logo'

export default function Header() {
  return (
    <header className="border-b bg-white border-neutral-200 py-4">
      <div className="flex justify-between items-center max-w-lg md:max-w-2xl mx-auto">
        <Logo />
        <div className="rounded-full bg-green-600 size-8 grid place-content-center text-green-100">FL</div>
      </div>
    </header>
  )
}
