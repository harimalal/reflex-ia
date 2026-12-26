import json,os,base64,re,wave,urllib.request
M=json.load(open('../../2026-12-26_reel-journal-decembre/son/story.json'));T=open('voix.txt').read()
st="Lis ce texte comme un ami malin qui te prévient d'un piège : complice, vif, avec du relief et un léger sourire. Chaque mot est bien articulé, et tu marques une vraie pause entre les phrases : "
b={'contents':[{'parts':[{'text':st+T}]}],'generationConfig':{'responseModalities':['AUDIO'],'speechConfig':{'voiceConfig':{'prebuiltVoiceConfig':{'voiceName':M['voice']}}}}}
q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent'%M['model'],data=json.dumps(b).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
d=json.load(urllib.request.urlopen(q,timeout=170));p=d['candidates'][0]['content']['parts'][0]['inlineData'];r=int((re.search(r'rate=(\d+)',p['mimeType']) or [0,24000])[1])
with wave.open('prise.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(r);w.writeframes(base64.b64decode(p['data']))
print(M['voice'],M['model'],d.get('usageMetadata',{}).get('candidatesTokenCount'))
