import { useRef, useState } from 'react'

const assetPathPrefix = '/assets'
const slides = ['5b002.png', '5b84a.png', '74e05.png']
const collections = [
  ['aee27.png', 'Stone wall and vanity'],
  ['a12e2.png', 'Tiled interior with topiary'],
  ['d62bb.png', 'Floating vanity and tiled floor'],
]
const products = [
  ['57e61.png', 'Gray plank tile'],
  ['5ace6.png', 'Dark mosaic tile'],
  ['49e92.png', 'Soft gray tile'],
  ['234ad.png', 'Mixed wood tile'],
]
const campaigns = [
  ['with 이나영', 'da446.png'],
  ['with 차준환', '6f065.png'],
  ['탑텐키즈 25', '99e2a.png'],
  ['balance', 'eabc0.png'],
]
const nav = ['home', 'about', 'collections', 'shop', 'contact']
const footer = [
  ['Customer services', 'Help & Contact', 'Returns & Refunds', 'Online Stores', 'Terms & Conditions'],
  ['company', 'about us', 'blog', 'order tracking', 'FAQs', 'contact'],
  ['social media', 'facebook', 'instagram', 'twitter', 'tumblr', 'likedin'],
  ['archive', 'clay', 'design', 'new', 'plaster', 'uncategrized'],
]

