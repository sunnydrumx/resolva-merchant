const titles={overview:"Overview",payments:"Payments",checkout:"Checkout",qr:"QR codes",settings:"Settings"};
function switchTab(name){
 document.querySelectorAll(".tab-pane").forEach(x=>x.classList.remove("active"));
 document.getElementById(name).classList.add("active");
 document.querySelectorAll(".side-link").forEach(x=>x.classList.toggle("active",x.dataset.tab===name));
 document.getElementById("tab-title").textContent=titles[name];
 document.getElementById("dashboard").scrollIntoView({behavior:"smooth",block:"start"});
}
function scrollToId(id){document.getElementById(id).scrollIntoView({behavior:"smooth"})}
function toggleMenu(){document.querySelector(".nav nav").style.display=document.querySelector(".nav nav").style.display==="flex"?"none":"flex"}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
function generatePayment(){const amount=document.getElementById("requestAmount").value;showToast(`Payment request for ₦${amount} created`)}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active")}));
