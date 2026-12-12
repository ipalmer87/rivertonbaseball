"""Add the Snack Shack page (laid out like the Umpires page) to the TeamSnap layouts, and a
Snack Shack link to the About Us section menu on every About page. Text comes from the old
site's Snack Shack page. Run once, then `node convert.mjs && npm run build`."""
import json, re, pathlib

here = pathlib.Path(__file__).parent
L = here / 'layouts'
ICONS = here.parent / 'riverton-league' / 'icons'


def icon(name, cls):
    s = (ICONS / f'{name}.svg').read_text()
    s = re.sub(r'<!--.*?-->', '', s, flags=re.S)
    body = re.search(r'>(.*)</svg>', s, re.S).group(1)
    body = re.sub(r'\s*/>', '></path>', body)  # placeholder, fixed below
    # Self-closing tags -> explicit end tags, matching the extracted layouts.
    body = re.sub(r'<(path|circle|line|rect|polyline)([^>]*)></path>', r'<\1\2></\1>', body)
    body = re.sub(r'\s+', ' ', body).replace('> <', '><').strip()
    return (f'<svg class="rb-icon {cls}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" '
            f'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
            f'stroke-linejoin="round">{body}</svg>')


SNACK_HREF = '/about/snack-shack/'
NAV_OFF = 'flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1a1a1a] hover:text-gray-900 dark:hover:text-white'
NAV_ON = 'flex items-center gap-3 px-4 py-3 rounded-xl transition-all bg-riverton-purple text-white shadow-lg'


def snack_link(active):
    cur = ' aria-current="page"' if active else ''
    return (f'<a href="{SNACK_HREF}"{cur} class="{NAV_ON if active else NAV_OFF}">{icon("utensils-crossed", "w-5 h-5")}'
            f'<span class="font-semibold">Snack Shack</span></a>')


def add_to_nav(html, active=False):
    if SNACK_HREF in html:
        return html
    # Goes right after the Umpires link.
    m = re.search(r'(<a href="/about/umpires/".*?</a>)', html, re.S)
    return html[:m.end()] + snack_link(active) + html[m.end():]


for slug in ['about', 'umpires', 'fields', 'contact']:
    p = L / f'{slug}.json'
    d = json.loads(p.read_text())
    d['cols'][0]['modules'][0] = add_to_nav(d['cols'][0]['modules'][0])
    p.write_text(json.dumps(d, indent=1))

ump = json.loads((L / 'umpires.json').read_text())
nav = ump['cols'][0]['modules'][0]
nav = nav.replace(' aria-current="page"', '').replace(f'class="{NAV_ON}"', f'class="{NAV_OFF}"')
nav = nav.replace(snack_link(False), snack_link(True))

up = '/wp-content/uploads/sites/1781/2024/01/'
photos = [('baseball-smile-image-1.jpg', 'Riverton Baseball snack shack mascot'), ('hot-dog-1-1024x575.jpg', 'Hot dog'),
          ('churros.png', 'Churros'), ('grilling-1024x576.jpg', 'Food on the grill'),
          ('Palace-Theatre-Curbside-Candy.jpg', 'Candy'),
          ('mcdoanlds-soda-machine-091223-tout-cca1926696224fb4841c8a02bbaa90bc.jpg', 'Soda fountain')]

hero = ('<div class="bg-riverton-purple text-white p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">'
        "<div class=\"absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]\" aria-hidden=\"true\"></div>"
        '<div class="relative z-10 text-center space-y-4"><h2 class="text-3xl md:text-5xl font-black uppercase tracking-tight">Snack Shack</h2>'
        '<p class="text-xl text-purple-100 font-bold max-w-2xl mx-auto">Are You Ready To Join Our Snack Shack Team?</p>'
        '<p class="text-purple-100 max-w-2xl mx-auto">We’re on the lookout for our next snack shack superstar to join the winning team at the Riverton Baseball fields!</p></div></div>')

