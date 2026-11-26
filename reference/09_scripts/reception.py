"""What the platform and its viewers left on the film's page, and at which second.

Reads the film's public page on Bilibili (BV1xSa76yE1C, ../00_source/source.md) without a login
and writes the page's facts, every danmaku at its video time, and the comments the anonymous
interface returns. No account is named in what it writes: the uploader's card is kept, a
commenter's name is not, and a reply's "@name :" prefix is cut.

  python -I reception.py <out folder>

Limits:
  - It needs a first-visit session: asked without cookies, the view interface answers 412.
  - The comments are not all of them. The interface returns the three hottest threads with
    their replies and the three newest comments; the rest need a login (89 of 108 on
    2026-11-26). A picture a comment carries is counted, not kept.
  - A danmaku's t is the player's position when it was sent: seconds of the upload (92 on its
    page), which begin with the capture's first frame.
  - Every count is one instant. page.csv keeps a row per run; the other files are of the last.

page.csv      per run: the page's counters, and how many danmaku and comments were read
page.json     the page's fixed facts, the uploader's card, the tags, the videos the page offers
              beside it
danmaku.csv   t (s), mode (5 is pinned to the top of the frame), text
comments.csv  thread (H: a hottest thread, N: a newest comment, in the interface's order),
              kind (root or reply), time (+08:00), likes, pictures, text
"""
import csv
import datetime
import gzip
import http.cookiejar
import json
import re
import sys
import urllib.request
import zlib
from pathlib import Path

BVID, AID, CID = 'BV1xSa76yE1C', 117352448396261, 42297789055
TZ = datetime.timezone(datetime.timedelta(hours=8))
PAGE = f'https://www.bilibili.com/video/{BVID}/'
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
opener.addheaders = [('User-Agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
                                 '(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'),
                     ('Referer', PAGE)]
out = Path(sys.argv[1])


def get(url):
    with opener.open(url, timeout=20) as r:
        data = r.read()
    try:
        return data.decode('utf-8')
    except UnicodeDecodeError:
        pass
    # comment.bilibili.com sends deflate although nothing asks for compression
    try:
        return gzip.decompress(data).decode('utf-8')
    except OSError:
        return zlib.decompress(data, -15).decode('utf-8')


def api(url):
    d = json.loads(get(url))
    if d.get('code') != 0:
        sys.exit(f'{url}: {d.get("code")} {d.get("message")}')
    return d['data']


def text(message):
    return ' '.join(re.sub(r'^回复 @[^:]+ : ?', '', message).split())


def rows(name, header, body):
    with open(out / name, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f, lineterminator='\n')
        w.writerow(header)
        w.writerows(body)


get('https://www.bilibili.com/')
now = datetime.datetime.now(TZ).strftime('%Y-%m-%d %H:%M')
view = api(f'https://api.bilibili.com/x/web-interface/view?bvid={BVID}')
card = api(f'https://api.bilibili.com/x/web-interface/card?mid={view["owner"]["mid"]}')['card']
tags = [t['tag_name'] for t in api(f'https://api.bilibili.com/x/tag/archive/tags?bvid={BVID}')]
state = re.search(r'window\.__INITIAL_STATE__\s*=\s*(\{.*?\});\s*\(function', get(PAGE), re.S)
page = json.loads(state.group(1)) if state else {}
danmaku = sorted(re.findall(r'<d p="([^"]*)">(.*?)</d>', get(f'https://comment.bilibili.com/{CID}.xml')),
                 key=lambda d: float(d[0].split(',')[0]))

threads, seen = [], set()
for prefix, mode in (('H', '3'), ('N', '2')):
    data = api(f'https://api.bilibili.com/x/v2/reply/main?type=1&oid={AID}&mode={mode}&next=0&ps=30')
    n = 0
    for root in data.get('replies') or []:
        if root['rpid'] in seen:
            continue
        seen.add(root['rpid'])
        n += 1
        replies = root.get('replies') or []
        if root.get('rcount', 0) > len(replies):
            url = f'https://api.bilibili.com/x/v2/reply/reply?type=1&oid={AID}&root={root["rpid"]}&ps=20&pn=1'
            replies = api(url).get('replies') or replies
        threads.append((f'{prefix}{n}', root, replies))

out.mkdir(parents=True, exist_ok=True)
uploader = {k: card.get(k) for k in ('name', 'sign', 'fans')}
uploader['mid'] = view['owner']['mid']
facts = {
    'read_at': now,
    'title': view['title'], 'desc': view['desc'],
    'published': datetime.datetime.fromtimestamp(view['pubdate'], TZ).isoformat(timespec='seconds'),
    'duration_s': view['duration'], 'dimension': view['dimension'],
    'is_story': view['is_story'], 'tid': view['tid'], 'copyright': view['copyright'],
    'part': view['pages'][0]['part'],
    'uploader': uploader,
    'tags_uploader': tags,
    'tags_page': [t.get('tag_name') for t in page.get('tags') or []],
    'related': [{'bvid': r.get('bvid'), 'title': r.get('title'),
                 'view': (r.get('stat') or {}).get('view'), 'duration_s': r.get('duration')}
                for r in page.get('related') or []],
}
(out / 'page.json').write_text(json.dumps(facts, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')

rows('danmaku.csv', ['t', 'mode', 'text'], [(p.split(',')[0], p.split(',')[1], t) for p, t in danmaku])
rows('comments.csv', ['thread', 'kind', 'time', 'likes', 'pictures', 'text'], [
    (label, kind, datetime.datetime.fromtimestamp(c['ctime'], TZ).strftime('%Y-%m-%d %H:%M'),
     c['like'], len((c.get('content') or {}).get('pictures') or []), text(c['content'].get('message') or ''))
    for label, root, replies in threads
    for kind, c in [('root', root)] + [('reply', r) for r in replies]])

stat = view['stat']
new = not (out / 'page.csv').exists()
with open(out / 'page.csv', 'a', newline='', encoding='utf-8') as f:
    w = csv.writer(f, lineterminator='\n')
    if new:
        w.writerow(['read_at', 'view', 'like', 'coin', 'favorite', 'share', 'danmaku', 'reply',
                    'danmaku_read', 'comments_read', 'threads_read'])
    w.writerow([now] + [stat[k] for k in ('view', 'like', 'coin', 'favorite', 'share', 'danmaku', 'reply')]
               + [len(danmaku), sum(1 + len(r) for _, _, r in threads), len(threads)])
