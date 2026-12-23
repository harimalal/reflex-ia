import json
S=[('hook',[('h1','Claude a trois niveaux.','Claude a 3 niveaux.'),('h2','Et tu restes au premier.',None)]),
 ('gps',[('g1','Pense à un GPS.',None),
  ('g2','Niveau un, le prompt : tu lui donnes chaque virage.','Niveau 1, le prompt : tu lui donnes chaque virage.'),
  ('g3','Niveau deux, le skill : ton itinéraire enregistré.','Niveau 2, le skill : ton itinéraire enregistré.'),
  ('g4',"Niveau trois, l'agent : tu donnes la destination. Il conduit.","Niveau 3, l'agent : tu donnes la destination. Il conduit."),
  ('g5','Maintenant, en vrai.',None)]),
 ('prompt',[('p1','Le prompt. Un client te met deux étoiles.','Le prompt. Un client te met 2 étoiles.'),
  ('p2','Tu demandes une réponse calme. Il écrit.',None),
  ('p3','Mais la semaine prochaine, tu réexpliques tout.',None)]),
 ('skill',[('k1','Le skill. Tu ranges la recette une fois, dans un dossier.',None),
  ('k2',"Un nom, quand l'utiliser, les étapes.",None),
  ('k3','Ensuite, une commande suffit : slash récap ventes.','Ensuite, une commande suffit : /recap-ventes.'),
  ('k4','Et ton récap sort, toujours au même format.',None)]),
 ('agent',[('a1','L\'agent. Tu dis juste : prépare mon salon de jeudi.','L\'agent. Tu dis juste : «prépare mon salon de jeudi».'),
  ('a2','Il ouvre ton agenda, trouve tes clients, rédige les invitations, coche ta liste.',None),
  ('a3','Toi, tu as juste donné la destination.',None)]),
 ('fin',[('e1','Alors, tu restes au niveau un ?','Alors, tu restes au niveau 1 ?'),('e2','Enregistre-le.',None)])]
cfg={"model":"gemini-3.8-flash-tts","voice":"Sadachbia","asr_model":"gemini-3.5-flash","gap_sentence":0.2,"lead":0.05,"tail":0.15,"une_prise":True,
 "style":"Dis ce texte de façon très enjouée, pleine d'énergie, avec le sourire dans la voix, un rythme vif, du punch sur les mots forts et du suspense quand il y a des points de suspension : ",
 "_note":"Reel n°32 v2 voix : GPS d'abord, puis escalier et 3 exemples.","scenes":[]}
for sid,ss in S:
  cfg['scenes'].append({"id":sid,"bg":"#F4F2FB","caption":True,"min":0,"after":0.2,
   "sentences":[{"id":i,"voice":v,"cap":(c or v)} for i,v,c in ss]})
json.dump(cfg,open('story.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(sum(len(v.split()) for _,ss in S for _,v,_ in ss),'mots')
