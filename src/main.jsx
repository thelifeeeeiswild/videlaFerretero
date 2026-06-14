import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, ArrowLeft, ArrowRight, BadgeCheck, BarChart3, Bell, Boxes, Brush,
  Building2, Check, ChevronDown, CircleDollarSign, ClipboardList, Clock3,
  Construction, CreditCard, Edit3, Eye, FileText, Filter, HardHat, Headphones,
  Heart, Home, LayoutDashboard, LockKeyhole, LogOut, Mail, MapPin, Menu, MessageCircle,
  Minus, Package, Paintbrush, Phone, Plus, Search, Settings, ShieldCheck, ShoppingBag,
  ShoppingCart, Sparkles, Star, Tag, Trash2, Truck, UserRound, Users, Wrench, X,
  Zap, Droplets, Drill, Hammer, MoreHorizontal, Save, TrendingUp
} from "lucide-react";
import "./styles.css";

const categories = [
  { id: 1, name: "Herramientas manuales", icon: Hammer, color: "#f4b400", desc: "Martillos, alicates y más" },
  { id: 2, name: "Herramientas eléctricas", icon: Drill, color: "#3273dc", desc: "Potencia para cada proyecto" },
  { id: 3, name: "Pinturas", icon: Paintbrush, color: "#e05d6f", desc: "Color y protección" },
  { id: 4, name: "Construcción", icon: Construction, color: "#df7b29", desc: "Materiales de obra" },
  { id: 5, name: "Gasfitería", icon: Droplets, color: "#1aa6a6", desc: "Soluciones sanitarias" },
  { id: 6, name: "Electricidad", icon: Zap, color: "#8b6fc0", desc: "Cables y accesorios" },
  { id: 7, name: "Seguridad", icon: HardHat, color: "#e0563f", desc: "Protección profesional" },
  { id: 8, name: "Tornillos y fijaciones", icon: Wrench, color: "#677586", desc: "Fijación para todo" }
];

const productSeeds = [
  ["Cemento Polpaico 25 kg", 4, 6290, 42, "Saco de cemento de alta resistencia para obras generales.", "Cemento"],
  ["Taladro percutor 650W", 2, 49990, 18, "Taladro compacto con velocidad variable y función percutora.", "Taladro"],
  ["Martillo carpintero 16 oz", 1, 10990, 34, "Martillo de acero forjado con mango antideslizante.", "Martillo"],
  ["Sierra circular 7 1/4 pulgadas", 2, 89990, 7, "Sierra circular de alto rendimiento para cortes precisos.", "Sierra"],
  ["Pintura látex blanca 1 galón", 3, 18990, 24, "Látex interior de excelente poder cubridor y secado rápido.", "Pintura"],
  ["Brocha profesional 2 pulgadas", 3, 3990, 63, "Brocha de cerda mixta para terminaciones uniformes.", "Brocha"],
  ["Tubería PVC sanitaria 110 mm", 5, 8490, 31, "Tubería sanitaria durable de 3 metros de largo.", "Tubería"],
  ["Llave de paso bola 1/2", 5, 5990, 16, "Válvula de paso fabricada en bronce cromado.", "Llave"],
  ["Cable eléctrico EVA 2,5 mm 10 m", 6, 12490, 38, "Cable libre de halógenos para instalaciones domiciliarias.", "Cable"],
  ["Tornillos zincados 6x1 caja 100", 8, 4490, 82, "Tornillos multipropósito con tratamiento anticorrosivo.", "Tornillos"],
  ["Guantes de seguridad nitrilo", 7, 6990, 45, "Guantes resistentes con recubrimiento de nitrilo.", "Guantes"],
  ["Casco de seguridad ajustable", 7, 8990, 12, "Casco certificado con arnés ajustable y ventilación.", "Casco"],
  ["Disco de corte metal 4 1/2", 2, 1990, 96, "Disco abrasivo de corte rápido para acero y metal.", "Disco"],
  ["Nivel de burbuja magnético 24", 1, 15990, 21, "Nivel de aluminio reforzado con tres burbujas.", "Nivel"],
  ["Alicate universal 8 pulgadas", 1, 8990, 28, "Alicate de acero cromo vanadio con agarre ergonómico.", "Alicate"],
  ["Silicona baño y cocina 300 ml", 5, 4990, 51, "Sellador antihongos flexible y resistente a la humedad.", "Silicona"],
  ["Enchufe volante 10A", 6, 2490, 70, "Enchufe macho de alta resistencia para uso domiciliario.", "Enchufe"],
  ["Escalera aluminio 5 peldaños", 4, 45990, 9, "Escalera plegable liviana con plataforma antideslizante.", "Escalera"],
  ["Candado acero 40 mm", 7, 7990, 26, "Candado de cuerpo sólido con arco endurecido.", "Candado"],
  ["Huincha de medir 5 m", 1, 5990, 40, "Cinta métrica reforzada con freno y clip metálico.", "Huincha"]
];

const productImages = {
  Cemento: "/assets/products/cemento.png",
  Taladro: "/assets/products/taladro.png",
  Martillo: "/assets/products/martillo.png",
  Sierra: "/assets/products/sierra-circular.png",
  Pintura: "/assets/products/pintura-latex.png",
  Brocha: "/assets/products/brocha.png",
  Tubería: "/assets/products/tuberia-pvc.png",
  Llave: "/assets/products/llave-paso.png",
  Cable: "/assets/products/cable-electrico.png",
  Tornillos: "/assets/products/tornillos.png",
  Guantes: "/assets/products/guantes.png",
  Casco: "/assets/products/casco.png",
  Disco: "/assets/products/disco-corte.png",
  Nivel: "/assets/products/nivel-burbuja.png",
  Alicate: "/assets/products/alicate.png",
  Silicona: "/assets/products/silicona.png",
  Enchufe: "/assets/products/enchufe.png",
  Escalera: "/assets/products/escalera.png",
  Candado: "/assets/products/candado.png",
  Huincha: "/assets/products/huincha.png"
};

