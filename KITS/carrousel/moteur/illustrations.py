"""Illustrations vectorielles à plat (viewBox 0 0 100 100) : personnages, aliments, organes, appareils.
illu(nom, d) -> groupe SVG ; g48(nom, d) -> groupe à l'échelle 48 (pour les schémas) ; svg(nom, taille, d) -> balise <svg>."""

def _c(d):
    return dict(acc=d["accent"], acc2=d.get("accent2", d["accent"]), ink="#1B2433", skin="#F2C9A5", navy="#2B3A55", steel="#9AA6B8")

def _homme(c):
    return (f'<circle cx="50" cy="13" r="9" fill="{c["skin"]}"/><path d="M43 21h14v7H43z" fill="{c["skin"]}"/>'
            f'<path d="M26 30 Q50 22 74 30 L84 52 L73 56 L70 44 Q82 62 70 76 Q50 86 30 76 Q18 62 30 44 L27 56 L16 52 Z" fill="{c["acc"]}"/>'
            f'<path d="M16 52 L12 68 L20 70 L27 56Z M84 52 L88 68 L80 70 L73 56Z" fill="{c["skin"]}"/>'
            f'<ellipse cx="50" cy="66" rx="23" ry="7" fill="none" stroke="{c["acc2"]}" stroke-width="3.5" stroke-dasharray="6 3"/>'
            f'<path d="M34 76 H49 L47 99 H35Z M51 76 H66 L65 99 H53Z" fill="{c["navy"]}"/>')

def _stick(c, body):
    return f'<g stroke="{c["acc"]}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">{body}</g>'

