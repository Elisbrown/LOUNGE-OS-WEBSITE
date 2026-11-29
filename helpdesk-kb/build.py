import yaml, glob, re, json, os, markdown, html
SITE='/home/user/lounge-os-website/scripts/site/content'
SCREENS='/home/user/lounge-os-website/images/screens'
NEW='/tmp/claude-0/kb/new'
TUT=json.load(open('/tmp/claude-0/kb/tutorials.json'))

CATS = {  # key: (en name, en desc, fr name, fr desc)
 'start':('Get started','Create your account, install LoungeOS and set up your business.','Bien démarrer','Créez votre compte, installez LoungeOS et configurez votre établissement.'),
 'types':('LoungeOS by business type','How LoungeOS works for your kind of business.',"LoungeOS par type d'activité","Comment LoungeOS fonctionne pour votre type d'activité."),
 'selling':('Selling','The till, tables, kitchen and bar, bills, tabs, delivery, QR ordering and hotel rooms.','Vendre','La caisse, les tables, la cuisine et le bar, les additions, les comptes, la livraison, la commande QR et les chambres.'),
 'stock':('Products and stock','Products, categories, stock, suppliers and deliveries.','Produits et stocks','Produits, catégories, stocks, fournisseurs et réceptions.'),
 'team':('Team, shifts and payroll','Staff, roles, sign-in, shifts and cash control, payroll and branches.','Équipe, services et paie','Personnel, rôles, connexion, services et caisse, paie et sites.'),
 'money':('Money and reports','Dashboard, reports, sales emails, expenses and accounting.','Argent et rapports','Tableau de bord, rapports, emails de ventes, dépenses et comptabilité.'),
 'devices':('Devices, printing and offline','Phones, tablets, printers, offline selling, sync and backups.','Appareils, impression et hors ligne','Téléphones, tablettes, imprimantes, vente hors ligne, synchronisation et sauvegardes.'),
 'billing':('Plans and billing','Plans, the free trial, paying, invoices and changing plan.','Formules et facturation',"Formules, essai gratuit, paiement, factures et changement de formule."),
 'support':('Troubleshooting and support','Fix common problems and reach the LoungeOS team.','Dépannage et assistance',"Résoudre les problèmes courants et joindre l'équipe LoungeOS."),
}
HELPCAT = {'accounting':'money','add-products-and-categories':'stock','add-your-team':'team','backups-and-your-data':'devices','branches':'team','cancel-refund-approvals':'selling','create-your-account':'start','dashboard-and-reports':'money','expenses':'money','install-loungeos':'start','kitchen-and-bar-screens':'selling','make-a-sale':'selling','offline-and-sync':'devices','pay-later-customer-tabs':'selling','payment-methods-and-receipts':'start','phone-app':'devices','plans-and-billing':'billing','qr-table-ordering':'selling','split-move-notes-guests':'selling','stock-and-suppliers':'stock','tables-and-floors':'selling','troubleshooting':'support'}
TUTCAT = {'setup':'start','sale':'selling','delivery':'selling','kitchen':'selling','tabs':'selling','receive':'stock','product':'stock','staff':'team','expense':'money','cashier-day':'team','day':'money','device-blocked':'support','support-access':'support','sales-emails':'money'}
FIXES = {
 "they get an invitation and can then sign in to the web app and the phone app with their own account.":"they get a welcome email with their password and can then sign in to the web app, the phone app and the tills (see [[link:staff-sign-in]]).",
 "la personne reçoit une invitation et peut ensuite se connecter à l'application web et à l'application mobile avec son propre compte.":"la personne reçoit un email de bienvenue avec son mot de passe et peut ensuite se connecter à l'application web, à l'application mobile et aux caisses (voir [[link:staff-sign-in]]).",
 "Email alerts are coming and are not in the app yet.":"Owners can also get their sales by email every day, week or month: see [[link:tut-sales-emails]].",
 "Les alertes par e-mail arrivent bientôt et ne sont pas encore dans l'application.":"Les propriétaires peuvent aussi recevoir leurs ventes par email chaque jour, semaine ou mois : voir [[link:tut-sales-emails]].",
}
arts = {}  # (key, lang) -> dict(title, cat, md or html, order)
url2key = {}

def fm_split(t):
    _, fm, body = t.split('---', 2)
    return yaml.safe_load(fm), body

