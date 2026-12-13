import "./style.css";
import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, CircleHelp, Copy, CreditCard, Crown, ExternalLink, Globe2, LogOut, Menu, MessageCircle, Pencil, Plus, Rocket, Shield, Sparkles, Trash2, UploadCloud, UserRound, Wallet, LockKeyhole, X, Zap } from "lucide-react";
import { createClient } from "@supabase/supabase-js";


const supabaseUrl = "https://rimyhojntkenujneoxtm.supabase.co";
const supabaseKey = "sb_publishable_AENzo0zVE6ZO5kndDeGRbA_K_7M91sv";
const supabase = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
const SUPABASE_URL = supabaseUrl;
async function adminSignIn(email,password) {
 const response=await fetch(`${supabaseUrl}/functions/v1/admin-login`,{method:"POST",headers:{"Content-Type":"application/json",apikey:supabaseKey},body:JSON.stringify({email,password})});
 const result=await response.json().catch(()=>({}));
 if(!response.ok) throw new Error(result.error||"Não foi possível entrar.");
 const {error}=await supabase.auth.setSession({access_token:result.access_token,refresh_token:result.refresh_token});
 if(error) throw error;
 return result;
}
async function uploadServerImage(file,folder="servers") {
 const safeName=file.name.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/[^a-zA-Z0-9._-]/g,"-");
 const path=`${folder}/${crypto.randomUUID()}-${safeName}`;
 const {error}=await supabase.storage.from("server-media").upload(path,file,{cacheControl:"3600",upsert:false,contentType:file.type||(file.name.toLowerCase().endsWith(".mp4")?"video/mp4":undefined)});
 if(error) throw error;
 return supabase.storage.from("server-media").getPublicUrl(path).data.publicUrl;
}

const DISCORD = "https://discord.gg/2TkawxHFCN";
const SERVER_IP = "satellitmc.minecraft.ceu.gg";
const labelType = { associado: "Associado", patrocinador: "Patrocinador", pego: "Pego" };

