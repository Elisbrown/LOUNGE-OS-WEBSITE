import json,sys
p=json.load(open('payload.json'));C=json.load(open('catids.json'))
mode=sys.argv[1]  # create|update
names=json.load(open('names.json')) if mode=='update' else {}
items=[]
for a in p['arts']:
    en,_,fr,_=p['cats'][a['cat']]; cid=C[en if a['lang']=='en' else fr]
    d=dict(k=a['key']+'|'+a['lang'],title=a['title'],category=cid,content=a['content'],status='Published')
    if mode=='update': d['name']=names[d['k']]['name']
    items.append(d)
batches=[];cur=[];size=0
for it in items:
    s=len(json.dumps(it,ensure_ascii=False))
    if cur and size+s>45000: batches.append(cur);cur=[];size=0
    cur.append(it);size+=s
batches.append(cur)
for i,b in enumerate(batches):
    js=("const H={'Content-Type':'application/json','Accept':'application/json','X-Frappe-CSRF-Token':window.csrf_token};const B="+json.dumps(b,ensure_ascii=False)+";const out={};for(const it of B){const k=it.k;delete it.k;const nm=it.name;const r=await fetch(nm?'/api/resource/HD Article/'+nm:'/api/resource/HD Article',{method:nm?'PUT':'POST',headers:H,body:JSON.stringify(it)});const j=await r.json();out[k]=j.data?j.data.name:('ERR '+JSON.stringify(j).slice(0,200));}JSON.stringify(out)")
    open(f'{mode}_{i}.js','w').write(js)
print(len(batches),[len(b) for b in batches])
