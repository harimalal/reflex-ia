"""Une seule prise Sadachbia pour tout le texte -> prise-N.wav (clé lue dans l'environnement, jamais affichée)."""
import json,os,base64,re,wave,urllib.request,sys
T="""Ton IA perd le fil ? Le début se défait.

Au début, tu lui dis : cinq cents euros, maximum.

Une heure après, elle t'en propose neuf cents.

Mais à chaque message, elle relit tout, depuis le début.

Sauf que sa place est limitée. Plus c'est long, plus elle lit mal.

Et le début finit résumé, ou coupé.

Trois gestes, ce soir. Un : un sujet, une conversation.

Deux : avant de repartir, écris : « Résume ce qu'on a décidé, pour repartir dans une nouvelle conversation. »

Tu copies, tu colles.

Trois : ce qui ne change jamais, mets-le dans un projet.

Et là, ton IA tient le fil.

Écris FIL en commentaire, je t'envoie la phrase."""
st="Lis ce texte comme un ami malin qui montre un truc utile, avec le sourire et du relief. Le débit est vif mais chaque mot est bien articulé, et tu marques une courte pause entre les phrases : "
S=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/modele.json'))
body={'contents':[{'parts':[{'text':st+T}]}],'generationConfig':{'responseModalities':['AUDIO'],'speechConfig':{'voiceConfig':{'prebuiltVoiceConfig':{'voiceName':S['voice']}}}}}
q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent'%S['model'],data=json.dumps(body).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
r=json.load(urllib.request.urlopen(q,timeout=170));p=r['candidates'][0]['content']['parts'][0]['inlineData'];hz=int((re.search(r'rate=(\d+)',p['mimeType']) or [0,24000])[1]);u=r.get('usageMetadata',{})
with wave.open(sys.argv[1],'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(hz);w.writeframes(base64.b64decode(p['data']))
print({k:v for k,v in u.items() if 'Count' in k})