ILLU = {
 "homme": _homme,
 "marche": lambda c: f'<circle cx="52" cy="14" r="8" fill="{c["acc"]}"/>' + _stick(c, '<path d="M50 26 L46 52 L34 74 L26 90 M46 52 L58 70 L62 90 M50 28 L38 42 L30 38 M50 28 L62 40 L70 48"/>'),
 "course": lambda c: f'<circle cx="60" cy="14" r="8" fill="{c["acc"]}"/>' + _stick(c, '<path d="M56 26 L46 50 L30 56 M46 50 L60 66 L56 90 M46 50 L36 72 L18 80 M56 28 L70 38 L82 34 M54 30 L42 38 L34 30"/>'),
 "soulever": lambda c: (f'<circle cx="50" cy="28" r="8" fill="{c["acc"]}"/>' + _stick(c, '<path d="M50 38 V66 M50 66 L40 94 M50 66 L60 94 M50 42 L32 30 L30 16 M50 42 L68 30 L70 16"/>')
                       + f'<path d="M12 14 H88" stroke="{c["steel"]}" stroke-width="5" stroke-linecap="round"/><rect x="8" y="4" width="7" height="20" rx="2" fill="{c["navy"]}"/><rect x="85" y="4" width="7" height="20" rx="2" fill="{c["navy"]}"/>'),
 "poisson": lambda c: '<path d="M12 50 Q36 22 66 40 L88 26 L84 50 L88 74 L66 60 Q36 78 12 50Z" fill="#5AA9E6"/><circle cx="28" cy="46" r="3.5" fill="#1B2433"/><path d="M42 36 Q50 50 42 64" stroke="#3B84C4" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
 "oeuf": lambda c: '<path d="M16 54 Q12 28 40 24 Q66 14 82 36 Q92 58 70 74 Q48 90 28 76 Q14 68 16 54Z" fill="#FFFFFF" stroke="#E4E8EF" stroke-width="2"/><circle cx="50" cy="52" r="17" fill="#FFB900"/><circle cx="44" cy="46" r="4.5" fill="#FFE27A"/>',
 "brocoli": lambda c: '<path d="M43 60 L38 92 H62 L57 60Z" fill="#7BBF6A"/><circle cx="30" cy="46" r="17" fill="#3DA35D"/><circle cx="50" cy="34" r="19" fill="#2F8F4E"/><circle cx="70" cy="46" r="17" fill="#3DA35D"/><circle cx="50" cy="54" r="15" fill="#47B36B"/>',
 "carotte": lambda c: '<path d="M64 28 Q82 34 80 46 L26 90 Q16 86 14 78 Z" fill="#FF8A1F"/><path d="M40 60 L52 66 M30 70 L40 76 M54 46 L64 52" stroke="#FFC48A" stroke-width="3" stroke-linecap="round"/><path d="M70 24 L66 8 M74 28 L90 18 M72 22 L82 8" stroke="#3DA35D" stroke-width="5.5" stroke-linecap="round"/>',
 "pain": lambda c: '<path d="M12 56 Q12 28 50 28 Q88 28 88 56 V78 H12Z" fill="#E0A458"/><path d="M32 40 L38 56 M50 36 L56 54 M68 40 L74 56" stroke="#C07F30" stroke-width="4.5" stroke-linecap="round"/>',
 "poulet": lambda c: '<path d="M62 12 Q94 18 88 48 Q82 68 60 64 L42 78 Q36 88 28 84 Q18 76 28 66 L38 52 Q32 26 62 12Z" fill="#D9843B"/><circle cx="22" cy="80" r="8" fill="#F5E9D8"/><circle cx="32" cy="90" r="7" fill="#F5E9D8"/><path d="M52 26 Q70 22 78 38" stroke="#F0B36A" stroke-width="4" fill="none" stroke-linecap="round"/>',
 "avocat": lambda c: '<path d="M50 8 Q70 12 74 40 Q82 62 66 82 Q50 96 34 82 Q18 62 26 40 Q30 12 50 8Z" fill="#3A7D44"/><ellipse cx="50" cy="60" rx="20" ry="24" fill="#B8D98D"/><circle cx="50" cy="64" r="11" fill="#8A5A2B"/>',
 "pomme": lambda c: '<path d="M50 28 Q28 18 18 40 Q10 66 30 86 Q40 94 50 88 Q60 94 70 86 Q90 66 82 40 Q72 18 50 28Z" fill="#E5384D"/><path d="M50 28 Q50 14 60 8" stroke="#5A3A1A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56 16 Q70 8 76 18 Q64 24 56 16Z" fill="#3DA35D"/>',
 "haltere": lambda c: f'<rect x="2" y="38" width="10" height="24" rx="3" fill="{c["navy"]}"/><rect x="12" y="28" width="11" height="44" rx="3" fill="{c["navy"]}"/><rect x="23" y="46" width="54" height="8" fill="{c["steel"]}"/><rect x="77" y="28" width="11" height="44" rx="3" fill="{c["navy"]}"/><rect x="88" y="38" width="10" height="24" rx="3" fill="{c["navy"]}"/><rect x="12" y="46" width="11" height="8" fill="{c["acc"]}"/><rect x="77" y="46" width="11" height="8" fill="{c["acc"]}"/>',
 "kettlebell": lambda c: f'<path d="M32 40 Q32 12 50 12 Q68 12 68 40" stroke="{c["navy"]}" stroke-width="9" fill="none"/><circle cx="50" cy="62" r="30" fill="{c["navy"]}"/><circle cx="40" cy="52" r="6" fill="#4A5E7F"/><circle cx="50" cy="66" r="9" fill="{c["acc"]}"/>',
 "balance": lambda c: f'<rect x="14" y="26" width="72" height="62" rx="12" fill="{c["navy"]}"/><path d="M28 38 Q50 26 72 38 L66 58 H34Z" fill="#FFFFFF"/><path d="M50 54 L60 40" stroke="{c["acc"]}" stroke-width="4.5" stroke-linecap="round"/><circle cx="50" cy="54" r="4" fill="{c["acc"]}"/>',
 "metre": lambda c: '<circle cx="44" cy="50" r="32" fill="#FFC72C"/><circle cx="44" cy="50" r="15" fill="#FFFFFF"/><path d="M70 62 L96 66 V80 L66 76Z" fill="#FFC72C"/><path d="M78 66 V76 M84 67 V77 M90 68 V78" stroke="#1B2433" stroke-width="2.5"/>',
 "basket": lambda c: f'<path d="M8 62 Q8 40 28 38 L40 50 Q52 52 62 42 L76 46 Q94 52 94 66 V76 H8Z" fill="{c["acc"]}"/><rect x="8" y="72" width="86" height="12" rx="6" fill="#FFFFFF"/><path d="M44 52 L50 58 M52 50 L58 56" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>',
 "montre": lambda c: f'<rect x="34" y="4" width="32" height="22" fill="{c["navy"]}"/><rect x="34" y="74" width="32" height="22" fill="{c["navy"]}"/><circle cx="50" cy="50" r="29" fill="#1B2433" stroke="{c["steel"]}" stroke-width="5"/><path d="M30 52 H42 L46 40 L54 62 L58 52 H70" stroke="{c["acc"]}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 "coeur": lambda c: '<path d="M50 90 C14 66 8 44 14 30 C20 14 42 14 50 32 C58 14 80 14 86 30 C92 44 86 66 50 90Z" fill="#E5384D"/><path d="M22 52 H38 L44 38 L54 66 L60 52 H78" stroke="#FFFFFF" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 "estomac": lambda c: '<path d="M38 12 Q58 6 60 22 Q60 36 74 44 Q94 56 88 76 Q80 94 58 90 Q40 88 38 70 Q36 52 34 40 Q30 22 38 12Z" fill="#F29BA6"/><path d="M40 16 Q46 10 56 14" stroke="#E5707F" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M52 68 Q66 72 76 62" stroke="#E5707F" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
 "gourde": lambda c: '<rect x="38" y="6" width="24" height="12" rx="4" fill="#2B3A55"/><path d="M34 22 H66 Q70 22 70 28 V86 Q70 94 62 94 H38 Q30 94 30 86 V28 Q30 22 34 22Z" fill="#5AA9E6"/><path d="M30 52 H70" stroke="#FFFFFF" stroke-width="4"/><path d="M36 38 H64 M36 68 H64" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="2.5"/>',
 "lit": lambda c: f'<rect x="8" y="48" width="84" height="26" rx="6" fill="{c["navy"]}"/><rect x="8" y="34" width="12" height="52" rx="4" fill="{c["steel"]}"/><rect x="24" y="38" width="26" height="14" rx="7" fill="#FFFFFF"/><path d="M72 22 a10 10 0 1 0 8 14 a8 8 0 0 1 -8 -14z" fill="{c["acc2"]}"/>',
}

