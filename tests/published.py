import urllib.request as req,re,html
s=req.urlopen('http://127.0.0.1:9400/').read().decode()

assert s.count('class="card"')==1
page=req.urlopen(html.unescape(re.search('class="card" href="([^"]+)',s)[1])).read().decode()
assert 'A cedar shelter' in page and 'Delft' in page
assert '2025' in page and 'Landscape' in page and 'next-work' not in page
print('published project passed')
