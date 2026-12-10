const L=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const cr=(a,b)=>{const x=L(a),y=L(b);return ((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2)};
const pairs=[['ink on white','#2b1f18','#ffffff'],['ink on sand','#2b1f18','#fbf1e4'],['muted on white','#5b4a3f','#ffffff'],['muted on sand','#5b4a3f','#fbf1e4'],
['link on white','#8f4a08','#ffffff'],['link on sand','#8f4a08','#fbf1e4'],['white on thatch','#ffffff','#3b2a20'],['glow on thatch','#f8d49a','#3b2a20'],
['thatch on sunset','#3b2a20','#f29e38'],['white on wa','#ffffff','#17703f'],['eyebrow','#7a3f06','#fbe3bd'],['todo','#7a3a00','#fdebd0'],['sand on thatch','#fbf1e4','#3b2a20'],['ink on glow','#2b1f18','#f8d49a']];
let bad=0;for(const [n,f,b] of pairs){const r=cr(f,b);if(r<4.5)bad++;console.log(n.padEnd(18),r)}console.log(bad?'FAILURES: '+bad:'all >= 4.5')
