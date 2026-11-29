import { useMemo, useState } from 'react'
import { Search, ShoppingBag, Menu, X, ArrowUpRight, ChevronDown, SlidersHorizontal, Plus, Minus, Trash2, Sparkles, ShieldCheck, Truck, Eye, Heart } from 'lucide-react'
import productsData from './products.json'

type Product = {
  sku:string; name:string; category:string; subcategory:string; brand:string; description:string;
  gender:string; material:string; color:string; size:string; feature:string; power:string;
  mrp:number; price:number; stock:number; source:string; status:string
}
const products = productsData as Product[]
const categories = ['All','Power Eyeglasses','Non-Power Eyeglasses','Sunglasses','Contact Lenses','Optical Lenses','Accessories','Kids Collection']
const images = [
  'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85',
]
const money = (n:number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)

function App() {
  const [category,setCategory] = useState('All')
  const [query,setQuery] = useState('')
  const [cart,setCart] = useState<Record<string,number>>(() => {
    try { return JSON.parse(localStorage.getItem('ko-cart') || '{}') } catch { return {} }
  })
  const [cartOpen,setCartOpen] = useState(false)
  const [mobileOpen,setMobileOpen] = useState(false)
  const [selected,setSelected] = useState<Product|null>(null)
  const [sort,setSort] = useState('featured')
  const [notice,setNotice] = useState('')
  const [wishlist,setWishlist] = useState<string[]>([])
  const count = Object.values(cart).reduce((a,b)=>a+b,0)
  const filtered = useMemo(() => products.filter(p => p.status === 'Draft' &&
    (category === 'All' || p.category === category) &&
    `${p.name} ${p.brand} ${p.category} ${p.subcategory}`.toLowerCase().includes(query.toLowerCase())
  ).sort((a,b)=> sort==='low' ? a.price-b.price : sort==='high' ? b.price-a.price : 0),[category,query,sort])
  const cartItems = products.filter(p => cart[p.sku])
  const subtotal = cartItems.reduce((sum,p)=>sum+p.price*cart[p.sku],0)
  const saveCart = (next:Record<string,number>) => { setCart(next); localStorage.setItem('ko-cart',JSON.stringify(next)) }
  const add = (p:Product) => { saveCart({...cart,[p.sku]:(cart[p.sku]||0)+1}); setNotice(`${p.name} added to bag`); setTimeout(()=>setNotice(''),2200) }
  const qty = (sku:string,delta:number) => { const n=(cart[sku]||0)+delta; const next={...cart}; if(n<=0) delete next[sku]; else next[sku]=n; saveCart(next) }
  const checkout = () => {
    const lines = cartItems.map(p=>`${p.name} (${p.sku}) x ${cart[p.sku]} — ${money(p.price*cart[p.sku])}`).join('\\n')
    const message = `Hello Krishna Opticals, I would like to enquire about these products:\\n${lines}\\nSubtotal: ${money(subtotal)}\\nPlease confirm availability and delivery.`
    // Replace the placeholder with the store's WhatsApp number, including country code.
    const whatsappNumber = ''
    if (!whatsappNumber) { setNotice('Add your WhatsApp number in App.tsx to enable order enquiries.'); return }
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,'_blank')
  }
  return <div className="app-shell">
    <div className="announcement"><span>COMPLIMENTARY SHIPPING ON QUALIFYING ORDERS</span><i/> <span>CRAFTED FOR YOUR EVERYDAY VISION</span></div>
    <header className="header">
      <button className="icon-btn mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
      <a className="brand" href="#"><span className="brand-mark">K<span>O</span></span><span className="brand-copy"><b>KRISHNA OPTICALS</b><small>VISION MEETS DESIGN</small></span></a>
      <nav className={mobileOpen?'nav nav-open':'nav'}>
        {categories.slice(1,5).map(c=><button key={c} className={category===c?'nav-link active':'nav-link'} onClick={()=>{setCategory(c);setMobileOpen(false);document.getElementById('collection')?.scrollIntoView({behavior:'smooth'})}}>{c.replace(' Eyeglasses','')}</button>)}
        <button className="nav-link" onClick={()=>{setCategory('All');document.getElementById('collection')?.scrollIntoView({behavior:'smooth'})}}>Explore all</button>
      </nav>
      <div className="header-actions">
        <label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search eyewear"/></label>
        <button className="bag-btn" onClick={()=>setCartOpen(true)} aria-label="Open shopping bag"><ShoppingBag size={19}/><span>Bag</span><b>{count}</b></button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> THE ART OF SEEING</div>
          <h1>See the world<br/><em>in a new light.</em></h1>
          <p>Thoughtfully selected eyewear where precision, personality and modern design come together.</p>
          <div className="hero-actions"><button className="btn btn-gold" onClick={()=>{setCategory('All');document.getElementById('collection')?.scrollIntoView({behavior:'smooth'})}}>Discover the collection <ArrowUpRight size={17}/></button><span className="hero-note">EYEWEAR, ELEVATED.</span></div>
          <div className="hero-stats"><div><b>01</b><span>Curated design</span></div><div><b>02</b><span>Everyday comfort</span></div><div><b>03</b><span>Personal expression</span></div></div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="hero-image"><img src={images[0]} alt="Editorial eyewear styling"/></div>
          <div className="metal-tag"><span>THE SIGNATURE EDIT</span><b>01 / 04</b></div>
          <div className="floating-seal"><Eye size={22}/><span>LOOK<br/>CLOSER</span></div>
          <div className="hero-caption">FORM / FUNCTION / FEELING</div>
        </div>
      </section>

      <section className="benefits">
        <div><ShieldCheck/><span><b>Curated quality</b><small>Thoughtful everyday essentials</small></span></div>
        <div><Sparkles/><span><b>Personal style</b><small>Frames for every expression</small></span></div>
        <div><Truck/><span><b>Careful delivery</b><small>Securely packed with care</small></span></div>
      </section>

      <section className="category-strip">
        <div><span className="eyebrow">FIND YOUR FRAME</span><h2>Made to <em>see you.</em></h2></div>
        <div className="category-pills">{categories.map(c=><button key={c} onClick={()=>{setCategory(c);document.getElementById('collection')?.scrollIntoView({behavior:'smooth'})}} className={category===c?'pill selected':'pill'}>{c}</button>)}</div>
      </section>

      <section className="collection" id="collection">
        <div className="section-heading"><div><span className="eyebrow">THE KRISHNA EDIT</span><h2>Explore the <em>collection.</em></h2><p>Distinctive essentials, selected for the way you see.</p></div>
          <div className="sort-wrap"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><ChevronDown size={14}/></div>
        </div>
        <div className="product-grid">
          {filtered.map((p,i)=><article className="product-card" key={p.sku}>
            <div className="product-image" onClick={()=>setSelected(p)}>
              <img src={images[i%images.length]} alt={p.name} loading="lazy"/>
              <span className="product-tag">{p.category}</span>
              <button className={wishlist.includes(p.sku)?'wish active':'wish'} onClick={e=>{e.stopPropagation();setWishlist(w=>w.includes(p.sku)?w.filter(x=>x!==p.sku):[...w,p.sku])}} aria-label="Add to wishlist"><Heart size={17} fill={wishlist.includes(p.sku)?'currentColor':'none'}/></button>
              <button className="quick-view" onClick={e=>{e.stopPropagation();setSelected(p)}}>QUICK VIEW <ArrowUpRight size={14}/></button>
            </div>
            <div className="product-info"><div className="product-brand">{p.brand}</div><h3>{p.name}</h3><div className="product-bottom"><div><b>{money(p.price)}</b><del>{money(p.mrp)}</del></div><button className="add-btn" onClick={()=>add(p)}><Plus size={17}/></button></div><small className="draft-label">SAMPLE LISTING · VERIFY BEFORE SALE</small></div>
          </article>)}
        </div>
        {filtered.length===0&&<div className="empty-state">No matching products. Try another search or category.</div>}
        <div className="catalogue-note">Showing {filtered.length} catalogue listings · Prices are indicative placeholders and products are not confirmed in stock.</div>
      </section>

      <section className="brand-story">
        <div className="story-image"><img src={images[1]} alt="Eyewear detail"/></div>
        <div className="story-copy"><span className="eyebrow">A CLEARER POINT OF VIEW</span><h2>Good design.<br/><em>Better perspective.</em></h2><p>At Krishna Opticals, we believe eyewear should feel as considered as it looks. Explore a considered mix of optical frames, sunwear and vision essentials.</p><button className="text-link" onClick={()=>{setCategory('All');document.getElementById('collection')?.scrollIntoView({behavior:'smooth'})}}>Explore our edit <ArrowUpRight size={17}/></button></div>
      </section>
    </main>

    <footer className="footer"><div className="footer-top"><a className="brand brand-footer" href="#"><span className="brand-mark">K<span>O</span></span><span className="brand-copy"><b>KRISHNA OPTICALS</b><small>VISION MEETS DESIGN</small></span></a><p>See better. Feel the difference.</p></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Krishna Opticals. All rights reserved.</span><span>Eyewear, elevated.</span><a href="mailto:hello@krishnaopticals.cv">Contact us</a></div></footer>

    {notice&&<div className="toast">{notice}</div>}
    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Shopping bag <small>({count})</small></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>
      {cartItems.length===0?<div className="empty-cart"><ShoppingBag size={35}/><h3>Your bag is waiting.</h3><p>Discover something that feels like you.</p><button className="btn btn-dark" onClick={()=>setCartOpen(false)}>Explore collection</button></div>:
      <><div className="cart-list">{cartItems.map(p=><div className="cart-row" key={p.sku}><img src={images[products.indexOf(p)%images.length]} alt=""/><div className="cart-detail"><b>{p.name}</b><small>{p.sku}</small><strong>{money(p.price)}</strong><div className="qty"><button onClick={()=>qty(p.sku,-1)}><Minus size={13}/></button><span>{cart[p.sku]}</span><button onClick={()=>qty(p.sku,1)}><Plus size={13}/></button><button className="remove" onClick={()=>qty(p.sku,-cart[p.sku])}><Trash2 size={14}/></button></div></div></div>)}</div><div className="cart-total"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><small>Shipping and taxes are confirmed before payment.</small><button className="btn btn-gold full" onClick={checkout}>Enquire to order <ArrowUpRight size={17}/></button><p>Order enquiries only. Online payment is not enabled on this GitHub Pages version.</p></div></>}
    </aside></div>}
    {selected&&<div className="overlay" onClick={()=>setSelected(null)}><div className="product-modal" onClick={e=>e.stopPropagation()}><button className="icon-btn modal-close" onClick={()=>setSelected(null)}><X/></button><img src={images[products.indexOf(selected)%images.length]} alt={selected.name}/><div className="modal-copy"><span className="eyebrow">{selected.category} / {selected.brand}</span><h2>{selected.name}</h2><p>{selected.description}</p><div className="modal-price">{money(selected.price)} <del>{money(selected.mrp)}</del></div><div className="specs"><span>Material <b>{selected.material}</b></span><span>Colour <b>{selected.color}</b></span><span>Audience <b>{selected.gender}</b></span><span>Power <b>{selected.power}</b></span></div><small className="draft-label">DRAFT LISTING · VERIFY MODEL, PRICE, STOCK AND SPECIFICATIONS</small><button className="btn btn-dark full" onClick={()=>{add(selected);setSelected(null)}}>Add to bag <ShoppingBag size={17}/></button></div></div></div>}
  </div>
}
export default App
