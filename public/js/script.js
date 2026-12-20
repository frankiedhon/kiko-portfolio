const hero=document.querySelector('.hero');hero.addEventListener('pointermove',e=>{let r=hero.getBoundingClientRect();hero.style.setProperty('--x',e.clientX-r.left+'px');hero.style.setProperty('--y',e.clientY-r.top+'px');hero.querySelector('img').style.transform=`translate(${(e.clientX-r.left-r.width/2)*.018}px,${(e.clientY-r.top-r.height/2)*.018}px) scale(1.04)`});hero.addEventListener('pointerleave',()=>hero.querySelector('img').style.transform='');document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('[data-cat]').forEach(x=>x.hidden=b.dataset.filter!=='All'&&x.dataset.cat!==b.dataset.filter)});document.querySelectorAll('.gallery img').forEach(i=>i.onclick=()=>{let d=document.querySelector('#light');d.querySelector('img').src=i.src;d.showModal()});document.querySelector('#copy').onclick=async function(){try{await navigator.clipboard.writeText('frankiedhon05@gmail.com');this.textContent='Copied!'}catch{this.textContent='Select email to copy'}};if('IntersectionObserver'in window){let o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');o.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>o.observe(e))}else document.querySelectorAll('.reveal').forEach(e=>e.classList.add('show'));
// BATMAN CURSOR REVEAL

const batmanReveal = document.getElementById("batmanReveal");

if (batmanReveal) {
    batmanReveal.addEventListener("pointermove", (e) => {
        const rect = batmanReveal.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        batmanReveal.style.setProperty("--x", `${x}px`);
        batmanReveal.style.setProperty("--y", `${y}px`);

        batmanReveal.classList.add("active");
    });

    batmanReveal.addEventListener("pointerleave", () => {
        batmanReveal.classList.remove("active");
    });

    batmanReveal.addEventListener("pointerup", (e) => {
        if (e.pointerType !== "mouse") {
            batmanReveal.classList.remove("active");
        }
    });

    batmanReveal.addEventListener("pointercancel", () => {
        batmanReveal.classList.remove("active");
    });
}
