const STORAGE_KEY = "modaCircularBCN_items_v1";

const starterItems = [
  {id:"demo-1",name:"Camiseta básica",size:"M",condition:"Buen estado",type:"Intercambio",reserved:false,icon:"♧",bg:"#e5d7c7"},
  {id:"demo-2",name:"Chaqueta vaquera",size:"L",condition:"Como nueva",type:"Donación",reserved:false,icon:"♢",bg:"#d7e0e4"},
  {id:"demo-3",name:"Pantalón negro",size:"S",condition:"Buen estado",type:"Intercambio",reserved:false,icon:"〰",bg:"#dedfd6"},
  {id:"demo-4",name:"Jersey de lana",size:"M",condition:"Necesita arreglo",type:"Reparación",reserved:false,icon:"⌁",bg:"#e5d9df"},
  {id:"demo-5",name:"Sudadera",size:"XL",condition:"Como nueva",type:"Intercambio",reserved:false,icon:"◒",bg:"#dce2d2"}
];

// Espacios de referencia editables. Verifica direcciones y participación antes de usarlo como directorio definitivo.
const points = [
  {name:"Centre Cívic La Sedeta",address:"Carrer de Sicília, 321 · Gràcia",description:"Equipamiento de proximidad del barrio. Consulta su programación para conocer posibles actividades de reutilización textil.",kind:"Equipamiento de barrio",icon:"⌂"},
  {name:"Centre Cívic El Coll – La Bruguera",address:"Carrer de l'Aldea, 15 · Gràcia",description:"Espacio cultural y comunitario del distrito. Comprueba previamente fechas y condiciones de las actividades.",kind:"Centro cívico",icon:"✳"},
  {name:"Centre Cívic La Violeta de Gràcia",address:"Carrer de Maspons, 6 · Gràcia",description:"Equipamiento vecinal donde consultar actividades comunitarias y campañas puntuales.",kind:"Centro cívico",icon:"⌂"}
];

const $ = (selector) => document.querySelector(selector);
let items = loadItems();

function loadItems(){
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if(saved){
      const parsed = JSON.parse(saved);
      if(Array.isArray(parsed)) return parsed;
    }
  } catch(error) {
    console.warn("No se pudieron leer los datos guardados:", error);
  }
  return [...starterItems];
}
function saveItems(){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }
  catch(error){ showToast("No se pudieron guardar los cambios en este navegador."); }
}
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function renderStats(){
  $("#availableCount").textContent = items.filter(item => !item.reserved).length;
  $("#totalCount").textContent = items.length;
}
function renderCatalog(){
  const query = $("#searchInput").value.trim().toLocaleLowerCase("es");
  const size = $("#sizeFilter").value;
  const condition = $("#conditionFilter").value;
  const type = $("#typeFilter").value;
  const filtered = items.filter(item =>
    item.name.toLocaleLowerCase("es").includes(query) &&
    (!size || item.size === size) &&
    (!condition || item.condition === condition) &&
    (!type || item.type === type)
  );
  $("#resultsLabel").textContent = `${filtered.length} ${filtered.length === 1 ? "prenda encontrada" : "prendas encontradas"}`;
  $("#productGrid").innerHTML = filtered.map((item,index) => `
    <article class="product-card">
      <div class="product-visual" style="--product-bg:${escapeHTML(item.bg || "#e1e4d8")}">
        <span class="product-index">MC / ${String(index+1).padStart(2,"0")}</span>
        <span class="product-type">${escapeHTML(item.type)}</span>
        <span class="product-symbol" aria-hidden="true">${escapeHTML(item.icon || "♧")}</span>
      </div>
      <div class="product-info">
        <h3>${escapeHTML(item.name)}</h3>
        <div class="product-details"><span>Talla ${escapeHTML(item.size)}</span><span>${escapeHTML(item.condition)}</span></div>
        <div class="product-bottom">
          <span class="status ${item.reserved ? "reserved" : ""}">${item.reserved ? "● Reservada" : "● Disponible"}</span>
          <button class="reserve-btn" data-action="${item.reserved ? "cancel" : "reserve"}" data-id="${escapeHTML(item.id)}">${item.reserved ? "Cancelar" : "Reservar"}</button>
        </div>
      </div>
    </article>`).join("");
  $("#emptyState").classList.toggle("hidden", filtered.length !== 0);
  $("#productGrid").classList.toggle("hidden", filtered.length === 0);
}
function renderPoints(){
  $("#pointsGrid").innerHTML = points.map(point => `
    <article class="point-card">
      <div class="point-top"><span class="point-icon">${point.icon}</span><span class="point-label">${escapeHTML(point.kind)}</span></div>
      <h3>${escapeHTML(point.name)}</h3>
      <p><b>${escapeHTML(point.address)}</b><br>${escapeHTML(point.description)}</p>
    </article>`).join("");
}
function showToast(message){
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}
function refresh(){
  renderStats();
  renderCatalog();
}
$("#itemForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if(!form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  if(!name){ $("#itemName").focus(); return; }
  const palettes = ["#e6d9ca","#d9e1dc","#e7dfd1","#dce2d2","#e4dce4"];
  const icons = ["♧","♢","⌁","◒","✳"];
  items.unshift({
    id: `item-${Date.now()}-${Math.random().toString(16).slice(2,7)}`,
    name, size:data.get("size"), condition:data.get("condition"), type:data.get("type"),
    reserved:false, icon:icons[Math.floor(Math.random()*icons.length)],
    bg:palettes[Math.floor(Math.random()*palettes.length)]
  });
  saveItems();
  refresh();
  form.reset();
  const feedback = $("#formFeedback");
  feedback.textContent = "¡Prenda publicada! Ya aparece en el catálogo.";
  feedback.classList.remove("hidden");
  showToast("Tu prenda ya forma parte del armario circular.");
  window.location.hash = "#catalogo";
  window.setTimeout(() => feedback.classList.add("hidden"), 5000);
});
$("#productGrid").addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if(!button) return;
  const item = items.find(entry => entry.id === button.dataset.id);
  if(!item) return;
  if(button.dataset.action === "reserve" && !item.reserved){
    item.reserved = true;
    showToast(`Has reservado: ${item.name}`);
  } else if(button.dataset.action === "cancel" && item.reserved){
    item.reserved = false;
    showToast(`Reserva cancelada: ${item.name}`);
  }
  saveItems();
  refresh();
});
["searchInput","sizeFilter","conditionFilter","typeFilter"].forEach(id => {
  $(`#${id}`).addEventListener(id === "searchInput" ? "input" : "change", renderCatalog);
});
$("#clearFilters").addEventListener("click", () => {
  $("#searchInput").value = "";
  $("#sizeFilter").value = "";
  $("#conditionFilter").value = "";
  $("#typeFilter").value = "";
  renderCatalog();
});
$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  const opened = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(opened));
});
$("#mainNav").addEventListener("click", event => {
  if(event.target.closest("a")){
    $("#mainNav").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded","false");
  }
});
renderStats();
renderCatalog();
renderPoints();
