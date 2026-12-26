import re,html
B='/home/user/reflex-ia/CONTENT/'; s=open(B+'2026-12-26_lot-cas-pratiques/ressources/CLAUSE_questions-avant-de-signer.html').read()
tete=s[:s.index('<main')]; script=''.join(re.findall(r'<script.*?</script>',s,re.S)); q0=re.search(r'<div class="?q.*?</div>',s,re.S).group(0)
def page(titre,corps,f):
    t=re.sub(r'<title>.*?</title>',f'<title>{titre}</title>',tete,flags=re.S)
    open(B+'2026-12-26_lot-claude-fonctions/ressources/'+f,'w').write(t+f'<main><h1>{titre}</h1>{corps}</main>{script}')
def Q(t): return re.sub(r'(<p[^>]*>).*?(</p>)',lambda m:m.group(1)+html.escape(t)+m.group(2),q0,count=1,flags=re.S)
