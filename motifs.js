/* "القلعة تحكي" motif library — original line-art tiles mixing Citadel monuments
   with Jordanian heritage (tatreez cross-stitch star, Bani Hamida diamond, black iris,
   olive, the 7-point star). All drawn in a 100×100 box, stroke only. */
(function(){
const P=(d)=>`<path d="${d}"/>`;
const C=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const L=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
function star(cx,cy,n,r1,r2,rot=-90){let d='';for(let i=0;i<n*2;i++){const r=i%2?r2:r1,a=(rot+i*180/n)*Math.PI/180;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(2)+' '+(cy+r*Math.sin(a)).toFixed(2)}return P(d+'Z')}
function stitch(x,y,s=2.2){return L(x-s,y-s,x+s,y+s)+L(x-s,y+s,x+s,y-s)}
const I={
 temple(){let s=P('M18 34 L50 16 L82 34 Z')+L(14,38,86,38)+L(14,84,86,84)+L(10,89,90,89);
   for(const x of [22,36,50,64,78]) s+=L(x,40,x,82);
   return s+C(50,28,3);},
 columns(){ // the two standing columns + architrave of the Temple of Hercules
   let s=P('M24 26 H76 V34 H24 Z')+L(20,38,80,38);
   for(const x of [32,68]){s+=P(`M${x-6} 40 H${x+6} M${x-5} 40 V84 M${x+5} 40 V84`)+L(x-8,84,x+8,84);}
   s+=P('M32 44 Q26 46 27 51')+P('M32 44 Q38 46 37 51')+P('M68 44 Q62 46 63 51')+P('M68 44 Q74 46 73 51');
   return s+L(14,90,86,90);},
 arch(){return P('M24 88 V46 A26 26 0 0 1 76 46 V88')+P('M34 88 V50 A16 16 0 0 1 66 50 V88')+L(16,88,84,88)+C(50,24,2.5)+L(24,62,34,62)+L(66,62,76,62);},
 dome(){return P('M28 54 A22 22 0 0 1 72 54')+L(50,32,50,24)+C(50,22,2)+P('M24 54 H76 V86 H24 Z')+P('M42 86 V70 A8 8 0 0 1 58 70 V86')+L(18,86,82,86)+L(30,62,36,62)+L(64,62,70,62);},
 jar(){return P('M42 18 H58 M44 18 V28 Q30 34 30 54 Q30 74 50 86 Q70 74 70 54 Q70 34 56 28 V18')+P('M44 30 Q34 28 36 40')+P('M56 30 Q66 28 64 40')+L(34,50,66,50)+L(32,60,68,60)+P('M38 60 L44 50 L50 60 L56 50 L62 60');},
 egg(){return P('M50 16 C68 16 74 44 74 56 C74 72 64 80 50 80 C36 80 26 72 26 56 C26 44 32 16 50 16 Z')+P('M34 86 H66 M30 90 H70')+P('M40 80 L36 86 M60 80 L64 86');},
 rosette(){let s=C(50,50,30)+C(50,50,8);for(let i=0;i<8;i++){const a=i*Math.PI/4,x=50+19*Math.cos(a),y=50+19*Math.sin(a);s+=`<ellipse cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" rx="10" ry="4.5" transform="rotate(${i*45} ${x.toFixed(2)} ${y.toFixed(2)})"/>`;}return s+C(50,50,38);},
 tatreez(){ // eight-point embroidery star built from cross-stitches
   let s=P('M30 30 H70 V70 H30 Z')+P('M50 22 L78 50 L50 78 L22 50 Z');
   for(const [x,y] of [[50,50],[44,44],[56,44],[44,56],[56,56],[50,38],[50,62],[38,50],[62,50]]) s+=stitch(x,y,2);
   for(const [x,y] of [[14,14],[86,14],[14,86],[86,86]]) s+=stitch(x,y,2.4);
   return s;},
 iris(){ // stylised black iris: three upright standards + two drooping falls
   return P('M50 64 V94')+P('M50 86 Q38 82 32 70')+P('M50 90 Q63 86 68 74')+
    P('M50 52 C42 42 42 24 50 12 C58 24 58 42 50 52 Z')+
    P('M47 50 C38 46 30 34 32 22 C40 26 46 38 48 50')+
    P('M53 50 C62 46 70 34 68 22 C60 26 54 38 52 50')+
    P('M48 54 C38 52 22 56 14 70 C26 74 40 66 48 56 Z')+
    P('M52 54 C62 52 78 56 86 70 C74 74 60 66 52 56 Z')+L(30,64,22,68)+L(70,64,78,68);},
 olive(){let s=P('M22 86 Q44 62 80 16');
   const pts=[[30,74,1],[36,68,-1],[44,59,1],[51,51,-1],[59,42,1],[66,34,-1],[73,25,1]];
   for(const [x,y,sd] of pts){const a=sd>0?-80:10;s+=`<path d="M${x} ${y} q${sd>0?-14:4} ${sd>0?-4:-14} ${sd>0?-18:14} ${sd>0?-14:-4}" />`+`<path d="M${x} ${y} q${sd>0?-4:14} ${sd>0?-14:-4} ${sd>0?-18:14} ${sd>0?-14:-4}" />`;}
   return s+C(40,74,3.4)+C(62,52,3.4)+P('M80 16 l4 -4');},
 star7(){return star(50,50,7,30,13)+C(50,50,40);},
 tower(){return P('M30 88 V30 H36 V22 H44 V30 H56 V22 H64 V30 H70 V88')+L(22,88,78,88)+P('M45 88 V74 A5 5 0 0 1 55 74 V88')+P('M42 46 H48 V56 H42 Z')+P('M52 46 H58 V56 H52 Z');},
 diamond(){ // Bani Hamida weaving diamond with hooks
   return P('M50 12 L88 50 L50 88 L12 50 Z')+P('M50 28 L72 50 L50 72 L28 50 Z')+P('M50 42 L58 50 L50 58 L42 50 Z')+
    P('M50 12 V4 M88 50 H96 M50 88 V96 M12 50 H4')+P('M31 31 L26 26 M69 31 L74 26 M69 69 L74 74 M31 69 L26 74');},
 cistern(){return C(50,50,32)+C(50,50,22)+P('M28 50 Q39 42 50 50 T72 50')+P('M32 60 Q41 54 50 60 T68 60')+L(50,10,50,18)+L(50,82,50,90)+L(10,50,18,50)+L(82,50,90,50);},
 hand(){ // the colossal hand fragment motif, abstracted
   return P('M34 88 V56 Q30 50 32 42 Q34 36 40 40 V30 Q40 24 45 24 Q50 24 50 30 V26 Q50 20 55 20 Q60 20 60 26 V30 Q60 24 65 25 Q70 26 70 32 V58 Q70 74 62 88')+L(28,92,72,92);}
};
const ORDER=['columns','tatreez','jar','iris','arch','diamond','dome','rosette','egg','olive','tower','star7','temple','cistern','hand'];
function tile(name,stroke='#F4EADB',sw=2.2){return `<g fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${I[name]()}</g>`;}
function icon(name,{size=100,stroke='#F4EADB',sw=2.2}={}){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">${tile(name,stroke,sw)}</svg>`;}
/* Krona-style grid: every cell framed, mixed widths */
function grid(cols,rows,{cell=100,gap=10,stroke='#F4EADB',sw=2,seed=3,frame=true}={}){
  const W=cols*cell+(cols-1)*gap,H=rows*cell+(rows-1)*gap;let s='';let k=seed;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const name=ORDER[(k+=7)%ORDER.length];const x=c*(cell+gap),y=r*(cell+gap);
    s+=`<g transform="translate(${x} ${y})">`+(frame?`<rect x="0" y="0" width="${cell}" height="${cell}" fill="none" stroke="${stroke}" stroke-width="${sw*0.8}"/>`:'')+
      `<g transform="translate(${cell*0.1} ${cell*0.1}) scale(${cell*0.8/100})">${tile(name,stroke,sw*100/(cell*0.8))}</g></g>`;}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${s}</svg>`;}
/* cross-stitch border row (tatreez band): x-stitches with an 8-point star every n */
function band(len,{h=24,stroke='#CFA868',every=8,step=14}={}){
  let s='';const n=Math.floor(len/step);for(let i=0;i<n;i++){const x=step/2+i*step,y=h/2;
    if(i%every===every/2){s+=`<g transform="translate(${x-h/2} 0) scale(${h/100})">${tile('star7',stroke,6)}</g>`;}
    else s+=`<g stroke="${stroke}" stroke-width="1.6" stroke-linecap="round">${stitch(x,y,3)}</g>`;}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${len} ${h}" width="${len}" height="${h}">${s}</svg>`;}
/* Pixel tatreez bands — each unit is a cross-stitch grid ('#' = stitch, '+' = accent stitch).
   Original arrangements in the spirit of traditional border families. */
const UNITS={
 teeth:[ // old man's teeth family
  '##########',
  '#.##.##.##',
  '#.##.##.##',
  '..........',
  '##.##.##.#',
  '##.##.##.#',
  '##########'],
 divider:[ // chest-panel divider family
  '....#.....',
  '...###....',
  '..##+##...',
  '.##+.+##..',
  '##+...+###',
  '.##+.+##..',
  '..##+##...',
  '...###....',
  '....#.....'],
 chain:[ // diamond chain (sadu / weaving)
  '...#...',
  '..#+#..',
  '.#+.+#.',
  '#+...+#',
  '.#+.+#.',
  '..#+#..',
  '...#...'],
 triangles:[ // sadu teeth row
  '#.......',
  '##......',
  '###.....',
  '####....',
  '#####...',
  '######..',
  '#######.',
  '########']
};
function pixband(kind,len,{px=4,color='#A8452A',accent='#CFA868',bg=null,gap=0}={}){
  const u=UNITS[kind],uh=u.length,uw=u[0].length;const reps=Math.ceil(len/((uw+gap)*px));
  let s='';for(let r=0;r<reps;r++){const ox=r*(uw+gap)*px;
    for(let y=0;y<uh;y++)for(let x=0;x<uw;x++){const ch=u[y][x];if(ch==='.')continue;
      s+=`<rect x="${ox+x*px}" y="${y*px}" width="${px}" height="${px}" fill="${ch==='+'?accent:color}"/>`;}}
  const W=reps*(uw+gap)*px,H=uh*px;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${len} ${H}" width="${len}" height="${H}" shape-rendering="crispEdges">${bg?`<rect width="${len}" height="${H}" fill="${bg}"/>`:''}${s}</svg>`;}
/* Multicolour pixel motifs (woven / cross-stitch feel). Letters map to palette:
   b=bark l=leather w=birch r=river g=logs s=sand e=evergreen f=forest */
const PAL={b:'#371F17',l:'#5E3E2E',w:'#F6F0E6',r:'#5F6D6C',g:'#936538',s:'#BDAE8F',e:'#6D6A46',f:'#403F34'};
const PIX={
 diamond:[
  '.....l.....','....lgl....','...lgwgl...','..lgwrwgl..','.lgwrbrwgl.','lgwrbsbrwgl','.lgwrbrwgl.','..lgwrwgl..','...lgwgl...','....lgl....','.....l.....'],
 star:[ // tatreez eight-point star
  '....g...g....','...ggg.ggg...','....ggggg....','.g..grrrg..g.','ggggrrwrrgggg','.ggrrwwwrrgg.','..grwwbwwrg..','.ggrrwwwrrgg.','ggggrrwrrgggg','.g..grrrg..g.','....ggggg....','...ggg.ggg...','....g...g....'],
 cypress:[ // tree of life
  '.....e.....','....eee....','...eegee...','..eeegeee..','.....g.....','...eegee...','..eeegeee..','.eeeegeeee.','.....g.....','..eeegeee..','.eeeegeeee.','eeeeegeeeee','.....l.....','....lll....','...lllll...'],
 column:[ // Corinthian column of the Temple, pixelated
  'lllllllllll','.sgs.s.sgs.','..sssssss..','...sssss...','....sss....','....sws....','....sws....','....sws....','....sws....','....sws....','....sws....','...sssss...','..lllllll..','lllllllllll'],
 iris:[
  '.....r.....','....rrr....','...rrbrr...','.r..rbr..r.','rrr..r..rrr','rbrr.e.rrbr','.rrr.e.rrr.','.....e.....','..e..e..e..','...e.e.e...','....eee....','.....e.....'],
 hooks:[ // Bani Hamida style hooked lozenge
  'g.........g','gg.......gg','.gg.lll.gg.','..gllsllg..','..lsswssl..','.lsswbwssl.','..lsswssl..','..gllsllg..','.gg.lll.gg.','gg.......gg','g.........g']
};
function pix(name,px=10){const m=PIX[name],H=m.length,W=m[0].length;let s='';
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=m[y][x];if(c!=='.')s+=`<rect x="${x*px}" y="${y*px}" width="${px}" height="${px}" fill="${PAL[c]}"/>`;}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W*px} ${H*px}" width="${W*px}" height="${H*px}" shape-rendering="crispEdges">${s}</svg>`;}
/* multicolour woven border (Zapotec-like band, original arrangement) */
function weave(len,{px=6}={}){
  const unit=['bbbbbbbbbbbbbbbbbbbb','..........g.........','.........gsg........','....r...gswsg...r...','...rwr.gswbwsg.rwr..','..rwbwrgswbwsgrwbwr.','.rwbbbwrgswsgrwbbbwr','rwbbsbbwrgsgrwbbsbbw','bbbbbbbbbbbbbbbbbbbb'];
  const uw=unit[0].length,uh=unit.length,reps=Math.ceil(len/(uw*px));let s='';
  for(let r=0;r<reps;r++)for(let y=0;y<uh;y++)for(let x=0;x<uw;x++){const c=unit[y][x];if(c!=='.')s+=`<rect x="${r*uw*px+x*px}" y="${y*px}" width="${px}" height="${px}" fill="${PAL[c]}"/>`;}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${len} ${uh*px}" width="${len}" height="${uh*px}" shape-rendering="crispEdges">${s}</svg>`;}
window.Motifs={I,ORDER,tile,icon,grid,band,pixband,UNITS,PAL,PIX,pix,weave};
})();
