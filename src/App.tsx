import { useRef, useState, type FormEvent, type ReactNode } from 'react'

const icons = {
  logo: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M3 12h18 M12 3v18 M6 7l1.5 1.5L10 6',
  plus: 'M12 5v14 M5 12h14',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  list: 'M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M16 3v4 M8 3v4 M3 10h18',
  layers: 'm12 3 9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2',
  check: 'm5 12 4 4L19 6',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7z',
  flag: 'M5 21V4 M5 5c5-5 9 5 15 0v10c-6 5-10-5-15 0',
  coffee: 'M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z M17 9h2a2 2 0 0 1 0 4h-2 M3 21h16 M8 3v2 M13 3v2',
  archive: 'M4 8v12h16V8 M3 4h18v4H3z M10 12h4',
  right: 'M4 12h15m-6-6 6 6-6 6',
  up: 'M12 20V5m-6 6 6-6 6 6',
  close: 'm6 6 12 12 M18 6 6 18',
  bulb: 'M9 18h6m-5 4h4 M8 15a6 6 0 1 1 8 0l-1 1H9z',
  sliders: 'M4 7h9m4 0h3M4 17h3m4 0h9M13 4v6M7 14v6',
} as const

function Icon({ name, size = 18 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

function PlannerArt() {
  return <svg aria-hidden="true" viewBox="0 0 330 188" className="pointer-events-none absolute right-6 bottom-0 hidden h-full w-[330px] md:block lg:right-12">
    <defs><pattern id="dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#91aa95" /></pattern></defs>
    <ellipse cx="183" cy="100" rx="116" ry="68" fill="url(#dots)" opacity=".55" />
    <path d="M39 100c27 2 27-19 48-19m154 66c24 0 40-10 49-31" fill="none" stroke="#709781" strokeWidth="1.5" strokeDasharray="3 5" strokeLinecap="round" />
    <g transform="translate(94 37) rotate(-12 72 57)">
      <rect x="4" y="6" width="142" height="113" rx="13" fill="#a9c4ac" />
      <rect width="142" height="113" rx="13" fill="#fbfcf7" stroke="#426952" strokeWidth="1.5" />
      <path d="M0 26h142" stroke="#426952" strokeWidth="1.5" /><path d="M1 25V13A12 12 0 0 1 13 1h116a12 12 0 0 1 12 12v12z" fill="#bad3bc" />
      <path d="M29-7V9m84-16V9" stroke="#426952" strokeWidth="4" strokeLinecap="round" />
      <g fill="#e5eee2"><rect x="17" y="40" width="24" height="19" rx="4"/><rect x="57" y="40" width="24" height="19" rx="4"/><rect x="99" y="40" width="24" height="19" rx="4"/><rect x="17" y="73" width="24" height="19" rx="4"/><rect x="99" y="73" width="24" height="19" rx="4"/></g>
      <rect x="57" y="73" width="24" height="19" rx="4" fill="#f5da91" /><path d="m63 81 4 4 7-7" stroke="#45604a" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
    <g transform="translate(208 74) rotate(13 35 39)">
      <rect x="3" y="5" width="68" height="76" rx="7" fill="#8aa88e"/><rect width="68" height="76" rx="7" fill="#f8e3a7" stroke="#8b7440" strokeWidth="1.3"/><path d="M14 19h36m-36 11h40m-40 11h29m-29 11h19" stroke="#997f49" strokeWidth="1.7" strokeLinecap="round"/>
      <path d="m43 59 7 6 9-13" fill="none" stroke="#4e775a" strokeWidth="2.4" strokeLinecap="round"/>
    </g>
    <path d="M265 33v20m-10-10h20M61 116v14m-7-7h14" stroke="#558267" strokeWidth="1.8" strokeLinecap="round"/><circle cx="285" cy="67" r="3" fill="#e1b85f"/><circle cx="78" cy="49" r="3.5" fill="#e1b85f"/>
  </svg>
}

type Task = { id: string; title: string; categoryId: string; date: string; difficulty: 'low' | 'high'; done: boolean }
type Draft = Omit<Task, 'id' | 'done'>

const colors = [
  { name: 'Green', dot: 'bg-[#3d8159]' },
  { name: 'Blue', dot: 'bg-[#477caf]' },
  { name: 'Gold', dot: 'bg-[#a77524]' },
  { name: 'Purple', dot: 'bg-[#8562a7]' },
  { name: 'Rose', dot: 'bg-[#aa5971]' },
  { name: 'Teal', dot: 'bg-[#347f7e]' },
]
type Category = { id: string; name: string; color: number; visible: boolean }
const initialCategories: Category[] = ['Mathematics', 'English', 'Science', 'Spanish', 'Visual Arts', 'History'].map((name, color) => ({ id: String(color + 1), name, color, visible: true }))

const dateKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
function offsetDate(days: number) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return dateKey(date)
}
const utcDay = (value: string) => Date.parse(`${value}T00:00:00Z`)
const daysUntil = (date: string) => Math.round((utcDay(date) - utcDay(offsetDate(0))) / 86400000)
const dateLabel = (date: string) => new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(utcDay(date))
function dueLabel(date: string) {
  const days = daysUntil(date)
  return days < 0 ? `${Math.abs(days)}d overdue` : days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : dateLabel(date)
}

function seedTasks(): Task[] {
  return [
    { id: '1', title: 'Algebra worksheet', categoryId: '1', date: offsetDate(0), difficulty: 'low', done: false },
    { id: '2', title: 'Reading response', categoryId: '2', date: offsetDate(1), difficulty: 'low', done: false },
    { id: '3', title: 'Chemistry lab report', categoryId: '3', date: offsetDate(2), difficulty: 'high', done: false },
    { id: '4', title: 'Vocabulary practice', categoryId: '4', date: offsetDate(5), difficulty: 'low', done: false },
    { id: '5', title: 'Sketchbook study', categoryId: '5', date: offsetDate(7), difficulty: 'low', done: false },
    { id: '6', title: 'Research presentation', categoryId: '6', date: offsetDate(9), difficulty: 'high', done: false },
  ]
}

const quadrants = [
  { title: 'Do first', detail: 'Urgent · Low difficulty', icon: 'bolt', bg: 'bg-[#edf5ec]', tone: 'bg-[#d8ead7] text-[#28583c]', border: 'border-[#dce9d9]', urgent: true, difficulty: 'low' },
  { title: 'Start early', detail: 'Urgent · High difficulty', icon: 'flag', bg: 'bg-[#fbf3e5]', tone: 'bg-[#f5e4bc] text-[#75501d]', border: 'border-[#f1e5ce]', urgent: true, difficulty: 'high' },
  { title: 'Fit it in', detail: 'Not urgent · Low difficulty', icon: 'coffee', bg: 'bg-[#ecf3f8]', tone: 'bg-[#dceaf5] text-[#31556e]', border: 'border-[#dce8f0]', urgent: false, difficulty: 'low' },
  { title: 'Plan ahead', detail: 'Not urgent · High difficulty', icon: 'archive', bg: 'bg-[#f2eef7]', tone: 'bg-[#e9dff3] text-[#614d77]', border: 'border-[#e8dff0]', urgent: false, difficulty: 'high' },
] as const

const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-pine px-4 text-sm font-bold text-white hover:bg-[#193f2d]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line px-3 text-sm font-bold text-pine hover:bg-[#eff5ed]'
const field = 'min-h-11 w-full rounded-xl border border-line bg-[#fafbf8] px-3 text-sm text-ink'
const dialogStyle = 'm-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] rounded-[22px] border border-line bg-white p-5 text-ink shadow-xl backdrop:bg-[#172a21]/45 sm:p-6'

function CategoryDot({ color }: { color: number }) {
  return <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${colors[color].dot}`} />
}

function TaskCard({ task, category, edit }: { task: Task; category?: Category; edit: (task: Task) => void }) {
  return <button type="button" onClick={() => edit(task)} className="group flex min-h-[61px] w-full flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-xl border border-black/[.07] bg-white px-3 py-2 text-left shadow-[0_2px_4px_#263c2a06] hover:border-pine/50">
    <span className="min-w-0 [overflow-wrap:anywhere]"><span className={`block text-sm font-bold ${task.done ? 'line-through' : ''}`}>{task.title}</span>{category && <span className="flex items-center gap-1.5 text-sm text-muted"><CategoryDot color={category.color}/><span className="min-w-0">{category.name}</span></span>}</span>
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-bold ${task.done ? 'bg-[#e8f0e7] text-pine' : daysUntil(task.date) <= 1 ? 'bg-[#fff0e8] text-[#923c26]' : 'bg-[#f1f4ef] text-muted'}`}><Icon name={task.done ? 'check' : 'calendar'} size={13} />{task.done ? 'Done' : dueLabel(task.date)}</span>
  </button>
}

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-[20px] border border-line bg-white shadow-[0_2px_5px_#263c2a04] ${className}`}>{children}</section>
}

function CategoryEditor({ categories, onSave }: { categories: Category[]; onSave: (categories: Category[]) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const newInput = useRef<HTMLInputElement>(null)
  const [draft, setDraft] = useState(categories)
  const [error, setError] = useState('')

  function update(id: string, patch: Partial<Category>) {
    setError('')
    setDraft(previous => previous.map(category => category.id === id ? { ...category, ...patch } : category))
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = draft.map(category => ({ ...category, name: category.name.trim() }))
    if (trimmed.some(category => !category.name)) return setError('Enter a name for each category.')
    if (new Set(trimmed.map(category => category.name.toLowerCase())).size !== trimmed.length) return setError('Give each category a different name.')
    onSave(trimmed)
    dialog.current?.close()
  }

  return <>
    <button ref={trigger} type="button" onClick={() => { setDraft(categories); setError(''); dialog.current?.showModal() }} className={`${primary} mt-4 w-full`}><Icon name="sliders" size={17}/> Customize categories</button>
    <dialog ref={dialog} onClose={() => trigger.current?.focus()} aria-labelledby="category-dialog-title" aria-describedby="category-dialog-detail" className={`${dialogStyle} max-w-xl`}>
      <div className="flex items-start justify-between gap-3">
        <div><h2 id="category-dialog-title" className="font-display text-xl font-extrabold">Customize categories</h2><p id="category-dialog-detail" className="mt-1 text-sm leading-5 text-muted">Create categories that fit your schoolwork. Hiding a category keeps its assignments but takes them off your planner.</p></div>
        <button type="button" aria-label="Close category editor" className="grid size-11 shrink-0 place-items-center rounded-xl hover:bg-[#eff3ed]" onClick={() => dialog.current?.close()}><Icon name="close"/></button>
      </div>
      <form className="mt-4 grid gap-3" onSubmit={save}>
        {draft.map((category, index) => <div key={category.id} className="grid grid-cols-2 items-end gap-2 rounded-xl border border-line bg-[#f7f8f4] p-3 sm:grid-cols-[minmax(0,1fr)_110px_84px]">
          <label className="col-span-2 grid min-w-0 gap-1 text-sm font-bold sm:col-span-1">Name<input ref={index === draft.length - 1 ? newInput : undefined} required maxLength={40} placeholder="e.g. Group projects" className={field} value={category.name} onChange={event => update(category.id, { name: event.target.value })}/></label>
          <label className="grid min-w-0 gap-1 text-sm font-bold">Color<select className={`${field} px-2`} value={category.color} onChange={event => update(category.id, { color: Number(event.target.value) })}>{colors.map((color, value) => <option key={color.name} value={value}>{color.name}</option>)}</select></label>
          <label className="flex min-h-11 cursor-pointer items-center gap-2 px-1 text-sm font-bold"><input type="checkbox" className="size-4 accent-pine" checked={category.visible} onChange={event => update(category.id, { visible: event.target.checked })}/> Show</label>
        </div>)}
        <button type="button" className={`${secondary} justify-self-start`} onClick={() => {
          setDraft(previous => [...previous, { id: crypto.randomUUID(), name: '', color: previous.length % colors.length, visible: true }])
          requestAnimationFrame(() => newInput.current?.focus())
        }}><Icon name="plus" size={17}/> Add category</button>
        {error && <p role="alert" className="text-sm font-bold text-[#923c26]">{error}</p>}
        <div className="flex flex-wrap justify-end gap-2 border-t border-line pt-3">
          <button type="button" className={secondary} onClick={() => dialog.current?.close()}>Cancel</button>
          <button type="submit" className={primary}>Save preferences</button>
        </div>
      </form>
    </dialog>
  </>
}

export default function App() {
  const [tasks, setTasks] = useState(seedTasks)
  const [categories, setCategories] = useState(initialCategories)
  const [selected, setSelected] = useState<string | null>(null)
  const [view, setView] = useState<'matrix' | 'list'>('matrix')
  const [editing, setEditing] = useState<Task | null>(null)
  const [draft, setDraft] = useState<Draft>({ title: '', categoryId: '1', date: offsetDate(1), difficulty: 'low' })
  const [notice, setNotice] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const board = useRef<HTMLElement>(null)
  const addButton = useRef<HTMLButtonElement>(null)
  const categoryById = new Map(categories.map(category => [category.id, category]))
  const visibleCategories = categories.filter(category => category.visible)
  const visibleTasks = tasks.filter(task => categoryById.get(task.categoryId)?.visible)
  const ordered = visibleTasks.filter(task => selected === null || task.categoryId === selected).sort((a, b) => Number(a.done) - Number(b.done) || a.date.localeCompare(b.date))
  const active = ordered.filter(task => !task.done)
  const urgent = active.filter(task => daysUntil(task.date) <= 2)
  const done = ordered.length - active.length
  const scope = selected === null ? 'All visible categories' : categoryById.get(selected)?.name
  const emptyMessage = visibleCategories.length ? 'No assignments match this category.' : 'Show a category to see its assignments.'

  function open(task?: Task) {
    returnFocus.current = document.activeElement as HTMLElement
    setEditing(task ?? null)
    setDraft(task ?? { title: '', categoryId: selected ?? visibleCategories[0]?.id ?? categories[0].id, date: offsetDate(1), difficulty: 'low' })
    dialog.current?.showModal()
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.title.trim() || !categoryById.has(draft.categoryId)) return
    const task = { ...draft, title: draft.title.trim(), id: editing?.id ?? crypto.randomUUID(), done: editing?.done ?? false }
    setTasks(previous => editing ? previous.map(item => item.id === editing.id ? task : item) : [...previous, task])
    setNotice(editing ? 'Assignment updated.' : 'Assignment added.')
    dialog.current?.close()
  }

  function toggleDone() {
    if (!editing) return
    setTasks(previous => previous.map(task => task.id === editing.id ? { ...task, done: !task.done } : task))
    setNotice(editing.done ? 'Assignment reopened.' : 'Assignment marked complete.')
    dialog.current?.close()
  }

  return <>
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex min-h-[68px] max-w-[1336px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-[11px] bg-pine text-white"><Icon name="logo" size={21}/></span><span className="font-display text-lg font-extrabold tracking-[-.035em]">Deadline<span className="text-pine"> Desk</span></span></div>
        <button ref={addButton} className={primary} onClick={() => open()}><Icon name="plus" size={18}/> <span className="hidden sm:inline">Add assignment</span><span className="sm:hidden">Add<span className="sr-only"> assignment</span></span></button>
      </div>
    </header>

    <main className="mx-auto max-w-[1336px] px-4 pt-6 pb-8 sm:px-8 lg:px-12">
      <section className="relative isolate overflow-hidden rounded-[22px] border border-[#d4e3d3] bg-[#e6f0e4] px-6 py-6 sm:px-8">
        <PlannerArt />
        <div className="relative max-w-[640px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c7dbc8] bg-[#f3f8f1] px-3 py-1 text-xs font-extrabold tracking-[.13em] text-pine"><span className="size-1.5 rounded-full bg-[#528562]"/> STUDENT PLANNER</span>
          <h1 className="mt-2.5 font-display text-[clamp(2rem,4vw,2.9rem)] leading-[1.12] font-extrabold tracking-[-.055em]">Your assignment planner</h1>
          <p className="mt-2.5 max-w-[440px] text-[15px] leading-6 text-muted md:max-w-[360px] lg:max-w-[440px]">Group assignments your way, then focus on the categories that matter to you.</p>
        </div>
      </section>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[276px_minmax(0,1fr)] xl:grid-cols-[290px_minmax(0,1fr)]">
        <aside className="grid min-w-0 gap-4">
          <Panel className="p-4 sm:p-5">
            <div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9f2e7] text-pine"><Icon name="layers" size={20}/></span><div><h2 className="font-display text-lg font-extrabold tracking-[-.025em]">My categories</h2><p className="text-sm text-muted">{visibleCategories.length} of {categories.length} visible</p></div></div>
            <CategoryEditor categories={categories} onSave={next => {
              setCategories(next)
              if (selected !== null && !next.some(category => category.id === selected && category.visible)) setSelected(null)
              setNotice('Category preferences saved.')
            }}/>
            <div role="group" aria-label="Filter assignments by category" className="mt-4 grid gap-1 border-t border-line pt-3">
              {[{ id: null, name: 'All categories', color: 0 }, ...visibleCategories].map(category => {
                const count = category.id === null ? visibleTasks.length : visibleTasks.filter(task => task.categoryId === category.id).length
                return <button key={category.id ?? 'all'} type="button" aria-pressed={selected === category.id} onClick={() => setSelected(category.id)} className={`flex min-h-11 min-w-0 items-center gap-2 rounded-xl px-2.5 text-left text-sm ${selected === category.id ? 'bg-[#e9f2e7] font-bold text-pine' : 'font-semibold text-muted hover:bg-[#f3f6f0]'}`}>
                  {category.id === null ? <Icon name="grid" size={15}/> : <span className="grid w-[15px] shrink-0 place-items-center"><CategoryDot color={category.color}/></span>}
                  <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{category.name}</span><span aria-label={`${count} assignments`} className="grid min-h-6 min-w-6 shrink-0 place-items-center rounded-full bg-white px-1 text-xs font-bold text-pine">{count}</span>
                </button>
              })}
            </div>
            {!visibleCategories.length && <p className="mt-2 text-sm text-muted">All categories are hidden. Open customization to show them again.</p>}
          </Panel>
          <Panel className="flex gap-3 p-4"><span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#faefdb] text-[#75501d]"><Icon name="bulb" size={18}/></span><div><h2 className="font-display text-sm font-extrabold">Make it yours</h2><p className="mt-1 text-sm leading-5 text-muted">Try adding “Group projects” or hiding a subject you don’t need this week.</p></div></Panel>
        </aside>

        <div className="grid min-w-0 gap-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {([
          { label: 'Assignments in view', value: ordered.length, icon: 'layers', tint: 'bg-[#e9f2e7] text-pine' },
          { label: 'Needs attention', value: urgent.length, icon: 'clock', tint: 'bg-[#faefdb] text-[#75501d]' },
          { label: 'Completed', value: done, icon: 'check', tint: 'bg-[#ede7f5] text-[#614d77]' },
        ] as const).map(stat => <div key={stat.label} className="flex min-h-[71px] items-center gap-3.5 rounded-2xl border border-line bg-white px-4 py-2.5"><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${stat.tint}`}><Icon name={stat.icon} size={20}/></span><div><p className="text-sm leading-5 font-medium text-muted">{stat.label}</p><p className="font-display text-[23px] leading-6 font-extrabold">{stat.value}</p></div></div>)}
      </div>

        <Panel className="min-w-0 px-4 pt-4 pb-4 sm:px-5 sm:pt-5">
          <section ref={board} tabIndex={-1} aria-labelledby="board-title">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0"><h2 id="board-title" className="font-display text-[21px] font-extrabold tracking-[-.035em]">{view === 'matrix' ? 'Priority matrix' : 'Assignment list'}</h2><p aria-live="polite" className="mt-0.5 text-sm text-muted [overflow-wrap:anywhere]">{scope} · {ordered.length} {ordered.length === 1 ? 'assignment' : 'assignments'}</p></div>
              <div role="group" aria-label="Assignment view" className="inline-flex rounded-xl bg-[#eff2ed] p-0.5">
                {(['matrix', 'list'] as const).map(mode => <button key={mode} type="button" aria-pressed={view === mode} onClick={() => setView(mode)} className={`inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-3 text-sm font-bold capitalize ${view === mode ? 'bg-white text-pine shadow-sm' : 'text-muted hover:bg-white/60'}`}><Icon name={mode === 'matrix' ? 'grid' : 'list'} size={15}/>{mode}</button>)}
              </div>
            </div>
            {view === 'matrix' ? <div className="mt-4 sm:mt-5 sm:grid sm:grid-cols-[28px_minmax(0,1fr)]">
              <div className="hidden items-center justify-center gap-2 text-sm font-bold text-muted sm:flex sm:flex-col"><Icon name="up" size={16}/><span className="rotate-180 [writing-mode:vertical-rl]">Urgency</span></div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {quadrants.map(quadrant => {
                  const items = active.filter(task => (daysUntil(task.date) <= 2) === quadrant.urgent && task.difficulty === quadrant.difficulty)
                  return <section key={quadrant.title} className={`min-h-[127px] rounded-[14px] border p-2.5 sm:p-3 ${quadrant.bg} ${quadrant.border}`}>
                    <div className="mb-2.5 flex items-center gap-2.5"><span className={`grid size-9 shrink-0 place-items-center rounded-[10px] ${quadrant.tone}`}><Icon name={quadrant.icon} size={17}/></span><div className="min-w-0 flex-1"><h3 className="font-display text-[15px] leading-5 font-extrabold">{quadrant.title}</h3><p className="text-sm leading-5 text-muted">{quadrant.detail}</p></div><span aria-label={`${items.length} assignments`} className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${quadrant.tone}`}>{items.length}</span></div>
                    <div className="grid gap-2">{items.length ? items.map(task => <TaskCard key={task.id} task={task} category={categoryById.get(task.categoryId)} edit={open}/>) : <p className="rounded-xl border border-dashed border-black/15 p-3 text-sm text-muted">No assignments here.</p>}</div>
                  </section>
                })}
              </div>
              <div className="col-start-2 mt-2.5 hidden items-center justify-center gap-2 text-sm font-bold text-muted sm:flex">Difficulty <Icon name="right" size={16}/></div>
            </div> : <div className="mt-5 grid gap-2">{ordered.length ? ordered.map(task => <TaskCard key={task.id} task={task} category={categoryById.get(task.categoryId)} edit={open}/>) : <p className="text-sm text-muted">{emptyMessage}</p>}</div>}
          </section>
        </Panel>

        <aside className="grid min-w-0 items-start gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <Panel className="p-4 sm:p-5">
            <div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9f2e7] text-pine"><Icon name="calendar" size={20}/></span><div><h2 className="font-display text-[17px] font-extrabold tracking-[-.025em]">Upcoming deadlines</h2><p className="text-sm text-muted">Next in your queue</p></div></div>
            <div className="mt-3 divide-y divide-line">
              {active.slice(0, 4).map(task => {
                const [month, day] = dateLabel(task.date).split(' ')
                return <button key={task.id} onClick={() => open(task)} className="flex min-h-[62px] w-full items-center gap-2.5 text-left hover:bg-[#f7f8f4]">
                  <span className="flex w-10 shrink-0 flex-col items-center rounded-[9px] bg-[#eff3ed] py-1 text-pine"><span className="text-xs leading-4 font-bold uppercase">{month}</span><span className="font-display text-base leading-5 font-extrabold">{day}</span></span>
                  <span className="min-w-0 flex-1 [overflow-wrap:anywhere]"><span className="block text-sm leading-5 font-bold">{task.title}</span><span className="block text-sm leading-5 text-muted">{categoryById.get(task.categoryId)?.name}</span></span>
                  {daysUntil(task.date) <= 1 && <span className="rounded-md bg-[#fff0e8] px-1.5 py-1 text-xs font-bold text-[#923c26]">{dueLabel(task.date)}</span>}
                </button>
              })}
              {!active.length && <p className="py-4 text-sm text-muted">{ordered.length ? 'You’re all caught up!' : emptyMessage}</p>}
            </div>
            <button onClick={() => { setView('list'); board.current?.focus() }} className={`mt-2 w-full ${secondary}`}>Open assignment list <Icon name="right" size={16}/></button>
          </Panel>
          <Panel className="flex gap-3 p-4"><span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#faefdb] text-[#75501d]"><Icon name="bulb" size={18}/></span><div><h2 className="font-display text-sm font-extrabold">How the matrix works</h2><p className="mt-1 text-sm leading-5 text-muted">Assignments due in 2 days or less go on top. Harder work goes on the right, so you can spot what needs a head start.</p></div></Panel>
        </aside>
        </div>
      </div>
      <footer className="mt-4 text-sm text-muted">Classroom prototype · Changes reset on refresh.</footer>
    </main>

    <p className="sr-only" role="status">{notice}</p>
    <dialog ref={dialog} aria-labelledby="dialog-title" onClose={() => {
      const target = returnFocus.current
      if (target?.isConnected) target.focus()
      else addButton.current?.focus()
    }} className={`${dialogStyle} max-w-md`}>
      <div className="mb-4 flex items-center justify-between gap-2"><h2 id="dialog-title" className="font-display text-xl font-extrabold">{editing ? 'Edit assignment' : 'Add assignment'}</h2><button type="button" aria-label="Close dialog" className="grid size-11 shrink-0 place-items-center rounded-xl hover:bg-[#eff3ed]" onClick={() => dialog.current?.close()}><Icon name="close"/></button></div>
      <form onSubmit={save} className="grid gap-3">
        <label className="grid gap-1.5 text-sm font-bold">Assignment name<input autoFocus required maxLength={80} className={field} placeholder="e.g. Research essay" value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })}/></label>
        <label className="grid gap-1.5 text-sm font-bold">Category<select required className={field} value={draft.categoryId} onChange={e => setDraft({ ...draft, categoryId: e.target.value })}>{categories.map(category => <option key={category.id} value={category.id}>{category.name}{category.visible ? '' : ' (hidden)'}</option>)}</select></label>
        {!categoryById.get(draft.categoryId)?.visible && <p className="text-sm text-muted">This assignment won’t appear until you show its category.</p>}
        <div className="grid gap-3 min-[380px]:grid-cols-2">
          <label className="grid min-w-0 gap-1.5 text-sm font-bold">Due date<input type="date" required className={field} value={draft.date} onChange={e => setDraft({ ...draft, date: e.target.value })}/></label>
          <label className="grid min-w-0 gap-1.5 text-sm font-bold">Difficulty<select className={field} value={draft.difficulty} onChange={e => setDraft({ ...draft, difficulty: e.target.value as Draft['difficulty'] })}><option value="low">Low difficulty</option><option value="high">High difficulty</option></select></label>
        </div>
        <div className="mt-3 flex flex-wrap justify-end gap-2">
          {editing && <button type="button" onClick={toggleDone} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line px-3 text-sm font-bold text-pine hover:bg-[#eff5ed]"><Icon name="check" size={16}/>{editing.done ? 'Reopen assignment' : 'Mark complete'}</button>}
          <button type="submit" className={primary}>{editing ? 'Save changes' : 'Add assignment'}</button>
        </div>
      </form>
    </dialog>
  </>
}
