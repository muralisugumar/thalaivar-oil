const packs=[['200 ml',149,229],['500 ml',299,349],['500 ml',299,359],['1 litre',529,649]]
const product=location.pathname.endsWith('product.html'), id=Math.min(3,Math.max(0,parseInt(new URLSearchParams(location.search).get('pack'))||0))
const url=i=>'product.html?pack='+i, logo='<img class="logo" src="assets/Thalaivar oil.avif" alt="Thalaivar Oil">', store='https://www.thalaivaroil.com/'
const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
const bag=icon('M4 7h16l1 14H3L4 7M9 10V6a3 3 0 016 0v4'), arrow=icon('M3 12h18m-7-7 7 7-7 7'),leaf=icon('M5 19C-2 6 15 7 21 3c0 12-4 19-16 16Zm-3 3 13-12')
const benefits=[['M12 2Q5 11 5 15a7 7 0 0014 0Q19 11 12 2ZM8 15q0 3 3 4','Cold pressed'],['M3 11a9 9 0 0018 0Q12 6 3 11Zm0 0q9 8 18 0M10 6q3-5 9-3','100% coconut'],['M5 19C-2 6 15 7 21 3c0 12-4 19-16 16Zm-3 3 13-12','Unrefined'],['M9 3h6m-5 0v7L3 21h18L14 10V3M7 15h10M2 2l20 20','No preservatives']]
const photo='<img class="photo" alt="Thalaivar 200 ml coconut oil between two coconut halves" src="assets/1_5x2 SBI.avif">'
const buy=i=>store+'product-page/'+['soothing-arnica-massage-oil','500ml-coconut-oil','500ml-coconut-oil-1','1l-coconut-oil'][i]
const family='assets/RKF02840_website_4K_300dpi_edited.avif'
const art=i=>{
 const key=i===3?'15cc67470c004800be0619b89eb09764':'cc6aab33645e411dbe88b1ba2f1fc9af'
 const file='81c9df_'+key+'~mv2.png'
 const src=i===1||i===2?'assets/81c9df_51afc17a8f3b4ed98bf0ed776264679b~mv2.avif':'https://static.wixstatic.com/media/'+file+'/v1/fill/w_262,h_262,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/'+file
 return `<img class="packshot" src="${src}" alt="Thalaivar coconut oil, ${packs[i][0]}" onerror="this.onerror=null;this.src='${i===0?'assets/1_5x2 SBI.avif':family}';this.alt='Thalaivar coconut oil';this.style.objectFit='contain'">`
}
const unit=i=>`₹${(packs[i][1]/[2,5,5,10][i]).toFixed(2)} per 100 ml`
const socials=`<div class="socials">${[['Instagram','https://www.instagram.com/thalaivar_coconut__oil/','M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 7h.2'],['YouTube','https://youtube.com/@thalaivaroil','M6 5h12q4 0 4 4v6q0 4-4 4H6q-4 0-4-4V9q0-4 4-4M10 9l5 3-5 3z'],['Facebook','https://www.facebook.com/share/1B9xpt2v3x/','M14 22v-9h3l1-4h-4V7q0-2 2-2h2V2h-3q-5 0-5 5v2H7v4h3v9z']].map(([name,href,d])=>`<a href="${href}" target="_blank" rel="noopener" aria-label="Thalaivar Oil on ${name}" title="${name}">${icon(d)}</a>`).join('')}</div>`
const founder=`<section id="story" class="story"><figure><img loading="lazy" src="assets/81c9df_677ce8fc0f2b4f73ab6841034fc0f822~mv2.avif" alt="Founder of Thalaivar Oil"><figcaption>Founder, Thalaivar Oil</figcaption></figure><div><div class="label">Our roots</div><h2>At home in <em>Kanyakumari</em></h2><p>When curry leaves hit warm coconut oil, the kitchen fills with a familiar aroma. That’s the part of cooking we want you to recognise the moment you open a bottle of Thalaivar.</p><p>Here in Kanyakumari, we press sun-dried coconut flesh at low temperatures and leave the oil unrefined. The coconut itself gives the oil its fragrance and flavour.</p><strong>Follow Thalaivar Oil</strong>${socials}</div></section>`
const uses=[
 ['Cooking','M2 12h15q-1 8-7 8H9q-5 0-7-8Zm15 0 5-4M6 9c3-3-3-3 0-6m5 6c3-3-3-3 0-6','For a fragrant tempering','Warm a spoonful in a small pan. Add mustard seeds and curry leaves, then pour the tempering over dal or coconut chutney.'],
 ['Hair care','M4 20V10a8 8 0 0 1 16 0v10M8 21V11q0-4 4-5c0 5 5 4 5 9v6M11 13v4q1 3 3 3','Before a hair wash','Rub a little oil between your palms. Work it through the lengths of your hair, paying attention to the ends, then shampoo as usual.'],
 ['Skin care','M12 2Q7 8 7 10a5 5 0 0 0 10 0Q17 8 12 2ZM2 17h5l5 2 7-3q4-1 2 2l-8 4-11-2','After a shower','Smooth a few drops onto damp hands or elbows. Try a small patch first and stop if you notice irritation.']
]
const reasons=[
 [benefits[1][0],'One ingredient','Every bottle contains 100% coconut oil, with no added preservatives.'],
 [benefits[0][0],'Pressed at low temperatures','Gentle pressing helps keep the familiar aroma of coconut.'],
 [benefits[2][0],'Unrefined','The oil keeps its natural coconut flavour. You’ll notice it most in a simple tempering.'],
 [benefits[3][0],'No hexane','We use pressure to extract the oil without a hexane solvent.']
]
const special=`<section class="special" id="special">
 <div class="label">Inside the bottle</div><h2>What makes it <em>special?</em></h2>
 <ul>${reasons.map(([d,title,copy])=>`<li>${icon(d)}<div><h3>${title}</h3><p>${copy}</p></div></li>`).join('')}</ul>
 <a class="link" href="#process">See how we make it ↓</a>
</section>`
const guide=`<section class="guide" id="uses">
 <div><div class="label">Everyday rituals</div><h2>How to use <em>coconut oil</em></h2>
 ${uses.map(([name,d,title,copy],i)=>`<details name="ritual" ${i===0?'open':''}><summary>${icon(d)}${name}</summary><div><strong>${title}</strong><p>${copy}</p></div></details>`).join('')}
 <a class="btn" href="${product?'#shop':url(0)}">${product?'Compare packs':'Try 200 ml for ₹149'} ${arrow}</a></div>
 <img loading="lazy" src="${family}" alt="Thalaivar coconut oil bottles with fresh coconut">
</section>`
const price=i=>`₹${packs[i][1]} <del>₹${packs[i][2]}</del>`
const palm=`<svg class="palm" viewBox="0 0 400 400" fill="currentColor" aria-hidden="true"><path d="M400 0Q160 65 34 356Q152 82 400 8"/>${Array.from({length:25},(_,i)=>{let t=i/28,x=400-480*t+114*t*t,y=130*t+226*t*t,r=1-t*.73;return `<path transform="translate(${x} ${y}) rotate(${-28*t}) scale(${r})" d="M0 0Q-106 -28 -265 45Q-124 -40 0 -5Q15 128 -64 254Q0 119 -4 1"/>`}).join('')}</svg>`
const hero=`<section class="hero">${palm}<div class="intro"><div class="label">${leaf} From Kanyakumari, Tamil Nadu</div><h1>Cold Pressed<br><em>Coconut Oil</em></h1><p>Sun-dried coconuts, gently pressed to keep their delicate aroma and naturally rich flavour.</p><div class="actions"><a class="btn" href="#shop">Shop from ₹149 ${arrow}</a><a class="link" href="#special">Why Thalaivar</a></div></div><div class="stage"><div class="sun"></div>${photo}<div class="seal"><svg viewBox="0 0 100 100"><defs><path id="ring" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0"/></defs><text><textPath href="#ring" textLength="231">PURE COCONUT OIL • COLD PRESSED • </textPath></text></svg><i>100%</i></div></div></section><div class="benefits">${benefits.map(([d,t])=>'<span>'+icon(d)+t+'</span>').join('')}</div>`
const grid=`<section id="shop"><div class="label">The collection</div><h2>Choose your <em>pack</em></h2><div class="grid">${packs.map(([size,p,m],i)=>`<article><a href="${url(i)}"><div class="frame">${art(i)}<small>Save ₹${m-p}</small></div><h3>Coconut Oil · ${size}</h3>${price(i)}<small class="unit">${unit(i)}</small></a><button data-add="${i}">Add to bag ${bag}</button></article>`).join('')}</div></section>`
const processSection=`<section id="process">${palm}<div class="label">Our process</div><h2>From coconut <em>to bottle</em></h2><div class="steps">${['Hand selected','Sun dried','Cold pressed'].map((t,i)=>`<div><em>0${i+1}</em><h3>${t}</h3><p>${['We choose each coconut by hand in Kanyakumari.','The coconut flesh dries in the sun before pressing.','Low temperatures help retain the delicate coconut aroma.'][i]}</p></div>`).join('')}</div><a class="link" href="#shop">Shop coconut oil →</a></section>`
const qa=(q,a)=>`<details><summary>${q}</summary><p>${a}</p></details>`
const detail=`<section class="detail"><div class="frame">${art(id)}</div><div><a href="index.html#shop">← All packs</a><h1>Cold Pressed <em>Coconut Oil</em></h1><h3>${price(id)}</h3><strong>${packs[id][0]} · ${unit(id)}</strong><p>Pure, unrefined coconut oil from Kanyakumari. Gently pressed from sun-dried coconut, with no added preservatives.</p><div class="jump"><a href="#uses">How to use ↓</a><a href="#special">What makes it special ↓</a></div><strong>Choose a pack</strong><div class="choices">${packs.map(([s,p,m],i)=>`<a class="${id===i?'chosen':''}" href="${url(i)}">${s}<small>MRP ₹${m}</small></a>`).join('')}</div><div class="actions"><div class="qty"><button data-step="-1" aria-label="Decrease">−</button><output>1</output><button data-step="1" aria-label="Increase">+</button></div><button class="btn" data-add="${id}">Add to bag ${bag}</button></div><a class="direct" href="${buy(id)}">Buy now on the official store ↗</a>${qa('Ingredients','100% coconut oil. No added preservatives.')}${qa('Which size should I choose?','Try 200 ml for a first taste. For everyday cooking, one litre costs ₹69 less than two 500 ml bottles at current prices.')}</div></section>`
const notices=[
 ['Free shipping on orders above ₹500','M2 6h12v12H9M5 18H2V6m12 4h4l4 5v3h-2m-4 0h-2M9 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0m11 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0'],
 ['Ships within 24 hours','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2'],
 ['Secure payments','M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6']
]
const ticker=notices.map(([message,d])=>`<span>${icon(d)}${message}</span>`).join('')
const banner=`<aside class="announcements" aria-label="Shipping and payments"><div class="ticker">${[0,1,2,3].map(n=>`<div aria-hidden="${n!==0}">${ticker}</div>`).join('')}</div><button aria-label="Pause announcements">${icon('M9 5v14M15 5v14')}</button></aside>`
const phone=`<a class="phone" href="tel:+917538801014">${icon('M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 3-4 2Q5 18 3 7Q2 3 5 3Z')} +91 75388 01014</a>`
const contact=`<section id="contact" aria-labelledby="contact-heading">
 <div><div class="label">Contact us</div><h2 id="contact-heading">Thalaivar <em>Oil</em></h2>
 <address>Thalaivar Coconut Oil Manufacturing Company<br>14/9/1, Thankappan, Ariyanai Store,<br>Piraithangivilai, Kuzhicode,<br>Kanyakumari, Tamil Nadu 629167, India</address>
 ${phone}
 <br>
 <a class="link" href="https://www.google.com/maps?cid=11838644924675931122" target="_blank" rel="noopener">Open in Google Maps ↗</a></div>
 <iframe title="Thalaivar Coconut Oil Manufacturing Company on Google Maps" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4380.258369972097!2d77.2633883026245!3d8.262732505394142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04ff9bfcd15af3%3A0xa44b50d5cd4a3bf2!2sTHALAIVAR%20COCONUT%20OIL%20MANUFACTURING%20COMPANY!5e1!3m2!1sen!2sin!4v1797973229121!5m2!1sen!2sin" allowfullscreen></iframe>
</section>`
document.body.innerHTML=`${banner}<header><a href="index.html">${logo}</a><nav><a href="index.html" class="${product?'':'active'}">Home</a><a href="#shop">Shop</a><a href="#special">Why Thalaivar</a><a href="#uses">How to Use</a><a href="#story">Our Story</a><a href="#contact">Contact</a></nav><button class="cart">${bag} Bag <b>0</b></button><button class="menu" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span><span></span></button></header><main>${product?detail:hero}${(product?guide+special+grid:grid+special+guide)+processSection+founder+contact}</main><footer id="store-footer">
 <div><h3>Thalaivar Oil</h3>Kanyakumari, Tamil Nadu, India${socials}</div>
 <div class="footer-links"><strong>Customer care</strong>${phone}<a href="#shop">Shop all packs</a><a href="${store}">Contact the store ↗</a></div>
 <div class="footer-links policies"><strong>Store policies</strong>
  <a href="#">Shipping &amp; Delivery</a>
  <a href="#">Returns &amp; Refunds</a>
  <a href="#">Cancellation Policy</a>
  <a href="#">Privacy Policy</a>
  <a href="#">Terms &amp; Conditions</a>
 </div>
 <small>© 2026 Thalaivar Oil</small>
</footer><dialog aria-label="Shopping bag"></dialog>`
const $=s=>document.querySelector(s),modal=$('dialog')
let counts=[0,0,0,0],qty=1
try{let a=JSON.parse(localStorage.thalaivar);if(Array.isArray(a)&&a.length===4&&a.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=99))counts=a}catch{}
function refresh(){
 try{localStorage.thalaivar=JSON.stringify(counts)}catch{}
 const total=counts.reduce((s,n,i)=>s+n*packs[i][1],0)
 $('.cart b').textContent=counts.reduce((a,b)=>a+b)
 modal.innerHTML='<button class="close" aria-label="Close bag">×</button><h2>Your bag</h2>'+counts.map((n,i)=>n?`<div class="row"><div>Coconut Oil · ${packs[i][0]}<small>MRP ₹${packs[i][2]}</small><button data-remove="${i}">Remove</button></div><div class="qty"><button data-index="${i}" data-step="-1" aria-label="Decrease">−</button>${n}<button data-index="${i}" data-step="1" aria-label="Increase">+</button></div>₹${n*packs[i][1]}</div>`:'').join('')+(total?`<h3>Subtotal ₹${total}</h3><p>Select your quantities again on the official store to complete your purchase.</p><a class="btn" href="${counts.filter(Boolean).length===1?buy(counts.findIndex(Boolean)):store+'category/all-products'}">Continue to store ↗</a>`:'<p>Your bag is empty.</p><a class="btn" href="#shop">Shop all packs</a>')
}
refresh()
document.onclick=e=>{
 const b=e.target.closest('button,a');if(!b)return
 if(b.matches('.policies a[href="#"]')){e.preventDefault();return}
 const {step,index,add,remove}=b.dataset
 if(b.matches('.menu')){ sheet.open?closeNavigation():openNavigation(); return }
 if(b.matches('nav a') && sheet.open) closeNavigation()

 if(b.matches('.close,dialog a'))modal.close()
 if(step&&index===undefined){qty=Math.max(1,Math.min(99,qty+Number(step)));$('output').value=qty;return}
 if(step)counts[index]=Math.max(0,Math.min(99,counts[index]+Number(step)))
 if(remove!==undefined)counts[remove]=0
 if(add!==undefined)counts[add]=Math.min(99,counts[add]+(b.closest('.detail')?qty:1))
 if(step||remove!==undefined||add!==undefined)refresh()
 if(add!==undefined||b.matches('.cart'))modal.showModal()
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const arrivals=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting) continue
   arrivals.unobserve(target)
   target.classList.add('arrived')
  }
 },{rootMargin:'0px 0px -4% 0px'})
 document.querySelectorAll('main>section:not(.hero),.grid article,.special li,.steps>div').forEach(el=>arrivals.observe(el))
 document.addEventListener('click',event=>{
  const control=event.target.closest('button,.btn,.direct,summary,.choices a')
  if(!control)return
  const target=control.hasAttribute('data-add')?$('.cart b'):control
  target.animate([{scale:'1'},{scale:target===control?'.96':'1.28',offset:.35},{scale:'1'}],{duration:300,easing:'ease-out'})
 })
}

