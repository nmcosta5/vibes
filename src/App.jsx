import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownUp, ArrowRight, ArrowUpRight, BadgeCheck, Check, ChevronDown,
  ChevronLeft, ChevronRight, Heart, Menu, Minus, Plus, Search, ShoppingBag,
  SlidersHorizontal, Sparkles, Star, X, Zap
} from 'lucide-react';

const products = [
  { id:1, name:'WH-1000XM5 Wireless Headphones', brand:'Sony', category:'Tech', tag:'Editor’s pick', image:'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1000&q=85', description:'Immersive noise cancellation, beautifully balanced sound, and all-day comfort for focused listening.', amazon:'https://www.amazon.com/s?k=Sony+WH-1000XM5+Wireless+Headphones' },
  { id:2, name:'Kindle Paperwhite', brand:'Amazon', category:'Tech', tag:'Reader favorite', image:'https://images.unsplash.com/photo-1592496001020-d31bd830651f?auto=format&fit=crop&w=1000&q=85', description:'A distraction-free reading experience with a crisp display and a lightweight, travel-friendly design.', amazon:'https://www.amazon.com/s?k=Kindle+Paperwhite' },
  { id:3, name:'AirPods Pro 2', brand:'Apple', category:'Tech', tag:'Popular', image:'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1000&q=85', description:'Compact wireless earbuds with active noise cancellation, transparency mode, and a pocket-size case.', amazon:'https://www.amazon.com/s?k=Apple+AirPods+Pro+2' },
  { id:4, name:'MX Master 3S Wireless Mouse', brand:'Logitech', category:'Tech', tag:'Work smarter', image:'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1000&q=85', description:'An ergonomic productivity mouse with precise tracking and a thoughtfully sculpted shape.', amazon:'https://www.amazon.com/s?k=Logitech+MX+Master+3S' },
  { id:5, name:'Everyday Ceramic Tableware', brand:'Studio Home', category:'Home', tag:'New find', image:'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1000&q=85', description:'Minimal ceramic pieces that make everyday meals feel a little more considered.', amazon:'https://www.amazon.com/s?k=minimal+ceramic+tableware+set' },
  { id:6, name:'Classic Everyday Backpack', brand:'Herschel', category:'Lifestyle', tag:'Everyday essential', image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85', description:'A versatile carry-all with a clean silhouette for commutes, campus, and weekend plans.', amazon:'https://www.amazon.com/s?k=Herschel+classic+backpack' },
  { id:7, name:'Portable Power Bank 20K', brand:'Anker', category:'Tech', tag:'Travel ready', image:'https://images.unsplash.com/photo-1609592806596-b43bada2f3b8?auto=format&fit=crop&w=1000&q=85', description:'Reliable portable charging for busy days, travel, and devices that need a top-up.', amazon:'https://www.amazon.com/s?k=Anker+20000mAh+power+bank' },
  { id:8, name:'Soft Knit Lounge Throw', brand:'Sunday Supply', category:'Home', tag:'Cozy pick', image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85', description:'A soft, textured layer that brings warmth and a relaxed feel to your favorite corner.', amazon:'https://www.amazon.com/s?k=soft+knit+throw+blanket' },
  { id:9, name:'Instant Vortex Air Fryer', brand:'Instant', category:'Home', tag:'Kitchen upgrade', image:'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=1000&q=85', description:'A countertop cooking companion for quick weeknight meals and crispy favorites.', amazon:'https://www.amazon.com/s?k=Instant+Vortex+air+fryer' },
  { id:10, name:'Modern Everyday Sneakers', brand:'New Balance', category:'Lifestyle', tag:'Wear on repeat', image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85', description:'A versatile sneaker silhouette that pairs easily with everyday outfits.', amazon:'https://www.amazon.com/s?k=New+Balance+everyday+sneakers' },
  { id:11, name:'Smart Speaker with Alexa', brand:'Amazon', category:'Tech', tag:'Smart living', image:'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=1000&q=85', description:'A compact smart speaker for hands-free help, music, timers, and connected-home routines.', amazon:'https://www.amazon.com/s?k=Amazon+Echo+Dot' },
  { id:12, name:'Minimal Desk Lamp', brand:'Form & Field', category:'Home', tag:'Desk refresh', image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85', description:'A clean-lined lighting accent for a calmer, more focused workspace.', amazon:'https://www.amazon.com/s?k=minimal+modern+desk+lamp' },
];

const categories = ['All finds','Tech','Home','Lifestyle'];
const money = (n) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);

function App(){
  const [category,setCategory] = useState('All finds');
  const [query,setQuery] = useState('');
  const [sort,setSort] = useState('featured');
  const [cart,setCart] = useState([]);
  const [saved,setSaved] = useState([]);
  const [activeProduct,setActiveProduct] = useState(null);
  const [showCart,setShowCart] = useState(false);
  const [showSaved,setShowSaved] = useState(false);
  const [mobileMenu,setMobileMenu] = useState(false);
  const [toast,setToast] = useState('');

  const filtered = useMemo(()=>{
    let list = products.filter(p => (category==='All finds'||p.category===category) && (p.name+' '+p.brand+' '+p.category).toLowerCase().includes(query.toLowerCase()));
    if(sort==='az') list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
    if(sort==='za') list=[...list].sort((a,b)=>b.name.localeCompare(a.name));
    return list;
  },[category,query,sort]);

  const cartCount = cart.reduce((n,item)=>n+item.qty,0);
  const notify = (message)=>{setToast(message); window.clearTimeout(window.__vibesToast); window.__vibesToast=window.setTimeout(()=>setToast(''),2300);};
  const addToCart = (product)=>{setCart(prev=>{const found=prev.find(x=>x.id===product.id);return found?prev.map(x=>x.id===product.id?{...x,qty:x.qty+1}:x):[...prev,{...product,qty:1}]});notify('Added to your bag');};
  const changeQty = (id,delta)=>setCart(prev=>prev.map(x=>x.id===id?{...x,qty:Math.max(0,x.qty+delta)}:x).filter(x=>x.qty>0));
  const toggleSaved = (product)=>{setSaved(prev=>prev.includes(product.id)?prev.filter(id=>id!==product.id):[...prev,product.id]);notify(saved.includes(product.id)?'Removed from saved finds':'Saved for later');};
  const jumpToShop = ()=>{document.getElementById('shop')?.scrollIntoView({behavior:'smooth'});setMobileMenu(false);};

  return <div className="app-shell">
    <div className="announcement"><Sparkles size={13}/> Thoughtful finds. Better everyday. <span>Discover the edit <ArrowRight size={12}/></span></div>
    <header className="header">
      <button className="mobile-menu icon-btn" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Open menu"><Menu/></button>
      <a className="brand" href="#"><span className="brand-mark">v.</span><span>vibes<span className="brand-dot">.</span></span></a>
      <nav className={mobileMenu?'nav open':'nav'}>
        <button className={category==='All finds'?'nav-link active':'nav-link'} onClick={()=>{setCategory('All finds');jumpToShop()}}>Discover</button>
        <button className={category==='Tech'?'nav-link active':'nav-link'} onClick={()=>{setCategory('Tech');jumpToShop()}}>Tech</button>
        <button className={category==='Home'?'nav-link active':'nav-link'} onClick={()=>{setCategory('Home');jumpToShop()}}>Home</button>
        <button className={category==='Lifestyle'?'nav-link active':'nav-link'} onClick={()=>{setCategory('Lifestyle');jumpToShop()}}>Lifestyle</button>
      </nav>
      <div className="header-actions">
        <label className="header-search"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value);jumpToShop()}} placeholder="Search the edit..." aria-label="Search products"/><kbd>⌘ K</kbd></label>
        <button className="icon-btn saved-action" onClick={()=>setShowSaved(true)} aria-label="Saved items"><Heart/><span className="action-count">{saved.length}</span></button>
        <button className="icon-btn bag-action" onClick={()=>setShowCart(true)} aria-label="Shopping bag"><ShoppingBag/><span className="action-count">{cartCount}</span></button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"></span> THE GOOD FINDS EDITION 01</div>
          <h1>Good things.<br/><em>Good energy.</em></h1>
          <p>Discover the pieces that make everyday feel a little more extraordinary. Curated with intention, picked for you.</p>
          <div className="hero-actions"><button className="button button-dark" onClick={jumpToShop}>Explore the edit <ArrowUpRight size={16}/></button><span className="hero-note"><span className="tiny-stars">✳ ✳ ✳</span> A little something for every day</span></div>
          <div className="hero-proof"><div className="proof-avatars"><span>J</span><span>M</span><span>A</span><span>+</span></div><span><strong>Curated, not crowded.</strong><br/>Only the finds worth sharing.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1400&q=90" alt="Minimal warm-toned lifestyle interior"/></div>
          <div className="hero-sticker"><span>THE</span><strong>GOOD<br/>STUFF</strong><i>✳</i></div>
          <div className="floating-note"><span className="note-icon"><Zap size={16}/></span><span><strong>Small upgrades,</strong><br/>big everyday energy.</span></div>
          <span className="hero-index">01 / 04</span>
        </div>
      </section>

      <section className="ticker"><div className="ticker-track">{Array.from({length:6},(_,i)=><span key={i}>GOOD FINDS, GOOD VIBES <b>✳</b> MADE FOR EVERYDAY <b>✳</b></span>)}</div></section>

      <section className="category-strip">
        <div><span className="section-kicker">A WORLD OF GOOD FINDS</span><h2>Find your kind of <em>good.</em></h2></div>
        <div className="category-pills">{categories.map(c=><button key={c} className={category===c?'category-pill selected':'category-pill'} onClick={()=>{setCategory(c);jumpToShop()}}>{c}<ArrowUpRight size={13}/></button>)}</div>
      </section>

      <section className="shop-section" id="shop">
        <div className="shop-heading">
          <div><span className="section-kicker">THE CURRENT EDIT</span><h2>{category==='All finds'?'Worth a closer look':category+' finds'}<span className="product-count">{filtered.length.toString().padStart(2,'0')}</span></h2><p>Good design, useful details, and things you'll actually love.</p></div>
          <div className="shop-tools"><label className="sort-select"><ArrowDownUp size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="az">Name: A to Z</option><option value="za">Name: Z to A</option></select><ChevronDown size={14}/></label></div>
        </div>
        {query&&<div className="search-feedback">Showing results for <strong>“{query}”</strong><button onClick={()=>setQuery('')}>Clear search <X size={13}/></button></div>}
        <div className="product-grid">
          {filtered.map((product,index)=><motion.article className="product-card" key={product.id} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.35,delay:(index%4)*.05}}>
            <div className="product-image-wrap" onClick={()=>setActiveProduct(product)}>
              <img src={product.image} alt={product.name} loading="lazy"/>
              <span className="product-tag">{product.tag}</span>
              <button className={saved.includes(product.id)?'save-btn saved':'save-btn'} onClick={e=>{e.stopPropagation();toggleSaved(product)}} aria-label="Save product"><Heart size={17} fill={saved.includes(product.id)?'currentColor':'none'}/></button>
              <button className="quick-view" onClick={e=>{e.stopPropagation();setActiveProduct(product)}}>Quick view <ArrowUpRight size={14}/></button>
            </div>
            <div className="product-info">
              <div className="product-meta"><span>{product.brand}</span><span className="product-category">{product.category}</span></div>
              <h3 onClick={()=>setActiveProduct(product)}>{product.name}</h3>
              <div className="product-bottom"><span className="price-check">Check latest price <ArrowUpRight size={13}/></span><button className="add-btn" onClick={()=>addToCart(product)} aria-label="Add to bag"><Plus size={17}/></button></div>
            </div>
          </motion.article>)}
        </div>
        {filtered.length===0&&<div className="empty-state"><Search size={28}/><h3>No finds this time.</h3><p>Try another search or explore all categories.</p><button className="button button-dark" onClick={()=>{setQuery('');setCategory('All finds')}}>Show all finds</button></div>}
        <div className="shop-footnote"><BadgeCheck size={15}/> Product details link to Amazon search results. Prices and availability are confirmed on Amazon.</div>
      </section>

      <section className="feature-banner">
        <div className="feature-image"><img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1100&q=85" alt="Warm minimal home details"/></div>
        <div className="feature-copy"><span className="section-kicker">LESS SCROLLING. MORE LOVING.</span><h2>Not more stuff.<br/><em>Just better stuff.</em></h2><p>We believe the best finds aren't about having more. They're about finding the right thing that fits your life, your space, and your vibe.</p><button className="text-link" onClick={jumpToShop}>Explore the collection <ArrowRight size={16}/></button><span className="feature-flower">✳</span></div>
      </section>

      <section className="newsletter"><div className="newsletter-mark">v.</div><div><span className="section-kicker">A GOOD THING IN YOUR INBOX</span><h2>Stay in the <em>know.</em></h2><p>Fresh finds, thoughtful picks, and a little inspiration. No noise.</p></div><form onSubmit={e=>{e.preventDefault();notify('You’re on the list — thanks!');e.target.reset()}}><input type="email" required placeholder="Your email address" aria-label="Email address"/><button type="submit" aria-label="Subscribe"><ArrowRight/></button></form></section>
    </main>

    <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark">v.</span><span>vibes<span className="brand-dot">.</span></span></a><span>Find your next favorite.</span><div><a href="#shop">Shop the edit</a><a href="https://www.amazon.com" target="_blank" rel="noreferrer">Amazon <ArrowUpRight size={12}/></a></div><small>© 2026 Vibes. Product information and availability may change.</small></footer>

    <AnimatePresence>{activeProduct&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActiveProduct(null)}><motion.div className="product-modal" initial={{y:24,opacity:0}} animate={{y:0,opacity:1}} exit={{y:24,opacity:0}} onClick={e=>e.stopPropagation()}><button className="modal-close icon-btn" onClick={()=>setActiveProduct(null)}><X/></button><div className="modal-image"><img src={activeProduct.image} alt={activeProduct.name}/></div><div className="modal-copy"><span className="section-kicker">{activeProduct.brand} / {activeProduct.category}</span><h2>{activeProduct.name}</h2><p>{activeProduct.description}</p><div className="modal-price">Check Amazon for current price and availability</div><div className="modal-actions"><button className="button button-dark" onClick={()=>addToCart(activeProduct)}>Add to bag <Plus size={16}/></button><a className="button button-outline" href={activeProduct.amazon} target="_blank" rel="noreferrer">View on Amazon <ArrowUpRight size={16}/></a></div><button className="modal-save" onClick={()=>toggleSaved(activeProduct)}><Heart size={15} fill={saved.includes(activeProduct.id)?'currentColor':'none'}/>{saved.includes(activeProduct.id)?'Saved to your list':'Save for later'}</button><span className="modal-disclaimer">Product details and images are illustrative. Confirm specifications, price, seller and availability on Amazon.</span></div></motion.div></motion.div>}</AnimatePresence>}

    <AnimatePresence>{(showCart||showSaved)&&<motion.div className="drawer-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>{setShowCart(false);setShowSaved(false)}}><motion.aside className="drawer" initial={{x:420}} animate={{x:0}} exit={{x:420}} onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="section-kicker">{showCart?'YOUR PICKS':'YOUR WISHLIST'}</span><h2>{showCart?'Shopping bag':'Saved finds'}</h2></div><button className="icon-btn" onClick={()=>{setShowCart(false);setShowSaved(false)}}><X/></button></div>{showCart?(cart.length?<><div className="drawer-items">{cart.map(item=><div className="drawer-item" key={item.id}><img src={item.image} alt=""/><div className="drawer-item-info"><strong>{item.name}</strong><span>{item.brand}</span><div className="qty-control"><button onClick={()=>changeQty(item.id,-1)}><Minus size={12}/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)}><Plus size={12}/></button></div></div><button className="remove-btn" onClick={()=>changeQty(item.id,-item.qty)}><X size={15}/></button></div>)}</div><div className="drawer-bottom"><p>Prices and checkout are handled securely by Amazon.</p><a className="button button-dark full-button" href="https://www.amazon.com" target="_blank" rel="noreferrer">Continue shopping on Amazon <ArrowUpRight size={16}/></a></div></>:<div className="drawer-empty"><ShoppingBag size={30}/><h3>Your bag is taking a break.</h3><p>Add a few good finds to get started.</p><button className="button button-dark" onClick={()=>{setShowCart(false);jumpToShop()}}>Explore finds</button></div>):(saved.length?<div className="drawer-items">{products.filter(p=>saved.includes(p.id)).map(item=><div className="drawer-item" key={item.id}><img src={item.image} alt=""/><div className="drawer-item-info"><strong>{item.name}</strong><span>{item.brand}</span><button className="saved-view" onClick={()=>{setShowSaved(false);setActiveProduct(item)}}>View details <ArrowUpRight size={13}/></button></div><button className="remove-btn" onClick={()=>toggleSaved(item)}><X size={15}/></button></div>)}</div>:<div className="drawer-empty"><Heart size={30}/><h3>Keep the good ones close.</h3><p>Tap the heart on anything you love.</p><button className="button button-dark" onClick={()=>{setShowSaved(false);jumpToShop()}}>Find your favorites</button></div>)}</motion.aside></motion.div>}</AnimatePresence>
    <AnimatePresence>{toast&&<motion.div className="toast" initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} exit={{y:20,opacity:0}}><Check size={16}/>{toast}</motion.div>}</AnimatePresence>
  </div>
}

export default App;