# website help
for lang in ('en','fr'):
    for f in sorted(glob.glob(f'{SITE}/{lang}/help/*.md')):
        fm, body = fm_split(open(f).read())
        key = os.path.basename(f)[:-3] if lang=='en' else fm['alternates']['en'].strip('/').split('/')[-1]
        url2key[fm['url']] = key
        body = f"{fm['lead']}\n\n" + body
        for a,b in FIXES.items(): body = body.replace(a,b)
        arts[(key,lang)] = dict(title=fm['h1'], cat=HELPCAT[key], md=body, order=fm.get('order',9))
# business types
TYPES = [('lounge','lounge-pos','logiciel-gestion-bar-lounge'),('restaurant','restaurant-pos','logiciel-caisse-restaurant'),('cafe','cafe-pos','logiciel-caisse-fast-food'),('hotel','hotel-pos','logiciel-gestion-hotel'),('retail','retail-pos','logiciel-caisse-boutique'),('supermarket','supermarket-pos','logiciel-caisse-supermarche'),('pharmacy','pharmacy-pos','logiciel-gestion-pharmacie'),('hardware','hardware-store-pos','logiciel-caisse-quincaillerie'),('wholesale','wholesale-pos','logiciel-gestion-commerce-de-gros')]
TYPE_NAMES = {'lounge':('lounges, bars and nightclubs','lounges, bars et boîtes de nuit'),'restaurant':('restaurants','restaurants'),'cafe':('fast food, cafés and eateries','fast-foods, cafés et snacks'),'hotel':('hotels and guest houses','hôtels et auberges'),'retail':('clothes, shoes and boutiques','boutiques de vêtements et chaussures'),'supermarket':('supermarkets and groceries','supermarchés et épiceries'),'pharmacy':('pharmacies','pharmacies'),'hardware':('hardware stores','quincailleries'),'wholesale':('wholesale','commerce de gros')}
STEPS = {
 'en':"## Get started as a {name}\n\n1. Create your account at app.loungeos.app (see [[link:create-your-account]]).\n2. In the setup wizard, tap **{label}** (and any other type you also run).\n3. Add your products, team and payment methods, then make your first sale (see [[link:tut-sale]]).\n",
 'fr':"## Démarrer\n\n1. Créez votre compte sur app.loungeos.app (voir [[link:create-your-account]]).\n2. Dans l'assistant de démarrage, touchez **{label}** (et tout autre type que vous exercez aussi).\n3. Ajoutez vos produits, votre équipe et vos moyens de paiement, puis faites votre première vente (voir [[link:tut-sale]]).\n",
}
LABELS = json.load(open('/home/user/loungeos/src/locales/en.json'))['setup']['types'], json.load(open('/home/user/loungeos/src/locales/fr.json'))['setup']['types']
for i,(bt, en, fr) in enumerate(TYPES):
    for lang, path in (('en', f'{SITE}/en/solutions/{en}.md'), ('fr', f'{SITE}/fr/pages/{fr}.md')):
        fm, body = fm_split(open(path).read())
        url2key[fm['url']] = 'type-'+bt
        feats = '\n'.join(f"- **{x[1]}**: {x[2]}" if lang=='en' else f"- **{x[1]}** : {x[2]}" for x in fm.get('features',[]))
        body = re.sub(r'\[\[cta\]\]', '', body)
        label = (LABELS[0] if lang=='en' else LABELS[1])[bt]
        md = f"{fm['lead']}\n\n## {fm['features_title']}\n\n{feats}\n\n{body}\n\n" + STEPS[lang].format(name=TYPE_NAMES[bt][0].rstrip('s'), label=label)
        md = md.replace("## Get started as a {}".format(TYPE_NAMES[bt][0].rstrip('s')), "## Get started")
        title = ('LoungeOS for ' + TYPE_NAMES[bt][0]) if lang=='en' else ('LoungeOS pour les ' + TYPE_NAMES[bt][1] if bt!='wholesale' else 'LoungeOS pour le commerce de gros')
        arts[('type-'+bt, lang)] = dict(title=title, cat='types', md=md, order=10+i, image=fm.get('image'), image_alt=fm.get('image_alt'))