const productsInitial = Array.from({ length: 80 }, (_, i) => {
  const s = productSeeds[i % productSeeds.length];
  const variant = Math.floor(i / productSeeds.length);
  const suffix = variant ? ` ${["Pro", "Max", "Plus"][variant - 1]}` : "";
  return {
    id: i + 1, name: s[0] + suffix, categoryId: s[1],
    price: s[2] + variant * Math.round(s[2] * .12), stock: Math.max(2, s[3] - variant * 5 + (i % 7)),
    description: s[4], image: productImages[s[5]], active: i % 17 !== 0,
    popular: [0, 1, 2, 4, 6, 9, 10, 13].includes(i), sku: `VF-${String(i + 1).padStart(4, "0")}`
  };
});

const clients = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: ["María González", "Constructora Andes", "Carlos Rojas", "Maestranza Sur", "Paula Soto", "Diego Muñoz", "Inversiones R&M", "Alejandra Pérez", "Obras del Valle", "Luis Contreras"][i % 10] + (i >= 10 ? ` ${i + 1}` : ""),
  phone: `+56 9 ${7421 + i * 13} ${3200 + i * 17}`,
  email: `cliente${i + 1}@correo.cl`,
  last: `${(i % 12) + 1} jun 2026`,
  status: i % 6 === 0 ? "Inactivo" : "Activo"
}));

const quotesInitial = Array.from({ length: 15 }, (_, i) => ({
  id: 101 + i, client: clients[i].name, product: productSeeds[i % productSeeds.length][0],
  quantity: (i % 8) + 1, contact: clients[i].phone,
  status: ["Nueva", "En revisión", "Respondida", "Cerrada"][i % 4],
  date: `${14 - (i % 9)} jun`
}));

const ordersInitial = Array.from({ length: 10 }, (_, i) => ({
  id: `VF-${1040 + i}`, client: clients[(i * 2) % clients.length].name,
  products: `${(i % 4) + 1} productos`, total: 28990 + i * 12750,
  status: ["Pendiente", "Preparando", "Listo para retiro", "Entregado"][i % 4],
  date: `${13 - (i % 8)} jun 2026`
}));

const money = n => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);
const catName = id => categories.find(c => c.id === id)?.name || "Sin categoría";

function Logo({ compact = false, light = false }) {
  return <div className={`logo ${light ? "logo-light" : ""}`}>
    <span className="logo-mark"><Wrench size={22} strokeWidth={2.7}/><Hammer size={17} strokeWidth={2.7}/></span>
    {!compact && <span><b>Videla</b>Ferretero<small>Todo para construir</small></span>}
  </div>;
}

function Badge({ children, tone = "gray" }) { return <span className={`badge badge-${tone}`}>{children}</span>; }

function Toast({ toast }) {
  if (!toast) return null;
  return <div className="toast"><span><Check size={17}/></span>{toast}</div>;
}

function Header({ page, go, cart, openCart }) {
  const [mobile, setMobile] = useState(false);
  return <>
    <div className="topbar"><div className="container topbar-inner">
      <span><Phone size={13}/> +56 9 4567 8900</span><span><Clock3 size={13}/> Lun a Sáb: 8:30 – 18:30</span>
      <span className="top-spacer"/><span>Despacho en toda la Región Metropolitana</span>
    </div></div>
    <header className="header"><div className="container header-inner">
      <button className="plain" onClick={() => go("home")}><Logo/></button>
      <nav className={mobile ? "nav open" : "nav"}>
        {[["home","Inicio"],["catalog","Catálogo"],["categories","Categorías"],["contact","Contacto"]].map(([id,label]) =>
          <button key={id} className={page === id ? "active" : ""} onClick={() => {go(id); setMobile(false)}}>{label}</button>)}
      </nav>
      <div className="header-actions">
        <button className="icon-btn hide-mobile" aria-label="Buscar" onClick={() => go("catalog")}><Search size={19}/></button>
        <button className="cart-btn" onClick={openCart}><ShoppingCart size={19}/><span>{cart.length}</span></button>
        <button className="btn btn-dark hide-tablet" onClick={() => go("login")}><UserRound size={17}/> Acceso clientes</button>
        <button className="icon-btn mobile-menu" onClick={() => setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</button>
      </div>
    </div></header>
  </>;
}

function Footer({ go }) {
  return <footer><div className="container footer-grid">
    <div><Logo light/><p>Tu ferretería de confianza, ahora también online. Productos de calidad y asesoría experta para cada proyecto.</p>
      <div className="social"><span>f</span><span>ig</span><span>in</span></div></div>
    <div><h4>Compra</h4><button onClick={() => go("catalog")}>Catálogo completo</button><button onClick={() => go("categories")}>Categorías</button><button>Ofertas</button><button>Despachos</button></div>
    <div><h4>Te ayudamos</h4><button onClick={() => go("contact")}>Contacto</button><button>Preguntas frecuentes</button><button>Cambios y devoluciones</button><button>Venta empresa</button></div>
    <div><h4>Contacto</h4><p><MapPin size={15}/> Av. Construcción 1240, Santiago</p><p><Phone size={15}/> +56 9 4567 8900</p><p><Mail size={15}/> ventas@videlaferretero.cl</p></div>
  </div><div className="container footer-bottom"><span>© 2026 VidelaFerretero. Demo comercial.</span><span>Privacidad · Términos</span></div></footer>;
}

function ProductCard({ product, go, addQuote }) {
  const [liked, setLiked] = useState(false);
  return <article className="product-card">
    <div className="product-photo" onClick={() => go("product", product.id)}>
      <img src={product.image} alt={product.name}/>
      {product.stock < 10 && <span className="corner-tag">Últimas unidades</span>}
      <button className={`heart ${liked ? "liked" : ""}`} onClick={e => {e.stopPropagation(); setLiked(!liked)}}><Heart size={18} fill={liked ? "currentColor" : "none"}/></button>
    </div>
    <div className="product-body">
      <span className="eyebrow">{catName(product.categoryId)}</span>
      <h3 onClick={() => go("product", product.id)}>{product.name}</h3>
      <div className="rating"><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13}/> <span>({12 + product.id % 40})</span></div>
      <div className="price-row"><div><small>Precio referencial</small><strong>{money(product.price)}</strong></div><Badge tone={product.stock > 10 ? "green" : "amber"}>{product.stock > 10 ? "En stock" : `${product.stock} disp.`}</Badge></div>
      <button className="btn btn-outline full" onClick={() => addQuote(product)}><FileText size={16}/> Solicitar cotización</button>
    </div>
  </article>;
}

