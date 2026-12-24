# the opening film. Until the owner says yes it is only built with FILM=1, so the draft stays without it
import os
def run(e):
    if not os.environ.get('FILM'):return
    def p(a,b,n=1):
        c=e.t.count(a)
        if c!=n:raise SystemExit('88: %d times: %r'%(c,a[:140]))
        e.t=e.t.replace(a,b)
    D='/tmp/claude-0/s/557088338576/scratchpad/berry/story/';rd=lambda f:open(D+f,encoding='utf8').read()
    p("const TALE={sun:","{"+rd('core.js')+'\n'+rd('film_a.js')+'\n'+rd('film_b.js')+"\nfor(let n=0;n<12;n++)if(!SC['c'+n])SC['c'+n]=SC.c1;COMET.story={SC,sheet:(w,h)=>new G(w,h)};}\nconst TALE={sun:")
    p("return{room,stage,still,","return{body,room,stage,still,")
    from urllib.parse import quote
    R=['..........................pp.pp..........................','.........................pWpppp..........................','lll....l..l..l..l..l..l..pppppp..l..l..l..l..l..l....lll.','...lll.............l......pppp......l.............lll....','......llllllllllllllllll...pp...llllllllllllllllll.......'];w=len(R[0]);C={'p':'#F0457F','W':'#FFD6E4','l':'#F3B0C6'}
    o=''.join("<path fill='%s' d='M%d %dh1v1h-1z'/>"%(C[c],x,y) for y,r in enumerate(R) for x,c in enumerate(r) if c in C)
    ORN='url("data:image/svg+xml,'+quote("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 %d %d' shape-rendering='crispEdges'>%s</svg>"%(w,len(R),o),safe=" =:/'")+'")'
    i=e.t.rindex('</style>');e.t=e.t[:i]+e.js('88_film.css').replace('@ORN@',ORN)+e.t[i:]
    p('<dialog id="lvup">','''<dialog id="story" aria-label="Once upon a time, the story of Berry">
  <div class="bk"><div class="pg" id="stpg"><canvas id="stcv" width="132" height="150" aria-hidden="true"></canvas><p id="sttx" aria-live="polite"></p><i id="stno" aria-hidden="true"></i></div></div>
  <p id="sthint">Tap to open</p>
  <button type="button" id="stx">Skip</button>
  <button type="button" class="go" id="stgo" hidden>Let’s begin</button>
</dialog>
<dialog id="lvup">''')
    p("function musicSync(){if(JB)","function musicSync(){if(FP){if(FP.wait)SFX.music.want(null);else SFX.music.want('start',Math.min(4,1+(FP.i>>1)))}else if(JB)")
    p("newsDue();TUTS=true;",e.js('88_film.js')+"let seenStory=false;try{seenStory=!!localStorage.getItem(STORYK)}catch(e){}if(!seenStory)filmOpen();newsDue();TUTS=true;")
    p("\n twirl:(K,t,o)=>","\n page:(K,t)=>{wind(K,t,.16,.16,.2,900,5200);pop(K,t+.3,340,.12)},\n twirl:(K,t,o)=>")