# tutorials
for t in TUT:
    for lang in ('en','fr'):
        parts = [f"<p>{html.escape(t['summary'][lang])}</p>"]
        intro = {'en':'Follow these steps. On each picture, the place to press is ringed in amber. You can also open this tutorial in the app: <strong>Knowledge Base</strong> (Help) in the side menu.','fr':"Suivez ces étapes. Sur chaque image, l'endroit où appuyer est entouré en orange. Vous pouvez aussi ouvrir ce tutoriel dans l'application : <strong>Base de connaissances</strong> (Aide) dans le menu."}[lang]
        parts.append(f"<p>{intro}</p>")
        for n, s in enumerate(t['steps'], 1):
            img = s.get('imageFr') if lang=='fr' and s.get('imageFr') else s['image']
            word = 'Step' if lang=='en' else 'Étape'
            parts.append(f"<h2>{word} {n}: {html.escape(s['title'][lang])}</h2>" if lang=='en' else f"<h2>{word} {n} : {html.escape(s['title'][lang])}</h2>")
            parts.append(f"<p>{html.escape(s['body'][lang])}</p>")
            parts.append(f'<p><img src="https://app.loungeos.app{img}" alt="{html.escape(s["title"][lang])}"></p>')
        title = ('Tutorial: ' if lang=='en' else 'Tutoriel : ') + t['title'][lang]
        arts[('tut-'+t['id'], lang)] = dict(title=title, cat=TUTCAT[t['id']], html='\n'.join(parts), order=50)
# new
for f in sorted(glob.glob(f'{NEW}/*.md')):
    lang = os.path.basename(f)[:2]
    fm, body = fm_split(open(f).read())
    arts[(fm['key'], lang)] = dict(title=fm['title'], cat=fm['cat'], md=body, order=0 if fm['key'] in ('feature-overview','business-types') else 30)

def img(name, alt, cap=''):
    p = f'{SCREENS}/{name}.webp'
    if not os.path.exists(p): raise SystemExit('missing image '+name)
    c = f"<br><em>{html.escape(cap)}</em>" if cap else ''
    return f'<p><img src="https://loungeos.app/images/screens/{name}.webp" alt="{html.escape(alt)}">{c}</p>'

def render(a, key, lang, links):
    if 'html' in a: h = a['html']
    else:
        md = a['md']
        md = re.sub(r'\[\[phones:(.+?)\]\]', lambda m: '\n\n'.join(img(*[x.strip() for x in p.split('|')][:3]) for p in m.group(1).split(';;')), md)
        md = re.sub(r'\[\[figure:(.+?)\]\]', lambda m: img(*[x.strip() for x in m.group(1).split('|')][:3]), md)
        md = re.sub(r'\[\[cards:(.+?)\]\]', lambda m: '\n'.join(f"- [[urlkey:{u.strip()}]]" for u in m.group(1).split(',') if u.strip()), md)
        md = md.replace('[[typelist]]', '\n'.join(f"- [[link:type-{bt}]]" for bt,_,_ in TYPES))
        if a.get('image'): md = f"[[figure:{a['image']}|{a['image_alt']}]]\n\n" + md
        md = re.sub(r'\[\[figure:(.+?)\]\]', lambda m: img(*[x.strip() for x in m.group(1).split('|')][:3]), md)
        h = markdown.markdown(md, extensions=['extra','sane_lists'])
    def kl(k):
        if (k,lang) not in arts: raise SystemExit(f'bad link {k} in {key}')
        return f'<a href="{links(k,lang)}">{html.escape(arts[(k,lang)]["title"])}</a>'
    h = re.sub(r'\[\[link:([\w-]+)\]\]', lambda m: kl(m.group(1)), h)
    h = re.sub(r'\[\[urlkey:(\S+?)\]\]', lambda m: kl(url2key[m.group(1)]) if m.group(1) in url2key else f'<a href="https://loungeos.app{m.group(1)}">loungeos.app{m.group(1)}</a>', h)
    def href(m):
        u = m.group(1)
        if u in url2key and (url2key[u],lang) in arts: return f'href="{links(url2key[u],lang)}"'
        if u.startswith('/'): return f'href="https://loungeos.app{u}"'
        return m.group(0)
    h = re.sub(r'href="([^"]+)"', href, h)
    h = h.replace('<table>', '<table border="1" cellpadding="6">')
    return h
if __name__ == '__main__':
    import sys
    names = json.load(open('/tmp/claude-0/kb/names.json')) if os.path.exists('/tmp/claude-0/kb/names.json') else {}
    links = lambda k,l: names.get(f'{k}|{l}', {}).get('url', f'#{k}-{l}')
    out = []
    for (k,l),a in sorted(arts.items(), key=lambda x:(x[0][1], list(CATS).index(x[1]['cat']), x[1]['order'], x[1]['title'])):
        out.append(dict(key=k, lang=l, cat=a['cat'], title=a['title'], content=render(a,k,l,links)))
    json.dump(dict(cats=CATS, arts=out), open('/tmp/claude-0/kb/payload.json','w'), ensure_ascii=False)
    from collections import Counter
    print(len(out), Counter((x['lang'],x['cat']) for x in out))
    missing = [k for (k,l) in arts if (k,'fr' if l=='en' else 'en') not in arts]; print('unpaired', missing)
