"""Staggered reveals and micro-interactions for every template-based preview."""
import os, re

ROOT = "/home/claude/corner-pixel/previews"
BLOCK = r"""<!--polish--><style>
.cp-rv{opacity:0;transform:translateY(22px);transition:opacity .7s cubic-bezier(.2,.8,.2,1),transform .7s cubic-bezier(.2,.8,.2,1);transition-delay:var(--d,0ms)}
.cp-rv.cp-in{opacity:1;transform:none}
.prod{transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
.prod:hover{transform:translateY(-5px);box-shadow:0 18px 34px -22px rgba(0,0,0,.55)}
button,.btn{transition:transform .15s,background .3s,color .3s}
button:active{transform:scale(.95)}
#count.cp-bump{animation:cpBump .5s cubic-bezier(.2,.8,.2,1)}
.add.cp-ok{animation:cpOk .5s}
@keyframes cpBump{0%{transform:scale(1)}35%{transform:scale(1.5)}100%{transform:scale(1)}}
@keyframes cpOk{0%{box-shadow:0 0 0 0 color-mix(in srgb,currentColor 45%,transparent)}100%{box-shadow:0 0 0 12px transparent}}
@media (prefers-reduced-motion:reduce){.cp-rv{opacity:1;transform:none;transition:none}.prod:hover{transform:none}#count.cp-bump,.add.cp-ok{animation:none}}
</style><script>
(()=>{const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('cp-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
const watch=(els,step)=>{let i=0;els.forEach(el=>{if(el.classList.contains('cp-rv'))return;el.classList.add('cp-rv');el.style.setProperty('--d',(i++%8)*step+'ms');io?io.observe(el):el.classList.add('cp-in')})};
const sel=s=>[...document.querySelectorAll(s)];
watch(sel('#shop .inner > :not(#grid)'),80);watch(sel('#story .inner > *, #story .inner > * > *'),90);watch(sel('#visit .inner > *, #visit .inner > * > *'),90);
const grid=document.getElementById('grid');const cards=()=>watch(sel('#grid .prod'),70);
if(grid){cards();new MutationObserver(cards).observe(grid,{childList:true})}
const c=document.getElementById('count');if(c){let last=c.textContent;new MutationObserver(()=>{if(c.textContent!==last){last=c.textContent;c.classList.remove('cp-bump');void c.offsetWidth;c.classList.add('cp-bump')}}).observe(c,{childList:true,characterData:true,subtree:true})}
document.addEventListener('click',e=>{const b=e.target.closest('.add');if(b){b.classList.remove('cp-ok');void b.offsetWidth;b.classList.add('cp-ok')}});
})();
</script><!--/polish-->"""


def run():
    done = []
    for slug in sorted(os.listdir(ROOT)):
        f = os.path.join(ROOT, slug, "index.html")
        if not os.path.isfile(f):
            continue
        h = open(f).read()
        if 'id="heroSvg"' not in h or 'id="grid"' not in h:
            continue
        h = re.sub(r"\n?<!--polish-->.*?<!--/polish-->\n?", "", h, flags=re.S)
        h = h.replace("</body>", BLOCK + "\n</body>", 1)
        open(f, "w").write(h)
        done.append(slug)
    return done


if __name__ == "__main__":
    d = run()
    print(len(d), " ".join(d))
