import json,subprocess,re,concurrent.futures as cf
def g(u):
  for _ in range(3):
    try: return json.loads(subprocess.run(['curl','-s','-m','40',u],capture_output=True).stdout)
    except Exception: pass
  return {}
def tid(x): return re.search(r'/teams/(\d+)',(x.get('team')or{}).get('$ref','') or '/teams/0').group(1)
J=[]
for l in('eng.1','uefa.champions','eng.fa','eng.league_cup','uefa.europa'):
  d=g(f'https://site.api.espn.com/apis/site/v2/sports/soccer/{l}/teams/364/schedule')
  for e in d.get('events',[]):
    if e['date']>'2026-08-01' and e['competitions'][0]['status']['type']['completed']:
      J.append((l,e['id'],e['date'],e['name'],next((x.get('score')or{}).get('displayValue') for x in e['competitions'][0]['competitors'] if x['team']['id']=='364')))
def pl(j):
  l,i=j[:2];a=[];n=1
  while 1:
    q=g(f'https://sports.core.api.espn.com/v2/sports/soccer/leagues/{l}/events/{i}/competitions/{i}/plays?limit=300&page={n}')
    a+=q.get('items',[])
    if n>=q.get('pageCount',0):return j,a
    n+=1
out=[]
with cf.ThreadPoolExecutor(5) as ex:
  for j,a in ex.map(pl,sorted(J,key=lambda x:x[2])):
    k=0
    for n,x in enumerate(a):
      if x.get('scoringPlay') and tid(x)=='364':
        k+=1; b=[]
        for y in reversed(a[max(0,n-60):n]):
          t=y['type']['text']
          if not y.get('fieldPositionX'): continue
          if tid(y)!='364':
            if t in('Save','Blocked Pass','Attempted tackle','Aerial','Foul','Ball touch','Tackle','Clear'): 
              if t in('Tackle','Clear'):break
              continue
            break
          b.append(y)
          if t in('Throw In','Free Kick','Goal Kick','Interception','Tackle'):break
        b=b[::-1]
        out.append(dict(m=j,goal=x,build=b)); print(j[0],j[2][:10],j[3],x['clock']['displayValue'],len(b),[y['type']['text'] for y in b][-8:],x['text'][:170])
    print('==',j[3],'LFC',j[4],'found',k,'plays',len(a),'xy',sum(bool(y.get('fieldPositionX')) for y in a))
json.dump(out,open('goals.json','w'))