function HomePage({ go, products, addQuote }) {
  return <main>
    <section className="hero"><div className="hero-image"/><div className="container hero-content">
      <Badge tone="yellow"><Sparkles size={13}/> Atención para personas y empresas</Badge>
      <h1>Todo lo que necesitas<br/>para <em>hacerlo realidad.</em></h1>
      <p>Herramientas, materiales y asesoría experta para tus proyectos. Cotiza fácil, recibe rápido y construye con confianza.</p>
      <div className="hero-actions"><button className="btn btn-yellow" onClick={() => go("catalog")}>Ver catálogo <ArrowRight size={18}/></button><button className="btn btn-ghost-light" onClick={() => go("contact")}><MessageCircle size={18}/> Cotizar por WhatsApp</button></div>
      <div className="hero-proof"><span><BadgeCheck size={18}/> +15 años de experiencia</span><span><Truck size={18}/> Despacho rápido</span><span><ShieldCheck size={18}/> Compra segura</span></div>
    </div></section>
    <section className="benefits-strip"><div className="container benefits-grid">
      {[["Despacho rápido","Recibe en 24–48 horas",Truck],["Compra con confianza","Productos garantizados",ShieldCheck],["Asesoría experta","Te ayudamos a elegir",Headphones],["Cotiza a tu medida","Precios para empresas",FileText]].map(([a,b,I]) =>
        <div key={a}><span><I/></span><div><b>{a}</b><small>{b}</small></div></div>)}
    </div></section>
    <section className="section container">
      <div className="section-head"><div><span className="kicker">ENCUENTRA LO QUE BUSCAS</span><h2>Categorías destacadas</h2></div><button className="link-btn" onClick={() => go("categories")}>Ver todas <ArrowRight size={16}/></button></div>
      <div className="category-grid">{categories.map(c => {const I=c.icon; return <button className="category-card" key={c.id} onClick={() => go("catalog", c.id)}><span style={{background:c.color+"18", color:c.color}}><I/></span><b>{c.name}</b><small>{c.desc}</small><ArrowRight className="cat-arrow" size={17}/></button>})}</div>
    </section>
    <section className="section soft-section"><div className="container">
      <div className="section-head"><div><span className="kicker">LOS MÁS ELEGIDOS</span><h2>Productos populares</h2><p>Calidad comprobada por nuestros clientes.</p></div><button className="link-btn" onClick={() => go("catalog")}>Ver catálogo <ArrowRight size={16}/></button></div>
      <div className="products-grid">{products.filter(p => p.popular).slice(0,4).map(p => <ProductCard key={p.id} product={p} go={go} addQuote={addQuote}/>)}</div>
    </div></section>
    <section className="container cta-banner"><div><Badge tone="yellow">VENTA EMPRESAS</Badge><h2>¿Tienes un proyecto grande?</h2><p>Obtén precios especiales por volumen y atención personalizada para tu empresa o construcción.</p><button className="btn btn-yellow" onClick={() => go("contact")}>Solicitar cotización <ArrowRight size={17}/></button></div><div className="cta-stats"><div><b>24h</b><span>Respuesta promedio</span></div><div><b>+500</b><span>Clientes atendidos</span></div><div><b>RM</b><span>Despacho completo</span></div></div></section>
  </main>;
}

