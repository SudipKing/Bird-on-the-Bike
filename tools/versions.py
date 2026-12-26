# Rebuilds versions/ from the commits listed below: each folder is that commit, with paths to the shared scans and mountains fixed.
# It only needed the old single files once; run it from the top folder.
import subprocess,io,tarfile,pathlib,sys
V=pathlib.Path('versions')
g=lambda *a:subprocess.run(['git',*a],capture_output=True,check=True).stdout
def put(p,b):
    p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)
def path(b):
    return b.replace(b"e.src='scans/'",b"e.src='../../scans/'").replace(b"'../peaks/range'",b"'../../../peaks/range'")
C=[l.split() for l in '''v1 5a48339
v2 7fc938e
v3 09bb3ca
v3.1 0c8b9cc
v3.2 a621473
v3.3 4d4a3c8
v4 ab06b5c
v5 1e5567f
v6 8d398b1
v7 aa20a46
v8 3d456ac
v9 c6c9477
v10 89dfc7a
v11 c1685a9
v12 002d1e1
v13 1254291
v14 9db1b3c
v15 df741fb
v16 4a201c0
v17 838804e
v18 0b37df4
v19 5ef4369
v20 f5f84d0
v21 00b9993
v22 d83638c
v23 1c973d0
v24 0d33e51'''.split('\n')]
# every old snapshot must be byte-for-byte in a commit before its file is moved
had={g('show',c+':index.html') for _,c in C}
for f in V.glob('v*.html'):
    b=f.read_bytes();assert b in had or b.replace(b'\r\n',b'\n') in had,f
    f.unlink()
for v,c in C:
    names=g('ls-tree','-r','--name-only',c).decode().split('\n')
    for n in names:
        if n=='index.html' or n.startswith('game/'):
            b=g('show',c+':'+n);b2=path(b);put(V/v/n,b2)
    b=b''.join(p.read_bytes() for p in (V/v).rglob('*') if p.is_file())
    need=int(v[1:].split('.')[0])
    assert (need<5)==(b.count(b"'../../scans/'")==0),v
    assert (need>=22)==(b"'../../../peaks/range'" in b),v
    if '.' not in v:g('tag','-f',v,c)
print(len(C),'ok')
