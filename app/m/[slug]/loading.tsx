export default function MenuLoading() {
  return (
    <div className="mx-auto max-w-menu-wide px-5 sm:px-6">
      <div className="flex flex-col items-center pt-10">
        <div className="skeleton h-[72px] w-[72px] rounded-full" />
        <div className="skeleton mt-4 h-7 w-52 rounded-md" />
        <div className="skeleton mt-2 h-4 w-72 rounded" />
      </div>
      <div className="mt-8 flex gap-2 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-8 w-24 shrink-0 rounded-full" />
        ))}
      </div>
      <div className="mt-8 skeleton h-52 w-full rounded-lg" />
      <div className="mt-8 space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-20 w-full rounded-md" />
        ))}
      </div>
    </div>
  )
}