function CatalogPage({ go, products, addQuote, initialCategory }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory || 0);
  const [maxPrice, setMaxPrice] = useState(150000);
  const [sort, setSort] = useState("popular");
  const [filterOpen, setFilterOpen] = useState(false);
  const filtered = useMemo(() => products.filter(p => p.active && (!category || p.categoryId === category) && p.price <= maxPrice && p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a,b) => sort === "price-asc" ? a.price-b.price : sort === "price-desc" ? b.price-a.price : Number(b.popular)-Number(a.popular)), [products, category, query, maxPrice, sort]);
  return <main className="page-bg">
    <div className="catalog-hero"><div className="container"><span className="breadcrumbs">Inicio / Catálogo</span><h1>Catálogo de productos</h1><p>Encuentra herramientas y materiales para hacer realidad tu próximo proyecto.</p>
      <div className="catalog-search"><Search/><input placeholder="¿Qué estás buscando?" value={query} onChange={e=>setQuery(e.target.value)}/><button>Buscar</button></div>
    </div></div>
    <div className="container catalog-layout">
      <aside className={filterOpen ? "filters show" : "filters"}><div className="filter-title"><b>Filtros</b><button className="plain" onClick={()=>{setCategory(0);setMaxPrice(150000)}}>Limpiar</button></div>
        <div className="filter-group"><h4>Categorías <ChevronDown size={16}/></h4>
          <label><input type="radio" checked={!category} onChange={()=>setCategory(0)}/> Todas <span>{products.length}</span></label>
          {categories.map(c=><label key={c.id}><input type="radio" checked={category===c.id} onChange={()=>setCategory(c.id)}/> {c.name} <span>{products.filter(p=>p.categoryId===c.id).length}</span></label>)}
        </div>
        <div className="filter-group"><h4>Precio máximo <ChevronDown size={16}/></h4><input type="range" min="5000" max="150000" step="5000" value={maxPrice} onChange={e=>setMaxPrice(+e.target.value)}/><div className="range-label"><span>$5.000</span><b>{money(maxPrice)}</b></div></div>
        <div className="filter-help"><MessageCircle/><b>¿No encuentras algo?</b><p>Escríbenos y lo buscamos por ti.</p><button onClick={()=>go("contact")}>Hablar con un asesor</button></div>
      </aside>
      <section className="catalog-results"><div className="results-bar"><span><b>{filtered.length}</b> productos encontrados</span><button className="btn filter-mobile" onClick={()=>setFilterOpen(!filterOpen)}><Filter size={16}/> Filtros</button><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Más populares</option><option value="price-asc">Menor precio</option><option value="price-desc">Mayor precio</option></select></div>
        {filtered.length ? <div className="products-grid catalog-products">{filtered.slice(0,20).map(p=><ProductCard key={p.id} product={p} go={go} addQuote={addQuote}/>)}</div> : <div className="empty"><Search/><h3>No encontramos productos</h3><p>Prueba con otros términos o limpia los filtros.</p></div>}
      </section>
    </div>
  </main>;
}

function CategoriesPage({ go, products }) {
  return <main className="page-bg"><div className="simple-hero container"><span className="kicker">NUESTRO CATÁLOGO</span><h1>Todo para cada etapa de tu proyecto</h1><p>Explora nuestras ocho familias de productos, seleccionadas para profesionales y proyectos del hogar.</p></div>
    <div className="container category-showcase">{categories.map(c=>{const I=c.icon; const count=products.filter(p=>p.categoryId===c.id).length; return <button key={c.id} onClick={()=>go("catalog",c.id)} className="category-wide"><span className="category-large-icon" style={{background:c.color+"18",color:c.color}}><I size={36}/></span><div><small>{String(c.id).padStart(2,"0")}</small><h2>{c.name}</h2><p>{c.desc}. Encuentra {count} productos disponibles.</p><b>Explorar categoría <ArrowRight size={16}/></b></div></button>})}</div>
  </main>;
}

function ProductPage({ product, go, addQuote }) {
  const [qty, setQty] = useState(1);
  if (!product) return null;
  return <main className="page-bg"><div className="container product-detail">
    <button className="back-link" onClick={()=>go("catalog")}><ArrowLeft size={16}/> Volver al catálogo</button>
    <div className="detail-grid"><div className="detail-photo"><img src={product.image} alt={product.name}/><span className="photo-badge"><Eye size={14}/> Imagen referencial</span></div>
      <div className="detail-info"><span className="breadcrumbs">Catálogo / {catName(product.categoryId)}</span><Badge tone="green">Disponible</Badge><h1>{product.name}</h1><div className="rating detail-rating"><span><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/><Star size={15} fill="currentColor"/><Star size={15}/></span> 4.8 · 24 opiniones</div>
        <p className="description">{product.description}</p><div className="detail-price"><span>Precio referencial</span><strong>{money(product.price)}</strong><small>IVA incluido · Precio sujeto a confirmación</small></div>
        <div className="stock-line"><span><Check/> Stock disponible</span><b>{product.stock} unidades</b></div>
        <div className="quote-controls"><div className="qty"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus/></button><span>{qty}</span><button onClick={()=>setQty(qty+1)}><Plus/></button></div><button className="btn btn-yellow grow" onClick={()=>addQuote(product,qty)}><FileText/> Solicitar cotización</button></div>
        <button className="btn whatsapp-detail"><MessageCircle/> Cotizar directamente por WhatsApp</button>
        <div className="detail-perks"><span><Truck/> Despacho en 24–48 h</span><span><ShieldCheck/> Producto garantizado</span><span><Headphones/> Asesoría experta</span></div>
      </div>
    </div>
    <div className="spec-grid"><div><h3>Descripción del producto</h3><p>{product.description} Ideal para uso profesional y doméstico. Seleccionado por su durabilidad, desempeño y excelente relación precio-calidad.</p></div><div><h3>Información</h3><dl><dt>SKU</dt><dd>{product.sku}</dd><dt>Categoría</dt><dd>{catName(product.categoryId)}</dd><dt>Disponibilidad</dt><dd>Retiro y despacho</dd></dl></div></div>
  </div></main>;
}

