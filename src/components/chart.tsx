import Icon from '@/ui/icon'

export default function Chart() {
  return (
    <div className="space-y-6">
      <div className="w-full h-52 bg-neutral-100 rounded-xl" />
      <div className="flex justify-between items-center">
        <button className="rounded-full bg-green-100 size-6 grid place-content-center text-green-700 ">
          <Icon icon="chevronLeft" className="size-4" />
        </button>
        <p className="text-xs font-medium">Septiembre 2026</p>
        <button className="rounded-full bg-green-100 size-6 grid place-content-center text-green-700 ">
          <Icon icon="chevronRight" className="size-4" />
        </button>
      </div>
    </div>
  )
}
