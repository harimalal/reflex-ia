import json,urllib.request as u,re
def call(a,s=None):
    q=u.Request('https://mcp.data.gouv.fr/mcp',data=json.dumps({'jsonrpc':'2.0','id':2,'method':'tools/call','params':{'name':'query_resource_data','arguments':a}}).encode(),headers={'content-type':'application/json','accept':'application/json, text/event-stream'})
    t=u.urlopen(q,timeout=40).read().decode();return t
a=dict(resource_id="34ca3062-5d5f-4295-869d-546e0d4a81d9",filter_column="annee",filter_value="2026",page_size=100)
b=dict(a,resource_id="b34a6b36-2908-4ed3-99f9-85051a0299a6")
for n,x in(('A',a),('B',b)):
    t=call(x);open(f'dep-{n}.txt','w').write(t);print(n,len(t),t[:900])
