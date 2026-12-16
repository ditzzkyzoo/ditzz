const products = [
  {name:"Panel Private",ram:"RAM 2GB",price:2000,type:"private"},
  {name:"Panel Private",ram:"RAM 3GB",price:3000,type:"private"},
  {name:"Panel Private",ram:"RAM 4GB",price:4000,type:"private"},
  {name:"Panel Private",ram:"RAM 5GB",price:5000,type:"private"},
  {name:"Panel Private",ram:"RAM 6GB",price:6000,type:"private"},
  {name:"Panel Private",ram:"RAM 7GB",price:7000,type:"private"},
  {name:"Panel Private",ram:"RAM 8GB",price:8000,type:"private"},
  {name:"Panel Private",ram:"RAM Unlimited",price:10000,type:"private"},
  {name:"Reseller Panel",ram:"Akses reseller",price:15000,type:"akses"},
  {name:"Admin Panel",ram:"Akses admin",price:20000,type:"akses"}
];
const grid=document.getElementById("productGrid"), search=document.getElementById("searchInput"), sort=document.getElementById("sortSelect");
let activeFilter="all";
const rupiah=n=>"Rp"+n.toLocaleString("id-ID");
function render(){
  let list=products.filter(p=>(activeFilter==="all"||p.type===activeFilter)&&`${p.name} ${p.ram}`.toLowerCase().includes(search.value.toLowerCase()));
  if(sort.value==="low")list.sort((a,b)=>a.price-b.price);
  if(sort.value==="high")list.sort((a,b)=>b.price-a.price);
  grid.innerHTML=list.map((p,i)=>`<article class="product-card ${p.price===10000?"featured":""}">
    <div class="product-type">${p.type==="private"?"PANEL PRIVATE":"AKSES KHUSUS"}</div>
    <h3>${p.name}</h3><div class="product-desc">${p.ram}</div>
    <div class="price">${rupiah(p.price)} <small>/ paket</small></div>
    <button class="order-btn" data-product="${products.indexOf(p)}">Pesan Sekarang&nbsp; →</button>
  </article>`).join("");
  document.getElementById("resultCount").textContent=`${list.length} produk`;
  document.getElementById("emptyState").hidden=list.length!==0;
}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2400)}
grid.addEventListener("click",e=>{const btn=e.target.closest("[data-product]");if(!btn)return;const p=products[Number(btn.dataset.product)];const msg=`Halo, saya ingin memesan ${p.name} (${p.ram}) dengan harga ${rupiah(p.price)}. Apakah masih tersedia?`;window.open(`https://wa.me/6285215704210?text=${encodeURIComponent(msg)}`,"_blank","noopener")});
search.addEventListener("input",render);sort.addEventListener("change",render);
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");activeFilter=btn.dataset.filter;render()}));
document.querySelectorAll(".copy-btn").forEach(btn=>btn.addEventListener("click",async()=>{const value=document.getElementById(btn.dataset.copy).textContent;if(value.includes("Belum diisi")){showToast("Informasi DANA belum diisi seller.");return}try{await navigator.clipboard.writeText(value);showToast("Nomor berhasil disalin.")}catch{showToast("Tidak dapat menyalin otomatis.")}}));
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("navLinks");const open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",open)});
document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>{document.getElementById("navLinks").classList.remove("open");document.getElementById("menuToggle").setAttribute("aria-expanded","false")}));
document.getElementById("year").textContent=new Date().getFullYear();render();