function ContactPage({ toast }) {
  const [form,setForm]=useState({name:"",email:"",phone:"",message:""});
  const submit=e=>{e.preventDefault();toast("Mensaje enviado. Te responderemos pronto.");setForm({name:"",email:"",phone:"",message:""})};
  return <main className="page-bg"><div className="contact-hero"><div className="container"><Badge tone="yellow">ESTAMOS PARA AYUDARTE</Badge><h1>Conversemos sobre tu proyecto</h1><p>Cuéntanos qué necesitas y un especialista te contactará.</p></div></div>
    <div className="container contact-layout"><div className="contact-cards">
      <div><span><MessageCircle/></span><b>WhatsApp</b><p>Respuesta rápida y personalizada</p><a href="https://wa.me/56945678900" target="_blank">+56 9 4567 8900</a></div>
      <div><span><Mail/></span><b>Correo electrónico</b><p>Cotizaciones y consultas</p><a href="mailto:ventas@videlaferretero.cl">ventas@videlaferretero.cl</a></div>
      <div><span><MapPin/></span><b>Visítanos</b><p>Av. Construcción 1240</p><a>Santiago, Región Metropolitana</a></div>
      <div><span><Clock3/></span><b>Horario</b><p>Lunes a viernes: 8:30 – 18:30</p><a>Sábado: 9:00 – 14:00</a></div>
    </div><form className="contact-form" onSubmit={submit}><span className="kicker">FORMULARIO DE CONTACTO</span><h2>¿Cómo podemos ayudarte?</h2>
      <div className="form-row"><label>Nombre<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Tu nombre"/></label><label>Teléfono<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+56 9..."/></label></div>
      <label>Correo electrónico<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="nombre@correo.cl"/></label>
      <label>¿Qué necesitas?<textarea required rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Cuéntanos sobre los productos o materiales que buscas..."/></label>
      <button className="btn btn-yellow">Enviar consulta <ArrowRight size={17}/></button>
    </form></div>
    <div className="container map-placeholder"><div><MapPin/><b>VidelaFerretero</b><span>Av. Construcción 1240</span></div><span>Mapa referencial · Santiago</span></div>
  </main>;
}

function LoginPage({ login, go }) {
  const [email,setEmail]=useState("videlahumanskills@gmail.com");
  const [password,setPassword]=useState("123456");
  const [show,setShow]=useState(false); const [error,setError]=useState("");
  const submit=e=>{e.preventDefault(); if(email==="videlahumanskills@gmail.com"&&password==="123456") login(); else setError("Credenciales incorrectas. Revisa los datos demo.")};
  return <main className="login-page"><div className="login-brand"><button className="back-home" onClick={()=>go("home")}><ArrowLeft/> Volver a la tienda</button><div className="login-brand-content"><Logo light/><Badge tone="yellow">PLATAFORMA DE GESTIÓN</Badge><h1>Tu ferretería,<br/><em>bajo control.</em></h1><p>Administra productos, cotizaciones, clientes y pedidos desde un solo lugar.</p><div className="login-features"><span><Check/> Catálogo siempre actualizado</span><span><Check/> Cotizaciones centralizadas</span><span><Check/> Control simple de pedidos</span></div></div><small>VidelaFerretero · Demo comercial 2026</small></div>
    <div className="login-panel"><form onSubmit={submit}><div className="mobile-login-logo"><Logo/></div><span className="kicker">BIENVENIDO DE VUELTA</span><h2>Inicia sesión</h2><p>Ingresa tus credenciales para acceder al panel.</p>
      <label>Correo electrónico<div className="input-icon"><Mail/><input type="email" value={email} onChange={e=>setEmail(e.target.value)}/></div></label>
      <label>Contraseña<div className="input-icon"><LockKeyhole/><input type={show?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)}/><button type="button" onClick={()=>setShow(!show)}><Eye/></button></div></label>
      <div className="remember"><label><input type="checkbox" defaultChecked/> Recordarme</label><button type="button">¿Olvidaste tu contraseña?</button></div>
      {error&&<div className="login-error">{error}</div>}<button className="btn btn-yellow full login-submit">Ingresar al panel <ArrowRight/></button>
      <div className="demo-box"><b><Sparkles/> Credenciales de demostración</b><span>Administrador</span><code>videlahumanskills@gmail.com</code><code>Contraseña: 123456</code></div>
    </form></div>
  </main>;
}

const adminNav = [
  ["dashboard","Resumen",LayoutDashboard],["products","Productos",Package],["admin-categories","Categorías",Tag],
  ["quotes","Cotizaciones",FileText],["orders","Pedidos",ShoppingBag],["clients","Clientes",Users],["settings","Configuración",Settings]
];

function AdminShell({ view,setView,logout,children }) {
  const [side,setSide]=useState(false);
  return <div className="admin-shell"><aside className={side?"admin-side open":"admin-side"}><div className="admin-logo"><Logo light/><button onClick={()=>setSide(false)}><X/></button></div><div className="store-status"><span>VF</span><div><b>VidelaFerretero</b><small><i/> Tienda activa</small></div></div>
    <nav>{adminNav.map(([id,label,I])=><button key={id} className={view===id?"active":""} onClick={()=>{setView(id);setSide(false)}}><I/>{label}{id==="quotes"&&<em>4</em>}</button>)}</nav>
    <div className="admin-help"><MessageCircle/><b>¿Necesitas ayuda?</b><p>Revisa la guía rápida del sistema.</p><button>Ver guía</button></div>
    <button className="logout" onClick={logout}><LogOut/> Cerrar sesión</button></aside>
    <div className="admin-main"><header className="admin-top"><button className="admin-menu" onClick={()=>setSide(true)}><Menu/></button><div className="admin-search"><Search/><input placeholder="Buscar en el panel..."/><kbd>⌘ K</kbd></div><div className="admin-user"><button className="notification"><Bell/><span/></button><div className="avatar">VM</div><div><b>Víctor M.</b><small>Administrador</small></div><ChevronDown/></div></header><div className="admin-content">{children}</div></div>
  </div>;
}

