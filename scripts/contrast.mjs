const L=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const cr=(a,b)=>{const x=L(a),y=L(b);return ((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2)};
const pairs=[
['ink on paper','#1b1f22','#fffaf0'],['muted on paper','#4a5258','#fffaf0'],['white on ocean','#ffffff','#0d3b5e'],
['white on wa','#ffffff','#17703f'],['ink on marigold','#1b1f22','#f0a81c'],['rice on paper','#3a6429','#fffaf0'],
['marigold on black','#f0a81c','#15181b'],['paper on black','#fffaf0','#15181b'],['ocean on paper','#0d3b5e','#fffaf0'],
['todo text','#7a2e00','#ffe9a8'],['muted on sand2','#4a5258','#f3e8cc'],['white on rice','#ffffff','#3a6429'],['link ocean2 on paper','#0b5a8f','#fffaf0']];
for(const [n,f,b] of pairs)console.log(n.padEnd(22),cr(f,b));
