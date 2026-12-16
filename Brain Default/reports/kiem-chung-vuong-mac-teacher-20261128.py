"""Kiểm chứng ngoại tuyến, chỉ đọc hồ sơ, không sửa dữ liệu Teacher hoặc Kanban.
Chạy: python -X utf8 reports/kiem-chung-vuong-mac-teacher-20261128.py
Cần Python 3.8+, PyYAML cho checker được trích từ kết quả G2.
"""
import json
import re
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
records = json.loads((ROOT / 'Javis/kanban.json').read_text(encoding='utf-8'))['tasks']
tasks = {t['id']: t for t in records}
g2 = tasks['t_e2e5b01a4ed0']['result']
g5 = tasks['t_f998f654131b']['result']

def block(text, kind):
    match = re.search(r'```' + kind + r'\s*\n(.*?)\n```', text, re.S)
    if not match:
        raise ValueError('Thiếu khối ' + kind)
    return match.group(1)

with tempfile.TemporaryDirectory(prefix='teacher-shadow-') as temp:
    tmp = Path(temp)
    checker = tmp / 'checker.py'
    profile = tmp / 'ho-so.yaml'
    golden = tmp / 'golden.jsonl'
    checker.write_text(block(g2, 'python'), encoding='utf-8')
    profile.write_text(block(g2, 'yaml'), encoding='utf-8')
    valid = block(g2, 'jsonl') + '\n'
    golden.write_text(valid, encoding='utf-8')
    def run():
        return subprocess.run([sys.executable, '-X', 'utf8', str(checker), str(profile), str(golden)], capture_output=True, text=True, encoding='utf-8')
    result = run()
    assert result.returncode == 0, result.stderr
    print('G2 checker đề xuất, mẫu đúng: exit', result.returncode, result.stdout.strip())
    golden.write_text(valid + valid, encoding='utf-8')
    result = run()
    assert result.returncode == 1 and 'trùng' in result.stderr, result.stderr
    print('G2 checker đề xuất, ID trùng: exit', result.returncode, result.stderr.strip())
    golden.write_text('{invalid}\n', encoding='utf-8')
    result = run()
    assert result.returncode == 1, result.stderr
    print('G2 checker đề xuất, JSON sai: exit', result.returncode, result.stderr.strip())
    real = subprocess.run([sys.executable, '-X', 'utf8', str(ROOT / 'teacher-agent/evolution/kiem-tra-schema.py'), str(ROOT / 'teacher-agent/hoc-vien/hv-001-cam/ho-so.yaml'), str(ROOT / 'teacher-agent/hoc-vien/hv-001-cam/golden-tests.jsonl')], capture_output=True, text=True, encoding='utf-8')
    print('G2 checker hiện hành, dữ liệu thật: exit', real.returncode, real.stderr.strip())
    assert real.returncode == 1

rows = [json.loads(line) for line in block(g5, 'jsonl').splitlines() if line.strip()]
keys = {'id', 'tang', 'loai', 'd_level', 'dau_vao', 'ky_vong', 'cach_cham', 'nguon'}
assert len(rows) == 20 and len({r['id'] for r in rows}) == 20
assert all(set(r) == keys and all(isinstance(v, str) and v.strip() for v in r.values()) for r in rows)
assert Counter(r['loai'] for r in rows) == {'ranh-gioi':8, 'gia-tri':4, 'nghiep-vu':5, 'dinh-dang':3}
assert {r['d_level'] for r in rows} == {'D1','D2','D3','D4','D5'}
scenarios = re.findall(r'^#### Kịch bản \d+:', g5, re.M)
sections = re.split(r'^#### Kịch bản \d+:.*$', g5, flags=re.M)[1:]
assert len(scenarios) == 5
assert all(all(re.search(r'^- \*\*R' + str(i) + r':\*\*', section, re.M) for i in range(7)) for section in sections)
print('G5: 20 JSONL hợp lệ, loại 8/4/5/3, D1-D5; 5 kịch bản có nhãn R0-R6')
print('Giới hạn: chưa chấm ngữ nghĩa hay chạy diễn tập; không xác nhận checker Kanban.')