function Logo({ small = false }) {
  return <span className={`brand-mark satellite-brand-image ${small ? "small" : ""}`} aria-label="Satellit MC">
    <img src="/images/satellit-logo.svg" alt="" />
  </span>;
}
function NetworkPlanet() {
  const points = [[50,9],[72,15],[87,34],[82,64],[64,83],[35,86],[14,66],[10,38],[29,17],[48,48],[68,48],[34,61],[57,69]];
  const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,0],[0,9],[9,10],[10,2],[9,11],[11,6],[9,12],[12,4],[8,11],[10,12]];
  return <div className="planet-wrap">
    <div className="planet-glow"/>
    <svg className="planet-svg" viewBox="0 0 100 100" role="img" aria-label="Terra com pontos conectados">
      <defs>
        <radialGradient id="ocean" cx="35%" cy="28%"><stop offset="0" stopColor="#39bdf2"/><stop offset=".65" stopColor="#08649f"/><stop offset="1" stopColor="#04244e"/></radialGradient>
        <clipPath id="earthClip"><circle cx="50" cy="50" r="43"/></clipPath>
      </defs>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#1b8fc9" strokeOpacity=".25" strokeWidth=".6" strokeDasharray="1 2"/>
      <circle cx="50" cy="50" r="43" fill="url(#ocean)" stroke="#73d9ff" strokeWidth=".7"/>
      <g clipPath="url(#earthClip)" fill="#66bb75" stroke="#b1e68a" strokeWidth=".55">
        <path d="M13 29 20 20 31 19 37 24 44 23 47 29 42 35 35 36 31 44 24 47 20 41 14 39Z"/>
        <path d="m42 47 8-5 7 2 4 7-3 8-4 5-2 12-5 7-4-8 2-9-5-8Z"/>
        <path d="m65 23 8-5 10 4 5 8-6 5-7-4-7 1-6-4Z"/>
        <path d="m73 48 9-3 7 6-2 9-7 4-5-6Z"/>
        <path d="m17 58 5-3 3 5-4 4Z"/>
      </g>
      <g clipPath="url(#earthClip)" stroke="#9be8ff" strokeOpacity=".25" fill="none">
        <ellipse cx="50" cy="50" rx="18" ry="43"/><ellipse cx="50" cy="50" rx="33" ry="43"/>
        <path d="M8 50h84M13 34q37 13 74 0M13 66q37-13 74 0"/>
      </g>
      <g clipPath="url(#earthClip)" stroke="#75e4ff" strokeOpacity=".48" strokeWidth=".45">
        {edges.map(([a,b],i)=><line key={i} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]}/>)}
      </g>
      <g clipPath="url(#earthClip)">
        {points.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?1.15:.72} fill="#b9f4ff" className="node-pulse" style={{animationDelay:`${i*.17}s`}}/>)}
      </g>
    </svg>
    <span className="orbit orbit-one"/><span className="orbit orbit-two"/>
    <span className="planet-spark spark-one"/><span className="planet-spark spark-two"/><span className="planet-spark spark-three"/>
  </div>;
}
function Header({ user, isAdmin, premiumEnabled, avatar, onLogin, onLogout, navigate }) {
  return <header className="topbar">
    <button className="brand" onClick={()=>navigate("home")}><Logo/><span>Satellit<span className="brand-mc">MC</span></span></button>
    <nav className="top-links"><button onClick={()=>navigate("home")}>Início</button><button onClick={()=>navigate("request")}>Adicionar servidor</button><button className="premium-nav" onClick={()=>window.open(`${window.location.origin}${window.location.pathname}#/premium`,"_blank","noopener,noreferrer")}><Crown size={14}/> Premium</button><a href={DISCORD} target="_blank" rel="noreferrer">Discord <ArrowUpRight size={14}/></a></nav>
    <div className="top-actions"><a className="discord-top" href={DISCORD} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Entrar no Discord</a>
      <button className="avatar-button" title={user?"Perfil administrativo":"Entrar como administrador"} onClick={user?onLogout:onLogin}>
        {user && avatar ? <img src={avatar} alt="Perfil"/> : <UserRound size={19}/>}
      </button>
      <button className="mobile-menu" onClick={()=>navigate("request")}><Menu/></button>
    </div>
  </header>;
}
function Footer({ navigate }) {
  return <footer className="footer">
    <div className="footer-top"><div className="footer-brand"><Logo small/><div><b>Satellit MC</b><span>Um universo de servidores</span></div></div>
      <div className="footer-links"><button onClick={()=>navigate("request")}>Pedir adição</button><a href={DISCORD} target="_blank" rel="noreferrer">Suporte <ArrowUpRight size={13}/></a><a href={DISCORD} target="_blank" rel="noreferrer">Discord <ArrowUpRight size={13}/></a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Satellit MC. Todos os direitos reservados.</span><span>Idealizado e desenvolvido por <b>GameWesly</b></span></div>
  </footer>;
}
function Modal({ children, onClose }) {
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="modal">
    <button className="modal-close" onClick={onClose}><X size={18}/></button>{children}
  </section></div>;
}
function isVideoBanner(url="") { return String(url).toLowerCase().split(/[?#]/)[0].endsWith(".mp4"); }
function BannerMedia({ url, alt }) { return isVideoBanner(url) ? <video src={url} aria-label={alt} autoPlay muted loop playsInline preload="metadata"/> : <img src={url} alt={alt}/>; }
function ServerCard({ server, onOpen }) {
  return <button className="server-card" onClick={()=>onOpen(server.id)}>
    <div className="server-art">{server.banner_url ? <BannerMedia url={server.banner_url} alt={`Banner de ${server.name}`}/> : <div className="card-art-fallback"><span className="art-orbit"/><Globe2 size={42}/></div>}
      <span className={`partner-badge ${server.partner_type}`}>{labelType[server.partner_type] || "Parceiro"}</span>
    </div>
    <div className="server-card-content"><div className="server-card-head">{server.logo_url?<img className="server-logo" src={server.logo_url} alt=""/>:<span className="server-logo logo-placeholder"><Globe2/></span>}
      <div className="server-card-title"><h3>{server.name}</h3><span>Servidor parceiro</span></div><ChevronRight className="card-arrow" size={18}/></div>
      <p>{server.description || "Conheça este servidor da rede Satellit."}</p>
      {server.ip && <div className="server-address"><span>IP</span><b>{server.ip}</b>{server.port && <><span>PORTA</span><b>{server.port}</b></>}</div>}
      <div className="tag-list">{(server.tags||[]).slice(0,3).map(t=><span key={t}>{t}</span>)}</div>
    </div>
  </button>;
}
function getRouteFromHash() {
  const hash = window.location.hash.slice(1);
  if (hash.startsWith("/server/")) return { page: "server", id: hash.split("/")[2] };
  if (hash === "/request") return { page: "request", id: null };
  if (hash === "/admin") return { page: "admin", id: null };
  if (hash === "/premium") return { page: "premium", id: null };
  return { page: "home", id: null };
}

function App() {
  const [route,setRoute] = useState(getRouteFromHash);
  const [servers,setServers] = useState([]);
  const [loading,setLoading] = useState(true);
  const [intro,setIntro] = useState(!sessionStorage.getItem("satellit-intro"));
  const [copied,setCopied] = useState(false);
  const [user,setUser] = useState(null);
  const [avatar,setAvatar] = useState("");
  const [isAdmin,setIsAdmin] = useState(false);
  const [premiumSettings,setPremiumSettings] = useState({enabled:false,pix_key:"",pix_name:"",card_url:"",other_instructions:""});
  const [premiumProducts,setPremiumProducts] = useState([]);
  const [premiumOrders,setPremiumOrders] = useState([]);
  const [selectedPremium,setSelectedPremium] = useState(null);
  const [orderSubmitted,setOrderSubmitted] = useState(false);
  const [orderForm,setOrderForm] = useState({bank_account_name:"",gmail:"",extra_fields:{},payment_method:"pix"});
  const [premiumForm,setPremiumForm] = useState({name:"",description:"",price:"",duration:""});
  const [editingPremium,setEditingPremium] = useState(null);
  const [loginOpen,setLoginOpen] = useState(false);
  const [loginBusy,setLoginBusy] = useState(false);
  const [loginError,setLoginError] = useState("");
  const [notice,setNotice] = useState("");
  const [adminView,setAdminView] = useState("servers");
  const [editing,setEditing] = useState(null);
  const [form,setForm] = useState({name:"",ip:"",port:"",description:"",logo_url:"",banner_url:"",discord_url:"",website_url:"",partner_type:"associado",added_at:new Date().toISOString().slice(0,10),tags:"",active:true});
  const [request,setRequest] = useState({server_name:"",discord_url:"",contact_email:"",message:""});
  const current = useMemo(()=>servers.find(s=>s.id===route.id),[servers,route.id]);

  const navigate = (page,id=null) => { setRoute({page,id}); window.scrollTo({top:0,behavior:"smooth"}); };
  useEffect(()=>{
    const onHash=()=>setRoute(getRouteFromHash());
    window.addEventListener("hashchange",onHash);
    return()=>window.removeEventListener("hashchange",onHash);
  },[]);
  useEffect(()=>{window.location.hash=route.page==="home"?"":route.page==="server"?`/server/${route.id}`:route.page==="request"?"/request":route.page==="premium"?"/premium":"/admin";},[route]);
  async function loadServers(){
    setLoading(true);
    const {data,error}=await supabase.from("servers").select("*").eq("active",true).order("added_at",{ascending:false});
    if(error)setNotice("Não foi possível carregar os servidores: "+error.message);
    setServers(data||[]);setLoading(false);
  }
  useEffect(()=>{loadServers();loadPremium();supabase.auth.getUser().then(async({data})=>{if(data.user){setUser(data.user);const {data:row}=await supabase.from("site_admins").select("avatar_url").eq("user_id",data.user.id).maybeSingle();setIsAdmin(!!row);setAvatar(row?.avatar_url||"");if(row)loadPremium();}});},[]);
  useEffect(()=>{if(intro){const t=setTimeout(()=>{setIntro(false);sessionStorage.setItem("satellit-intro","1");},2600);return()=>clearTimeout(t);}},[intro]);
  useEffect(()=>{if(notice){const t=setTimeout(()=>setNotice(""),4500);return()=>clearTimeout(t);}},[notice]);

  async function loadPremium(){const [{data:settings},{data:products},{data:orders}]=await Promise.all([supabase.from("premium_settings").select("*").eq("id",true).maybeSingle(),supabase.from("premium_products").select("*").order("created_at",{ascending:false}),supabase.from("premium_orders").select("*").order("created_at",{ascending:false})]);if(settings)setPremiumSettings(settings);setPremiumProducts(products||[]);setPremiumOrders(orders||[]);}
  async function savePremiumSettings(e){e.preventDefault();const {error}=await supabase.from("premium_settings").update({...premiumSettings,updated_at:new Date().toISOString()}).eq("id",true);if(error){setNotice("Erro ao salvar configurações: "+error.message);return;}setNotice("Configurações Premium salvas.");await loadPremium();}
  async function savePremiumProduct(e){e.preventDefault();const payload={name:premiumForm.name.trim(),description:premiumForm.description,price_cents:Math.round(Number(String(premiumForm.price).replace(",","."))*100),duration:premiumForm.duration,updated_at:new Date().toISOString()};const q=editingPremium?supabase.from("premium_products").update(payload).eq("id",editingPremium):supabase.from("premium_products").insert(payload);const {error}=await q;if(error){setNotice("Erro ao salvar VIP: "+error.message);return;}setPremiumForm({name:"",description:"",price:"",duration:""});setEditingPremium(null);await loadPremium();setNotice("VIP salvo.");}
  async function deletePremiumProduct(id){if(!confirm("Remover este VIP?"))return;const {error}=await supabase.from("premium_products").delete().eq("id",id);if(error)setNotice("Erro ao remover VIP: "+error.message);else{await loadPremium();setNotice("VIP removido.");}}
  async function submitPremiumOrder(e){e.preventDefault();const product=premiumProducts.find(p=>p.id===selectedPremium);if(!product)return;const payload={product_id:product.id,product_name:product.name,price_cents:product.price_cents,bank_account_name:orderForm.bank_account_name.trim(),gmail:orderForm.gmail.trim(),extra_fields:orderForm.extra_fields,payment_method:orderForm.payment_method,status:"pending"};const {error}=await supabase.from("premium_orders").insert(payload);if(error){setNotice("Não foi possível registrar o pedido: "+error.message);return;}setOrderSubmitted(true);setNotice("Pedido registrado! Faça o pagamento usando as instruções abaixo. A confirmação será manual.");setOrderForm({...orderForm,bank_account_name:"",gmail:"",extra_fields:{}});await loadPremium();}
  async function copyIp(){try{await navigator.clipboard.writeText(SERVER_IP);setCopied(true);setTimeout(()=>setCopied(false),1800);}catch{setNotice("Não foi possível copiar automaticamente.");}}
  async function doLogin(e){e.preventDefault();setLoginBusy(true);setLoginError("");try{const result=await adminSignIn(e.currentTarget.email.value,e.currentTarget.password.value);const {data}=await supabase.auth.getUser();setUser(data.user);setIsAdmin(true);setAvatar(result.avatar_url||"");setLoginOpen(false);await loadPremium();navigate("admin");setNotice("Acesso administrativo liberado.");}catch(err){setLoginError(err.message||"Falha ao entrar.");}finally{setLoginBusy(false);}}
  async function logout(){await supabase.auth.signOut();setUser(null);setIsAdmin(false);setAvatar("");navigate("home");setNotice("Sessão encerrada.");}
  async function saveServer(e){e.preventDefault();const payload={...form,tags:form.tags.split(",").map(t=>t.trim()).filter(Boolean),updated_at:new Date().toISOString()};delete payload.id;
    const query=editing?supabase.from("servers").update(payload).eq("id",editing.id):supabase.from("servers").insert(payload);
    const {error}=await query;if(error){setNotice("Erro ao salvar: "+error.message);return;}setEditing(null);setForm({name:"",ip:"",port:"",description:"",logo_url:"",banner_url:"",discord_url:"",website_url:"",partner_type:"associado",added_at:new Date().toISOString().slice(0,10),tags:"",active:true});await loadServers();setNotice("Servidor salvo com sucesso.");}
  function startEdit(s){setEditing(s);setForm({...s,tags:(s.tags||[]).join(", ")});window.scrollTo({top:0,behavior:"smooth"});}
  async function removeServer(id){if(!confirm("Deseja realmente remover este servidor da lista?"))return;const {error}=await supabase.from("servers").delete().eq("id",id);if(error)setNotice("Erro ao remover: "+error.message);else{await loadServers();setNotice("Servidor removido.");}}
  async function sendRequest(e){e.preventDefault();const {error}=await supabase.from("server_requests").insert(request);if(error){setNotice("Não foi possível enviar: "+error.message);return;}setRequest({server_name:"",discord_url:"",contact_email:"",message:""});setNotice("Solicitação enviada! Nossa equipe entrará em contato.");}
  async function uploadFile(e,key){const file=e.target.files?.[0];if(!file)return;const isVideo=file.type==="video/mp4"||file.name.toLowerCase().endsWith(".mp4");if(key==="banner_url"&&(file.type.startsWith("video/")&&!isVideo)){setNotice("Formato de vídeo não suportado. Envie um MP4.");e.target.value="";return;}if(key==="logo_url"&&isVideo){setNotice("Vídeos só podem ser usados como banner.");e.target.value="";return;}if(isVideo&&file.size>15*1024*1024){setNotice("Esse MP4 ultrapassa o limite atual de 15 MB. Comprima o vídeo ou envie um arquivo menor.");e.target.value="";return;}try{const url=await uploadServerImage(file);setForm(f=>({...f,[key]:url}));setNotice(isVideo?"Vídeo MP4 enviado com sucesso.":"Imagem enviada. GIFs animados são aceitos.");}catch(err){setNotice("Falha no envio do arquivo: "+(err.message||"erro desconhecido")+(err.statusCode?" (código "+err.statusCode+")":""));}finally{e.target.value="";}}

  return <div className="app-shell">
    {intro&&<div className="intro-screen"><div className="intro-stars"/><div className="intro-satellite"><Logo/></div><p>Conectando universos...</p></div>}
    <Header user={user} isAdmin={isAdmin} premiumEnabled={premiumSettings.enabled} avatar={avatar} onLogin={()=>setLoginOpen(true)} onLogout={logout} navigate={navigate}/>
    {route.page==="home"&&<main>
      <section className="hero">
        <div className="hero-stars"/><div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> UMA REDE. VÁRIOS UNIVERSOS.</div>
          <h1>Um universo de<br/><span>servidores conectados.</span></h1>
          <p>Descubra comunidades, encontre novas aventuras e conecte-se a servidores que fazem parte do universo Satellit.</p>
          <div className="hero-actions"><button className="button-primary" onClick={copyIp}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?"IP copiado!":"Copiar IP do servidor"}</button><button className="button-ghost" onClick={()=>document.getElementById("partners")?.scrollIntoView({behavior:"smooth"})}>Explorar servidores <ArrowDown size={16}/></button></div>
          <div className="ip-line"><span className="ip-indicator"/> {SERVER_IP} <span>JAVA + BEDROCK</span></div>
        </div>
        <NetworkPlanet/>
        <div className="hero-bottom"><span>DESCUBRA NOVOS MUNDOS</span><span>SCROLL PARA EXPLORAR <ArrowDown size={13}/></span></div>
      </section>
      <section className="intro-strip"><div className="strip-icon"><Globe2/></div><div><span className="section-kicker">SOBRE A REDE</span><h2>Um ponto de encontro para comunidades.</h2></div><p>O Satellit conecta servidores e jogadores em um só lugar. Explore projetos, conheça novas comunidades e encontre seu próximo destino.</p></section>
      <section className="partners-section" id="partners"><div className="section-heading"><div><span className="section-kicker">EXPLORE O UNIVERSO</span><h2>Servidores parceiros<span className="cyan-dot">.</span></h2><p>Comunidades que fazem parte da nossa rede.</p></div><button className="text-link" onClick={()=>navigate("request")}>Como participar <ArrowUpRight size={15}/></button></div>
        {loading?<div className="empty-state"><div className="loader"/><p>Carregando servidores...</p></div>:servers.length===0?<div className="empty-state"><div className="empty-orbit"><Globe2/></div><h3>Novos mundos em órbita</h3><p>Os servidores parceiros aparecerão aqui em breve.</p><button className="button-outline" onClick={()=>navigate("request")}>Como adicionar meu servidor <ArrowRight size={15}/></button></div>:
          <div className="server-grid">{servers.map(s=><ServerCard key={s.id} server={s} onOpen={id=>navigate("server",id)}/>)}</div>}
      </section>
      <section className="join-banner"><div className="join-glow"/><div><span className="section-kicker">FAÇA PARTE DA REDE</span><h2>Seu servidor pode estar<br/>entre os próximos.</h2><p>Conheça os critérios para entrar na lista de parceiros Satellit.</p></div><button className="button-primary" onClick={()=>navigate("request")}>Pedir adição <ArrowUpRight size={16}/></button></section>
    </main>}
    {route.page === "premium" ? (
      <main className="inner-page premium-page">
        {!premiumSettings.enabled ? (
          <div className="empty-state">
            <LockKeyhole size={38}/>
            <h2>Área Premium fechada</h2>
            <p>Esta área está temporariamente indisponível.</p>
            <button className="button-primary" onClick={()=>navigate("home")}>Voltar ao início</button>
          </div>
        ) : (
          <>
            <div className="premium-page-heading">
              <span className="section-kicker">SATELLIT MC · LOJA</span>
              <h1>Área <span>Premium</span></h1>
              <p>Escolha um benefício e envie seu pedido. Cada compra é cobrada uma única vez, sem renovação automática.</p>
            </div>
            <div className="premium-public-grid">
              {premiumProducts.filter(p=>p.active).map(p=>(
                <article className="premium-product-card" key={p.id}>
                  <Crown size={25}/>
                  <h2>{p.name}</h2>
                  <p>{p.description}</p>
                  <strong>R$ {(p.price_cents/100).toFixed(2).replace(".",",")}</strong>
                  <small>{p.duration||"Duração a combinar"}</small>
                  <button className="button-primary full" onClick={()=>{
                    setSelectedPremium(p.id);
                    setOrderSubmitted(false);
                    setOrderForm({bank_account_name:"",gmail:"",extra_fields:{},payment_method:premiumSettings.pix_enabled!==false?"pix":premiumSettings.card_enabled?"card":"other"});
                  }}>Solicitar compra</button>
                </article>
              ))}
            </div>
            {selectedPremium ? (
              <section className="admin-panel premium-order-form">
                <div className="panel-heading">
                  <h2>Dados para o pedido</h2>
                  <button className="text-link" onClick={()=>setSelectedPremium(null)}>Cancelar</button>
                </div>
                <form className="admin-form" onSubmit={submitPremiumOrder}>
                  <label>Nome da conta do banco<input required maxLength="120" value={orderForm.bank_account_name} onChange={e=>setOrderForm({...orderForm,bank_account_name:e.target.value})} placeholder="Nome que aparece na conta"/></label>
                  <label>Gmail<input required type="email" pattern=".+@gmail\.com" title="Use um endereço @gmail.com" maxLength="254" value={orderForm.gmail} onChange={e=>setOrderForm({...orderForm,gmail:e.target.value})} placeholder="seuemail@gmail.com"/></label>
                  {(premiumSettings.order_fields||[]).map(field=>(
                    <label key={field.id}>{field.label}<input required={!!field.required} type={field.type||"text"} value={orderForm.extra_fields[field.id]||""} onChange={e=>setOrderForm({...orderForm,extra_fields:{...orderForm.extra_fields,[field.id]:e.target.value}})}/></label>
                  ))}
                  <label>Forma de pagamento
                    <select required value={orderForm.payment_method} onChange={e=>setOrderForm({...orderForm,payment_method:e.target.value})}>
                      {premiumSettings.pix_enabled!==false&&<option value="pix">PIX</option>}
                      {premiumSettings.card_enabled&&<option value="card">Cartão</option>}
                      {premiumSettings.other_enabled&&<option value="other">Outro</option>}
                    </select>
                  </label>
                  <button className="button-primary full" type="submit">Registrar pedido (cobrança única) <ArrowRight size={16}/></button>
                </form>
                {orderSubmitted ? (
                  <div className="premium-payment-info">
                    {orderForm.payment_method==="pix"&&premiumSettings.pix_key&&<p><b>PIX:</b> {premiumSettings.pix_key}{premiumSettings.pix_name?(" · "+premiumSettings.pix_name):""}</p>}
                    {orderForm.payment_method==="card"&&premiumSettings.card_url&&<a className="button-outline full" href={premiumSettings.card_url} target="_blank" rel="noreferrer"><CreditCard size={15}/> Abrir pagamento com cartão</a>}
                    {orderForm.payment_method==="other"&&<p>{premiumSettings.other_instructions}</p>}
                  </div>
                ) : null}
              </section>
            ) : null}
          </>
        )}
      </main>
    ) : null}
    {route.page==="server"&&<main className="inner-page"><button className="back-link" onClick={()=>navigate("home")}><ArrowLeft size={16}/> Voltar aos servidores</button>
      {!current?<div className="empty-state"><h2>Servidor não encontrado</h2><button className="button-outline" onClick={()=>navigate("home")}>Voltar ao início</button></div>:<>
        <div className="detail-banner">{current.banner_url?<BannerMedia url={current.banner_url} alt={`Banner ${current.name}`}/>:<div className="detail-banner-fallback"><NetworkPlanet/></div>}<span className={`partner-badge ${current.partner_type}`}>{labelType[current.partner_type]||"Parceiro"}</span></div>
        <div className="detail-heading">{current.logo_url?<img src={current.logo_url} alt=""/>:<span className="detail-logo"><Globe2/></span>}<div><span className="section-kicker">SERVIDOR DA REDE SATELLIT</span><h1>{current.name}</h1><p>Na lista desde {new Date(current.added_at+"T12:00:00").toLocaleDateString("pt-BR")}</p></div></div>
        <div className="detail-grid"><article className="detail-description"><span className="section-kicker">SOBRE O SERVIDOR</span><h2>Conheça este universo.</h2><p>{current.description||"Este servidor faz parte da rede Satellit. Entre no Discord para conhecer a comunidade e descobrir mais."}</p><div className="tag-list">{(current.tags||[]).map(t=><span key={t}>{t}</span>)}</div></article>
          <aside className="detail-info">{current.ip && <><div className="info-row"><span>IP</span><b>{current.ip}</b></div>{current.port && <div className="info-row"><span>Porta</span><b>{current.port}</b></div>}</>}<div className="info-row"><span>Categoria</span><b>{labelType[current.partner_type]||"Parceiro"}</b></div><div className="info-row"><span>Adicionado em</span><b>{new Date(current.added_at+"T12:00:00").toLocaleDateString("pt-BR")}</b></div><a className="button-primary full" href={current.discord_url} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Entrar no Discord</a>
            {current.website_url?<a className="button-outline full" href={current.website_url} target="_blank" rel="noreferrer">Visitar site oficial <ExternalLink size={15}/></a>:<p className="no-website">Este servidor não possui um site próprio.</p>}
          </aside></div>
      </>}
    </main>}
    {route.page==="request"&&<main className="inner-page request-page"><div className="request-icon"><Rocket/></div><span className="section-kicker">ENTRE PARA A REDE</span><h1>Quer adicionar seu servidor?</h1><p className="request-lead">A adição de servidores neste site acontece de duas maneiras: caso seu servidor seja um dos mais procurados ou seja um dos nossos parceiros associados, patrocinadores ou tenha adquirido uma posição.</p><div className="request-callout"><Sparkles/><div><b>Deseja mais detalhes?</b><span>Entre em contato conosco pelo Discord para conversar sobre as possibilidades.</span></div></div>
      <a className="button-primary" href={DISCORD} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Falar com a equipe no Discord <ArrowUpRight size={16}/></a>
      <div className="request-divider"><span>OU ENVIE UMA SOLICITAÇÃO</span></div>
      <form className="request-form" onSubmit={sendRequest}><label>Nome do servidor<input required value={request.server_name} onChange={e=>setRequest({...request,server_name:e.target.value})} placeholder="Nome da sua comunidade"/></label><label>Discord do servidor<input value={request.discord_url} onChange={e=>setRequest({...request,discord_url:e.target.value})} placeholder="https://discord.gg/..."/></label><label>E-mail para contato<input type="email" value={request.contact_email} onChange={e=>setRequest({...request,contact_email:e.target.value})} placeholder="voce@email.com"/></label><label>Conte um pouco sobre o servidor<textarea value={request.message} onChange={e=>setRequest({...request,message:e.target.value})} placeholder="Versão, modalidade, diferenciais..." rows="4"/></label><button className="button-primary" type="submit">Enviar solicitação <ArrowRight size={16}/></button></form>
    </main>}
    {route.page==="admin"&&<main className="inner-page admin-page">{!isAdmin?<div className="empty-state"><Shield size={38}/><h2>Área administrativa</h2><p>Entre pela opção de perfil no topo da página.</p><button className="button-primary" onClick={()=>setLoginOpen(true)}>Entrar</button></div>:<>
      <div className="admin-heading"><div><span className="section-kicker">PAINEL PRIVADO</span><h1>Gerenciar servidores</h1><p>Adicione, edite e organize os parceiros da rede.</p></div><button className="button-outline" onClick={logout}><LogOut size={16}/> Sair</button></div>
      <div className="admin-tabs"><button className={adminView==="servers"?"active":""} onClick={()=>setAdminView("servers")}>Servidores</button><button className={adminView==="requests"?"active":""} onClick={()=>setAdminView("requests")}>Solicitações</button><button className={adminView==="premium"?"active":""} onClick={()=>{setAdminView("premium");loadPremium();}}>Premium</button><button className={adminView==="orders"?"active":""} onClick={()=>{setAdminView("orders");loadPremium();}}>Pedidos</button></div>
      {adminView==="servers"&&<div className="admin-layout"><section className="admin-panel"><div className="panel-heading"><h2>{editing?"Editar servidor":"Adicionar servidor"}</h2>{editing&&<button className="text-link" onClick={()=>{setEditing(null);setForm({name:"",ip:"",port:"",description:"",logo_url:"",banner_url:"",discord_url:"",website_url:"",partner_type:"associado",added_at:new Date().toISOString().slice(0,10),tags:"",active:true});}}>Cancelar</button>}</div>
        <form className="admin-form" onSubmit={saveServer}><label>Nome<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Descrição<textarea rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
           <div className="two-fields"><label>IP do servidor<input required value={form.ip||""} onChange={e=>setForm({...form,ip:e.target.value})} placeholder="exemplo.com ou 123.123.123.123"/></label><label>Porta<input required type="number" min="1" max="65535" step="1" value={form.port||""} onChange={e=>setForm({...form,port:e.target.value})} placeholder="25565"/></label></div>
          <div className="two-fields"><label>Categoria<select value={form.partner_type} onChange={e=>setForm({...form,partner_type:e.target.value})}><option value="associado">Associado</option><option value="patrocinador">Patrocinador</option><option value="pego">Pego</option></select></label><label>Data de entrada<input type="date" value={form.added_at} onChange={e=>setForm({...form,added_at:e.target.value})}/></label></div>
          <label>Discord (link)<input required type="url" value={form.discord_url} onChange={e=>setForm({...form,discord_url:e.target.value})} placeholder="https://discord.gg/..."/></label><label>Site próprio (opcional)<input type="url" value={form.website_url||""} onChange={e=>setForm({...form,website_url:e.target.value})} placeholder="https://..."/></label>
          <label>URL da logo<input value={form.logo_url||""} onChange={e=>setForm({...form,logo_url:e.target.value})} placeholder="URL da imagem ou envie abaixo"/></label><label className="upload-field"><span><UploadCloud size={15}/> Enviar logo (PNG, JPG, WEBP)</span><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" onChange={e=>uploadFile(e,"logo_url")}/></label>
          <label>URL do banner<input value={form.banner_url||""} onChange={e=>setForm({...form,banner_url:e.target.value})} placeholder="URL do banner ou envie abaixo"/></label><label className="upload-field"><span><UploadCloud size={15}/> Enviar banner (GIF ou vídeo MP4)</span><input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,video/mp4,.mp4" onChange={e=>uploadFile(e,"banner_url")}/></label>
          <label>Tags (separadas por vírgula)<input value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})} placeholder="Survival, RPG, PvP"/></label><label className="check-line"><input type="checkbox" checked={form.active} onChange={e=>setForm({...form,active:e.target.checked})}/> Visível na página pública</label>
          <button className="button-primary full" type="submit">{editing?"Salvar alterações":"Adicionar à lista"} <Check size={16}/></button>
        </form></section>
        <section className="admin-panel"><div className="panel-heading"><h2>Na lista ({servers.length})</h2><button className="icon-action" onClick={loadServers}><Zap size={16}/></button></div>
          <div className="admin-server-list">{servers.map(s=><div className="admin-server" key={s.id}><div className="admin-server-main">{s.logo_url?<img src={s.logo_url} alt=""/>:<span><Globe2/></span>}<div><b>{s.name}</b><small>{labelType[s.partner_type]}{s.ip ? ` · ${s.ip}${s.port ? ":"+s.port : ""}` : ""}</small></div></div><div className="admin-actions"><button title="Editar" onClick={()=>startEdit(s)}><Pencil size={15}/></button><button title="Remover" onClick={()=>removeServer(s.id)}><Trash2 size={15}/></button></div></div>)}</div>
        </section></div>}
      {adminView==="requests"&&<RequestsPanel/>}
      {adminView==="orders"&&<section className="admin-panel"><div className="panel-heading"><h2>Pedidos Premium ({premiumOrders.length})</h2><button className="icon-action" onClick={loadPremium}><Zap size={16}/></button></div><div className="requests-list">{premiumOrders.length===0?<p>Nenhum pedido recebido.</p>:premiumOrders.map(o=><article key={o.id}><div><b>{o.product_name} · R$ {(o.price_cents/100).toFixed(2).replace(".",",")}</b><small>{new Date(o.created_at).toLocaleString("pt-BR")}</small></div><p><b>Conta bancária:</b> {o.bank_account_name}<br/><b>Gmail:</b> {o.gmail}<br/><b>Pagamento:</b> {o.payment_method==="pix"?"PIX":o.payment_method==="card"?"Cartão":"Outro"}<br/><b>Outras informações:</b> {JSON.stringify(o.extra_fields||{})}</p><div><b>Status: {o.status==="paid"?"Pago":o.status==="cancelled"?"Cancelado":"Pendente"}</b><select value={o.status} onChange={async e=>{const {error}=await supabase.from("premium_orders").update({status:e.target.value}).eq("id",o.id);if(error)setNotice("Erro ao atualizar pedido: "+error.message);else loadPremium();}}><option value="pending">Pendente</option><option value="paid">Pago</option><option value="cancelled">Cancelado</option></select></div></article>)}</div></section>}
      {adminView==="premium"&&<div className="premium-admin">
        <section className="admin-panel premium-toggle-panel"><div><span className="section-kicker">CONTROLE DA ÁREA</span><h2>Área Premium</h2><p>Enquanto estiver fechada, a página Premium não poderá ser aberta.</p></div><label className="premium-switch"><input type="checkbox" checked={!!premiumSettings.enabled} onChange={async e=>{const next={...premiumSettings,enabled:e.target.checked};setPremiumSettings(next);const {error}=await supabase.from("premium_settings").update({enabled:next.enabled,updated_at:new Date().toISOString()}).eq("id",true);if(error){setPremiumSettings(premiumSettings);setNotice("Não foi possível alterar o acesso: "+error.message);}else setNotice(next.enabled?"Área Premium aberta.":"Área Premium fechada.");}}/><span>{premiumSettings.enabled?"Aberta":"Fechada"}</span></label></section>
        <div className="admin-layout"><section className="admin-panel"><div className="panel-heading"><h2>Formas de pagamento</h2><Wallet size={18}/></div><form className="admin-form" onSubmit={savePremiumSettings}>
          <label>Chave PIX<input value={premiumSettings.pix_key||""} onChange={e=>setPremiumSettings({...premiumSettings,pix_key:e.target.value})} placeholder="Chave PIX para receber"/></label>
          <label>Nome do titular do PIX<input value={premiumSettings.pix_name||""} onChange={e=>setPremiumSettings({...premiumSettings,pix_name:e.target.value})} placeholder="Nome que aparecerá para conferência"/></label>
          <label>Link para pagamento com cartão<input type="url" value={premiumSettings.card_url||""} onChange={e=>setPremiumSettings({...premiumSettings,card_url:e.target.value})} placeholder="Link gerado no seu provedor de pagamento"/></label>
          <label className="check-line"><input type="checkbox" checked={premiumSettings.pix_enabled!==false} onChange={e=>setPremiumSettings({...premiumSettings,pix_enabled:e.target.checked})}/> Aceitar PIX</label><label className="check-line"><input type="checkbox" checked={!!premiumSettings.card_enabled} onChange={e=>setPremiumSettings({...premiumSettings,card_enabled:e.target.checked})}/> Aceitar cartão</label><label className="check-line"><input type="checkbox" checked={!!premiumSettings.other_enabled} onChange={e=>setPremiumSettings({...premiumSettings,other_enabled:e.target.checked})}/> Aceitar outras formas</label><label>Outras formas / instruções<textarea rows="4" value={premiumSettings.other_instructions||""} onChange={e=>setPremiumSettings({...premiumSettings,other_instructions:e.target.value})} placeholder="Ex.: instruções de transferência ou contato"/></label><div className="order-fields-config"><div className="panel-heading"><h3>Informações adicionais do comprador</h3><button type="button" className="button-outline" onClick={()=>setPremiumSettings({...premiumSettings,order_fields:[...(premiumSettings.order_fields||[]),{id:crypto.randomUUID(),label:"Nova informação",required:false,type:"text"}]})}><Plus size={14}/> Adicionar campo</button></div>{(premiumSettings.order_fields||[]).map((field,index)=><div className="order-field-row" key={field.id||index}><input aria-label="Nome do campo" value={field.label} onChange={e=>setPremiumSettings({...premiumSettings,order_fields:premiumSettings.order_fields.map((f,i)=>i===index?{...f,label:e.target.value}:f)})}/><select aria-label="Tipo" value={field.type||"text"} onChange={e=>setPremiumSettings({...premiumSettings,order_fields:premiumSettings.order_fields.map((f,i)=>i===index?{...f,type:e.target.value}:f)})}><option value="text">Texto</option><option value="email">E-mail</option><option value="number">Número</option></select><label className="check-line"><input type="checkbox" checked={!!field.required} onChange={e=>setPremiumSettings({...premiumSettings,order_fields:premiumSettings.order_fields.map((f,i)=>i===index?{...f,required:e.target.checked}:f)})}/> Obrigatório</label><button type="button" className="icon-action" title="Remover campo" onClick={()=>setPremiumSettings({...premiumSettings,order_fields:premiumSettings.order_fields.filter((_,i)=>i!==index)})}><Trash2 size={14}/></button></div>)}</div>
          <button className="button-primary full" type="submit">Salvar pagamentos <Check size={16}/></button>
        </form><p className="payment-warning">Use somente chaves públicas de recebimento e links de checkout. Nunca coloque senhas, tokens secretos ou dados de cartão aqui.</p></section>
        <section className="admin-panel"><div className="panel-heading"><h2>{editingPremium?"Editar VIP":"Cadastrar VIP"}</h2></div><form className="admin-form" onSubmit={savePremiumProduct}>
          <label>Nome do VIP<input required value={premiumForm.name} onChange={e=>setPremiumForm({...premiumForm,name:e.target.value})} placeholder="VIP Diamante"/></label>
          <label>Descrição<textarea rows="3" value={premiumForm.description} onChange={e=>setPremiumForm({...premiumForm,description:e.target.value})} placeholder="Benefícios incluídos"/></label>
          <div className="two-fields"><label>Preço (R$)<input required type="number" min="0" step="0.01" value={premiumForm.price} onChange={e=>setPremiumForm({...premiumForm,price:e.target.value})} placeholder="19,90"/></label><label>Duração<input value={premiumForm.duration} onChange={e=>setPremiumForm({...premiumForm,duration:e.target.value})} placeholder="30 dias"/></label></div>
          <button className="button-primary full" type="submit">{editingPremium?"Salvar VIP":"Adicionar VIP"} <Plus size={16}/></button>
          {editingPremium&&<button className="button-outline full" type="button" onClick={()=>{setEditingPremium(null);setPremiumForm({name:"",description:"",price:"",duration:""});}}>Cancelar edição</button>}
        </form></section></div>
        <section className="admin-panel premium-products-panel"><div className="panel-heading"><h2>VIPs cadastrados ({premiumProducts.length})</h2><button className="icon-action" onClick={loadPremium}><Zap size={16}/></button></div><div className="admin-server-list">{premiumProducts.map(p=><div className="admin-server" key={p.id}><div className="admin-server-main"><span><Crown/></span><div><b>{p.name}</b><small>R$ {(p.price_cents/100).toFixed(2).replace(".",",")} · {p.duration||"Sem duração definida"} · {p.active?"Ativo":"Inativo"}</small></div></div><div className="admin-actions"><button title="Editar" onClick={()=>{setEditingPremium(p.id);setPremiumForm({name:p.name,description:p.description||"",price:(p.price_cents/100).toFixed(2),duration:p.duration||""});}}><Pencil size={15}/></button><button title="Remover" onClick={()=>deletePremiumProduct(p.id)}><Trash2 size={15}/></button></div></div>)}</div></section>
      </div>}
    </>}</main>}
    <Footer navigate={navigate}/>
    {loginOpen&&<Modal onClose={()=>setLoginOpen(false)}><div className="login-icon"><Shield/></div><span className="section-kicker">ACESSO RESTRITO</span><h2>Área administrativa</h2><p>Entre com seu e-mail e senha de administrador.</p><form className="login-form" onSubmit={doLogin}><label>E-mail<input name="email" type="email" required placeholder="seu@email.com" autoComplete="username"/></label><label>Senha<input name="password" type="password" required placeholder="Sua senha" autoComplete="current-password"/></label>{loginError&&<div className="form-error">{loginError}</div>}<button className="button-primary full" disabled={loginBusy}>{loginBusy?"Verificando...":"Entrar"} <ArrowRight size={16}/></button></form><small className="login-note">Acesso disponível somente para contas autorizadas.</small></Modal>}
    {notice&&<div className="toast"><Check size={16}/>{notice}<button onClick={()=>setNotice("")}><X size={14}/></button></div>}
  </div>;
}
function RequestsPanel(){
  const [items,setItems]=useState([]);const [busy,setBusy]=useState(true);
  useEffect(()=>{supabase.from("server_requests").select("*").order("created_at",{ascending:false}).then(({data})=>{setItems(data||[]);setBusy(false);});},[]);
  return <div className="requests-list">{busy?<p>Carregando...</p>:items.length===0?<p>Nenhuma solicitação recebida.</p>:items.map(r=><article key={r.id}><div><b>{r.server_name}</b><small>{new Date(r.created_at).toLocaleString("pt-BR")}</small></div>{r.discord_url&&<a href={r.discord_url} target="_blank" rel="noreferrer">Discord <ExternalLink size={13}/></a>}{r.contact_email&&<a href={`mailto:${r.contact_email}`}>{r.contact_email}</a>}{r.message&&<p>{r.message}</p>}</article>)}</div>;
}
createRoot(document.getElementById("root")).render(<App/>);
