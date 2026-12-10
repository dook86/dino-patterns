import './style.css';
{
const SP=['trex','triceratops','stegosaurus','spinosaurus','brachiosaurus','velociraptor','ankylosaurus','diplodocus','parasaurolophus','dilophosaurus','pteranodon','mosasaurus','allosaurus','carnotaurus','pachycephalosaurus','iguanodon','therizinosaurus','gallimimus','plesiosaurus','archaeopteryx'];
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
mosasaurus:{n:'מוזאזאורוס',tag:'זוחל ימי',f:'זוחל ענק שחי בים, לא דינוזאור! היו לו סנפירים ושיניים חדות.',s:['גלי','ימי','מוזי']},
allosaurus:{n:'אלוזאורוס',tag:'טורף',f:'טורף גדול עם רכסים קטנים מעל העיניים. הוא חי עוד לפני הטי־רקס.',s:['אלו','רכסי','גדולי']},
carnotaurus:{n:'קרנוטאורוס',tag:'טורף',f:'היו לו שתי קרניים קטנות מעל העיניים, כמו לפר, והוא רץ מהר מאוד.',s:['קרני','פרי','קרנו']},
pachycephalosaurus:{n:'פכיצפלוזאורוס',tag:'אוכל צמחים',f:'היה לו ראש עבה וקשה כמו קסדה.',s:['קסדה','ראשי','פכי']},
iguanodon:{n:'איגואנודון',tag:'אוכל צמחים',f:'היה לו קוץ חד ביד במקום אגודל.',s:['אגודל','איגי','דוני']},
therizinosaurus:{n:'תריזינוזאורוס',tag:'אוכל צמחים',f:'היו לו טפרים ארוכים מאוד בידיים, אבל הוא אכל רק צמחים.',s:['טפרון','מספריים','תריזי']},
gallimimus:{n:'גלימימוס',tag:'אוכל הכול',f:'רץ מהר מאוד על רגליים ארוכות, כמו יען.',s:['יעני','רצי','מימי']},
plesiosaurus:{n:'פלזיוזאורוס',tag:'זוחל ימי',f:'זוחל ימי עם צוואר ארוך וארבעה סנפירים, לא דינוזאור!',s:['סנפירון','צווארי','פלזי']},
archaeopteryx:{n:'ארכאופטריקס',tag:'דינוזאור מעופף',f:'דינוזאור קטן עם נוצות וכנפיים. הוא קרוב משפחה של הציפורים.',s:['נוצי','ארכי','ציפי']}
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
mosasaurus:'<path d="M14 54 L2 38 L8 56 L2 72 Z" fill="#2C6385"/><path d="M36 62 Q32 72 24 78 Q38 74 44 64 Z" fill="#2C6385"/><path d="M8 56 Q28 44 60 45 Q82 45 92 50 L92 62 Q70 68 40 65 Q22 63 8 58 Z" fill="#3D7EA6"/><path d="M30 61 Q56 67 88 61 L88 63 Q60 70 30 63 Z" fill="#BFE3F5"/><path d="M84 46 Q100 40 116 52 Q104 58 88 62 Z" fill="#3D7EA6"/><path d="M94 55 L113 52" stroke="#1E2B3A" stroke-width="2" stroke-linecap="round"/><path d="M98 54.3 l1.6 3 l1.6 -3 Z M104 53.4 l1.6 3 l1.6 -3 Z" fill="#fff"/><circle cx="94" cy="48" r="3.8" fill="#fff"/><circle cx="94.8" cy="48" r="2" fill="#1E2B3A"/><path d="M66 60 Q64 74 56 80 Q70 74 74 62 Z" fill="#2C6385"/><path d="M14 76 Q24 72 34 76 T54 76 T74 76 T94 76" stroke="#9FD2F0" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
allosaurus:'<path d="M48 58 Q24 56 4 70 Q28 72 50 70 Z" fill="#C9744A"/><rect x="46" y="66" width="10" height="22" rx="5" fill="#A85B36"/><ellipse cx="57" cy="58" rx="20" ry="15" fill="#C9744A"/><path d="M48 50 L50 62 M56 48 L58 60 M64 48 L65 58" stroke="#A85B36" stroke-width="3" stroke-linecap="round"/><rect x="60" y="66" width="10" height="22" rx="5" fill="#C9744A"/><path d="M68 50 Q74 40 80 34 L86 40 Q80 50 74 60 Z" fill="#C9744A"/><path d="M78 32 Q84 24 98 27 L114 33 Q113 42 100 42 L84 43 Q76 41 78 32 Z" fill="#C9744A"/><path d="M83 28 L88 19 L93 27 Z" fill="#F07A2A"/><path d="M92 39 L112 37" stroke="#6E3A20" stroke-width="2" stroke-linecap="round"/><path d="M96 39.4 l1.6 3 l1.6 -3 Z M103 38.6 l1.6 3 l1.6 -3 Z" fill="#fff"/><circle cx="89" cy="32" r="3.8" fill="#fff"/><circle cx="89.8" cy="32" r="2" fill="#1E2B3A"/><path d="M72 56 Q80 58 82 64" stroke="#A85B36" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
carnotaurus:'<path d="M46 58 Q24 58 4 70 Q26 72 48 70 Z" fill="#B23A48"/><rect x="44" y="66" width="10" height="22" rx="5" fill="#8E2A37"/><ellipse cx="56" cy="58" rx="21" ry="15" fill="#B23A48"/><circle cx="50" cy="52" r="2.5" fill="#D9737E"/><circle cx="58" cy="49" r="2.5" fill="#D9737E"/><circle cx="64" cy="54" r="2.5" fill="#D9737E"/><rect x="58" y="66" width="10" height="22" rx="5" fill="#B23A48"/><path d="M68 50 Q76 42 82 38 L88 44 Q80 52 74 60 Z" fill="#B23A48"/><path d="M84 30 L79 17 L91 28 Z M92 28 L95 15 L99 29 Z" fill="#FFE3A3"/><path d="M80 36 Q84 26 96 28 Q108 30 108 40 Q106 48 96 48 L86 48 Q78 46 80 36 Z" fill="#B23A48"/><path d="M92 44 L106 42" stroke="#5E1A23" stroke-width="2" stroke-linecap="round"/><circle cx="90" cy="35" r="3.8" fill="#fff"/><circle cx="90.8" cy="35" r="2" fill="#1E2B3A"/><path d="M74 58 Q78 60 78 63" stroke="#8E2A37" stroke-width="3" fill="none" stroke-linecap="round"/>',
pachycephalosaurus:'<path d="M40 58 Q20 58 4 66 Q22 70 42 68 Z" fill="#7FB3D5"/><rect x="44" y="64" width="11" height="24" rx="5" fill="#5E95BB"/><ellipse cx="54" cy="58" rx="20" ry="15" fill="#7FB3D5"/><ellipse cx="56" cy="64" rx="12" ry="7" fill="#D6EAF5"/><rect x="58" y="66" width="11" height="22" rx="5" fill="#7FB3D5"/><path d="M66 50 Q74 44 80 40 L86 46 Q78 54 72 60 Z" fill="#7FB3D5"/><path d="M78 42 Q80 34 92 34 L106 40 Q108 48 98 50 L86 50 Q78 48 78 42 Z" fill="#7FB3D5"/><path d="M78 40 Q78 18 94 18 Q108 18 106 38 Q92 34 78 40 Z" fill="#E8A54B"/><circle cx="81" cy="30" r="2.5" fill="#C77F2A"/><circle cx="103" cy="28" r="2.5" fill="#C77F2A"/><circle cx="96" cy="43" r="3.6" fill="#fff"/><circle cx="96.8" cy="43" r="1.9" fill="#1E2B3A"/><path d="M98 47.5 Q102 48.5 105 46.5" stroke="#1E2B3A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M70 58 Q76 62 76 66" stroke="#5E95BB" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
iguanodon:'<path d="M30 60 Q14 60 4 70 Q18 72 32 70 Z" fill="#9CBF4F"/><rect x="30" y="66" width="10" height="22" rx="5" fill="#7C9E36"/><rect x="54" y="66" width="10" height="22" rx="5" fill="#7C9E36"/><ellipse cx="48" cy="60" rx="24" ry="16" fill="#9CBF4F"/><rect x="40" y="68" width="10" height="22" rx="5" fill="#9CBF4F"/><path d="M64 52 Q74 42 82 36 L88 42 Q80 54 72 62 Z" fill="#9CBF4F"/><path d="M80 36 Q86 28 98 30 L110 36 Q112 44 104 46 L88 46 Q78 44 80 36 Z" fill="#9CBF4F"/><path d="M104 36 L111 37 Q112 44 104 46 Z" fill="#FFE3A3"/><circle cx="91" cy="35" r="3.8" fill="#fff"/><circle cx="91.8" cy="35" r="2" fill="#1E2B3A"/><path d="M70 60 L76 76" stroke="#7C9E36" stroke-width="6" stroke-linecap="round"/><path d="M75 71 L84 64 L80 76 Z" fill="#FFF1CC"/>',
therizinosaurus:'<path d="M36 50 Q22 46 8 52 Q22 58 38 58 Z" fill="#6F8FCF"/><rect x="40" y="66" width="10" height="22" rx="5" fill="#5574B3"/><ellipse cx="50" cy="56" rx="18" ry="20" fill="#6F8FCF"/><ellipse cx="54" cy="62" rx="10" ry="11" fill="#C9D6F2"/><rect x="54" y="68" width="10" height="20" rx="5" fill="#6F8FCF"/><path d="M58 42 Q66 26 72 16 L80 20 Q72 34 66 48 Z" fill="#6F8FCF"/><ellipse cx="80" cy="16" rx="10" ry="7" fill="#6F8FCF"/><path d="M88 15 L95 17 L88 20 Z" fill="#FFE3A3"/><circle cx="81" cy="14" r="3.2" fill="#fff"/><circle cx="81.8" cy="14" r="1.7" fill="#1E2B3A"/><path d="M62 50 Q74 50 78 58" stroke="#5574B3" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M78 58 Q92 62 96 76 M78 58 Q89 66 89 80 M78 58 Q84 68 81 82" stroke="#E9DDB5" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
gallimimus:'<path d="M44 52 Q24 50 4 56 Q24 62 46 60 Z" fill="#E8C547"/><path d="M48 60 L45 88 M60 60 L62 88" stroke="#C9A52E" stroke-width="5" stroke-linecap="round"/><ellipse cx="54" cy="54" rx="16" ry="11" fill="#E8C547"/><path d="M64 50 Q72 34 78 22 L84 25 Q78 38 70 56 Z" fill="#E8C547"/><path d="M76 22 Q80 14 90 16 L104 22 Q100 27 90 27 L82 27 Q75 26 76 22 Z" fill="#E8C547"/><circle cx="85" cy="20" r="3.4" fill="#fff"/><circle cx="85.8" cy="20" r="1.8" fill="#1E2B3A"/><path d="M91 24 L102 23" stroke="#8A6D12" stroke-width="1.8" stroke-linecap="round"/><path d="M66 56 Q72 60 72 64" stroke="#C9A52E" stroke-width="3" fill="none" stroke-linecap="round"/>',
plesiosaurus:'<path d="M6 58 Q18 53 28 58 Q20 63 6 61 Z" fill="#2E8C83"/><path d="M30 66 Q22 76 12 78 Q26 78 36 70 Z M52 68 Q50 80 42 84 Q56 80 60 70 Z" fill="#2E8C83"/><ellipse cx="44" cy="62" rx="22" ry="11" fill="#3FB0A4"/><path d="M60 56 Q74 40 84 26 L92 30 Q80 46 66 64 Z" fill="#3FB0A4"/><path d="M84 26 Q88 18 98 20 L110 26 Q106 32 96 32 L88 32 Q82 30 84 26 Z" fill="#3FB0A4"/><circle cx="93" cy="24" r="3.4" fill="#fff"/><circle cx="93.8" cy="24" r="1.8" fill="#1E2B3A"/><path d="M98 29 L108 27" stroke="#1E2B3A" stroke-width="1.8" stroke-linecap="round"/><path d="M14 88 Q24 84 34 88 T54 88 T74 88 T94 88" stroke="#9FD2F0" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
archaeopteryx:'<path d="M44 56 Q26 58 6 50 Q12 58 8 64 Q26 66 46 64 Z" fill="#3E6FB0"/><path d="M14 56 L10 62 M22 58 L18 64 M30 59 L27 65" stroke="#2A4F85" stroke-width="2" stroke-linecap="round"/><path d="M52 62 L50 84 M60 62 L62 84" stroke="#C9A52E" stroke-width="4" stroke-linecap="round"/><ellipse cx="56" cy="56" rx="16" ry="12" fill="#3E6FB0"/><path d="M66 50 Q72 40 78 36 L84 40 Q78 48 72 56 Z" fill="#3E6FB0"/><path d="M76 34 Q80 26 90 28 L104 32 Q102 38 92 38 L82 38 Q75 37 76 34 Z" fill="#3E6FB0"/><path d="M48 50 Q62 28 86 32 Q76 50 60 60 Z" fill="#2A4F85"/><path d="M58 50 L80 37 M60 55 L82 43" stroke="#6E9AD8" stroke-width="2" stroke-linecap="round"/><circle cx="86" cy="31" r="3.4" fill="#fff"/><circle cx="86.8" cy="31" r="1.8" fill="#1E2B3A"/><path d="M91 36 L102 34" stroke="#1E2B3A" stroke-width="1.8" stroke-linecap="round"/>'
};
const LN={1:'חזרה פשוטה (AB)',2:'תבניות ארוכות',3:'מה חסר באמצע',4:'צורה וגם צבע',5:'גדל וגדל',6:'סדרות מספרים',7:'סיבובים וטעויות',8:'צורות חכמות',9:'עקבות וטבלאות',10:'אלוף הדפוסים'};
const MAXL=10;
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
const foot=(a,c='#8A5A3B')=>`<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(${a} 50 50)" fill="${c}"><ellipse cx="50" cy="62" rx="16" ry="20"/><ellipse cx="31" cy="34" rx="7" ry="15" transform="rotate(-25 31 34)"/><ellipse cx="50" cy="24" rx="7" ry="16"/><ellipse cx="69" cy="34" rx="7" ry="15" transform="rotate(25 69 34)"/></g></svg>`;
const poly=(n,c)=>{const pts=Array.from({length:n},(_,k)=>{const a=-Math.PI/2+k*2*Math.PI/n;return (50+38*Math.cos(a)).toFixed(1)+' '+(53+38*Math.sin(a)).toFixed(1)}).join(' L ');return `<path d="M ${pts} Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`};
const DOTP=[[20,20],[50,20],[80,20],[80,50],[80,80],[50,80],[20,80],[20,50]];
const dotBox=t=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="8" y="8" width="84" height="84" rx="14" fill="#fff" stroke="#9CC6E4" stroke-width="4"/>${DOTP.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#D5E3EE"/>`).join('')}<circle cx="${DOTP[t.a][0]}" cy="${DOTP[t.a][1]}" r="13" fill="#F07A2A"/>${t.b===undefined?'':`<circle cx="${DOTP[t.b][0]}" cy="${DOTP[t.b][1]}" r="8" fill="#3FA7D6" stroke="#fff" stroke-width="2"/>`}</svg>`;
const ARROW='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M80 50 H24 M44 28 L22 50 L44 72" stroke="#F07A2A" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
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
const LS2='dino-patterns-players-v1';
let ST={cur:null,players:[{id:'p1',name:'אדם'},{id:'p2',name:'בן'}],data:{}};
try{const raw=localStorage.getItem(LS2);if(raw)ST=Object.assign(ST,JSON.parse(raw))}catch(e){}
/* a single-player save from before profiles goes to the first player, once */
try{const old=localStorage.getItem(LS);if(old&&!ST.data[ST.players[0].id])ST.data[ST.players[0].id]=JSON.parse(old)}catch(e){}
let S=fresh();
const player=()=>ST.players.find(x=>x.id===ST.cur)||ST.players[0];
function saveST(){try{localStorage.setItem(LS2,JSON.stringify(ST))}catch(e){}}
function usePlayer(id){ST.cur=id;S=Object.assign(fresh(),ST.data[id]||{});ST.data[id]=S;saveST()}
function save(){
  S.t=Date.now();if(ST.cur)ST.data[ST.cur]=S;saveST();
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
/* distractors are close to the answer but never a number that is already showing in the row */
function numChoices(ans,vals,step,n){
  const bad=new Set(vals);bad.add(ans);
  const c=shuffle([ans+1,ans-1,ans+2,ans-2]).concat(shuffle([ans+step+1,ans+step-1,ans+step,ans+2*step,ans+10,ans-10]));
  const out=[ans];for(const v of c){if(out.length>=n)break;if(v>=0&&!bad.has(v)&&!out.includes(v))out.push(v)}
  for(let k=3;out.length<n;k++){if(!bad.has(ans+k)&&!out.includes(ans+k))out.push(ans+k)}
  return shuffle(out).map(v=>({t:'num',n:v}));
}
function numbers(hard,nc){
  const step=pick(hard?[3,4,5,10,-2,-5]:[1,2,2,5,10,-1]),len=ri(4,6);
  let start;
  if(step===-5)start=5*ri(len,len+4);
  else if(step<0)start=ri(-step*(len-1)+1,-step*(len-1)+10);
  else if(step===5||step===10)start=step*ri(0,4);
  else start=ri(1,10);
  const seq=Array.from({length:len},(_,k)=>({t:'num',n:start+k*step}));
  const gap=Math.random()<.6?len-1:ri(1,len-2),ans=seq[gap];
  return {type:'num',sub:'num'+step,seq,gap,ans,choices:numChoices(ans.n,seq.map(x=>x.n),step,nc||3),q:gap===len-1?'איזה מספר בא אחר כך?':'איזה מספר חסר?',hintText:step>0?'כל פעם מוסיפים '+step:'כל פעם מורידים '+(-step)};
}
const norm=a=>((a%360)+360)%360;
function rotation(nc){
  const step=pick([45,-45,45,-45,90,-90,135]),a0=45*ri(0,7),len=ri(4,6);
  const seq=Array.from({length:len},(_,k)=>({t:'rot',a:norm(a0+k*step)}));
  const gap=Math.random()<.7?len-1:ri(1,len-2),ans=seq[gap];
  const near=[ans.a+step,ans.a-step,ans.a+180,ans.a+45,ans.a-45].map(norm).filter(a=>a!==ans.a);
  const two=[...new Set(near)].slice(0,4);
  const pickTwo=[two[0],...shuffle(two.slice(1)).slice(0,(nc||3)-2)];
  return {type:'pat',sub:'rot'+Math.abs(step),seq,gap,ans,choices:shuffle([ans,...pickTwo.map(a=>({t:'rot',a}))]),unit:2,q:gap===len-1?'לאן תפנה העקבה?':'איזו עקבה חסרה?',hintText:'העקבה מסתובבת כל פעם באותה מידה'};
}
function mistake(){
  const p=pattern(['AB','ABB','AAB','ABC'],'end'),seq=p.seq.slice(),bad=ri(p.unit,seq.length-1),fix=seq[bad];
  seq[bad]=p.items.find(x=>key(x)!==key(fix));
  return {type:'mis',sub:'mis',seq,bad,fix,unit:p.unit,q:'מצא את הטעות!',hintText:'החלק המסומן חוזר שוב ושוב'};
}
/* ---------- harder levels 8-10: shape reasoning (psychotechnical style) ---------- */
const FC=['#8A5A3B','#3FA7D6','#E8574F','#57B84A'];
const shp=(s,c)=>({t:'shape',sh:s,c});
const rt=(a,c)=>({t:'rot',a:norm(a),c});
function nopts(ans,cands,n){const out=[ans];for(const c of cands){if(out.length>=n)break;if(!out.some(o=>key(o)===key(c)))out.push(c)}return shuffle(out)}
function matrix(kind){
  const shs=shuffle(Object.keys(SH)).slice(0,4),cs=shuffle(Object.keys(COL)).slice(0,4);
  let cell,hint;
  if(kind==='rc'){cell=(r,c)=>shp(shs[r],cs[c]);hint='בכל שורה אותה צורה, ובכל טור אותו צבע'}
  else if(kind==='latin'){cell=(r,c)=>shp(shs[(r+c)%3],cs[(2*r+c)%3]);hint='בכל שורה יש כל צורה וכל צבע רק פעם אחת'}
  else{cell=(r,c)=>({t:'grp',n:c+1,i:'shape',sh:shs[r],c:cs[r]});hint='בכל שורה אותה צורה, ובכל טור אותה כמות'}
  const grid=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)grid.push(cell(r,c));
  const gap=kind==='rc'?pick([8,8,7,5,2]):ri(0,8),ans=grid[gap];
  let dist;
  if(ans.t==='grp'){const o=shs.find(s=>s!==ans.sh),oc=cs.find(c=>c!==ans.c);dist=shuffle([{...ans,n:ans.n===3?4:ans.n+1},{...ans,n:ans.n===1?2:ans.n-1},{...ans,sh:o,c:oc},{...ans,sh:shs[3],c:cs[3]}])}
  else{const os=shuffle(shs.slice(0,3).filter(s=>s!==ans.sh)),oc=shuffle(cs.slice(0,3).filter(c=>c!==ans.c));dist=shuffle([shp(ans.sh,oc[0]),shp(os[0],ans.c),shp(os[1],oc[1]),shp(shs[3],ans.c),shp(ans.sh,cs[3])])}
  return {type:'mat',sub:'mat-'+kind,seq:grid,gap,ans,choices:nopts(ans,dist,4),q:'מה חסר בטבלה?',hintText:hint};
}
function analogy(kind){
  let A,B,C,ans,dist,hint;
  if(kind==='color'){const [s1,s2,s3]=shuffle(Object.keys(SH)),[c1,c2,c3]=shuffle(Object.keys(COL));A=shp(s1,c1);B=shp(s1,c2);C=shp(s2,c1);ans=shp(s2,c2);dist=[shp(s2,c3),shp(s3,c2),shp(s3,c3)];hint='בזוג הראשון רק הצבע השתנה. עשה אותו דבר'}
  else if(kind==='size'){const [d1,d2,d3]=shuffle(dinoPool()),big=Math.random()<.5,z1=big?1:.5,z2=big?.5:1;A={t:'size',s:d1,z:z1};B={t:'size',s:d1,z:z2};C={t:'size',s:d2,z:z1};ans={t:'size',s:d2,z:z2};dist=[{t:'size',s:d2,z:.75},{t:'size',s:d3,z:z2},{t:'size',s:d3,z:z1}];hint=big?'בזוג הראשון הדינוזאור נהיה קטן':'בזוג הראשון הדינוזאור נהיה גדול'}
  else if(kind==='rot'){const a=45*ri(0,7),b=norm(a+pick([90,135,180,225])),turn=pick([90,-90,45,-45]),c=FC[0];A=rt(a,c);B=rt(a+turn,c);C=rt(b,c);ans=rt(b+turn,c);dist=[rt(b-turn,c),rt(b+180,c),rt(b+turn+90,c),rt(b+turn-90,c)];hint='העקבה הראשונה הסתובבה. סובב את השנייה באותה מידה'}
  else{const a=45*ri(0,7),b=norm(a+pick([90,135,180,225])),turn=pick([90,-90]),[c1,c2]=shuffle(FC);A=rt(a,c1);B=rt(a+turn,c2);C=rt(b,c1);ans=rt(b+turn,c2);dist=[rt(b+turn,c1),rt(b,c2),rt(b-turn,c2),rt(b+180,c1)];hint='שני דברים השתנו: הכיוון וגם הצבע'}
  const seq=[A,{t:'arrow'},B,{t:'sep'},C,{t:'arrow'},ans];
  return {type:'pat',sub:'ana-'+kind,seq,gap:6,ans,choices:nopts(ans,shuffle(dist),kind==='double'?4:3),unit:0,q:'מה מתאים למקום הריק?',hintText:hint};
}
function oddOne(kind){
  const n=kind==='foot'?5:4,ss=shuffle(Object.keys(SH)),cs=shuffle(Object.keys(COL));let items,o,hint;
  if(kind==='shape'){items=Array.from({length:n-1},(_,i)=>shp(ss[0],cs[i]));o=shp(ss[1],cs[ri(0,n-2)]);hint='לשלושה מהם יש אותה צורה'}
  else if(kind==='color'){items=Array.from({length:n-1},(_,i)=>shp(ss[i],cs[0]));o=shp(ss[ri(0,4)],cs[1]);hint='לשלושה מהם יש אותו צבע'}
  else if(kind==='count'){const k=ri(2,4);items=Array.from({length:n-1},(_,i)=>({t:'grp',n:k,i:'shape',sh:ss[i],c:cs[i]}));o={t:'grp',n:k+pick([1,-1]),i:'shape',sh:ss[3],c:cs[3]};hint='ספור כמה יש בכל אחד'}
  else{const a=45*ri(0,7);items=Array.from({length:n-1},(_,i)=>rt(a,FC[i%4]));o=rt(a+pick([90,180,-90,45,-45]),FC[ri(0,3)]);hint='כמעט כל העקבות מצביעות לאותו כיוון'}
  const bad=ri(0,n-1),seq=items.slice();seq.splice(bad,0,o);
  return {type:'mis',sub:'odd-'+kind,seq,bad,fix:o,unit:0,q:'מי לא שייך?',hintText:hint};
}
function cornerDot(mode){
  const m8=v=>((v%8)+8)%8,len=ri(4,5);let seq,ans,dist,hint;
  if(mode==='two'){
    const sa=pick([2,1]),sb=-pick([2,1]),a0=ri(0,7),b0=ri(0,7);
    seq=Array.from({length:len},(_,k)=>({t:'dot',a:m8(a0+k*sa),b:m8(b0+k*sb)}));ans=seq[len-1];
    dist=[{t:'dot',a:ans.a,b:m8(ans.b-sb)},{t:'dot',a:m8(ans.a-sa),b:ans.b},{t:'dot',a:ans.b,b:ans.a},{t:'dot',a:m8(ans.a+sa),b:m8(ans.b+sb)},{t:'dot',a:m8(ans.a+4),b:ans.b}];
    hint='הכתומה והכחולה זזות כל אחת לכיוון אחר';
  }else{
    const step=mode==='c4'?pick([2,-2]):pick([1,-1,2,-2,3]),a0=mode==='c4'?2*ri(0,3):ri(0,7);
    seq=Array.from({length:len},(_,k)=>({t:'dot',a:m8(a0+k*step)}));ans=seq[len-1];
    dist=mode==='c4'?[0,2,4,6].filter(a=>a!==ans.a).map(a=>({t:'dot',a})):[step,-step,4,1,-1].map(d=>({t:'dot',a:m8(ans.a+d)})).filter(x=>x.a!==ans.a);
    hint=mode==='c4'?'הנקודה קופצת כל פעם לפינה הבאה':'הנקודה זזה כל פעם אותו מספר צעדים';
  }
  seq[len-1]=ans;
  return {type:'pat',sub:'dot-'+mode,seq,gap:len-1,ans,choices:nopts(ans,mode==='c4'?dist:shuffle(dist),4),unit:0,q:mode==='two'?'איפה יהיו הנקודות?':'איפה תהיה הנקודה?',hintText:hint};
}
function sides(){
  const st=pick([3,4]),c=pick(Object.keys(COL)),seq=[0,1,2,3].map(k=>({t:'poly',n:st+k,c})),ans=seq[3];
  return {type:'pat',sub:'sides',seq,gap:3,ans,choices:nopts(ans,[{t:'poly',n:ans.n+1,c},{t:'poly',n:ans.n+2,c},{t:'shape',sh:'circle',c}],4),unit:0,q:'איזו צורה באה אחר כך?',hintText:'ספור את הפינות. כל פעם יש פינה אחת יותר'};
}
function rotColor(nc){
  const cs=shuffle(FC).slice(0,nc),step=pick(nc>2?[135,-135,90,-90,45]:[45,-45,90,-90]),a0=45*ri(0,7),len=ri(5,6);
  const seq=Array.from({length:len},(_,k)=>rt(a0+k*step,cs[k%nc])),ans=seq[len-1],oc=cs.find(c=>c!==ans.c);
  const wa=shuffle([...new Set([ans.a+step,ans.a+180,ans.a-step,ans.a+45,ans.a-45].map(norm))].filter(a=>a!==ans.a));
  return {type:'pat',sub:'rotc'+nc,seq,gap:len-1,ans,choices:nopts(ans,[rt(ans.a,oc),rt(wa[0],ans.c),rt(wa[1],oc),rt(wa[2],ans.c)],4),unit:0,q:'איזו עקבה באה אחר כך?',hintText:'שים לב לכיוון וגם לצבע'};
}
function numbers2(){
  let vals,hint,step;
  if(Math.random()<.5){const a0=ri(1,4),b0=pick([10,20]),bs=pick([10,5]);vals=Array.from({length:6},(_,k)=>k%2?b0+((k-1)/2)*bs:a0+k/2);hint='יש כאן שתי סדרות שמתחלפות: אחת של מספרים קטנים ואחת של גדולים';step=bs}
  else{const s0=ri(1,5);vals=[s0];for(let k=1;k<5;k++)vals.push(vals[k-1]+k);hint='כל פעם מוסיפים אחד יותר מהפעם הקודמת';step=4}
  const len=vals.length,gap=Math.random()<.7?len-1:len-2,seq=vals.map(n=>({t:'num',n})),ans=seq[gap];
  if(gap===len-2&&len===6)step=1;
  return {type:'num',sub:'num2',seq,gap,ans,choices:numChoices(ans.n,vals,step,4),q:gap===len-1?'איזה מספר בא אחר כך?':'איזה מספר חסר?',hintText:hint};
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
  if(l===7)return r<.35?rotation():r<.65?mistake():r<.9?numbers(true):numbers(false);
  if(l===8)return r<.22?matrix('rc'):r<.4?analogy(pick(['color','size'])):r<.58?oddOne(pick(['shape','color'])):r<.78?cornerDot('c4'):rotation(4);
  if(l===9)return r<.22?rotColor(2):r<.4?matrix(pick(['latin','count'])):r<.52?sides():r<.66?cornerDot('p8'):r<.78?oddOne('count'):r<.9?analogy('rot'):numbers(true,4);
  return r<.18?cornerDot('two'):r<.34?matrix('latin'):r<.5?analogy('double'):r<.66?numbers2():r<.82?rotColor(3):oddOne('foot');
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
  if(t.t==='rot')return foot(t.a,t.c);
  if(t.t==='poly')return `<svg viewBox="0 0 100 100" aria-hidden="true">${poly(t.n,COL[t.c])}</svg>`;
  if(t.t==='dot')return dotBox(t);
  if(t.t==='arrow')return ARROW;
  if(t.t==='sep')return '';
  if(t.t==='size')return `<div class="sz" style="width:${Math.round(t.z*100)}%">${dino(t.s)}</div>`;
  const m=t.i==='egg'?egg(0):t.i==='foot'?foot(0):`<svg viewBox="0 0 100 100" aria-hidden="true">${SH[t.sh](COL[t.c])}</svg>`;
  return `<div class="grp g${Math.min(3,Math.ceil(Math.sqrt(t.n)))}">${Array.from({length:t.n},()=>m).join('')}</div>`;
}
const label=t=>t.t==='dino'?INFO[t.s].n:t.t==='num'?String(t.n):t.t==='grp'?String(t.n):'אפשרות';

/* ---------- game flow ---------- */
let screen='who',R={id:0,n:0,res:[]},H=null,D={sel:'trex',open:false},G=null,P={confirm:false};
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
  if(first){S.miss=0;S.streak++;if(S.streak>=3&&S.level<MAXL){S.level++;S.streak=0;R.msg='עלית לשלב '+S.level+'!'}}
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
V.who=()=>`<div class="scr home"><div class="bar gut"><span></span></div><h1 class="gut">מי משחק?</h1>
<div class="who gut">${ST.players.map(p=>{const d=ST.data[p.id]||{},u=d.unlocked&&d.unlocked.length?d.unlocked:['trex'];return `<button class="wcard card" data-a="pick1" data-v="${esc(p.id)}">${dino(u[u.length-1])}<span class="wn">${esc(p.name)}</span><span class="chip">שלב ${d.level||1} · ${u.length} דינוזאורים</span></button>`}).join('')}</div></div>`;
V.home=()=>{
  const s=S.unlocked[S.unlocked.length-1];
  return `<div class="scr home"><div class="bar gut"><button class="pill" data-a="who" aria-label="החלף שחקן"><b>${esc(player().name.slice(0,1))}</b>${esc(player().name)}</button><button class="sq" data-a="parent" aria-label="אזור הורים">${IC.lock}</button></div>
<h1 class="gut">דינו־דפוסים</h1><div class="chips"><span class="chip">${S.unlocked.length} מתוך ${SP.length} בדינו־דקס</span><span class="chip">שלב ${S.level}: ${LN[S.level]}</span></div>
<div class="scene">${scene(s)}</div>
<div class="acts gut"><button class="big" data-a="play">שחק</button><button class="soft" data-a="dex">${IC.book}הדינו־דקס שלי</button></div>${meter()}</div>`;
};
V.play=()=>{
  const p=R.p,mis=p.type==='mis';
  const dots=Array.from({length:10},(_,i)=>`<i class="${i<R.res.length?(R.res[i]?'f':'s'):i===R.res.length&&!R.done?'c':''}"></i>`).join('');
  const seq=p.seq.map((t,i)=>{
    let cls='tk'+(t.t==='arrow'?' ar':t.t==='sep'?' spc':''),body=tok(t);
    if(R.hint&&(p.type==='pat'||mis)&&i<p.unit)cls+=' hl';
    if(!mis&&i===p.gap){if(R.done){cls+=' ok pop';body=tok(p.ans)}else{cls+=' gap';body='?'}}
    if(mis&&R.done&&i===p.bad){cls+=' ok pop';body=tok(p.fix)}
    if(mis&&R.wrong.includes(i))cls+=' no';
    const cnt=R.hint&&p.counts&&i!==p.gap?`<span style="position:absolute;bottom:-1.4em;font-size:16px;color:var(--rust)">${t.n}</span>`:'';
    return mis?`<button class="${cls}" data-a="tap" data-v="${i}" aria-label="${esc(label(t))}">${body}</button>`:`<div class="${cls}">${body}${cnt}</div>`;
  }).join('');
  const ch=mis?'':`<div class="choices${p.choices.length>3?' c4':''}">${p.choices.map((c,i)=>`<button class="ch${R.wrong.includes(i)?' no':''}${R.done&&key(c)===key(p.ans)?' yes':''}" data-a="pick" data-v="${i}" aria-label="${esc(label(c))}">${tok(c)}</button>`).join('')}</div>`;
  const cheer=R.done?`<div class="cheer">${STAR()}${esc(R.msg||'כל הכבוד!')}</div>`:'';
  const hint=R.hint&&!R.done?esc(p.hintText):R.tries&&!R.done?'כמעט! נסה שוב':'';
  return `<div class="scr play"><div class="bar gut"><span class="pill"><b>${S.level}</b>שלב ${S.level}</span><div class="dots" role="img" aria-label="פאזל ${Math.min(R.res.length+1,10)} מתוך 10">${dots}</div><button class="sq" data-a="home" aria-label="בית">${IC.home}</button></div>
<div class="gut"><div class="ask">${spkBtn(p.q)}<h2>${esc(p.q)}</h2></div>
<div class="seqcard card">${cheer}<div class="seq${p.type==='mat'?' mat':''}" id="seq">${seq}</div></div>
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
  return `<div class="scr dex"><div class="bar gut"><button class="sq" data-a="home" aria-label="חזרה">${IC.back}</button><h1>הדינו־דקס שלי</h1><span class="pill">${S.unlocked.length} / ${SP.length}</span></div>
<div class="dexmain gut"><div class="grid">${cards}</div>
${D.open?'<div class="scrim" data-a="close"></div>':''}<aside class="detail card${D.open?' open':''}"><button class="sq x" data-a="close" aria-label="סגור">${IC.x}</button><div class="bigd">${dino(s)}</div><p class="dname" id="dname">${esc(nameOf(s))}</p><div class="kind"><span>סוג: ${esc(i.n)} · ${esc(i.tag)}</span>${spkBtn(i.n+'. '+i.f,'שמע עליו')}</div><p class="fact">${esc(i.f)}</p>${nickBox(s)}</aside></div></div>`;
};
V.gate=()=>`<div class="scr gut par"><div class="mid"><div class="panel card gate"><h2>אזור הורים</h2><p>כדי להיכנס, כמה זה ${G.a} × ${G.b}?</p><form id="gate" class="row"><input id="gateIn" class="tx" inputmode="numeric" autocomplete="off" aria-label="תשובה"><button class="btn" type="submit">כניסה</button></form>${G.err?'<p class="err">לא נכון, נסו שוב</p>':''}<button class="btn ghost" data-a="home">חזרה</button></div></div></div>`;
V.parent=()=>{
  const lv=Array.from({length:MAXL},(_,i)=>i+1).map(l=>{const s=S.stats[l]||{n:0,f:0};return {l,n:s.n,f:s.f,p:s.n?Math.round(100*s.f/s.n):null}});
  const weak=lv.filter(x=>x.n>=5).sort((a,b)=>a.p-b.p)[0];
  const days=[6,5,4,3,2,1,0].map(k=>{const d=new Date();d.setDate(d.getDate()-k);const r=S.days[today(d)]||{n:0,f:0};return {lab:['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1),n:r.n,f:r.f}});
  const wn=days.reduce((a,d)=>a+d.n,0),wf=days.reduce((a,d)=>a+d.f,0),mx=Math.max(10,...days.map(d=>d.n));
  const weakLine=weak&&weak.p<75?`הכי מאתגר כרגע: שלב ${weak.l}, ${LN[weak.l]} (${weak.p}% בניסיון ראשון).`:weak?'אין כרגע שלב שמתקשה בו במיוחד. כל השלבים מעל 75% בניסיון ראשון.':'עוד אין מספיק נתונים. אחרי כמה סיבובים יופיע כאן איפה הוא מתקשה.';
  return `<div class="scr par"><div class="bar gut"><button class="sq" data-a="home" aria-label="חזרה">${IC.back}</button><h1>אזור הורים · ${esc(player().name)}</h1></div><div class="pwrap gut">
<div class="tiles"><div class="tile card"><div class="k">שלב נוכחי</div><div class="v"><button class="mini" data-a="lvl" data-v="-1" aria-label="הורד שלב">−</button>${S.level}<button class="mini" data-a="lvl" data-v="1" aria-label="העלה שלב">+</button></div></div><div class="tile card"><div class="k">בדינו־דקס</div><div class="v"><button class="mini" data-a="dn" data-v="-1" aria-label="פחות דינוזאורים">−</button>${S.unlocked.length} / ${SP.length}<button class="mini" data-a="dn" data-v="1" aria-label="עוד דינוזאורים">+</button></div></div><div class="tile card"><div class="k">פאזלים ב־7 ימים</div><div class="v">${wn}</div></div><div class="tile card"><div class="k">נכון בניסיון ראשון (7 ימים)</div><div class="v">${wn?Math.round(100*wf/wn)+'%':'–'}</div></div></div>
<div class="sect card"><h3>איפה הוא מתקשה</h3><p>${esc(weakLine)}</p>${lv.map(x=>`<div class="lrow${weak&&weak.l===x.l&&weak.p<75?' weak':''}"><span>${x.l}. ${LN[x.l]}</span><div class="lbar"><i style="width:${x.p??0}%"></i></div><span>${x.p===null?'–':x.p+'%'}</span><span>${x.n} פאזלים</span></div>`).join('')}<p style="margin-top:10px;font-size:14px">עולה שלב אחרי 3 תשובות נכונות ברצף בניסיון הראשון, ויורד שלב אחרי 2 פאזלים ברצף שנפתרו רק בניסיון חוזר.</p></div>
<div class="sect card"><h3>שבעת הימים האחרונים</h3>${days.map(d=>`<div class="drow"><span>${d.lab}</span><div class="lbar"><i style="width:${Math.round(100*d.n/mx)}%"></i></div><span>${d.n}</span></div>`).join('')}</div>
<div class="sect card"><h3>שחקנים</h3><p>לכל שחקן התקדמות ודינו־דקס משלו, באותו מכשיר.</p>${ST.players.map(p=>`<div class="tog"><span>${esc(p.name)}${p.id===ST.cur?'<small>משחק עכשיו</small>':''}</span>${p.id===ST.cur?'':P.del===p.id?`<span class="row"><button class="btn red" data-a="delYes" data-v="${esc(p.id)}">כן, למחוק</button><button class="btn ghost" data-a="delNo">ביטול</button></span>`:`<button class="btn ghost" data-a="del" data-v="${esc(p.id)}">מחיקה</button>`}</div>`).join('')}
<form id="addp" class="row" style="justify-content:flex-start;margin-top:10px"><input id="pname" class="tx" maxlength="12" autocomplete="off" placeholder="שם של שחקן חדש" style="width:auto;flex:1"><button class="btn" type="submit">הוספה</button></form></div>
<div class="sect card"><h3>הגדרות</h3><div class="tog"><span>קול שמקריא את השאלות<small>${heVoice?'נמצא קול בעברית במכשיר הזה':'לא נמצא קול בעברית במכשיר הזה, ולכן ההקראה לא תעבוד בו'}</small></span><button class="sw${S.voice?' on':''}" data-a="tog" data-v="voice" role="switch" aria-checked="${S.voice}" aria-label="קול"></button></div><div class="tog"><span>צלילים</span><button class="sw${S.sound?' on':''}" data-a="tog" data-v="sound" role="switch" aria-checked="${S.sound}" aria-label="צלילים"></button></div>
<div class="tog"><span>ההתקדמות נשמרת במכשיר הזה</span></div>
<div class="tog"><span>איפוס ההתקדמות והדינו־דקס של ${esc(player().name)}</span>${P.confirm?'<span class="row"><button class="btn red" data-a="resetYes">כן, לאפס</button><button class="btn ghost" data-a="resetNo">ביטול</button></span>':'<button class="btn ghost" data-a="reset">איפוס</button>'}</div></div>
</div></div>`;
};

/* ---------- render and events ---------- */
const app=document.getElementById('app');
function fit(){
  const s=document.getElementById('seq');if(!s)return;
  if(s.classList.contains('mat')){const W=s.clientWidth,g=10;let t=Math.min(Math.floor((W-2*g)/3),Math.floor((innerHeight*.42-2*g)/3),118);t=Math.max(52,t);s.style.setProperty('--t',t+'px');s.style.setProperty('--g',g+'px');return}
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
  who:()=>{screen='who';try{speechSynthesis.cancel()}catch(e){}render()},
  pick1:v=>{usePlayer(v);screen='home';render();say('שלום '+player().name)},
  dn:v=>{const n=Math.max(2,Math.min(SP.length,S.unlocked.length+(+v)));S.unlocked=SP.slice(0,n);S.egg=0;S.newOne=null;save();render()},
  del:v=>{P.del=v;render()},
  delNo:()=>{P.del=null;render()},
  delYes:v=>{ST.players=ST.players.filter(x=>x.id!==v);delete ST.data[v];P.del=null;saveST();render()},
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
  lvl:v=>{S.level=Math.max(1,Math.min(MAXL,S.level+(+v)));S.streak=0;S.miss=0;save();render()},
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
  e.preventDefault();
  if(e.target.id==='addp'){const n=document.getElementById('pname').value.trim().slice(0,12);if(n){ST.players.push({id:'p'+Date.now(),name:n});saveST();render()}return}
  if(e.target.id!=='gate')return;
  const v=parseInt(document.getElementById('gateIn').value,10);
  if(v===G.a*G.b){screen='parent';P.confirm=false;render()}else{G.err=true;render();document.getElementById('gateIn')?.focus()}
});

render();
}