function StatCard({label,value,change,icon:I,tone}) {return <div className="stat-card"><div className={`stat-icon ${tone}`}><I/></div><div><span>{label}</span><strong>{value}</strong><small className={change?.startsWith("+")?"up":""}>{change}</small></div><button><MoreHorizontal/></button></div>}

function Dashboard({products,quotes,orders,setView}) {
  const bars=[42,55,39,68,57,82,73,91,66,78,88,94];
  return <><div className="admin-page-head"><div><span>Domingo, 14 de junio</span><h1>Buenos días, Víctor</h1><p>Aquí tienes el resumen de tu ferretería.</p></div><button className="btn btn-yellow" onClick={()=>setView("products")}><Plus/> Nuevo producto</button></div>
    <div className="stats-grid"><StatCard label="Total productos" value={products.length} change="+8 este mes" icon={Package} tone="blue"/><StatCard label="Bajo stock" value={products.filter(p=>p.stock<10).length} change="Requieren atención" icon={Boxes} tone="orange"/><StatCard label="Cotizaciones" value={quotes.length} change="+12% vs mes anterior" icon={FileText} tone="purple"/><StatCard label="Pedidos pendientes" value={orders.filter(o=>o.status!=="Entregado").length} change="3 para hoy" icon={ShoppingBag} tone="green"/><StatCard label="Venta estimada" value="$4,28 M" change="+18,4% este mes" icon={CircleDollarSign} tone="yellow"/></div>
    <div className="dashboard-grid"><section className="panel activity-panel"><div className="panel-head"><div><h3>Actividad comercial</h3><p>Cotizaciones y ventas de los últimos 12 meses</p></div><select><option>Últimos 12 meses</option></select></div><div className="chart-summary"><div><span>Ventas estimadas</span><b>$31.480.000</b><small><TrendingUp/> 14,2%</small></div><div className="legend"><span><i className="dot yellow"/> Ventas</span><span><i className="dot blue"/> Cotizaciones</span></div></div><div className="bar-chart">{bars.map((h,i)=><div className="bar-col" key={i}><div><i style={{height:`${h}%`}}/><b style={{height:`${Math.max(20,h-22)}%`}}/></div><span>{["Jul","Ago","Sep","Oct","Nov","Dic","Ene","Feb","Mar","Abr","May","Jun"][i]}</span></div>)}</div></section>
      <section className="panel low-stock"><div className="panel-head"><div><h3>Stock crítico</h3><p>Productos por agotarse</p></div><button onClick={()=>setView("products")}>Ver todos</button></div>{products.filter(p=>p.stock<10).slice(0,5).map(p=><div className="mini-product" key={p.id}><img src={p.image}/><div><b>{p.name}</b><span>{p.sku}</span></div><Badge tone={p.stock<5?"red":"amber"}>{p.stock} un.</Badge></div>)}</section>
    </div>
    <div className="dashboard-grid bottom"><section className="panel"><div className="panel-head"><div><h3>Cotizaciones recientes</h3><p>Últimas solicitudes recibidas</p></div><button onClick={()=>setView("quotes")}>Ver todas</button></div><DataTable compact headers={["Cliente","Producto","Estado","Fecha"]} rows={quotes.slice(0,5).map(q=>[q.client,q.product,<Status key="s" value={q.status}/>,q.date])}/></section>
    <section className="panel quick-actions"><div className="panel-head"><div><h3>Acciones rápidas</h3><p>Atajos frecuentes</p></div></div><div>{[[Plus,"Agregar producto","products"],[FileText,"Revisar cotizaciones","quotes"],[ShoppingBag,"Gestionar pedidos","orders"],[Users,"Ver clientes","clients"]].map(([I,l,v])=><button key={l} onClick={()=>setView(v)}><span><I/></span>{l}<ArrowRight/></button>)}</div></section></div>
  </>;
}

function Status({value}) {const tones={"Activo":"green","Inactivo":"gray","Nueva":"blue","En revisión":"amber","Respondida":"purple","Cerrada":"gray","Pendiente":"amber","Preparando":"blue","Listo para retiro":"purple","Entregado":"green"}; return <Badge tone={tones[value]||"gray"}>{value}</Badge>}
function DataTable({headers,rows,compact=false}) {return <div className={`table-wrap ${compact?"compact":""}`}><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}