def illu(nom, d):
    return f'<g>{ILLU[nom](_c(d))}</g>'

def g48(nom, d):
    return f'<g transform="scale(0.48)">{ILLU[nom](_c(d))}</g>'

def svg(nom, taille, d):
    return f'<svg width="{taille}" height="{taille}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="display:block;overflow:visible">{ILLU[nom](_c(d))}</svg>'


# ================================================================ Aliments « 3D » (dégradés, reflets, ombre portée) : remplacent les versions plates
def _g(i, a, b, cx=.34, cy=.28, r=.9):
    return f'<radialGradient id="{i}" cx="{cx}" cy="{cy}" r="{r}"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></radialGradient>'
def _lg(i, a, b, x2=0, y2=1):
    return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
_SH = '<ellipse cx="50" cy="95" rx="32" ry="4.6" fill="#0B1433" opacity=".16"/>'
_HL = lambda x, y, rx, ry, rot=-25: f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#fff" opacity=".42" transform="rotate({rot} {x} {y})"/>'

ILLU.update({
 "brocoli": lambda c: f'<defs>{_g("bro1","#8FD36B","#2F8F4E")}{_lg("bro2","#B6E08F","#6FAE55")}</defs>{_SH}<path d="M42 58 L36 92 Q50 98 64 92 L58 58Z" fill="url(#bro2)"/><circle cx="28" cy="46" r="18" fill="url(#bro1)"/><circle cx="72" cy="46" r="18" fill="url(#bro1)"/><circle cx="50" cy="30" r="22" fill="url(#bro1)"/><circle cx="50" cy="54" r="17" fill="url(#bro1)"/>{_HL(40,22,8,4)}{_HL(20,40,5,3)}{_HL(62,22,5,3)}',
 "saumon": lambda c: f'<defs>{_lg("sa1","#FFB08A","#F2683C",0,1)}</defs>{_SH}<path d="M8 50 Q8 30 30 28 H72 Q94 30 92 52 Q90 72 70 74 H30 Q8 74 8 50Z" fill="url(#sa1)"/><path d="M22 36 Q32 50 24 66 M40 32 Q52 50 44 70 M58 32 Q70 50 62 70 M76 36 Q84 50 78 64" stroke="#FFE3D2" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M14 38 Q40 26 82 34" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/>',
 "poisson": lambda c: f'<defs>{_lg("po1","#8FD0FF","#3B84C4")}</defs>{_SH}<path d="M10 50 Q34 18 66 38 L90 22 L84 50 L90 78 L66 62 Q34 82 10 50Z" fill="url(#po1)"/><circle cx="28" cy="46" r="4" fill="#1B2433"/><circle cx="27" cy="45" r="1.4" fill="#fff"/><path d="M42 36 Q52 50 42 64" stroke="#2B6FA8" stroke-width="3.5" fill="none" stroke-linecap="round"/>{_HL(34,38,12,4,-20)}',
 "oeuf": lambda c: f'<defs>{_g("oe1","#FFFFFF","#E8D9C0",.3,.25)}{_g("oe2","#FFE3A0","#D9A441",.3,.25)}</defs>{_SH}<path d="M34 10 C52 10 60 38 60 56 C60 74 50 88 34 88 C18 88 8 74 8 56 C8 38 18 10 34 10Z" fill="url(#oe1)"/><path d="M68 22 C82 22 90 44 90 58 C90 74 82 86 68 86 C54 86 46 74 46 58 C46 44 54 22 68 22Z" fill="url(#oe2)"/>{_HL(24,34,6,12,15)}{_HL(62,40,5,10,15)}',
 "avocat": lambda c: f'<defs>{_g("av1","#6DB36A","#2F6B3A")}{_g("av2","#E2F0A8","#A9CF6A")}{_g("av3","#B9824A","#6B4423")}</defs>{_SH}<path d="M50 6 Q72 10 74 40 Q84 62 68 84 Q50 98 32 84 Q16 62 26 40 Q28 10 50 6Z" fill="url(#av1)"/><path d="M50 14 Q66 18 67 42 Q76 60 63 78 Q50 90 37 78 Q24 60 33 42 Q34 18 50 14Z" fill="url(#av2)"/><circle cx="50" cy="62" r="13" fill="url(#av3)"/>{_HL(44,56,4,5)}',
 "pomme": lambda c: f'<defs>{_g("pm1","#FF7A7A","#C81E3A")}</defs>{_SH}<path d="M50 26 Q26 14 16 40 Q8 68 28 86 Q40 96 50 90 Q60 96 72 86 Q92 68 84 40 Q74 14 50 26Z" fill="url(#pm1)"/><path d="M50 26 Q50 12 60 6" stroke="#5A3A1A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56 14 Q72 4 80 16 Q66 24 56 14Z" fill="#3DA35D"/>{_HL(34,44,7,12,20)}',
 "banane": lambda c: f'<defs>{_lg("ba1","#FFE76A","#F2B600",1,1)}</defs>{_SH}<path d="M18 22 Q24 80 78 82 Q92 82 92 72 Q58 66 42 20 Q38 10 26 12 Q16 14 18 22Z" fill="url(#ba1)"/><path d="M18 22 Q16 14 26 12 L30 8 L34 14" fill="#7A5A1E"/><path d="M26 28 Q38 70 78 76" stroke="#fff" stroke-opacity=".5" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="91" cy="73" r="3.4" fill="#5A3A12"/>',
 "carotte": lambda c: f'<defs>{_lg("ca1","#FFA94A","#E8670A",1,1)}</defs>{_SH}<path d="M66 26 Q86 34 82 48 L28 90 Q16 88 14 76 Z" fill="url(#ca1)"/><path d="M42 62 L54 68 M32 72 L42 78 M56 46 L66 52" stroke="#FFD2A0" stroke-width="3" stroke-linecap="round"/><path d="M72 22 L68 6 M76 28 L92 18 M74 22 L84 6" stroke="#3DA35D" stroke-width="6" stroke-linecap="round"/>{_HL(64,36,8,3,35)}',
 "poulet": lambda c: f'<defs>{_g("pl1","#F0A25A","#B65E1B")}</defs>{_SH}<path d="M62 12 Q96 18 90 50 Q84 70 60 66 L42 80 Q36 90 28 86 Q18 78 28 68 L38 54 Q30 26 62 12Z" fill="url(#pl1)"/><circle cx="22" cy="82" r="8" fill="#F8EEDD"/><circle cx="33" cy="91" r="7" fill="#F8EEDD"/>{_HL(60,28,10,4,-30)}',
 "steak": lambda c: f'<defs>{_g("st1","#D9604E","#8E2A1F")}</defs>{_SH}<path d="M12 46 Q12 22 40 22 Q56 12 76 24 Q92 34 88 56 Q84 78 58 80 Q40 88 24 76 Q10 66 12 46Z" fill="#F4D9C0"/><path d="M18 48 Q18 28 42 28 Q56 20 72 30 Q84 38 82 56 Q78 72 58 74 Q42 80 28 70 Q16 62 18 48Z" fill="url(#st1)"/><path d="M34 42 L52 58 M48 36 L66 52 M26 56 L40 68" stroke="#5B1A12" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>{_HL(34,38,6,3,-30)}',
 "pain": lambda c: f'<defs>{_lg("pa1","#F2C77E","#C98A3E")}</defs>{_SH}<path d="M12 54 Q10 26 34 26 Q42 16 56 22 Q64 14 74 22 Q92 26 88 52 V82 Q88 90 80 90 H20 Q12 90 12 82Z" fill="url(#pa1)"/><path d="M20 54 Q20 34 36 34 H70 Q82 34 80 52 V80 H20Z" fill="#FBE7BE"/><circle cx="36" cy="52" r="2.2" fill="#D9A55A"/><circle cx="56" cy="46" r="2.2" fill="#D9A55A"/><circle cx="66" cy="64" r="2.2" fill="#D9A55A"/><circle cx="42" cy="68" r="2.2" fill="#D9A55A"/>',
 "riz": lambda c: f'<defs>{_g("ri1","#FFFFFF","#E6E6EE")}{_lg("ri2","#5A8FD0","#2B4F8A")}</defs>{_SH}<path d="M10 54 H90 Q88 86 50 90 Q12 86 10 54Z" fill="url(#ri2)"/><path d="M14 54 Q18 22 50 20 Q82 22 86 54Z" fill="url(#ri1)"/><path d="M30 40 l5 -3 M46 30 l5 -3 M62 38 l5 -3 M38 48 l5 -3 M56 46 l5 -3 M72 48 l5 -3" stroke="#D2D2DC" stroke-width="3" stroke-linecap="round"/>',
 "noix": lambda c: f'<defs>{_g("no1","#D9A56A","#8A5A2B")}</defs>{_SH}<path d="M50 12 Q84 14 88 48 Q88 80 50 90 Q12 80 12 48 Q16 14 50 12Z" fill="url(#no1)"/><path d="M50 12 Q56 50 50 90" stroke="#6B431B" stroke-width="3.5" fill="none"/><path d="M30 34 Q40 44 30 58 M70 34 Q60 44 70 58" stroke="#6B431B" stroke-width="3" fill="none" stroke-linecap="round"/>{_HL(34,30,8,4,-30)}',
 "yaourt": lambda c: f'<defs>{_lg("ya1","#FFFFFF","#DCE6F2")}</defs>{_SH}<path d="M24 34 H76 L70 90 Q70 94 64 94 H36 Q30 94 30 90Z" fill="url(#ya1)"/><rect x="20" y="26" width="60" height="10" rx="4" fill="#5AA9E6"/><path d="M32 52 H68 L66 74 H34Z" fill="#5AA9E6"/><circle cx="50" cy="63" r="5" fill="#fff"/>',
 "soda": lambda c: f'<defs>{_lg("so1","#FF6B6B","#B4152B",1,0)}</defs>{_SH}<path d="M30 20 H70 L72 86 Q72 92 66 92 H34 Q28 92 28 86Z" fill="url(#so1)"/><rect x="30" y="14" width="40" height="8" rx="3" fill="#C9D2DE"/><path d="M30 46 Q50 36 70 50 V64 Q50 52 30 62Z" fill="#fff" opacity=".9"/>{_HL(38,44,3,18,0)}',
 "pizza": lambda c: f'<defs>{_g("pz1","#FFD27A","#F0A030")}</defs>{_SH}<path d="M50 90 L10 26 Q50 6 90 26Z" fill="url(#pz1)"/><path d="M10 26 Q50 6 90 26" stroke="#C9822E" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="38" cy="38" r="7.5" fill="#C8392B"/><circle cx="62" cy="38" r="7.5" fill="#C8392B"/><circle cx="50" cy="58" r="7.5" fill="#C8392B"/>',
 "frites": lambda c: f'{_SH}<path d="M30 40 L34 22 M40 38 L42 14 M50 38 L52 12 M60 38 L58 16 M70 40 L66 20" stroke="#F7C948" stroke-width="7" stroke-linecap="round"/><path d="M24 40 H76 L70 90 Q70 94 64 94 H36 Q30 94 30 90Z" fill="#E5384D"/><path d="M34 56 H66" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
 "donut": lambda c: f'<defs>{_g("do1","#FF9EC4","#D9568A")}{_g("do2","#E8B27A","#B47A3E")}</defs>{_SH}<circle cx="50" cy="52" r="38" fill="url(#do2)"/><circle cx="50" cy="48" r="36" fill="url(#do1)"/><circle cx="50" cy="48" r="11" fill="#F6E9D8"/><path d="M26 36 l7 3 M64 30 l6 6 M72 56 l-8 2 M34 66 l6 -4 M54 70 l2 -8 M44 26 l-2 8" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>',
 "biere": lambda c: f'<defs>{_lg("bi1","#FFD36A","#E09A12")}</defs>{_SH}<path d="M22 28 H66 V82 Q66 90 58 90 H30 Q22 90 22 82Z" fill="url(#bi1)"/><path d="M66 38 H78 Q86 38 86 48 V62 Q86 72 76 72 H66" stroke="#C9D2DE" stroke-width="6" fill="none"/><path d="M20 28 Q22 12 34 16 Q40 8 50 14 Q62 8 68 20 Q70 28 66 30 H22Z" fill="#FFFFFF"/>{_HL(30,56,3,16,0)}',
})


