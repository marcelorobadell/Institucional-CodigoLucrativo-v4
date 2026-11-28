"""Download the three Pexels photographs for self-hosted/offline use.
Run python fetch_area_photos.py, then python build.py.
"""
from pathlib import Path
from urllib.request import Request, urlopen
ROOT=Path(__file__).resolve().parent
for name, pid in (('tecnologia',6424590),('mentoria',7688454),('educacao',6549856)):
    url=f'https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=1200'
    req=Request(url,headers={'User-Agent':'Mozilla/5.0','Accept':'image/jpeg'})
    with urlopen(req,timeout=30) as response:
        data=response.read(8*1024*1024+1)
    if len(data)>8*1024*1024 or not data.startswith(b'\xff\xd8') or not data.endswith(b'\xff\xd9'):
        raise ValueError('Imagem JPEG inválida: '+name)
    target=ROOT/'assets'/f'area-{name}.jpg'
    tmp=target.with_suffix('.tmp');tmp.write_bytes(data);tmp.replace(target)
    print(target.name,len(data),'bytes')
