import json,os,base64,re,wave,subprocess,urllib.request,sys
S=json.load(open('story.json')); T='\n\n'.join(s['sentences'][0]['voice'] for s in S['scenes'])
for k,st in enumerate(["Lis ce texte comme une présentatrice de journal souriante et malicieuse, avec du relief. Le débit est posé, chaque mot est bien articulé, jamais précipité, et tu marques une vraie pause entre les phrases : "]):
    body={'contents':[{'parts':[{'text':st+T}]}],'generationConfig':{'responseModalities':['AUDIO'],'speechConfig':{'voiceConfig':{'prebuiltVoiceConfig':{'voiceName':S['voice']}}}}}
    q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent'%S['model'],data=json.dumps(body).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    p=json.load(urllib.request.urlopen(q,timeout=170))['candidates'][0]['content']['parts'][0]['inlineData'];r=int((re.search(r'rate=(\d+)',p['mimeType']) or [0,24000])[1])
    f=f'audio/voice-raw/prise-posee.wav'
    with wave.open(f,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(r);w.writeframes(base64.b64decode(p['data']))