function Art({ file, alt = '', className = '', eager = false }: { file: string; alt?: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className={`grid place-items-center bg-[#dedbd6] p-2 text-center text-sm text-[#333] ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined}>Image unavailable</span>
    : <img src={`${assetPathPrefix}/${file}`} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} draggable={false} onError={() => setFailed(true)} />
}

const cover = 'absolute inset-0 size-full object-cover'

function Title({ id }: { id: string }) {
  return <div className="flex flex-col items-center gap-[var(--title-gap)]">
    <h2 id={id} className="font-noto-thin text-[clamp(26px,1.98vw,38px)] font-thin uppercase">join our newsletter</h2>
    <Art file="e0490.svg" />
  </div>
}

function Hero() {
  const [slide, setSlide] = useState(0)
  const start = useRef<number | null>(null)
  function step(by: number) {
    setSlide(current => (current + by + slides.length) % slides.length)
  }
  return (
    <section aria-label="Featured interiors" aria-roledescription="carousel"
      className="relative isolate mx-[var(--gutter)] h-[clamp(460px,44.27vw,850px)] touch-pan-y overflow-hidden bg-[#4a453d] text-white"
      onPointerDown={event => {
        if (!(event.target as HTMLElement).closest('button, a')) start.current = event.clientX
      }}
      onPointerUp={event => {
        if (start.current !== null && Math.abs(event.clientX - start.current) > 45) step(event.clientX < start.current ? 1 : -1)
        start.current = null
      }}
      onPointerCancel={() => { start.current = null }}
      onPointerLeave={() => { start.current = null }}>
      <div className="absolute inset-0 flex transition-transform duration-300 ease-[cubic-bezier(0,0,.58,1)]" style={{ transform: `translateX(-${slide * 100}%)` }} aria-hidden="true">
        {slides.map((file, index) => <div className="relative w-full shrink-0" key={file}>
          <Art file={file} className={cover} eager={index === 0} />
          <div className="absolute inset-0 bg-[linear-gradient(270deg,transparent_34.973%,rgba(0,0,0,.6)_72.473%),linear-gradient(90deg,rgba(0,0,0,.4),rgba(0,0,0,.4))]" />
        </div>)}
      </div>
      <div className="absolute inset-y-0 left-[12%] right-[12%] flex flex-col items-start justify-center gap-[clamp(12px,1.05vw,20px)] sm:left-[8.82%]">
        <h1 className="text-[clamp(35px,4.0625vw,78px)] leading-[1.19] uppercase">Guisque<br />molestia porta</h1>
        <Art file="2ad84.svg" />
        <p className="max-w-[min(100%,546px,48vw)] text-[16px] leading-7 max-sm:max-w-full">lobortis, lobortis, risus leo. Praesent luctus eget est. odio sodales. luctus faucibus amet, amet, dolor ex sed massa quis</p>
        <a href="#collections" className="group ml-0.5 flex min-h-11 w-[166px] items-center justify-between border border-[#6b6b6b] bg-black px-5 font-noto-bold text-[20px] font-bold text-white transition-colors duration-300 hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black">버튼
          <span className="relative size-6"><Art file="bb1a9.svg" className="absolute inset-0 group-hover:opacity-0 group-focus-visible:opacity-0" /><Art file="b132d.svg" className="absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" /></span>
        </a>
      </div>
      {([['Previous slide', '84f15.svg', -1], ['Next slide', '8653f.svg', 1]] as const).map(([label, file, direction]) =>
        <button key={file} type="button" aria-label={label} onClick={() => step(direction)} className={`absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center lg:h-[120px] lg:w-[111px] ${direction < 0 ? 'left-0' : 'right-0'}`}>
          <Art file={file} className="absolute top-1/2 left-1/2 max-w-none -translate-1/2 scale-[.4] lg:scale-100" eager />
        </button>)}
      <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-[5px]">
        {slides.map((file, index) => <button key={file} type="button" aria-label={`Slide ${index + 1}`} aria-current={slide === index ? 'true' : undefined} onClick={() => setSlide(index)} className="grid min-h-11 min-w-11 cursor-pointer place-items-center">
          <span className={`h-[5px] w-[40px] transition-colors duration-300 ${slide === index ? 'bg-white' : 'bg-[#666]'}`} />
        </button>)}
      </div>
      <span className="sr-only" aria-live="polite">Slide {slide + 1} of {slides.length}</span>
    </section>
  )
}

function Campaigns({ openPreview }: { openPreview: (title: string, file: string) => void }) {
  const [tab, setTab] = useState(0)
  const [title, file] = campaigns[tab]
  return <section aria-label="Campaigns" className="relative isolate flex flex-col items-center gap-[clamp(24px,2.865vw,55px)] bg-[#e4e9ef] px-4 py-[clamp(38px,3.125vw,60px)]">
    <Art file="00bcf.png" className={`${cover} -z-10`} />
    <div role="tablist" aria-label="Campaigns" className="grid w-full max-w-[600px] grid-cols-4">
      {campaigns.map(([label], index) => <button key={label} id={`campaign-${index}`} aria-controls="campaign-panel" aria-selected={tab === index} tabIndex={tab === index ? 0 : -1} role="tab" type="button" onClick={() => setTab(index)} onKeyDown={event => {
        const next = event.key === 'ArrowRight' ? (tab + 1) % campaigns.length
          : event.key === 'ArrowLeft' ? (tab + campaigns.length - 1) % campaigns.length
          : event.key === 'Home' ? 0 : event.key === 'End' ? campaigns.length - 1 : null
        if (next === null) return
        event.preventDefault()
        setTab(next)
        document.getElementById(`campaign-${next}`)?.focus()
      }} className={`min-h-11 cursor-pointer border-b px-1 text-[16px] uppercase transition-colors duration-[1022ms] ${tab === index ? 'border-black text-black' : 'border-[#ddd] text-[#595959]'}`}>{label}</button>)}
    </div>
    <div id="campaign-panel" role="tabpanel" aria-labelledby={`campaign-${tab}`} className="relative aspect-[2/1] w-full max-w-[800px] bg-[#d9d9d9] lg:w-[42.4%]">
      {campaigns.map(([label, image], index) => <div key={image} aria-hidden={index !== tab} className={`absolute inset-0 transition-opacity duration-[1022ms] ${index === tab ? 'opacity-100' : 'opacity-0'}`}><Art file={image} alt={label} className={cover} /></div>)}
      <button type="button" aria-label={`Preview ${title}`} onClick={() => openPreview(title, file)} className="absolute top-1/2 left-1/2 -translate-1/2 cursor-pointer text-white"><Art file="f8388.svg" /></button>
    </div>
  </section>
}

export default function App() {
  const menu = useRef<HTMLDialogElement>(null)
  const modal = useRef<HTMLDialogElement>(null)
  const [overlay, setOverlay] = useState<{ title: string; file: string } | 'newsletter' | null>(null)
  const [cart, setCart] = useState<number[]>([])
  const [notice, setNotice] = useState('')
  function openPreview(title: string, file: string) {
    setOverlay({ title, file })
    modal.current?.showModal()
  }
  return <div id="home" className="min-h-dvh bg-white font-noto text-black">
    <header className="flex h-[clamp(65px,5.208vw,100px)] items-center justify-between gap-4 px-[var(--gutter)]">
      <a href="#home" className="flex min-h-11 items-center" aria-label="BRDG home"><Art file="c517b.png" className="h-auto w-[clamp(115px,8.39vw,161px)]" eager /></a>
      <div className="flex items-center gap-[clamp(8px,1.55vw,30px)]">
        <nav aria-label="Main navigation" className="hidden items-center gap-[clamp(22px,2.6vw,50px)] px-2.5 text-[14px] tracking-[1.54px] text-[#333] uppercase md:flex">
          {nav.map(label => <a key={label} href={`#${label}`} className="grid min-h-11 place-items-center hover:underline">{label}</a>)}
        </nav>
        <button type="button" onClick={() => menu.current?.showModal()} className="cursor-pointer" aria-label="Open menu" aria-haspopup="dialog"><Art file="8a775.svg" eager /></button>
      </div>
    </header>
    <main>
      <Hero />
      <section id="collections" aria-labelledby="collections-heading" className="flex flex-col items-center gap-[clamp(30px,3.646vw,70px)] px-[var(--gutter)] pt-[clamp(60px,7.8125vw,150px)] pb-[var(--section-pad)]">
        <Title id="collections-heading" />
        <div className="grid w-full max-w-[1140px] grid-cols-1 gap-[clamp(20px,2.08vw,40px)] sm:grid-cols-3 lg:w-[61.3%]">
          {collections.map(([file, alt]) => <article key={file} className="text-[#525252] uppercase">
            <div className="relative aspect-[353.333/500] bg-[#e0dcd5]"><Art file={file} alt={alt} className={cover} /></div>
            <h3 className="mt-[clamp(10px,1vw,19px)] font-noto-thin text-[22px] font-thin">Wooden furniture</h3>
            <p className="mt-2.5 font-noto-medium text-[13px] font-medium">living room</p>
          </article>)}
        </div>
      </section>
      <div className="flex h-[clamp(90px,9.375vw,180px)] items-center overflow-hidden whitespace-nowrap" aria-label="We make things in need">
        <div aria-hidden="true" className="flex gap-[.14em] font-erica text-[clamp(59px,6.25vw,120px)] leading-none uppercase">
          {[0, 1, 2].map(i => <span key={i}>we make <span className="text-white [-webkit-text-stroke:1.5px_black]">things in need</span></span>)}
        </div>
      </div>
      <section id="about" aria-labelledby="about-heading" className="relative isolate bg-[#443b31] px-[var(--gutter)] py-[var(--section-pad)] text-white">
        <Art file="fc2ed.png" className={`${cover} -z-10`} />
        <div className="mx-auto grid w-full max-w-[1154px] items-center gap-[clamp(26px,2.605vw,50px)] md:grid-cols-[700fr_404fr] lg:w-[62%]">
          <div className="relative aspect-[7/4] bg-[#3e382f]">
            <Art file="64a38.png" alt="Tiled bathroom" className={cover} />
            <button type="button" aria-label="Preview the interior" onClick={() => openPreview('Quisque polest pad', '64a38.png')} className="group absolute top-1/2 left-1/2 size-[123px] -translate-1/2 scale-[.76] cursor-pointer lg:scale-100">
              <Art file="dfe9c.svg" className="absolute inset-0" />
              <Art file="492f5.svg" className="absolute inset-0 opacity-0 transition-opacity duration-[1022ms] group-hover:opacity-100" />
            </button>
          </div>
          <div className="flex flex-col items-start gap-[var(--title-gap)]">
            <h2 id="about-heading" className="font-noto-thin text-[clamp(28px,1.98vw,38px)] leading-[1.2] font-thin uppercase">Quisque<br />polest pad</h2>
            <Art file="4ddbc.svg" />
            <p className="max-w-[390px] font-noto-thin text-[14px] leading-[22px] font-thin">Nunc a egestas lacus. Lorem ipsum dolor sit amet, consectetur zunc egestas lacus. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
      </section>
      <section id="shop" aria-labelledby="shop-heading" className="flex flex-col items-center gap-[clamp(40px,4.167vw,80px)] px-[var(--gutter)] py-[var(--section-pad)]">
        <Title id="shop-heading" />
        <div className="grid w-full max-w-[1200px] grid-cols-2 gap-x-[clamp(16px,1.35vw,26px)] gap-y-10 md:grid-cols-4 lg:w-[64.5%]">
          {products.map(([file, alt], index) => <article key={file} className="group min-w-0 uppercase">
            <div className="relative aspect-[280/370] bg-[#e0dcd5]">
              <Art file={file} alt={alt} className={cover} />
              {index === 1 && <span className="absolute -top-[17px] left-[clamp(10px,1vw,20px)] grid w-[90px] place-items-center bg-black px-2 py-2.5 text-[12px] text-white">sale</span>}
              <div className="pointer-events-none absolute inset-0 bg-white opacity-0 transition-opacity duration-[1022ms] group-focus-within:opacity-30 group-hover:opacity-30" />
              <button type="button" aria-label={`Add ${alt} to cart`} onClick={() => {
                setCart(items => [...items, index])
                setNotice(`${alt} added to your demo cart.`)
              }} className="absolute top-1/2 left-1/2 min-h-11 max-w-[calc(100%-10px)] -translate-1/2 cursor-pointer bg-black px-[clamp(8px,1.5vw,30px)] text-[12px] whitespace-nowrap text-white uppercase [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:transition-opacity [@media(hover:hover)]:duration-[1022ms] [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100">add to cart</button>
            </div>
            <h3 className="mt-[clamp(8px,1vw,19px)] font-noto-thin text-[22px] font-thin">Cementine</h3>
            <p className="mt-2 text-[16px] text-[#777]">$250.0</p>
          </article>)}
        </div>
        <p className={notice ? 'text-sm' : 'sr-only'} role="status">{notice}</p>
      </section>
      <Campaigns openPreview={openPreview} />
      <section id="contact" aria-labelledby="newsletter-heading" className="flex flex-col items-center gap-[var(--title-gap)] bg-[#e6e6e6] px-[var(--gutter)] py-[clamp(55px,5.73vw,110px)]">
        <Title id="newsletter-heading" />
        <form className="flex w-full max-w-[822px] lg:w-[44.2%]" onSubmit={event => {
          event.preventDefault()
          setOverlay('newsletter')
          modal.current?.showModal()
        }}>
          <input type="email" autoComplete="email" required aria-label="Email address" placeholder="enter your email" className="min-w-0 flex-1 bg-white px-[clamp(14px,1.56vw,30px)] py-[clamp(12px,1.04vw,20px)] text-[clamp(16px,1.15vw,22px)] placeholder:font-noto-thin placeholder:font-thin placeholder:text-[#666] placeholder:uppercase focus-visible:outline-offset-[-2px]" />
          <button type="submit" className="min-h-11 w-[25%] min-w-26 cursor-pointer bg-black p-2 font-noto-bold text-[clamp(15px,1.15vw,22px)] font-bold text-white uppercase">subcribe</button>
        </form>
      </section>
    </main>
    <footer className="relative bg-black px-[var(--gutter)] pt-[clamp(44px,4.17vw,80px)] pb-[30px] text-[14px] text-white">
      <div className="mx-auto w-full max-w-[1200px] lg:w-[64.5%]">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 border-b border-white pb-[clamp(34px,3.65vw,70px)] md:grid-cols-4">
          {footer.map(([heading, ...rows]) => <div key={heading}>
            <h2 className="mb-2.5 font-noto-bold font-bold tracking-[2.8px] uppercase">{heading}</h2>
            <ul className="font-noto-thin leading-[27px] font-thin capitalize">{rows.map(row => <li key={row}>{row}</li>)}</ul>
          </div>)}
        </div>
        <p className="mt-2.5 pr-14 font-noto-thin font-thin uppercase">ⓒ copyright qode interactive</p>
      </div>
      <a href="#home" aria-label="Back to top" className="absolute right-[var(--gutter)] bottom-[30px] size-[60px]"><Art file="8134c.svg" className="absolute top-1/2 left-1/2 max-w-none -translate-1/2" /></a>
    </footer>

    <dialog ref={menu} aria-label="Site menu" className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(340px,100%)] max-w-none overflow-visible bg-[#171717] text-white backdrop:bg-black/50 open:animate-[menu-in_.3s_ease-out]">
      <div className="relative bg-black px-5 py-[30px]">
        <Art file="cb103.png" className="mb-3 size-8" />
        <p className="font-noto-medium text-[14px] font-medium uppercase">web desinger</p>
        <p className="font-noto-light text-[12px] font-light">web_design02@green.com</p>
        <Art file="9c4c3.svg" className="absolute top-[30px] right-5" />
        <button autoFocus type="button" aria-label="Close menu" onClick={() => menu.current?.close()} className="absolute top-5 right-13 grid size-11 cursor-pointer place-items-center sm:right-auto sm:left-[-70px]"><Art file="0ed70.svg" className="max-w-none" /></button>
      </div>
      <nav aria-label="Menu navigation" className="p-5">
        {nav.map(label => <a key={label} href={`#${label}`} onClick={() => menu.current?.close()} className="flex min-h-11 items-center justify-between border-b border-white/20 font-noto-medium text-[16px] font-medium uppercase">{label}<Art file="8a0cb.svg" /></a>)}
      </nav>
      {cart.length > 0 && <div className="px-5 text-sm"><p>Demo cart · {cart.length} {cart.length === 1 ? 'item' : 'items'}</p><button type="button" onClick={() => { setCart([]); setNotice('Demo cart cleared.') }} className="min-h-11 cursor-pointer underline">Clear cart</button></div>}
    </dialog>

    <dialog ref={modal} aria-labelledby="modal-title" className="m-auto w-[min(700px,calc(100%-32px))] max-w-none overflow-auto rounded-[20px] bg-white text-[#3a3a3a] backdrop:bg-black/60" onClick={event => { if (event.target === event.currentTarget) modal.current?.close() }}>
      <div className="relative">
        <button autoFocus type="button" aria-label="Close dialog" onClick={() => modal.current?.close()} className="absolute top-2 right-2 z-10 size-11 cursor-pointer rounded-full bg-white text-2xl text-black">×</button>
        {overlay === 'newsletter' ? <div className="grid sm:grid-cols-2">
          <div className="relative min-h-32 bg-[#dedbd6]"><Art file="714bd.png" className={cover} /></div>
          <div className="flex flex-col gap-[22px] p-[30px]">
            <div><p className="font-noto-bold text-[14px] font-bold uppercase">login</p><h2 id="modal-title" className="font-noto-thin text-[33px] font-thin uppercase">welcome back</h2></div>
            <p role="status" className="text-sm">This is a prototype. No subscription was saved and sign-in is not connected.</p>
            <div className="grid gap-2.5 font-noto-thin text-[14px] font-thin uppercase">
              <p className="bg-[#e8e8e8] p-2.5">email or username</p><p className="bg-[#e8e8e8] p-2.5">passward</p>
            </div>
            <div className="grid gap-2.5 text-center font-noto-bold text-[14px] font-bold uppercase">
              <p className="bg-black p-2.5 text-white">LOGIN</p><p className="border border-black p-2.5">login with GOOGLE</p>
              <div className="flex flex-wrap justify-between gap-2 font-noto font-normal"><span>회원이 아닌가요?</span><span>아이디/비밀번호 찾기</span></div>
            </div>
          </div>
        </div> : overlay && <div>
          <div className="relative aspect-video bg-[#dedbd6]"><Art key={overlay.file} file={overlay.file} alt={overlay.title} className={cover} /></div>
          <div className="p-5"><h2 id="modal-title" className="text-xl uppercase">{overlay.title}</h2><p className="mt-1 text-sm">Image preview · no video was provided.</p></div>
        </div>}
      </div>
    </dialog>
  </div>
}