function CrudModal({title,item,onClose,onSave,type="product"}) {
  const [data,setData]=useState(item|| (type==="product"?{name:"",categoryId:1,price:0,stock:0,active:true}:{name:"",desc:""}));
  const submit=e=>{e.preventDefault();onSave(data)};
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={e=>e.stopPropagation()}><div className="modal-head"><div><span className="kicker">{item?"EDITAR":"NUEVO REGISTRO"}</span><h2>{title}</h2></div><button onClick={onClose}><X/></button></div><form onSubmit={submit}>
    <label>Nombre<input required value={data.name} onChange={e=>setData({...data,name:e.target.value})} placeholder="Nombre"/></label>
    {type==="product"?<><label>Categoría<select value={data.categoryId} onChange={e=>setData({...data,categoryId:+e.target.value})}>{categories.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><div className="form-row"><label>Precio<input type="number" min="0" value={data.price} onChange={e=>setData({...data,price:+e.target.value})}/></label><label>Stock<input type="number" min="0" value={data.stock} onChange={e=>setData({...data,stock:+e.target.value})}/></label></div></>:<label>Descripción<input value={data.desc||""} onChange={e=>setData({...data,desc:e.target.value})}/></label>}
    <div className="modal-actions"><button type="button" className="btn btn-light" onClick={onClose}>Cancelar</button><button className="btn btn-yellow"><Save/> Guardar cambios</button></div></form></div></div>;
}

function AdminProducts({products,setProducts,toast}) {
  const [query,setQuery]=useState(""); const [modal,setModal]=useState(null);
  const shown=products.filter(p=>p.name.toLowerCase().includes(query.toLowerCase())).slice(0,12);
  const save=data=>{if(data.id)setProducts(products.map(p=>p.id===data.id?data:p));else setProducts([{...data,id:Math.max(...products.map(p=>p.id))+1,sku:`VF-${products.length+1}`,image:productImages[productSeeds[0][5]],description:"Producto agregado al catálogo.",popular:false},...products]);setModal(null);toast("Producto guardado correctamente.")};
  const remove=p=>{setProducts(products.filter(x=>x.id!==p.id));toast("Producto eliminado del catálogo.")};
  return <AdminListHeader title="Gestión de productos" subtitle={`${products.length} productos en tu catálogo`} action="Nuevo producto" onAction={()=>setModal({new:true})}>
    <div className="panel admin-table-panel"><div className="table-tools"><div className="admin-search wide"><Search/><input placeholder="Buscar por nombre o SKU..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select><option>Todas las categorías</option></select><select><option>Todos los estados</option></select><button className="btn btn-light"><Filter/> Más filtros</button></div>
    <DataTable headers={["Producto","Categoría","Precio","Stock","Estado","Acciones"]} rows={shown.map(p=>[
      <div className="table-product"><img src={p.image}/><div><b>{p.name}</b><small>{p.sku}</small></div></div>,catName(p.categoryId),<b>{money(p.price)}</b>,<span className={p.stock<10?"stock-low":""}>{p.stock} un.</span>,<Status value={p.active?"Activo":"Inactivo"}/>,
      <div className="actions"><button title="Cambiar estado" onClick={()=>setProducts(products.map(x=>x.id===p.id?{...x,active:!x.active}:x))}><Eye/></button><button onClick={()=>setModal(p)}><Edit3/></button><button className="danger" onClick={()=>remove(p)}><Trash2/></button></div>
    ])}/><div className="pagination"><span>Mostrando 1–{shown.length} de {products.length}</span><div><button>‹</button><button className="active">1</button><button>2</button><button>3</button><button>›</button></div></div></div>
    {modal&&<CrudModal title={modal.new?"Crear producto":"Editar producto"} item={modal.new?null:modal} onClose={()=>setModal(null)} onSave={save}/>}
  </AdminListHeader>;
}

function AdminListHeader({title,subtitle,action,onAction,children}) {return <><div className="admin-page-head"><div><h1>{title}</h1><p>{subtitle}</p></div>{action&&<button className="btn btn-yellow" onClick={onAction}><Plus/> {action}</button>}</div>{children}</>}

function AdminCategories({products,toast}) {
  const [cats,setCats]=useState(categories);const [modal,setModal]=useState(null);
  const save=d=>{if(d.id)setCats(cats.map(c=>c.id===d.id?{...c,...d}:c));else setCats([...cats,{...d,id:cats.length+1,icon:Wrench,color:"#3273dc"}]);setModal(null);toast("Categoría guardada.")};
  return <AdminListHeader title="Categorías" subtitle="Organiza las familias de productos" action="Nueva categoría" onAction={()=>setModal({new:true})}><div className="admin-category-grid">{cats.map(c=>{const I=c.icon;return <div className="admin-cat-card" key={c.id}><span style={{background:c.color+"18",color:c.color}}><I/></span><div><b>{c.name}</b><small>{products.filter(p=>p.categoryId===c.id).length} productos</small></div><button onClick={()=>setModal(c)}><Edit3/></button><button className="danger" onClick={()=>{setCats(cats.filter(x=>x.id!==c.id));toast("Categoría eliminada.")}}><Trash2/></button></div>})}</div>{modal&&<CrudModal type="category" title={modal.new?"Crear categoría":"Editar categoría"} item={modal.new?null:modal} onClose={()=>setModal(null)} onSave={save}/>}</AdminListHeader>
}

function GenericAdminTable({title,subtitle,headers,rows,action}) {return <AdminListHeader title={title} subtitle={subtitle} action={action}><div className="panel admin-table-panel"><div className="table-tools"><div className="admin-search wide"><Search/><input placeholder="Buscar..."/></div><select><option>Todos los estados</option></select><button className="btn btn-light"><Filter/> Filtrar</button></div><DataTable headers={headers} rows={rows}/></div></AdminListHeader>}

function SettingsPage({toast}) {const [saved,setSaved]=useState(false);return <AdminListHeader title="Configuración" subtitle="Datos públicos y preferencias de tu ferretería"><div className="settings-layout"><div className="settings-nav panel"><button className="active"><Building2/> Datos de la tienda</button><button><Bell/> Notificaciones</button><button><Users/> Usuarios y roles</button><button><CreditCard/> Plan y facturación</button></div><form className="panel settings-form" onSubmit={e=>{e.preventDefault();setSaved(true);toast("Configuración actualizada.")}}><h3>Información de la ferretería</h3><p>Estos datos se muestran en el sitio público.</p><div className="logo-upload"><div className="logo-mark"><Wrench/><Hammer/></div><div><b>Logo de la tienda</b><small>PNG, JPG o SVG. Máximo 2 MB.</small><button type="button">Cambiar logo</button></div></div><div className="form-row"><label>Nombre comercial<input defaultValue="VidelaFerretero"/></label><label>Correo de contacto<input defaultValue="ventas@videlaferretero.cl"/></label></div><div className="form-row"><label>Teléfono<input defaultValue="+56 9 4567 8900"/></label><label>WhatsApp<input defaultValue="+56 9 4567 8900"/></label></div><label>Dirección<input defaultValue="Av. Construcción 1240, Santiago"/></label><label>Horario de atención<textarea rows="3" defaultValue={"Lunes a viernes: 8:30 – 18:30\nSábado: 9:00 – 14:00"}/></label><div className="settings-save"><button className="btn btn-yellow"><Save/> Guardar cambios</button>{saved&&<span><Check/> Cambios guardados</span>}</div></form></div></AdminListHeader>}

function AdminApp({logout,products,setProducts,quotes,orders,toast}) {
  const [view,setView]=useState("dashboard");
  let content;
  if(view==="dashboard")content=<Dashboard products={products} quotes={quotes} orders={orders} setView={setView}/>;
  else if(view==="products")content=<AdminProducts products={products} setProducts={setProducts} toast={toast}/>;
  else if(view==="admin-categories")content=<AdminCategories products={products} toast={toast}/>;
  else if(view==="quotes")content=<GenericAdminTable title="Cotizaciones" subtitle="15 solicitudes recibidas" headers={["N°","Cliente","Producto solicitado","Cantidad","Contacto","Estado"]} rows={quotes.map(q=>[<b>#{q.id}</b>,q.client,q.product,`${q.quantity} un.`,q.contact,<Status value={q.status}/>])}/>;
  else if(view==="orders")content=<GenericAdminTable title="Pedidos" subtitle="Seguimiento de pedidos simples" headers={["Pedido","Cliente","Productos","Total referencial","Estado","Fecha"]} rows={orders.map(o=>[<b>{o.id}</b>,o.client,o.products,<b>{money(o.total)}</b>,<Status value={o.status}/>,o.date])}/>;
  else if(view==="clients")content=<GenericAdminTable title="Clientes" subtitle="20 contactos registrados" headers={["Cliente","Teléfono","Correo","Última consulta","Estado"]} rows={clients.map(c=>[<div className="client-cell"><span>{c.name.split(" ").map(x=>x[0]).slice(0,2).join("")}</span><b>{c.name}</b></div>,c.phone,c.email,c.last,<Status value={c.status}/>])}/>;
  else content=<SettingsPage toast={toast}/>;
  return <AdminShell view={view} setView={setView} logout={logout}>{content}</AdminShell>;
}

function QuoteDrawer({items,onClose,remove,toast}) {
  return <div className="drawer-backdrop" onMouseDown={onClose}><aside className="drawer" onMouseDown={e=>e.stopPropagation()}><div className="drawer-head"><div><h2>Mi cotización</h2><span>{items.length} producto(s)</span></div><button onClick={onClose}><X/></button></div><div className="drawer-items">{items.length?items.map((p,i)=><div className="drawer-item" key={i}><img src={p.image}/><div><b>{p.name}</b><span>{p.qty||1} unidad(es)</span><strong>{money(p.price*(p.qty||1))}</strong></div><button onClick={()=>remove(i)}><Trash2/></button></div>):<div className="empty"><ShoppingCart/><h3>Tu lista está vacía</h3><p>Agrega productos para solicitar una cotización.</p></div>}</div>{items.length>0&&<div className="drawer-footer"><div><span>Total referencial</span><b>{money(items.reduce((s,p)=>s+p.price*(p.qty||1),0))}</b></div><small>El precio final será confirmado por un ejecutivo.</small><button className="btn btn-yellow full" onClick={()=>{toast("Cotización enviada. Te contactaremos pronto.");onClose()}}><MessageCircle/> Enviar solicitud</button></div>}</aside></div>
}

function App() {
  const [page,setPage]=useState("home"); const [param,setParam]=useState(null);
  const [products,setProducts]=useState(productsInitial); const [cart,setCart]=useState([]);
  const [drawer,setDrawer]=useState(false); const [admin,setAdmin]=useState(false); const [toastMsg,setToastMsg]=useState("");
  const toast=msg=>{setToastMsg(msg);setTimeout(()=>setToastMsg(""),2800)};
  const go=(p,x=null)=>{setPage(p);setParam(x);window.scrollTo({top:0,behavior:"smooth"})};
  const addQuote=(p,qty=1)=>{setCart([...cart,{...p,qty}]);toast(`${p.name} agregado a tu cotización.`)};
  if(admin)return <><AdminApp logout={()=>{setAdmin(false);go("home")}} products={products} setProducts={setProducts} quotes={quotesInitial} orders={ordersInitial} toast={toast}/><Toast toast={toastMsg}/></>;
  if(page==="login")return <><LoginPage login={()=>setAdmin(true)} go={go}/><Toast toast={toastMsg}/></>;
  let content=page==="catalog"?<CatalogPage go={go} products={products} addQuote={addQuote} initialCategory={param}/>:
    page==="categories"?<CategoriesPage go={go} products={products}/>:
    page==="product"?<ProductPage product={products.find(p=>p.id===param)} go={go} addQuote={addQuote}/>:
    page==="contact"?<ContactPage toast={toast}/>:<HomePage go={go} products={products} addQuote={addQuote}/>;
  return <><Header page={page} go={go} cart={cart} openCart={()=>setDrawer(true)}/>{content}<Footer go={go}/>
    <a className="floating-whatsapp" href="https://wa.me/56945678900" target="_blank" aria-label="WhatsApp"><MessageCircle/></a>
    {drawer&&<QuoteDrawer items={cart} onClose={()=>setDrawer(false)} remove={i=>setCart(cart.filter((_,n)=>n!==i))} toast={toast}/>}<Toast toast={toastMsg}/></>;
}

createRoot(document.getElementById("root")).render(<App/>);