# ================================================================ Silhouette « schéma » : torse nu, ventre repéré par un mètre
def _homme_corps(c):
    return (f'<defs>{_lg("hc1","#F8D6B6","#E2A97F",1,1)}{_lg("hc2","#2B3A55","#1B2740")}</defs>'
            f'<path d="M7 33 Q-2 40 2 58 L3 74 Q3 79 8 79 Q13 79 13 74 L17 58 L21 40Z" fill="url(#hc1)"/><path d="M93 33 Q102 40 98 58 L97 74 Q97 79 92 79 Q87 79 87 74 L83 58 L79 40Z" fill="url(#hc1)"/>'
            f'<path d="M30 25 Q50 19 70 25 Q82 30 81 46 L79 58 Q87 68 78 77 Q50 87 22 77 Q13 68 21 58 L19 46 Q18 30 30 25Z" fill="url(#hc1)"/>'
            f'<path d="M34 38 Q50 46 66 38 M50 40 V56" stroke="#D49A70" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="50" cy="66" r="1.6" fill="#C58A62"/>'
            f'<rect x="44" y="17" width="12" height="9" fill="#EBBF98"/><circle cx="50" cy="10" r="9" fill="url(#hc1)"/>'
            f'<path d="M25 78 H75 L73 92 H54 L50 84 L46 92 H27Z" fill="url(#hc2)"/><path d="M29 92 H46 L45 100 H31Z M54 92 H71 L69 100 H55Z" fill="#EBBF98"/>'
            f'<ellipse cx="50" cy="67" rx="28" ry="8" fill="none" stroke="{c["acc"]}" stroke-width="3" stroke-dasharray="6 3.4"/>')
ILLU["homme_corps"] = _homme_corps