// Move the same navigation into a native modal on compact screens.
const compact=matchMedia('(max-width:740px)')
const navigation=$('nav'),trigger=$('.menu')
const sheet=document.createElement('dialog')
sheet.id='navigation-sheet'
sheet.setAttribute('aria-label','Navigation')
trigger.setAttribute('aria-controls',sheet.id)
sheet.innerHTML='<div class="sheet-head">'+logo+'</div>'
document.body.append(sheet)
const symbols=['M3 11l9-8 9 8v10h-6v-7H9v7H3z','M4 7h16l1 14H3L4 7M9 8V6a3 3 0 016 0v2',benefits[2][0],benefits[0][0],'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0','M3 4h18v13H9l-6 4zM7 9h10M7 13h6']
Array.from(navigation.links || navigation.querySelectorAll('a')).forEach((link,i)=>{
 link.insertAdjacentHTML('afterbegin',icon(symbols[i]))
 link.insertAdjacentHTML('beforeend',icon('M9 6l6 6-6 6'))
})
const cartButton=$('.cart')
function openNavigation(){
 if(!compact.matches || sheet.open)return
 sheet.querySelector('.sheet-head').append(trigger)
 sheet.append(navigation)
 sheet.showModal()
 trigger.setAttribute('aria-label','Close navigation')
 trigger.setAttribute('aria-expanded','true')
}
function closeNavigation(){
 if(!sheet.open || sheet.classList.contains('leaving'))return
 trigger.setAttribute('aria-expanded','false')
 sheet.classList.add('leaving')
 Promise.allSettled(sheet.getAnimations().map(a=>a.finished)).then(()=>sheet.close())
}
sheet.onclose=()=>{
 sheet.classList.remove('leaving')
 cartButton.before(navigation)
 cartButton.after(trigger)
 trigger.setAttribute('aria-label','Toggle navigation')
 trigger.setAttribute('aria-expanded','false')
 trigger.focus({preventScroll:true})
}
sheet.oncancel=e=>{e.preventDefault();closeNavigation()}
sheet.onclick=e=>{
 if(e.target===sheet && e.clientX<sheet.getBoundingClientRect().left)closeNavigation()
}
compact.addEventListener('change',()=>{if(sheet.open)sheet.close()})
const pause=$('.announcements button')
pause.onclick=()=>{
 const paused=$('.announcements').classList.toggle('paused')
 pause.setAttribute('aria-label',paused?'Play announcements':'Pause announcements')
 pause.innerHTML=icon(paused?'M7 4v16l12-8z':'M9 5v14M15 5v14')
}
function markNavigation(){
 for(const link of navigation.querySelectorAll('a')){
  link.classList.toggle('active',link.hash===location.hash && !!location.hash || !location.hash && (product?link.hash==='#shop':!link.hash))
 }
}
window.addEventListener('hashchange',markNavigation)
markNavigation()
