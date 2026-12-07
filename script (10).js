const WA="919893012345"; // change to your WhatsApp number
const $=s=>document.querySelector(s),inr=n=>"₹"+n;
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),2000)};
$("#wa").href="https://wa.me/"+WA+"?text="+encodeURIComponent("Hello Malwa Rasoi! I'd like to know more.");

/* open status (India time): lunch 11:30-15:30, dinner 19:00-23:00 */
const ist=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"})),mins=ist.getHours()*60+ist.getMinutes(),sun=ist.getDay()===0;
const isOpen=sun?(mins>=690&&mins<1380):((mins>=690&&mins<930)||(mins>=1140&&mins<1380));
$("#dot").className="dot"+(isOpen?"":" off");$("#openTxt").textContent=isOpen?"Kitchen open now":"Kitchen closed, opens soon";

/* daily specials */
const sp=[["Sunday","Dal Bafla Feast","Wood-fired bafla, three dals, churma and garlic chutney. Our Sunday family tradition.","🍛"],["Monday","Kadhi Pakoda Thali","Tangy Malwa kadhi with crisp pakodas, jeera rice and phulka.","🥣"],["Tuesday","Bhutte ka Kees","Grated fresh corn slow-cooked in milk with green chilli and ginger.","🌽"],["Wednesday","Garadu and Khopra Patties","Crisp yam fries with lime and chaat masala, plus coconut-stuffed patties.","🍟"],["Thursday","Sabudana Khichdi Brunch","Fluffy sabudana with peanuts and a glass of chilled shikanji.","🥘"],["Friday","Royal Malwa Thali","Twelve items from paneer to puran poli. Served on a steel thali.","🍽️"],["Saturday","Sarafa Chaat Night","Dahi bada, khopra patties and jalebi with rabri, inspired by the famous night market.","🥠"]];
let sd=ist.getDay();
function days(){
 $("#days").innerHTML=sp.map((s,i)=>`<button class="day ${i===sd?"on":""} ${i===ist.getDay()?"today":""}" data-i="${i}">${s[0].slice(0,3)}</button>`).join("");
 const s=sp[sd];$("#big").innerHTML=`<div class="em">${s[3]}</div><div><small style="letter-spacing:.2em;text-transform:uppercase;opacity:.7">${sd===ist.getDay()?"Today, ":""}${s[0]}</small><h3>${s[1]}</h3><p>${s[2]}</p></div>`;
}
$("#days").onclick=e=>{if(e.target.dataset.i){sd=+e.target.dataset.i;days()}};

/* menu: s = spice 0-3, j = jain friendly */
const M={"Thalis":[["Royal Malwa Thali","Dal, kadhi, two sabzis, paneer, rice, puran poli, salad and papad.",349,1,0],["Bafla Thali","Three bafla with dal, churma, garlic chutney and a sabzi.",399,2,0],["Jain Thali","Prepared without onion, garlic or root vegetables.",349,1,1],["Mini Thali","Lighter plate with dal, one sabzi, rice and two phulkas.",249,1,0]],
"Malwa Specials":[["Dal Bafla (3 pcs)","Ghee-soaked bafla, spiced panchmel dal and garlic chutney.",259,2,0],["Bhutte ka Kees","Grated corn in milk with green chilli, ginger and lime.",129,2,0],["Garadu Fry","Crispy purple yam with chaat masala and lemon.",159,1,0],["Kadhi Pakoda","Tangy yoghurt kadhi with soft pakodas.",169,1,1],["Mawa Bati","Fried dough stuffed with mawa and dry fruits, in sugar syrup.",89,0,1]],
"Sarafa Chaat":[["Indori Poha with Jeeravan","Steamed poha with sev, pomegranate and jeeravan masala.",59,1,1],["Sabudana Khichdi","Peanuts, green chilli and jeera. Light and fasting-friendly.",119,1,1],["Dahi Bada","Soft urad vadas in sweet yoghurt with tamarind chutney.",99,0,1],["Khopra Patties","Coconut-stuffed potato patties, pan-fried to a golden crust.",89,1,0],["Shahi Nimbu Chaat","Sev, lemon, spices. A Sarafa classic.",69,2,0]],
"Meetha and Peya":[["Jalebi with Rabri","Hot jalebi with thick saffron rabri.",119,0,1],["Rabri Falooda","Falooda sev, basil seeds, rabri and kulfi.",149,0,1],["Indori Shikanji","Spiced lemon cooler with kala namak and a hint of mint.",59,0,1],["Kulhad Chai","Masala chai served in a clay kulhad.",30,0,1],["Gajar Halwa","Slow-cooked carrot halwa with khoya. Winter only.",109,0,1]]};
let tab="Thalis",jain=false;
function menu(){
 $("#tabs").innerHTML=Object.keys(M).map(t=>`<button class="tab ${t===tab?"on":""}" data-t="${t}">${t}</button>`).join("")+`<label class="sw"><input type="checkbox" id="jn" ${jain?"checked":""}> Jain friendly only</label>`;
 const l=M[tab].filter(i=>!jain||i[4]);
 $("#menuList").innerHTML=l.length?l.map((i,k)=>`<div class="it" style="animation-delay:${k*50}ms"><div class="t"><h3><span class="v"></span>${i[0]}${i[4]?'<span class="jn">Jain</span>':""}<span class="sc" title="Spice level" aria-label="Spice level ${i[3]} of 3">${i[3]?"🌶️".repeat(i[3]):""}</span></h3><span class="l"></span><b>${inr(i[2])}</b></div><p>${i[1]}</p></div>`).join(""):"<p>No Jain dishes in this section.</p>";
}
$("#tabs").onclick=e=>{if(e.target.dataset.t){tab=e.target.dataset.t;menu()}else if(e.target.id==="jn"){jain=e.target.checked;menu()}};

