import json,os,base64,wave,re,urllib.request
H=os.path.dirname(os.path.abspath(__file__)); P=json.load(open(H+'/../phrases.json'))['phrases']
style="Raconte cette histoire vraie à une amie, comme un petit conte malicieux : voix souriante et complice, rythme vif mais chaque mot bien articulé, une vraie surprise sur les chiffres, et une courte pause nette après chaque phrase : "
t='\n\n'.join(p['voice'].replace('Hexa','Exa').replace('Geeraert','Guérart') for p in P)
body={'contents':[{'parts':[{'text':style+t}]}],'generationConfig':{'responseModalities':['AUDIO'],'speechConfig':{'voiceConfig':{'prebuiltVoiceConfig':{'voiceName':'Sadachbia'}}}}}
q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent',data=json.dumps(body).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
d=json.load(urllib.request.urlopen(q,timeout=110)); p=d['candidates'][0]['content']['parts'][0]['inlineData']; m=re.search(r'rate=(\d+)',p['mimeType']); 
os.makedirs(H+'/audio/essais',exist_ok=True)
w=wave.open(H+'/audio/voice-raw/prise-4.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(int(m.group(1)) if m else 24000); w.writeframes(base64.b64decode(p['data'])); w.close(); print(d.get('usageMetadata'))
