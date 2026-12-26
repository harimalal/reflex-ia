import re,json
S='/tmp/claude-0/-home-user-reflex-ia/e82fb097-23ce-5cff-acb1-83ca43b635e7/scratchpad/pk/ic/iconify-json-logos-1.2.21/package/icons.json'
d=json.load(open(S));b=d['icons']['bolt-icon'];w=b.get('width',d.get('width',256))
open('../assets/logos/bolt.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {b["height"]}">{b["body"]}</svg>')
o={n:open(f'../assets/logos/{f}.svg').read() for n,f in dict(Lovable='lovable-color',Replit='replit-color',v0='v0',Bolt='bolt').items()}
json.dump(o,open('logos.json','w'));open('logos.js','w').write('const LG='+json.dumps(o))