/* signature */
$("#sig").innerHTML=[["Dal Bafla","🍛","Our most ordered plate since 1989."],["Garadu","🍟","Crisp outside, soft inside."],["Bhutte ka Kees","🌽","Sweet corn, milk and green chilli."],["Poha Jalebi","🥣","The Indori breakfast, any time."],["Shikanji","🍋","Chilled, spiced and tangy."]].map(s=>`<div class="sg"><i>${s[1]}</i><h3>${s[0]}</h3><p>${s[2]}</p></div>`).join("");

/* reservation */
const times=["12:00 PM","12:30 PM","1:00 PM","1:30 PM","2:00 PM","2:30 PM","3:00 PM","7:30 PM","8:00 PM","8:30 PM","9:00 PM","9:30 PM","10:00 PM"];
let slot="",guests=2;
const today=new Date(ist.getTime()-ist.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$("#date").min=today;$("#date").value=today;
const full=(d,t)=>(d+t).split("").reduce((a,c)=>a+c.charCodeAt(0),0)%6===0;
function slots(){
 const d=$("#date").value;
 $("#slots").innerHTML=times.map(t=>`<button type="button" class="slot ${t===slot?"on":""}" data-t="${t}" ${full(d,t)?"disabled title='Fully booked'":""}>${t}</button>`).join("");
 if(slot&&full(d,slot))slot="";
}
$("#slots").onclick=e=>{if(e.target.dataset.t&&!e.target.disabled){slot=e.target.dataset.t;slots()}};
$("#date").onchange=slots;
$("#gm").onclick=()=>{guests=Math.max(1,guests-1);$("#gn").textContent=guests};$("#gp").onclick=()=>{guests=Math.min(12,guests+1);$("#gn").textContent=guests};
$("#form").onsubmit=e=>{
 e.preventDefault();const f=new FormData(e.target),n=f.get("n").trim(),p=f.get("p").replace(/\D/g,"").slice(-10),d=f.get("d");
 const err=!n?"Please enter your name.":p.length!==10?"Please enter a valid 10 digit mobile number.":!d||d<today?"Please choose today or a future date.":!slot?"Please choose a time slot.":"";
 $("#err").textContent=err;if(err)return;
 const id="MR-"+Math.floor(1000+Math.random()*9000),dt=new Date(d+"T00:00").toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"}),jn=f.get("j")?"Jain food, ":"";
 const msg=`Hello Malwa Rasoi! Booking ${id}: ${n}, ${guests} guests, ${dt} at ${slot}. ${f.get("o")}. ${jn}Spice: ${f.get("s")}.`;
 $("#rbox").innerHTML=`<div class="conf"><h3>Table reserved! 🎉</h3><p>Dhanyavaad, ${n}. We look forward to feeding you.</p><dl><dt>Booking ID</dt><dd>${id}</dd><dt>Date</dt><dd>${dt}</dd><dt>Time</dt><dd>${slot}</dd><dt>Guests</dt><dd>${guests}</dd><dt>Note</dt><dd>${jn}${f.get("s")} spice</dd></dl><a class="btn fill" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(msg)}">Share on WhatsApp</a><button class="btn out" onclick="location.hash='#reserve';location.reload()">Book another</button></div>`;
 toast("Reservation confirmed "+id);
};

/* misc */
$("#burger").onclick=()=>$("#nav").classList.toggle("open");$("#nav").onclick=()=>$("#nav").classList.remove("open");
$("#mq").innerHTML=$("#mq").innerHTML.repeat(2);
days();menu();slots();