gallery = ('<div class="grid grid-cols-3 md:grid-cols-6 gap-3">' + ''.join(
    f'<img src="{up}{f}" alt="{a}" class="w-full aspect-square object-cover rounded-2xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm">'
    for f, a in photos) + '</div>')

cards = [
    ('heart-handshake', 'bg-pink-500/10', 'text-pink-500', 'Love the Game', 'If you’re a fan of baseball and good vibes, you’ll fit right in.'),
    ('user-plus', 'bg-blue-500/10', 'text-blue-500', 'Ages 14 and Up', 'You must be 14 years or older to join the snack shack team.'),
    ('star', 'bg-amber-500/10', 'text-amber-500', 'Snack Know-How', 'Have a knack for satisfying snack cravings? This job is a grand slam waiting to happen.'),
    ('map-pin', 'bg-green-500/10', 'text-green-500', 'At the Fields', 'Work the snack shack and grill right at the Riverton Baseball fields.'),
]
card_html = '<div class="grid md:grid-cols-2 gap-6">' + ''.join(
    f'<div class="bg-white dark:bg-[#151515] p-6 rounded-2xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm hover:shadow-md transition-all">'
    f'<div class="w-12 h-12 rounded-xl {bg} flex items-center justify-center mb-4">{icon(ic, "w-6 h-6 " + fg)}</div>'
    f'<h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{t}</h3>'
    f'<p class="text-gray-600 dark:text-riverton-silver text-sm leading-relaxed">{b}</p></div>'
    for ic, bg, fg, t, b in cards) + '</div>'

cta = ('<div class="bg-gray-900 dark:bg-black p-8 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden">'
       '<div class="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10 text-center md:text-left"><div class="space-y-4">'
       '<h3 class="text-2xl font-bold text-white uppercase tracking-tight">Snack Shack &amp; Grill</h3>'
       '<div class="flex items-center justify-center md:justify-start gap-4 text-purple-200"><div class="flex items-center gap-2">'
       + icon('circle-check-big', 'w-5 h-5 text-green-500') + '<p><span class="font-semibold">Minimum Age: 14</span></p></div></div>'
       '<p class="text-gray-400 max-w-md">Fill out our online application to join the team.</p></div>'
       '<a href="https://forms.gle/S5nNwTvdzBorjcbB8" target="_blank" rel="noopener noreferrer" class="bg-riverton-purple text-white px-8 py-4 rounded-2xl font-black text-center hover:bg-purple-700 transition-all shadow-lg flex items-center gap-2 shrink-0">'
       'Apply Now' + icon('external-link', 'w-5 h-5') + '</a></div></div>')

snack = {'slug': 'snack-shack', 'title': 'Snack Shack', 'rowClass': ump['rowClass'], 'section': ump['section'],
         'cols': [{'cls': ump['cols'][0]['cls'], 'modules': [nav]},
                  {'cls': ump['cols'][1]['cls'], 'inner': {'cls': ump['cols'][1]['inner']['cls'], 'modules': [hero, gallery, card_html, cta]}}]}
(L / 'snack-shack.json').write_text(json.dumps(snack, indent=1))

pages = json.loads((here / 'pages.json').read_text())
if not any(p['slug'] == 'snack-shack' for p in pages):
    pages.insert(2, {'slug': 'snack-shack', 'path': SNACK_HREF})
    (here / 'pages.json').write_text('[\n' + ',\n'.join(' ' + json.dumps(p, separators=(',', ':')) for p in pages) + '\n]\n')

# FAQ: link the Snack Shack mention to the new page.
faq = json.loads((L / 'faq.json').read_text())
s = json.dumps(faq)
s = s.replace('Please apply online on our Snack Shack page.', 'Please apply online on our <a href=\\"/about/snack-shack/\\" class=\\"font-semibold text-riverton-purple hover:underline\\">Snack Shack page</a>.')
(L / 'faq.json').write_text(json.dumps(json.loads(s), indent=1))
print('ok')
