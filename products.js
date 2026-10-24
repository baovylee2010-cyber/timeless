// TIMELESS — helpers (SVG fallback, format). Dữ liệu sản phẩm nằm trong data.js

// ── SVG helpers ────────────────────────────────────────────
function _d(hex,p){var c=hex.replace('#','');if(c.length===3)c=c[0]+c[0]+c[1]+c[1]+c[2]+c[2];var r=parseInt(c.slice(0,2),16),g=parseInt(c.slice(2,4),16),b=parseInt(c.slice(4,6),16),f=1-p/100;return 'rgb('+Math.round(r*f)+','+Math.round(g*f)+','+Math.round(b*f)+')';}
function _l(hex,p){var c=hex.replace('#','');if(c.length===3)c=c[0]+c[0]+c[1]+c[1]+c[2]+c[2];var r=parseInt(c.slice(0,2),16),g=parseInt(c.slice(2,4),16),b=parseInt(c.slice(4,6),16),f=p/100;return 'rgb('+Math.round(r+(255-r)*f)+','+Math.round(g+(255-g)*f)+','+Math.round(b+(255-b)*f)+')';}
function lighten(hex,p){return _l(hex,p);}

function getProductSVG(p,col){
  col=col||(p.colorHex&&p.colorHex[0])||'#BFCFBB';
  var dk=_d(col,25),dk2=_d(col,42),lt=_l(col,35);
  var n=(p.name||'').toLowerCase(),cat=p.category||'ao';
  var s='';
  if(cat==='ao'){
    if(n.indexOf('polo')>=0)
      s='<svg viewBox="0 0 200 260"><path d="M65 55 L35 90 L60 98 L60 210 L140 210 L140 98 L165 90 L135 55 C125 60 113 64 100 64 C87 64 75 60 65 55Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M92 55 L92 85 L100 95 L108 85 L108 55" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><circle cx="100" cy="108" r="2.5" fill="'+dk2+'"/><circle cx="100" cy="122" r="2.5" fill="'+dk2+'"/></svg>';
    else if(n.indexOf('croptop')>=0||n.indexOf('crop')>=0)
      s='<svg viewBox="0 0 200 180"><path d="M60 55 L30 82 L56 90 L56 142 L144 142 L144 90 L170 82 L140 55 C130 62 116 67 100 67 C84 67 70 62 60 55Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><ellipse cx="100" cy="55" rx="18" ry="9" fill="'+lt+'" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('blazer')>=0)
      s='<svg viewBox="0 0 200 280"><path d="M55 50 L25 100 L55 110 L55 240 L145 240 L145 110 L175 100 L145 50 L115 70 L100 60 L85 70Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M100 60 L85 70 L75 120 L100 140 L125 120 L115 70Z" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><circle cx="93" cy="160" r="4.5" fill="none" stroke="'+dk2+'" stroke-width="1.5"/><circle cx="93" cy="178" r="4.5" fill="none" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('hoodie')>=0)
      s='<svg viewBox="0 0 200 280"><path d="M65 60 L30 95 L58 105 L58 240 L142 240 L142 105 L170 95 L135 60 C120 55 100 48 100 48 C100 48 80 55 65 60Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M65 60 C80 50 100 45 100 45 C100 45 120 50 135 60 L115 68 C108 64 100 62 100 62 C100 62 92 64 85 68Z" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><rect x="78" y="195" width="44" height="26" rx="13" fill="'+lt+'" stroke="'+dk+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('len')>=0||n.indexOf('cổ lọ')>=0||n.indexOf('turtleneck')>=0||n.indexOf('cardigan')>=0)
      s='<svg viewBox="0 0 200 270"><path d="M62 78 L32 105 L58 115 L58 230 L142 230 L142 115 L168 105 L138 78 C128 82 115 86 100 86 C85 86 72 82 62 78Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><rect x="82" y="46" width="36" height="34" rx="17" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><line x1="58" y1="145" x2="142" y2="145" stroke="'+lt+'" stroke-width="1.5" opacity=".4"/><line x1="58" y1="163" x2="142" y2="163" stroke="'+lt+'" stroke-width="1.5" opacity=".4"/></svg>';
    else if(n.indexOf('sơ mi')>=0||n.indexOf('so mi')>=0||n.indexOf('linen')>=0)
      s='<svg viewBox="0 0 200 270"><path d="M62 55 L32 90 L58 100 L58 230 L142 230 L142 100 L168 90 L138 55 C128 62 115 66 100 66 C85 66 72 62 62 55Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M88 55 L88 80 L100 88 L112 80 L112 55" fill="'+lt+'" stroke="'+dk2+'" stroke-width="1.5"/><circle cx="100" cy="105" r="2.5" fill="'+dk2+'"/><circle cx="100" cy="120" r="2.5" fill="'+dk2+'"/><circle cx="100" cy="135" r="2.5" fill="'+dk2+'"/></svg>';
    else if(n.indexOf('vest')>=0||n.indexOf('blazer')>=0)
      s='<svg viewBox="0 0 200 270"><path d="M65 55 L42 110 L65 118 L65 235 L135 235 L135 118 L158 110 L135 55 L112 70 L100 64 L88 70Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M100 64 L88 70 L80 120 L100 140 L120 120 L112 70Z" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
    else
      s='<svg viewBox="0 0 200 260"><path d="M62 58 L32 90 L58 100 L58 225 L142 225 L142 100 L168 90 L138 58 C128 65 115 70 100 70 C85 70 72 65 62 58Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><ellipse cx="100" cy="58" rx="20" ry="10" fill="'+lt+'" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
  }
  else if(cat==='quan'){
    if(n.indexOf('wide-leg')>=0||n.indexOf('palazzo')>=0||n.indexOf('ống rộng')>=0)
      s='<svg viewBox="0 0 200 300"><rect x="68" y="40" width="64" height="26" rx="4" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M68 66 L42 290 L98 290 L100 170 L102 290 L158 290 L132 66Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><line x1="100" y1="66" x2="100" y2="290" stroke="'+dk+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('short')>=0||n.indexOf('shorts')>=0)
      s='<svg viewBox="0 0 200 190"><rect x="68" y="40" width="64" height="22" rx="3" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M68 62 L58 178 L98 178 L100 128 L102 178 L142 178 L132 62Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><line x1="100" y1="62" x2="100" y2="178" stroke="'+dk+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('jogger')>=0)
      s='<svg viewBox="0 0 200 290"><rect x="70" y="40" width="60" height="22" rx="11" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M70 62 L62 248 Q62 262 78 262 L95 262 L100 168 L105 262 L122 262 Q138 262 138 248 L130 62Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><line x1="100" y1="62" x2="100" y2="262" stroke="'+dk+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('cargo')>=0)
      s='<svg viewBox="0 0 200 300"><rect x="68" y="40" width="64" height="22" rx="3" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M68 62 L56 290 L98 290 L100 168 L102 290 L144 290 L132 62Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><rect x="58" y="110" width="34" height="26" rx="3" fill="'+lt+'" stroke="'+dk+'" stroke-width="1.2"/><rect x="108" y="110" width="34" height="26" rx="3" fill="'+lt+'" stroke="'+dk+'" stroke-width="1.2"/><line x1="100" y1="62" x2="100" y2="290" stroke="'+dk+'" stroke-width="1.5"/></svg>';
    else
      s='<svg viewBox="0 0 200 300"><rect x="68" y="40" width="64" height="22" rx="3" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M68 62 L60 290 L98 290 L100 168 L102 290 L140 290 L132 62Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><line x1="100" y1="62" x2="100" y2="290" stroke="'+dk+'" stroke-width="1.5"/><circle cx="100" cy="50" r="5" fill="none" stroke="'+lt+'" stroke-width="1.5"/></svg>';
  }
  else if(cat==='vay'){
    if(n.indexOf('midi')>=0||n.indexOf('bút chì')>=0||n.indexOf('chữ a')>=0)
      s='<svg viewBox="0 0 200 300"><rect x="72" y="38" width="56" height="18" rx="3" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M72 56 L'+(n.indexOf('bút chì')>=0?'70':'44')+' 280 L'+(n.indexOf('bút chì')>=0?'130':'156')+' 280 L128 56Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/></svg>';
    else if(n.indexOf('mini')>=0||n.indexOf('ngắn')>=0||n.indexOf('tennis')>=0||n.indexOf('denim')>=0)
      s='<svg viewBox="0 0 200 210"><rect x="72" y="40" width="56" height="18" rx="3" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M72 58 L50 190 L150 190 L128 58Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/>'+(n.indexOf('tennis')>=0?'<line x1="72" y1="58" x2="54" y2="190" stroke="'+dk+'" stroke-width="1" opacity=".5"/><line x1="86" y1="58" x2="75" y2="190" stroke="'+dk+'" stroke-width="1" opacity=".5"/><line x1="100" y1="58" x2="100" y2="190" stroke="'+dk+'" stroke-width="1" opacity=".5"/><line x1="114" y1="58" x2="125" y2="190" stroke="'+dk+'" stroke-width="1" opacity=".5"/><line x1="128" y1="58" x2="146" y2="190" stroke="'+dk+'" stroke-width="1" opacity=".5"/>':'')+'</svg>';
    else if(n.indexOf('maxi')>=0||n.indexOf('wrap')>=0||n.indexOf('liền thân')>=0)
      s='<svg viewBox="0 0 200 340"><rect x="72" y="38" width="56" height="18" rx="3" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M72 56 L44 320 L156 320 L128 56Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/></svg>';
    else if(n.indexOf('babydoll')>=0||n.indexOf('suông')>=0)
      s='<svg viewBox="0 0 200 290"><path d="M62 50 L38 80 L56 88 L56 260 L144 260 L144 88 L162 80 L138 50Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M62 50 Q100 44 138 50" fill="none" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
    else
      s='<svg viewBox="0 0 200 280"><rect x="72" y="40" width="56" height="18" rx="3" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M72 58 L52 262 L148 262 L128 58Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/></svg>';
  }
  else if(cat==='giay'){
    if(n.indexOf('sneaker')>=0||n.indexOf('slip-on')>=0||n.indexOf('thể thao')>=0||n.indexOf('chạy bộ')>=0){
      var ch=n.indexOf('chunky')>=0,sh=ch?28:16;
      s='<svg viewBox="0 0 240 160"><rect x="20" y="'+(90-sh)+'" width="200" height="'+sh+'" rx="'+(sh/2)+'" fill="'+_d(col,15)+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M25 '+(90-sh)+' L30 60 Q40 45 65 42 L175 42 Q205 42 215 58 L215 '+(90-sh)+'Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M65 42 Q100 36 135 42" fill="none" stroke="'+lt+'" stroke-width="2"/><path d="M72 68 L82 44 M86 66 L91 43 M100 65 L100 43 M114 66 L109 43 M128 68 L118 44" stroke="'+dk+'" stroke-width="1.5"/></svg>';
    } else if(n.indexOf('loafer')>=0||n.indexOf('lười')>=0||n.indexOf('oxford')>=0||n.indexOf('derby')>=0){
      s='<svg viewBox="0 0 240 150"><rect x="20" y="105" width="200" height="15" rx="7" fill="'+_d(col,20)+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M25 105 L35 60 Q55 45 100 42 Q160 42 210 58 L215 105Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M80 58 Q100 52 125 56 L128 70 Q100 66 78 70Z" fill="'+lt+'" stroke="'+dk+'" stroke-width="1"/></svg>';
    } else if(n.indexOf('sandal')>=0||n.indexOf('dép')>=0){
      s='<svg viewBox="0 0 240 140"><rect x="20" y="110" width="200" height="12" rx="6" fill="'+_d(col,20)+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M50 90 Q75 48 100 44" stroke="'+col+'" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M88 44 Q120 42 148 78" stroke="'+col+'" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M138 78 Q155 92 158 108" stroke="'+col+'" stroke-width="10" stroke-linecap="round" fill="none"/></svg>';
    } else if(n.indexOf('boot cổ cao')>=0){
      s='<svg viewBox="0 0 200 280"><rect x="50" y="255" width="120" height="14" rx="6" fill="'+_d(col,25)+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M55 255 L55 50 Q55 38 70 38 L130 38 Q145 38 145 50 L145 255Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M55 180 Q100 188 145 180" fill="none" stroke="'+lt+'" stroke-width="1.5"/><line x1="138" y1="38" x2="138" y2="255" stroke="'+lt+'" stroke-width="1.5"/></svg>';
    } else if(n.indexOf('boot')>=0||n.indexOf('chelsea')>=0){
      s='<svg viewBox="0 0 240 180"><rect x="20" y="148" width="200" height="14" rx="6" fill="'+_d(col,25)+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M25 148 L30 65 Q30 45 70 42 L175 42 Q215 45 215 68 L215 148Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><ellipse cx="65" cy="95" rx="20" ry="30" fill="'+lt+'" opacity=".4"/><ellipse cx="175" cy="95" rx="20" ry="30" fill="'+lt+'" opacity=".4"/></svg>';
    } else if(n.indexOf('cao gót')>=0||n.indexOf('block heel')>=0){
      s='<svg viewBox="0 0 240 170"><rect x="155" y="125" width="22" height="35" rx="4" fill="'+_d(col,25)+'" stroke="'+dk2+'" stroke-width="1.5"/><rect x="20" y="155" width="142" height="10" rx="5" fill="'+_d(col,15)+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M25 155 L40 70 Q60 48 100 45 Q145 45 170 62 L175 125 L155 125 L158 155Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/></svg>';
    } else if(n.indexOf('mule')>=0){
      s='<svg viewBox="0 0 240 150"><rect x="20" y="110" width="200" height="14" rx="6" fill="'+_d(col,15)+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M25 110 L35 62 Q55 48 100 46 Q150 46 212 62 L215 110Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M60 65 Q90 52 130 58" fill="none" stroke="'+lt+'" stroke-width="3" stroke-linecap="round"/></svg>';
    } else {
      s='<svg viewBox="0 0 240 140"><rect x="20" y="105" width="200" height="14" rx="6" fill="'+_d(col,15)+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M25 105 L32 58 Q52 44 100 42 Q155 44 212 60 L215 105Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/></svg>';
    }
  }
  else if(cat==='tui'){
    if(n.indexOf('tote')>=0||n.indexOf('shopper')>=0)
      s='<svg viewBox="0 0 200 240"><path d="M55 40 Q55 20 100 20 Q145 20 145 40" fill="none" stroke="'+dk2+'" stroke-width="5" stroke-linecap="round"/><rect x="42" y="55" width="116" height="140" rx="6" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><line x1="100" y1="55" x2="100" y2="195" stroke="'+dk+'" stroke-width="1" opacity=".4"/><rect x="78" y="118" width="44" height="28" rx="4" fill="'+lt+'" stroke="'+dk+'" stroke-width="1.2"/></svg>';
    else if(n.indexOf('balo')>=0)
      s='<svg viewBox="0 0 180 240"><rect x="30" y="32" width="120" height="168" rx="20" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M65 32 L65 18 Q90 10 115 18 L115 32" fill="none" stroke="'+dk2+'" stroke-width="3"/><rect x="48" y="120" width="84" height="55" rx="8" fill="'+lt+'" stroke="'+dk+'" stroke-width="1.5"/><line x1="90" y1="120" x2="90" y2="175" stroke="'+dk+'" stroke-width="1"/><line x1="48" y1="147" x2="132" y2="147" stroke="'+dk+'" stroke-width="1"/></svg>';
    else if(n.indexOf('clutch')>=0||n.indexOf('ví')>=0)
      s='<svg viewBox="0 0 220 160"><rect x="22" y="42" width="176" height="96" rx="12" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><line x1="22" y1="90" x2="198" y2="90" stroke="'+dk+'" stroke-width="1.5" opacity=".4"/><circle cx="110" cy="90" r="8" fill="'+lt+'" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('bucket')>=0)
      s='<svg viewBox="0 0 180 220"><path d="M55 50 Q20 55 18 100 L25 190 Q28 205 90 205 Q152 205 155 190 L162 100 Q160 55 125 50Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M55 50 Q90 44 125 50" fill="none" stroke="'+dk2+'" stroke-width="3"/></svg>';
    else if(n.indexOf('belt')>=0||n.indexOf('đeo hông')>=0)
      s='<svg viewBox="0 0 220 140"><rect x="30" y="38" width="160" height="80" rx="10" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><rect x="92" y="52" width="36" height="26" rx="4" fill="'+lt+'" stroke="'+dk+'" stroke-width="1"/><rect x="5" y="68" width="25" height="20" rx="4" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
    else
      s='<svg viewBox="0 0 180 210"><path d="M62 52 Q62 36 90 32 Q118 36 118 52" fill="none" stroke="'+dk2+'" stroke-width="3"/><rect x="30" y="52" width="120" height="130" rx="10" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><line x1="30" y1="110" x2="150" y2="110" stroke="'+dk+'" stroke-width="1" opacity=".35"/></svg>';
  }
  else if(cat==='mu'){
    if(n.indexOf('bucket')>=0)
      s='<svg viewBox="0 0 200 180"><ellipse cx="100" cy="148" rx="82" ry="14" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M38 148 Q38 130 48 118 Q56 60 100 44 Q144 60 152 118 Q162 130 162 148Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><ellipse cx="100" cy="130" rx="62" ry="10" fill="'+dk+'" opacity=".3"/></svg>';
    else if(n.indexOf('beanie')>=0||n.indexOf('len')>=0)
      s='<svg viewBox="0 0 180 160"><path d="M30 110 Q28 55 90 40 Q152 55 150 110Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><rect x="26" y="108" width="128" height="24" rx="4" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('fedora')>=0)
      s='<svg viewBox="0 0 220 170"><ellipse cx="110" cy="140" rx="95" ry="16" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M52 140 Q48 118 55 95 Q62 52 110 42 Q158 52 165 95 Q172 118 168 140Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M60 95 Q110 88 160 95" fill="none" stroke="'+dk2+'" stroke-width="2"/></svg>';
    else
      s='<svg viewBox="0 0 210 160"><rect x="30" y="128" width="150" height="14" rx="6" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/><path d="M35 130 Q35 70 105 46 Q165 55 175 105 Q178 118 175 130Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><ellipse cx="105" cy="55" rx="12" ry="8" fill="'+lt+'" stroke="'+dk+'" stroke-width="1"/></svg>';
  }
  else if(cat==='vot')
    s='<svg viewBox="0 0 200 180"><path d="M35 52 L35 120 Q35 150 75 152 L155 152 Q182 148 182 125 L182 108 Q174 85 155 82 L60 78 L60 52Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><rect x="35" y="44" width="25" height="35" rx="5" fill="'+dk+'" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
  else if(cat==='phukien'){
    if(n.indexOf('thắt lưng')>=0||n.indexOf('dây nịt')>=0)
      s='<svg viewBox="0 0 240 100"><rect x="30" y="40" width="170" height="20" rx="4" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><rect x="18" y="34" width="32" height="32" rx="4" fill="'+dk+'" stroke="'+dk2+'" stroke-width="2"/><rect x="22" y="38" width="22" height="24" rx="3" fill="none" stroke="'+lt+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('dây chuyền')>=0)
      s='<svg viewBox="0 0 200 160"><path d="M30 50 Q100 30 170 50 Q150 100 100 120 Q50 100 30 50Z" fill="none" stroke="'+col+'" stroke-width="3"/><circle cx="100" cy="120" r="12" fill="'+col+'" stroke="'+dk2+'" stroke-width="1.5"/></svg>';
    else if(n.indexOf('kính')>=0)
      s='<svg viewBox="0 0 220 120"><circle cx="70" cy="60" r="36" fill="none" stroke="'+col+'" stroke-width="4"/><circle cx="150" cy="60" r="36" fill="none" stroke="'+col+'" stroke-width="4"/><line x1="106" y1="60" x2="114" y2="60" stroke="'+col+'" stroke-width="4"/><line x1="10" y1="50" x2="34" y2="60" stroke="'+col+'" stroke-width="4" stroke-linecap="round"/><line x1="210" y1="50" x2="186" y2="60" stroke="'+col+'" stroke-width="4" stroke-linecap="round"/><circle cx="70" cy="60" r="34" fill="'+col+'" opacity=".12"/><circle cx="150" cy="60" r="34" fill="'+col+'" opacity=".12"/></svg>';
    else if(n.indexOf('khăn')>=0)
      s='<svg viewBox="0 0 200 200"><path d="M30 60 Q50 40 100 45 Q150 40 170 60 L155 120 Q130 150 100 155 Q70 150 45 120Z" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><path d="M45 120 L30 180" stroke="'+col+'" stroke-width="18" stroke-linecap="round"/><path d="M155 120 L170 180" stroke="'+col+'" stroke-width="18" stroke-linecap="round"/></svg>';
    else if(n.indexOf('vòng tay')>=0)
      s='<svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="55" fill="none" stroke="'+col+'" stroke-width="14"/><circle cx="90" cy="90" r="55" fill="none" stroke="'+lt+'" stroke-width="4" stroke-dasharray="8 8"/></svg>';
    else if(n.indexOf('hoa tai')>=0)
      s='<svg viewBox="0 0 120 200"><circle cx="60" cy="40" r="8" fill="'+col+'" stroke="'+dk2+'" stroke-width="1.5"/><circle cx="60" cy="95" r="30" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><line x1="60" y1="48" x2="60" y2="65" stroke="'+dk+'" stroke-width="2"/></svg>';
    else
      s='<svg viewBox="0 0 160 160"><rect x="30" y="30" width="100" height="100" rx="12" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/><rect x="50" y="50" width="60" height="60" rx="6" fill="'+lt+'" opacity=".5"/></svg>';
  }
  else
    s='<svg viewBox="0 0 160 160"><rect x="30" y="30" width="100" height="100" rx="12" fill="'+col+'" stroke="'+dk2+'" stroke-width="2"/></svg>';
  return s;
}
function getCategorySVG(cat){return getProductSVG({category:cat,name:'',colorHex:['#BFCFBB']},'#BFCFBB');}

function formatPrice(n){return (n||0).toLocaleString('vi-VN')+'đ';}
function getDiscountedPrice(p){return p.discount>0?Math.round(p.price*(1-p.discount/100)):p.price;}

if (typeof products === 'undefined' && typeof TIMELESS_DATA !== 'undefined') {
  window.products = TIMELESS_DATA.products;
}
