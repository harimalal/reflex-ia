import json,os
H=os.path.dirname(os.path.abspath(__file__)); o=H+'/assets/'
open(H+'/donnees.js','w').write('window.PZ='+open(o+'puzzle.json').read()+';window.LT='+open(o+'lettres.json').read()+';window.ANC='+open(o+'ancres.json').read()+';window.CLI='+open(o+'clients.json').read()+';window.OND='+open(o+'ondes.json').read()+';window.BON='+open(o+'bonbon.json').read()+';')
