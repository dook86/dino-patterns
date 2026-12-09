import './style.css';
{
const SP=['trex','triceratops','stegosaurus','spinosaurus','brachiosaurus','velociraptor','ankylosaurus','diplodocus','parasaurolophus','dilophosaurus','pteranodon','mosasaurus'];
const INFO={
trex:{n:'טי־רקס',tag:'טורף',f:'טורף ענק עם שיניים חדות וידיים קטנטנות.',s:['רקסי','שיני','בום']},
triceratops:{n:'טריצרטופס',tag:'אוכל צמחים',f:'היו לו שלוש קרניים וצווארון גדול, והוא אכל צמחים.',s:['שלושי','קרניים','טריקי']},
stegosaurus:{n:'סטגוזאורוס',tag:'אוכל צמחים',f:'היו לו לוחות על הגב וקוצים בקצה הזנב.',s:['סטגי','קוצי','לוחי']},
spinosaurus:{n:'ספינוזאורוס',tag:'אוכל דגים',f:'היה לו מפרש על הגב, והוא אהב לאכול דגים.',s:['מפרשון','דגי','ספינו']},
brachiosaurus:{n:'ברכיוזאורוס',tag:'אוכל צמחים',f:'היה לו צוואר ארוך מאוד, והוא אכל עלים מצמרות העצים.',s:['צווארון','ארוכי','ברכי']},
velociraptor:{n:'ולוצירפטור',tag:'טורף',f:'דינוזאור קטן ומהיר עם נוצות וטופר גדול ברגל.',s:['ראפי','מהירון','טופרי']},
ankylosaurus:{n:'אנקילוזאורוס',tag:'אוכל צמחים',f:'היה מכוסה שריון כמו צב, ובקצה הזנב היה לו גוש קשה כמו פטיש.',s:['שריונית','פטישון','אנקי']},
diplodocus:{n:'דיפלודוקוס',tag:'אוכל צמחים',f:'אחד הדינוזאורים הארוכים ביותר, עם זנב ארוך כמו שוט.',s:['דיפי','ארכון','שוטי']},
parasaurolophus:{n:'פאראסאורולופוס',tag:'אוכל צמחים',f:'הייתה לו ציצה ארוכה על הראש, ואולי השמיע דרכה קולות.',s:['פארי','ציצי','חצוצרה']},
dilophosaurus:{n:'דילופוזאורוס',tag:'טורף',f:'היו לו שתי ציצות על הראש, והוא היה טורף.',s:['דילו','ציצון','אדמון']},
pteranodon:{n:'פטרנודון',tag:'זוחל מעופף',f:'זוחל מעופף, לא דינוזאור! הוא דאה מעל הים ואכל דגים.',s:['כנפי','מעופף','טרי']},
mosasaurus:{n:'מוזאזאורוס',tag:'זוחל ימי',f:'זוחל ענק שחי בים, לא דינוזאור! היו לו סנפירים ושיניים חדות.',s:['גלי','ימי','מוזי']}
};
const ART={
trex:'<path d="M50 60 Q24 60 4 78 Q30 74 52 72 Z" fill="#57B84A"/><rect x="48" y="68" width="11" height="22" rx="5" fill="#449C39"/><ellipse cx="58" cy="60" rx="22" ry="17" fill="#57B84A"/><ellipse cx="60" cy="66" rx="13" ry="9" fill="#BFE6A0"/><rect x="62" y="68" width="11" height="22" rx="5" fill="#57B84A"/><ellipse cx="72" cy="48" rx="9" ry="10" fill="#57B84A"/><path d="M66 30 Q68 12 90 13 Q112 14 112 28 Q112 40 98 41 L76 44 Q66 44 66 30 Z" fill="#57B84A"/><path d="M84 36 Q96 37 110 33" stroke="#2F6B2A" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M88 36.5 l2 3.5 l2 -3.5 Z M95 36.6 l2 3.5 l2 -3.5 Z M102 35.4 l2 3.5 l2 -3.5 Z" fill="#fff"/><circle cx="82" cy="24" r="5" fill="#fff"/><circle cx="83" cy="24" r="2.6" fill="#1E2B3A"/><circle cx="106" cy="22" r="1.6" fill="#2F6B2A"/><path d="M74 56 Q82 57 82 62" stroke="#449C39" stroke-width="4" fill="none" stroke-linecap="round"/>',
triceratops:'<path d="M30 62 Q12 62 4 74 Q20 72 34 70 Z" fill="#E8833A"/><rect x="30" y="68" width="10" height="20" rx="5" fill="#C96A26"/><rect x="58" y="68" width="10" height="20" rx="5" fill="#C96A26"/><ellipse cx="50" cy="60" rx="28" ry="18" fill="#E8833A"/><rect x="38" y="70" width="10" height="20" rx="5" fill="#E8833A"/><rect x="66" y="70" width="10" height="20" rx="5" fill="#E8833A"/><circle cx="80" cy="44" r="20" fill="#F7B267"/><circle cx="71" cy="33" r="3" fill="#E8833A"/><circle cx="80" cy="27" r="3" fill="#E8833A"/><circle cx="90" cy="31" r="3" fill="#E8833A"/><path d="M76 48 Q90 38 104 48 Q114 56 108 62 Q98 68 86 64 Q74 60 76 48 Z" fill="#E8833A"/><path d="M86 46 L94 22 L94 46 Z" fill="#FFF1CC"/><path d="M95 47 L106 25 L102 50 Z" fill="#FFF1CC"/><path d="M104 52 L114 43 L110 56 Z" fill="#FFF1CC"/><circle cx="92" cy="53" r="4.5" fill="#fff"/><circle cx="93" cy="53" r="2.4" fill="#1E2B3A"/>',
stegosaurus:'<path d="M28 52 L33 38 L40 50 Z M38 48 L46 28 L54 46 Z M52 46 L60 30 L67 48 Z M64 50 L71 38 L76 54 Z" fill="#F07A2A"/><path d="M26 60 Q10 60 4 50 Q10 68 28 70 Z" fill="#4FA3D1"/><path d="M8 55 L2 44 L13 52 Z M13 58 L9 46 L18 56 Z" fill="#F07A2A"/><rect x="30" y="68" width="10" height="20" rx="5" fill="#3B86B0"/><rect x="60" y="68" width="10" height="20" rx="5" fill="#3B86B0"/><ellipse cx="50" cy="62" rx="28" ry="17" fill="#4FA3D1"/><rect x="40" y="70" width="10" height="20" rx="5" fill="#4FA3D1"/><rect x="70" y="70" width="10" height="20" rx="5" fill="#4FA3D1"/><ellipse cx="92" cy="68" rx="13" ry="8" fill="#4FA3D1"/><circle cx="96" cy="65" r="3.5" fill="#fff"/><circle cx="96.8" cy="65" r="1.9" fill="#1E2B3A"/><path d="M98 71 Q102 72 104 69" stroke="#1E2B3A" stroke-width="2" fill="none" stroke-linecap="round"/>',
spinosaurus:'<path d="M34 54 Q36 22 54 18 Q72 16 78 50 Z" fill="#E8574F"/><path d="M44 50 L46 26 M54 50 L56 21 M64 50 L66 24" stroke="#C23F38" stroke-width="2.5" stroke-linecap="round"/><path d="M36 58 Q16 62 4 74 Q24 72 40 68 Z" fill="#8E6CC9"/><rect x="48" y="66" width="11" height="22" rx="5" fill="#7556AD"/><ellipse cx="56" cy="58" rx="24" ry="15" fill="#8E6CC9"/><rect x="62" y="66" width="11" height="22" rx="5" fill="#8E6CC9"/><path d="M72 42 Q80 36 92 40 L114 44 Q116 51 108 52 L86 54 Q72 54 72 42 Z" fill="#8E6CC9"/><path d="M88 50 L110 48" stroke="#4E3A7A" stroke-width="2" stroke-linecap="round"/><circle cx="84" cy="43" r="4.5" fill="#fff"/><circle cx="85" cy="43" r="2.4" fill="#1E2B3A"/><path d="M74 58 Q80 60 80 64" stroke="#7556AD" stroke-width="4" fill="none" stroke-linecap="round"/>',
brachiosaurus:'<path d="M22 66 Q8 66 4 80 Q16 76 26 74 Z" fill="#E9B949"/><rect x="26" y="70" width="11" height="24" rx="5" fill="#C9992E"/><rect x="54" y="70" width="11" height="24" rx="5" fill="#C9992E"/><path d="M58 60 Q72 34 82 12 L94 14 Q84 40 70 68 Z" fill="#E9B949"/><ellipse cx="46" cy="66" rx="26" ry="16" fill="#E9B949"/><circle cx="38" cy="60" r="4" fill="#D9A23A"/><circle cx="50" cy="56" r="3" fill="#D9A23A"/><circle cx="54" cy="66" r="3.5" fill="#D9A23A"/><rect x="34" y="72" width="11" height="22" rx="5" fill="#E9B949"/><rect x="62" y="72" width="11" height="22" rx="5" fill="#E9B949"/><ellipse cx="92" cy="12" rx="13" ry="8" fill="#E9B949"/><circle cx="94" cy="9" r="3.5" fill="#fff"/><circle cx="94.8" cy="9" r="1.9" fill="#1E2B3A"/><path d="M97 15 Q101 16 103 13" stroke="#1E2B3A" stroke-width="2" fill="none" stroke-linecap="round"/>',
velociraptor:'<path d="M54 52 Q30 46 4 40 Q26 56 52 62 Z" fill="#B97A4E"/><rect x="50" y="60" width="8" height="26" rx="4" fill="#9A6038"/><ellipse cx="60" cy="56" rx="16" ry="11" fill="#B97A4E"/><rect x="62" y="60" width="8" height="26" rx="4" fill="#B97A4E"/><path d="M70 86 L78 84 L70 82 Z" fill="#FFF1CC"/><path d="M70 52 Q76 40 82 36 L88 40 Q80 50 74 60 Z" fill="#B97A4E"/><path d="M82 30 L76 22 L87 28 Z M86 29 L82 20 L91 28 Z" fill="#F0A93B"/><path d="M80 32 Q86 26 98 30 L112 36 Q110 42 98 42 L84 42 Q78 40 80 32 Z" fill="#B97A4E"/><path d="M94 40 L110 38" stroke="#6B4227" stroke-width="2" stroke-linecap="round"/><circle cx="89" cy="34" r="3.8" fill="#fff"/><circle cx="89.8" cy="34" r="2" fill="#1E2B3A"/><path d="M52 52 L56 60 M58 50 L62 59 M64 49 L67 57" stroke="#9A6038" stroke-width="2.5" stroke-linecap="round"/><path d="M70 56 Q78 60 80 66" stroke="#9A6038" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
ankylosaurus:'<path d="M28 60 Q16 60 12 62 L12 68 Q20 68 30 68 Z" fill="#8A9A5B"/><ellipse cx="10" cy="65" rx="9" ry="8" fill="#6E7D44"/><rect x="30" y="66" width="10" height="16" rx="5" fill="#6E7D44"/><rect x="66" y="66" width="10" height="16" rx="5" fill="#6E7D44"/><path d="M24 72 Q26 40 56 40 Q86 40 88 72 Z" fill="#8A9A5B"/><circle cx="42" cy="50" r="4" fill="#6E7D44"/><circle cx="56" cy="46" r="4" fill="#6E7D44"/><circle cx="70" cy="50" r="4" fill="#6E7D44"/><circle cx="48" cy="60" r="3.5" fill="#6E7D44"/><circle cx="64" cy="60" r="3.5" fill="#6E7D44"/><path d="M28 72 L24 78 L34 72 Z M50 72 L48 79 L56 72 Z M76 72 L78 79 L82 72 Z" fill="#6E7D44"/><rect x="40" y="70" width="10" height="16" rx="5" fill="#8A9A5B"/><rect x="74" y="70" width="10" height="16" rx="5" fill="#8A9A5B"/><ellipse cx="96" cy="66" rx="13" ry="9" fill="#8A9A5B"/><circle cx="100" cy="63" r="3.5" fill="#fff"/><circle cx="100.8" cy="63" r="1.9" fill="#1E2B3A"/><path d="M102 70 Q106 71 108 68" stroke="#1E2B3A" stroke-width="2" fill="none" stroke-linecap="round"/>',
diplodocus:'<path d="M28 60 Q12 58 2 46 Q6 66 30 70 Z" fill="#6BB5A8"/><rect x="28" y="68" width="10" height="22" rx="5" fill="#4F988B"/><rect x="50" y="68" width="10" height="22" rx="5" fill="#4F988B"/><path d="M56 56 Q80 40 100 32 L104 40 Q84 50 64 68 Z" fill="#6BB5A8"/><ellipse cx="44" cy="62" rx="22" ry="14" fill="#6BB5A8"/><rect x="36" y="70" width="10" height="22" rx="5" fill="#6BB5A8"/><rect x="58" y="70" width="10" height="22" rx="5" fill="#6BB5A8"/><ellipse cx="106" cy="35" rx="11" ry="7" fill="#6BB5A8"/><circle cx="108" cy="33" r="3.2" fill="#fff"/><circle cx="108.7" cy="33" r="1.7" fill="#1E2B3A"/><path d="M34 54 L38 50 L42 54 M46 52 L50 48 L54 52" stroke="#4F988B" stroke-width="2" fill="none"/>',
parasaurolophus:'<path d="M34 58 Q16 60 4 70 Q22 70 38 68 Z" fill="#F2A0C0"/><rect x="44" y="64" width="11" height="24" rx="5" fill="#D97BA0"/><path d="M84 32 Q72 22 56 16 L58 11 Q76 16 90 30 Z" fill="#8E6CC9"/><ellipse cx="54" cy="58" rx="22" ry="15" fill="#F2A0C0"/><rect x="58" y="66" width="10" height="22" rx="5" fill="#F2A0C0"/><path d="M68 52 Q76 42 82 36 L88 42 Q80 52 74 62 Z" fill="#F2A0C0"/><path d="M80 34 Q88 28 98 32 L110 38 Q110 45 100 45 L86 44 Q78 42 80 34 Z" fill="#F2A0C0"/><path d="M100 38 L110 38 Q110 45 100 45 Z" fill="#FBD5E4"/><circle cx="90" cy="36" r="3.8" fill="#fff"/><circle cx="90.8" cy="36" r="2" fill="#1E2B3A"/><path d="M72 58 Q78 62 78 68" stroke="#D97BA0" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
dilophosaurus:'<path d="M50 58 Q26 56 4 66 Q28 70 52 68 Z" fill="#D45A5A"/><rect x="50" y="64" width="10" height="24" rx="5" fill="#B24444"/><ellipse cx="58" cy="58" rx="20" ry="14" fill="#D45A5A"/><rect x="63" y="66" width="10" height="22" rx="5" fill="#D45A5A"/><path d="M84 31 Q88 14 98 29 Z M90 31 Q96 16 104 32 Z" fill="#FFC93C"/><path d="M68 52 Q76 42 82 36 L88 42 Q80 52 74 62 Z" fill="#D45A5A"/><path d="M80 34 Q86 28 98 31 L112 36 Q110 43 98 43 L86 44 Q78 42 80 34 Z" fill="#D45A5A"/><path d="M94 41 L110 39" stroke="#8A2E2E" stroke-width="2" stroke-linecap="round"/><circle cx="89" cy="36" r="3.8" fill="#fff"/><circle cx="89.8" cy="36" r="2" fill="#1E2B3A"/><path d="M70 58 Q78 60 80 66" stroke="#B24444" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
pteranodon:'<path d="M56 52 Q34 16 6 12 Q28 36 50 60 Z" fill="#B7C0DB"/><ellipse cx="60" cy="56" rx="13" ry="8" fill="#9AA6C9"/><path d="M74 44 Q66 32 52 28 Q68 28 82 42 Z" fill="#F07A2A"/><path d="M70 48 Q76 42 86 44 L114 50 L86 55 Q72 57 70 48 Z" fill="#9AA6C9"/><circle cx="79" cy="47" r="3.6" fill="#fff"/><circle cx="79.8" cy="47" r="1.9" fill="#1E2B3A"/><path d="M58 63 L56 70 M64 63 L64 70" stroke="#7D89AE" stroke-width="3" stroke-linecap="round"/><path d="M62 56 Q48 80 22 90 Q50 88 68 62 Z" fill="#7D89AE"/>',
mosasaurus:'<path d="M14 54 L2 38 L8 56 L2 72 Z" fill="#2C6385"/><path d="M36 62 Q32 72 24 78 Q38 74 44 64 Z" fill="#2C6385"/><path d="M8 56 Q28 44 60 45 Q82 45 92 50 L92 62 Q70 68 40 65 Q22 63 8 58 Z" fill="#3D7EA6"/><path d="M30 61 Q56 67 88 61 L88 63 Q60 70 30 63 Z" fill="#BFE3F5"/><path d="M84 46 Q100 40 116 52 Q104 58 88 62 Z" fill="#3D7EA6"/><path d="M94 55 L113 52" stroke="#1E2B3A" stroke-width="2" stroke-linecap="round"/><path d="M98 54.3 l1.6 3 l1.6 -3 Z M104 53.4 l1.6 3 l1.6 -3 Z" fill="#fff"/><circle cx="94" cy="48" r="3.8" fill="#fff"/><circle cx="94.8" cy="48" r="2" fill="#1E2B3A"/><path d="M66 60 Q64 74 56 80 Q70 74 74 62 Z" fill="#2C6385"/><path d="M14 76 Q24 72 34 76 T54 76 T74 76 T94 76" stroke="#9FD2F0" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
};
const LN={1:'חזרה פשוטה (AB)',2:'תבניות ארוכות',3:'מה חסר באמצע',4:'צורה וגם צבע',5:'גדל וגדל',6:'סדרות מספרים',7:'סיבובים וטעויות'};
const COL={red:'#E8574F',blue:'#3FA7D6',yellow:'#FFC93C',green:'#57B84A',purple:'#8E6CC9'};
const SH={
circle:c=>`<circle cx="50" cy="50" r="36" fill="${c}"/>`,
square:c=>`<rect x="16" y="16" width="68" height="68" rx="12" fill="${c}"/>`,
triangle:c=>`<path d="M50 14 L86 82 L14 82 Z" fill="${c}" stroke="${c}" stroke-width="8" stroke-linejoin="round"/>`,
star:c=>`<path d="M50 8l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z" fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`,
heart:c=>`<path d="M50 86 C20 64 8 48 12 32 C16 16 38 12 50 28 C62 12 84 16 88 32 C92 48 80 64 50 86 Z" fill="${c}"/>`
};
const IC={
home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
spk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 8h6"/></svg>',
lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
const STAR=(cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7-6.3-3.6-6.3 3.6 1.5-7L2 9.3l7-.8z" fill="#FFC93C" stroke="#E0A100" stroke-width="1.2"/></svg>`;
const CRK=['<path d="M30 46 L40 54 L48 44 L56 54 L66 46" stroke="#B8862E" stroke-width="3.5" fill="none" stroke-linejoin="round"/>','<path d="M34 64 L42 70 L50 62 L58 70" stroke="#B8862E" stroke-width="3" fill="none" stroke-linejoin="round"/>','<path d="M50 20 L54 30 L60 26 L62 36" stroke="#B8862E" stroke-width="3" fill="none" stroke-linejoin="round"/>'];
const egg=(cr=0)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="54" rx="30" ry="38" fill="#FFF1CC" stroke="#E0B95C" stroke-width="4"/><circle cx="40" cy="40" r="6" fill="#8FD16F"/><circle cx="62" cy="64" r="8" fill="#8FD16F"/><circle cx="38" cy="72" r="4" fill="#8FD16F"/>${CRK.slice(0,cr).join('')}</svg>`;
const foot=a=>`<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(${a} 50 50)" fill="#8A5A3B"><ellipse cx="50" cy="62" rx="16" ry="20"/><ellipse cx="31" cy="34" rx="7" ry="15" transform="rotate(-25 31 34)"/><ellipse cx="50" cy="24" rx="7" ry="16"/><ellipse cx="69" cy="34" rx="7" ry="15" transform="rotate(25 69 34)"/></g></svg>`;
const eggNum=n=>{const L=String(n).length;return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="54" rx="34" ry="42" fill="#FFF1CC" stroke="#E0B95C" stroke-width="4"/><text x="50" y="${L>2?66:69}" text-anchor="middle" font-size="${L>2?30:40}" font-family="Varela Round,system-ui,sans-serif" fill="#1E2B3A">${n}</text></svg>`};
const dino=(s,cls='')=>`<svg class="dn ${cls}" viewBox="0 0 120 100" aria-hidden="true"><g transform="translate(120 0) scale(-1 1)">${ART[s]}</g></svg>`;
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const key=t=>JSON.stringify(t);
const today=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const nameOf=s=>S.nick[s]||INFO[s].n;

/* ---------- saved progress ---------- */
const LS='dino-patterns-v1';
const fresh=()=>({v:1,t:0,level:1,streak:0,miss:0,egg:0,unlocked:['trex','triceratops'],nick:{},voice:true,sound:true,stats:{},days:{},rounds:0,newOne:null});
let S=fresh();
try{const raw=localStorage.getItem(LS);if(raw)S=Object.assign(fresh(),JSON.parse(raw))}catch(e){}
function save(){
  S.t=Date.now();
  try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}
}

/* ---------- voice and sound ---------- */
let heVoice=null,ac=null;
function loadVoices(){try{heVoice=speechSynthesis.getVoices().find(v=>/^(he|iw)/i.test(v.lang))||null}catch(e){heVoice=null}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=()=>{loadVoices();if(document.activeElement?.id!=='nick')render()}}
function say(t){if(!S.voice||!heVoice)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=heVoice;u.lang=heVoice.lang;u.rate=.92;u.pitch=1.1;speechSynthesis.speak(u)}catch(e){}}
function sfx(kind){
  if(!S.sound)return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    const notes={yes:[660,880],no:[247],tap:[392],hatch:[523,659,784,1047],up:[523,784,1047]}[kind]||[440];
    notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.12;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.3)});
  }catch(e){}
}

/* ---------- puzzles ---------- */
const TPL={AB:[0,1],ABB:[0,1,1],AAB:[0,0,1],ABC:[0,1,2],AABB:[0,0,1,1]};
const dinoPool=()=>[...new Set([...S.unlocked,'trex','triceratops','stegosaurus','spinosaurus'])];
function items(kind,count){
  if(kind==='dino')return shuffle(dinoPool()).slice(0,count).map(s=>({t:'dino',s}));
  const shs=shuffle(Object.keys(SH)),cs=shuffle(Object.keys(COL));
  if(kind==='color')return Array.from({length:count},(_,i)=>({t:'shape',sh:shs[0],c:cs[i]}));
  if(kind==='form')return Array.from({length:count},(_,i)=>({t:'shape',sh:shs[i],c:cs[0]}));
  return Array.from({length:count},(_,i)=>({t:'shape',sh:shs[i],c:cs[i]}));
}
const kindPick=()=>{const r=Math.random();return r<.45?'dino':r<.7?'shape':r<.85?'color':'form'};
function three(ans,cands){const out=[ans];for(const c of shuffle(cands)){if(out.length>=3)break;if(!out.some(o=>key(o)===key(c)))out.push(c)}return shuffle(out)}
/* every generator varies length, starting point and where the gap is, so the answer is not always "the first one again" */
const lenFor=u=>u.length===2?pick([5,6,6,7]):u.length===3?ri(6,8):8;
function pattern(names,mode){
  const name=pick(names),u=TPL[name],kinds=Math.max(...u)+1,kind=kindPick();
  const it=items(kind,kinds+1);
  const total=lenFor(u),off=ri(0,u.length-1);
  const seq=Array.from({length:total},(_,i)=>it[u[(i+off)%u.length]]);
  const gap=mode==='mid'?ri(u.length,total-2):total-1;
  return {type:'pat',sub:'pat-'+name+'-'+kind,seq,gap,ans:seq[gap],choices:three(seq[gap],it),unit:u.length,items:it,q:gap===total-1?'מי בא אחר כך?':'מה חסר?',hintText:'החלק המסומן חוזר שוב ושוב'};
}
function twoAttr(){
  const shs=shuffle(Object.keys(SH)).slice(0,2),cs=shuffle(Object.keys(COL)).slice(0,2);
  const A={t:'shape',sh:shs[0],c:cs[0]},B={t:'shape',sh:shs[1],c:cs[1]};
  const u=pick([[0,1],[0,1,1],[0,0,1]]),it=[A,B],total=lenFor(u),off=ri(0,u.length-1);
  const seq=Array.from({length:total},(_,i)=>it[u[(i+off)%u.length]]);
  const gap=Math.random()<.7?total-1:ri(u.length,total-2),ans=seq[gap],o=ans===A?B:A;
  return {type:'pat',sub:'two',seq,gap,ans,choices:shuffle([ans,{t:'shape',sh:ans.sh,c:o.c},{t:'shape',sh:o.sh,c:ans.c}]),unit:u.length,q:gap===total-1?'מי בא אחר כך?':'מה חסר?',hintText:'שים לב גם לצורה וגם לצבע'};
}
function growing(){
  if(Math.random()<.7){
    const i=pick(['egg','foot']),up=Math.random()<.7,len=ri(4,5);
    const st=up?ri(1,3):ri(len,len+2);
    const seq=Array.from({length:len},(_,k)=>({t:'grp',n:up?st+k:st-k,i}));
    const gap=Math.random()<.7?len-1:ri(1,len-2),ans=seq[gap];
    const opts=[ans.n];for(const d of [1,-1,2,-2]){const v=ans.n+d;if(opts.length<3&&v>=1)opts.push(v)}
    return {type:'grow',sub:'grp-'+(up?'up':'down'),seq,gap,ans,choices:shuffle(opts.map(n=>({t:'grp',n,i}))),q:gap===len-1?'כמה יהיו אחר כך?':'כמה חסרים?',hintText:up?'כל פעם יש אחד יותר':'כל פעם יש אחד פחות',counts:true};
  }
  const s=pick(dinoPool()),up=Math.random()<.6;let zs=[.4,.55,.7,.85,1];if(!up)zs=zs.reverse();
  const seq=zs.map(z=>({t:'size',s,z})),gap=Math.random()<.6?4:ri(1,3),ans=seq[gap];
  const others=seq.filter((_,k)=>k!==gap&&Math.abs(k-gap)!==1);
  return {type:'grow',sub:'size',seq,gap,ans,choices:three(ans,others),q:gap===4?'מי בא אחר כך?':'מה חסר?',hintText:up?'הדינוזאור גדל כל פעם':'הדינוזאור קטן כל פעם'};
}
function numbers(hard){
  const step=pick(hard?[3,4,5,10,-2,-5]:[1,2,2,5,10,-1]),len=ri(4,6);
  let start;
  if(step===-5)start=5*ri(len,len+4);
  else if(step<0)start=ri(-step*(len-1)+1,-step*(len-1)+10);
  else if(step===5||step===10)start=step*ri(0,4);
  else start=ri(1,10);
  const seq=Array.from({length:len},(_,k)=>({t:'num',n:start+k*step}));
  const gap=Math.random()<.6?len-1:ri(1,len-2),ans=seq[gap],opts=new Set([ans.n]);
  for(const d of [step,-step,1,-1,2,-2]){if(opts.size>=3)break;const v=ans.n+d;if(v>=0)opts.add(v)}
  return {type:'num',sub:'num'+step,seq,gap,ans,choices:shuffle([...opts].map(n=>({t:'num',n}))),q:gap===len-1?'איזה מספר בא אחר כך?':'איזה מספר חסר?',hintText:step>0?'כל פעם מוסיפים '+step:'כל פעם מורידים '+(-step)};
}
const norm=a=>((a%360)+360)%360;
function rotation(){
  const step=pick([45,-45,45,-45,90,-90,135]),a0=45*ri(0,7),len=ri(4,6);
  const seq=Array.from({length:len},(_,k)=>({t:'rot',a:norm(a0+k*step)}));
  const gap=Math.random()<.7?len-1:ri(1,len-2),ans=seq[gap];
  const near=[ans.a+step,ans.a-step,ans.a+180,ans.a+45,ans.a-45].map(norm).filter(a=>a!==ans.a);
  const two=[...new Set(near)].slice(0,4);
  const pickTwo=[two[0],...shuffle(two.slice(1)).slice(0,1)];
  return {type:'pat',sub:'rot'+Math.abs(step),seq,gap,ans,choices:shuffle([ans,...pickTwo.map(a=>({t:'rot',a}))]),unit:2,q:gap===len-1?'לאן תפנה העקבה?':'איזו עקבה חסרה?',hintText:'העקבה מסתובבת כל פעם באותה מידה'};
}
function mistake(){
  const p=pattern(['AB','ABB','AAB','ABC'],'end'),seq=p.seq.slice(),bad=ri(p.unit,seq.length-1),fix=seq[bad];
  seq[bad]=p.items.find(x=>key(x)!==key(fix));
  return {type:'mis',sub:'mis',seq,bad,fix,unit:p.unit,q:'מצא את הטעות!',hintText:'החלק המסומן חוזר שוב ושוב'};
}
let lastSub='';
function gen1(l){
  const r=Math.random();
  if(l===1)return pattern(['AB'],'end');
  if(l===2)return pattern(['ABB','AAB','ABC','AABB'],'end');
  if(l===3)return pattern(['AB','ABB','AAB','ABC','AABB'],'mid');
  if(l===4)return r<.65?twoAttr():pattern(['ABB','AAB','ABC'],r<.85?'mid':'end');
  if(l===5)return r<.65?growing():r<.85?twoAttr():pattern(['AABB','ABC'],'mid');
  if(l===6)return r<.65?numbers(false):r<.85?growing():twoAttr();
  return r<.35?rotation():r<.65?mistake():r<.9?numbers(true):numbers(false);
}
function gen(l){
  let p=gen1(l);
  for(let k=0;k<4&&p.sub===lastSub;k++)p=gen1(l);
  lastSub=p.sub;return p;
}
function tok(t){
  if(t.t==='dino')return dino(t.s);
  if(t.t==='shape')return `<svg viewBox="0 0 100 100" aria-hidden="true">${SH[t.sh](COL[t.c])}</svg>`;
  if(t.t==='num')return eggNum(t.n);
  if(t.t==='rot')return foot(t.a);
  if(t.t==='size')return `<div class="sz" style="width:${Math.round(t.z*100)}%">${dino(t.s)}</div>`;
  const m=t.i==='egg'?egg(0):foot(0);
  return `<div class="grp g${Math.min(3,Math.ceil(Math.sqrt(t.n)))}">${Array.from({length:t.n},()=>m).join('')}</div>`;
}
const label=t=>t.t==='dino'?INFO[t.s].n:t.t==='num'?String(t.n):t.t==='grp'?String(t.n):'אפשרות';

/* ---------- game flow ---------- */
let screen='home',R={id:0,n:0,res:[]},H=null,D={sel:'trex',open:false},G=null,P={confirm:false};
function startRound(){R={id:R.id+1,n:0,res:[]};screen='play';newPuzzle()}
function newPuzzle(){Object.assign(R,{p:gen(S.level),tries:0,wrong:[],hint:false,done:false,msg:'',id:R.id+1});render();say(R.p.q)}
function miss(){R.tries++;if(R.tries>=2)R.hint=true;sfx('no');say(R.hint?R.p.hintText:'כמעט! נסה שוב');render()}
function choose(i){
  if(R.done)return;const c=R.p.choices[i];
  if(key(c)===key(R.p.ans))return win();
  R.wrong.push(i);miss();
}
function tapSeq(i){if(R.done||R.p.type!=='mis')return;if(i===R.p.bad)return win();R.wrong.push(i);miss()}
function win(){
  const first=R.tries===0,l=S.level;
  R.done=true;R.res.push(first);R.n++;
  const st=S.stats[l]||(S.stats[l]={n:0,f:0});st.n++;if(first)st.f++;
  const d=S.days[today()]||(S.days[today()]={n:0,f:0});d.n++;if(first)d.f++;
  if(first){S.miss=0;S.streak++;if(S.streak>=3&&S.level<7){S.level++;S.streak=0;R.msg='עלית לשלב '+S.level+'!'}}
  else{S.streak=0;S.miss++;if(S.miss>=2&&S.level>1){S.level--;S.miss=0}}
  if(S.unlocked.length<SP.length)S.egg=Math.min(10,S.egg+1);
  save();sfx(R.msg?'up':'yes');say(R.msg||'כל הכבוד!');render();
  const id=R.id;setTimeout(()=>{if(screen==='play'&&R.id===id)next()},1700);
}
function next(){
  if(S.egg>=10&&S.unlocked.length<SP.length){H={s:SP.find(s=>!S.unlocked.includes(s)),taps:0,out:false};screen='hatch';render();say('הביצה מוכנה! הקש עליה');return}
  afterHatch();
}
function afterHatch(){if(R.n>=10){S.rounds++;save();screen='end';render();say('סיימת סיבוב!')}else{screen='play';newPuzzle()}}
function crack(){
  if(!H||H.out)return;H.taps++;sfx('tap');
  if(H.taps>=3){H.out=true;S.unlocked.push(H.s);S.newOne=H.s;S.egg=0;save();sfx('hatch');say('בקע לך '+INFO[H.s].n+'!')}
  render();
}
function setNick(s,v){v=String(v).trim().slice(0,12);if(v)S.nick[s]=v;else delete S.nick[s];save()}

/* ---------- views ---------- */
const meter=()=>{
  const all=S.unlocked.length>=SP.length;
  return `<div class="ground gut">${egg(1)}<div class="meter"><span>${all?'אספת את כל הדינוזאורים!':'עוד '+(10-S.egg)+' תשובות והביצה תבקע!'}</span><div class="track"><i style="width:${all?100:S.egg*10}%"></i></div></div></div>`;
};
const spkBtn=(t,lbl='שמע שוב')=>heVoice&&S.voice?`<button class="spk" data-a="say" data-v="${esc(t)}" aria-label="${lbl}">${IC.spk}</button>`:'';
const scene=s=>`<svg viewBox="0 0 800 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="800" height="460" fill="#DDF1FF"/><circle cx="680" cy="80" r="44" fill="#FFD66B"/><g fill="#fff"><ellipse cx="160" cy="84" rx="54" ry="20"/><ellipse cx="198" cy="72" rx="36" ry="22"/><ellipse cx="520" cy="124" rx="44" ry="16"/><ellipse cx="550" cy="114" rx="28" ry="18"/></g><path d="M60 320 L150 168 Q160 158 170 168 L250 320 Z" fill="#B5A38F"/><path d="M138 190 L150 168 Q160 158 170 168 L182 190 Q160 200 138 190 Z" fill="#F07A2A"/><g fill="#E8E4DE"><circle cx="172" cy="132" r="14"/><circle cx="190" cy="110" r="11"/><circle cx="208" cy="92" r="8"/></g><path d="M0 320 Q140 250 300 300 T600 285 T800 300 V460 H0 Z" fill="#CBE9B4"/><path d="M0 390 Q200 330 420 368 T800 360 V460 H0 Z" fill="#9DD07A"/><g fill="#5FAE4F"><path d="M40 404 Q30 340 60 300 Q56 350 70 402 Z"/><path d="M62 406 Q82 352 122 332 Q98 372 88 408 Z"/><path d="M742 398 Q754 332 722 298 Q736 352 726 400 Z"/><path d="M716 402 Q690 352 650 336 Q680 374 690 406 Z"/></g><g class="bob"><svg x="250" y="140" width="300" height="250" viewBox="0 0 120 100"><g transform="translate(120 0) scale(-1 1)">${ART[s]}</g></svg></g></svg>`;
const V={};
V.home=()=>{
  const s=S.unlocked[S.unlocked.length-1];
  return `<div class="scr home"><div class="bar gut"><span class="pill"><b>${S.level}</b>שלב ${S.level}</span><button class="sq" data-a="parent" aria-label="אזור הורים">${IC.lock}</button></div>
<h1 class="gut">דינו־דפוסים</h1><div class="chips"><span class="chip">${S.unlocked.length} מתוך 12 בדינו־דקס</span><span class="chip">שלב: ${LN[S.level]}</span></div>
<div class="scene">${scene(s)}</div>
<div class="acts gut"><button class="big" data-a="play">שחק</button><button class="soft" data-a="dex">${IC.book}הדינו־דקס שלי</button></div>${meter()}</div>`;
};
V.play=()=>{
  const p=R.p,mis=p.type==='mis';
  const dots=Array.from({length:10},(_,i)=>`<i class="${i<R.res.length?(R.res[i]?'f':'s'):i===R.res.length&&!R.done?'c':''}"></i>`).join('');
  const seq=p.seq.map((t,i)=>{
    let cls='tk',body=tok(t);
    if(R.hint&&(p.type==='pat'||mis)&&i<p.unit)cls+=' hl';
    if(!mis&&i===p.gap){if(R.done){cls+=' ok pop';body=tok(p.ans)}else{cls+=' gap';body='?'}}
    if(mis&&R.done&&i===p.bad){cls+=' ok pop';body=tok(p.fix)}
    if(mis&&R.wrong.includes(i))cls+=' no';
    const cnt=R.hint&&p.counts&&i!==p.gap?`<span style="position:absolute;bottom:-1.4em;font-size:16px;color:var(--rust)">${t.n}</span>`:'';
    return mis?`<button class="${cls}" data-a="tap" data-v="${i}" aria-label="${esc(label(t))}">${body}</button>`:`<div class="${cls}">${body}${cnt}</div>`;
  }).join('');
  const ch=mis?'':`<div class="choices">${p.choices.map((c,i)=>`<button class="ch${R.wrong.includes(i)?' no':''}${R.done&&key(c)===key(p.ans)?' yes':''}" data-a="pick" data-v="${i}" aria-label="${esc(label(c))}">${tok(c)}</button>`).join('')}</div>`;
  const cheer=R.done?`<div class="cheer">${STAR()}${esc(R.msg||'כל הכבוד!')}</div>`:'';
  const hint=R.hint&&!R.done?esc(p.hintText):R.tries&&!R.done?'כמעט! נסה שוב':'';
  return `<div class="scr play"><div class="bar gut"><span class="pill"><b>${S.level}</b>שלב ${S.level}</span><div class="dots" role="img" aria-label="פאזל ${Math.min(R.res.length+1,10)} מתוך 10">${dots}</div><button class="sq" data-a="home" aria-label="בית">${IC.home}</button></div>
<div class="gut"><div class="ask">${spkBtn(p.q)}<h2>${esc(p.q)}</h2></div>
<div class="seqcard card">${cheer}<div class="seq" id="seq">${seq}</div></div>
<p class="hint">${hint}</p>${ch}</div>${meter()}</div>`;
};
V.end=()=>{
  const f=R.res.filter(Boolean).length,n=f>=9?3:f>=6?2:1;
  return `<div class="scr gut"><div class="mid"><div class="panel card"><div class="stars">${STAR(n>=1?'':'off')}${STAR('big '+(n>=2?'':'off'))}${STAR(n>=3?'':'off')}</div><h2>סיימת סיבוב!</h2><p>${f} מתוך 10 נכונים כבר בניסיון הראשון</p><div class="row"><button class="big" data-a="play">עוד סיבוב</button></div><div class="row"><button class="soft" data-a="dex">${IC.book}הדינו־דקס</button><button class="soft" data-a="home">${IC.home}בית</button></div></div></div></div>`;
};
V.hatch=()=>{
  const s=H.s,i=INFO[s];
  if(!H.out)return `<div class="scr gut"><div class="mid"><div class="panel card"><h2>הביצה מוכנה!</h2><p>הקש על הביצה כדי שתבקע</p><button class="eggbtn wob" data-a="crack" aria-label="הקש על הביצה">${egg(H.taps+1)}</button></div></div></div>`;
  return `<div class="scr gut"><div class="mid"><div class="panel card"><div class="hatched pop">${dino(s)}</div><h2>בקע לך ${esc(i.n)}!</h2><p>${esc(i.f)}</p>${nickBox(s)}<button class="big" data-a="cont">המשך</button></div></div></div>`;
};
const nickBox=s=>`<div class="nick"><label for="nick">תן לו כינוי:</label><input id="nick" class="tx" maxlength="12" autocomplete="off" placeholder="כינוי" value="${esc(S.nick[s]||'')}"></div><div class="row">${INFO[s].s.map(t=>`<button class="nchip" data-a="chip" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
V.dex=()=>{
  if(!S.unlocked.includes(D.sel))D.sel=S.unlocked[0];
  const cards=SP.map(s=>{
    if(!S.unlocked.includes(s))return `<div class="dc lk">${dino(s,'locked')}<span class="nm" style="color:#5C6A78">???</span><span class="sp"></span></div>`;
    return `<button class="dc${s===D.sel?' sel':''}" data-a="sel" data-v="${s}">${S.newOne===s?'<span class="new">חדש!</span>':''}${dino(s)}<span class="nm" id="cn-${s}">${esc(nameOf(s))}</span><span class="sp">${S.nick[s]?esc(INFO[s].n):''}</span></button>`;
  }).join('');
  const s=D.sel,i=INFO[s];
  return `<div class="scr dex"><div class="bar gut"><button class="sq" data-a="home" aria-label="חזרה">${IC.back}</button><h1>הדינו־דקס שלי</h1><span class="pill">${S.unlocked.length} / 12</span></div>
<div class="dexmain gut"><div class="grid">${cards}</div>
${D.open?'<div class="scrim" data-a="close"></div>':''}<aside class="detail card${D.open?' open':''}"><button class="sq x" data-a="close" aria-label="סגור">${IC.x}</button><div class="bigd">${dino(s)}</div><p class="dname" id="dname">${esc(nameOf(s))}</p><div class="kind"><span>סוג: ${esc(i.n)} · ${esc(i.tag)}</span>${spkBtn(i.n+'. '+i.f,'שמע עליו')}</div><p class="fact">${esc(i.f)}</p>${nickBox(s)}</aside></div></div>`;
};
V.gate=()=>`<div class="scr gut par"><div class="mid"><div class="panel card gate"><h2>אזור הורים</h2><p>כדי להיכנס, כמה זה ${G.a} × ${G.b}?</p><form id="gate" class="row"><input id="gateIn" class="tx" inputmode="numeric" autocomplete="off" aria-label="תשובה"><button class="btn" type="submit">כניסה</button></form>${G.err?'<p class="err">לא נכון, נסו שוב</p>':''}<button class="btn ghost" data-a="home">חזרה</button></div></div></div>`;
V.parent=()=>{
  const lv=[1,2,3,4,5,6,7].map(l=>{const s=S.stats[l]||{n:0,f:0};return {l,n:s.n,f:s.f,p:s.n?Math.round(100*s.f/s.n):null}});
  const weak=lv.filter(x=>x.n>=5).sort((a,b)=>a.p-b.p)[0];
  const days=[6,5,4,3,2,1,0].map(k=>{const d=new Date();d.setDate(d.getDate()-k);const r=S.days[today(d)]||{n:0,f:0};return {lab:['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1),n:r.n,f:r.f}});
  const wn=days.reduce((a,d)=>a+d.n,0),wf=days.reduce((a,d)=>a+d.f,0),mx=Math.max(10,...days.map(d=>d.n));
  const weakLine=weak&&weak.p<75?`הכי מאתגר כרגע: שלב ${weak.l}, ${LN[weak.l]} (${weak.p}% בניסיון ראשון).`:weak?'אין כרגע שלב שמתקשה בו במיוחד. כל השלבים מעל 75% בניסיון ראשון.':'עוד אין מספיק נתונים. אחרי כמה סיבובים יופיע כאן איפה הוא מתקשה.';
  return `<div class="scr par"><div class="bar gut"><button class="sq" data-a="home" aria-label="חזרה">${IC.back}</button><h1>אזור הורים</h1></div><div class="pwrap gut">
<div class="tiles"><div class="tile card"><div class="k">שלב נוכחי</div><div class="v"><button class="mini" data-a="lvl" data-v="-1" aria-label="הורד שלב">−</button>${S.level}<button class="mini" data-a="lvl" data-v="1" aria-label="העלה שלב">+</button></div></div><div class="tile card"><div class="k">בדינו־דקס</div><div class="v">${S.unlocked.length} / 12</div></div><div class="tile card"><div class="k">פאזלים ב־7 ימים</div><div class="v">${wn}</div></div><div class="tile card"><div class="k">נכון בניסיון ראשון (7 ימים)</div><div class="v">${wn?Math.round(100*wf/wn)+'%':'–'}</div></div></div>
<div class="sect card"><h3>איפה הוא מתקשה</h3><p>${esc(weakLine)}</p>${lv.map(x=>`<div class="lrow${weak&&weak.l===x.l&&weak.p<75?' weak':''}"><span>${x.l}. ${LN[x.l]}</span><div class="lbar"><i style="width:${x.p??0}%"></i></div><span>${x.p===null?'–':x.p+'%'}</span><span>${x.n} פאזלים</span></div>`).join('')}<p style="margin-top:10px;font-size:14px">עולה שלב אחרי 3 תשובות נכונות ברצף בניסיון הראשון, ויורד שלב אחרי 2 פאזלים ברצף שנפתרו רק בניסיון חוזר.</p></div>
<div class="sect card"><h3>שבעת הימים האחרונים</h3>${days.map(d=>`<div class="drow"><span>${d.lab}</span><div class="lbar"><i style="width:${Math.round(100*d.n/mx)}%"></i></div><span>${d.n}</span></div>`).join('')}</div>
<div class="sect card"><h3>הגדרות</h3><div class="tog"><span>קול שמקריא את השאלות<small>${heVoice?'נמצא קול בעברית במכשיר הזה':'לא נמצא קול בעברית במכשיר הזה, ולכן ההקראה לא תעבוד בו'}</small></span><button class="sw${S.voice?' on':''}" data-a="tog" data-v="voice" role="switch" aria-checked="${S.voice}" aria-label="קול"></button></div><div class="tog"><span>צלילים</span><button class="sw${S.sound?' on':''}" data-a="tog" data-v="sound" role="switch" aria-checked="${S.sound}" aria-label="צלילים"></button></div>
<div class="tog"><span>ההתקדמות נשמרת במכשיר הזה</span></div>
<div class="tog"><span>איפוס כל ההתקדמות והדינו־דקס</span>${P.confirm?'<span class="row"><button class="btn red" data-a="resetYes">כן, לאפס</button><button class="btn ghost" data-a="resetNo">ביטול</button></span>':'<button class="btn ghost" data-a="reset">איפוס</button>'}</div></div>
</div></div>`;
};

/* ---------- render and events ---------- */
const app=document.getElementById('app');
function fit(){
  const s=document.getElementById('seq');if(!s)return;
  const n=s.children.length,W=s.clientWidth,g=W<520?8:12;
  let per=n,t=Math.floor((W-g*(per-1))/per);
  if(t<72&&n>3){per=Math.ceil(n/2);t=Math.floor((W-g*(per-1))/per)}
  t=Math.max(40,Math.min(128,t));
  s.style.setProperty('--t',t+'px');s.style.setProperty('--g',g+'px');
}
function render(){app.innerHTML=V[screen]();fit()}
const ro=new ResizeObserver(()=>fit());ro.observe(app);
const target=()=>screen==='hatch'?H.s:D.sel;
const ACT={
  play:()=>startRound(),
  home:()=>{screen='home';try{speechSynthesis.cancel()}catch(e){}render()},
  dex:()=>{D.open=false;screen='dex';render()},
  parent:()=>{G={a:ri(6,9),b:ri(6,9),err:false};screen='gate';render();document.getElementById('gateIn')?.focus()},
  pick:v=>choose(+v),
  tap:v=>tapSeq(+v),
  say:v=>say(v),
  sel:v=>{D.sel=v;D.open=true;if(S.newOne===v){S.newOne=null;save()}render();say(nameOf(v))},
  close:()=>{D.open=false;render()},
  chip:v=>{setNick(target(),v);render()},
  crack:()=>crack(),
  cont:()=>{H=null;afterHatch()},
  lvl:v=>{S.level=Math.max(1,Math.min(7,S.level+(+v)));S.streak=0;S.miss=0;save();render()},
  tog:v=>{S[v]=!S[v];save();render()},
  reset:()=>{P.confirm=true;render()},
  resetNo:()=>{P.confirm=false;render()},
  resetYes:()=>{const keep={voice:S.voice,sound:S.sound};S=Object.assign(fresh(),keep);P.confirm=false;save();render()}
};
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const f=ACT[b.dataset.a];if(f)f(b.dataset.v)});
app.addEventListener('input',e=>{
  if(e.target.id!=='nick')return;const s=target();setNick(s,e.target.value);
  const dn=document.getElementById('dname');if(dn)dn.textContent=nameOf(s);
  const cn=document.getElementById('cn-'+s);if(cn)cn.textContent=nameOf(s);
});
app.addEventListener('submit',e=>{
  e.preventDefault();if(e.target.id!=='gate')return;
  const v=parseInt(document.getElementById('gateIn').value,10);
  if(v===G.a*G.b){screen='parent';P.confirm=false;render()}else{G.err=true;render();document.getElementById('gateIn')?.focus()}
});

render();
}
