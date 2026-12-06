#!/usr/bin/env python3
"""بيولّد data/catalogue.js من data/catalogue.json.

الكتالوج ملف بيانات مجمّد (٥٧ باقة، أربع شركات، بتاريخ قراءة ومصدر لكل بند).
الويب مش بيعمل fetch وقت التشغيل، فالشكل اللي بيتقرا في المتصفح لازم يكون ملف JS.
السكربت ده نقل ميكانيكي: بيشيل الحقول اللي الشاشة مش بتستخدمها (الأسعار مفيش أصلاً)،
وبيسيب الحجم بوحدة الشركة زي ما هي، وبيحتفظ بـ size_max_mb كأقصى حجم نت.

    python3 tools/gen-catalogue.py
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.dirname(HERE)
SRC = os.path.join(WEB, 'data', 'catalogue.json')
OUT = os.path.join(WEB, 'data', 'catalogue.js')

raw = json.load(open(SRC, encoding='utf-8'))
ops = []
for o in raw['operators']:
    pkgs = []
    for p in o['packages']:
        size = p.get('size') or {}
        pkgs.append({
            'id': p['id'],
            'name': p['name_ar'],                       # الاسم بنص الكتالوج بالحرف
            'kind': p['kind'],
            'unit': size.get('unit'),
            'value': size.get('value'),
            'maxMb': p.get('size_max_mb'),              # أقصى حجم لو الوحدات اتصرفت نت
            'validity': (p.get('validity') or {}).get('text'),
            'apps': p.get('app_scope'),
            'note': p.get('note'),
        })
    ops.append({'id': o['operator_id'], 'name': o['name_ar'], 'packages': pkgs})

doc = {
    'generated_at': raw.get('generated_at'),
    'source': 'data/catalogue.json',
    'operators': ops,
}
body = '/* مولّد بـ tools/gen-catalogue.py من data/catalogue.json. متعدّلش بالإيد. */\n'
body += 'window.SO_MEGA_CATALOGUE = ' + json.dumps(doc, ensure_ascii=False, indent=1) + ';\n'
open(OUT, 'w', encoding='utf-8').write(body)
print('wrote', OUT, len(body), 'bytes,', sum(len(o['packages']) for o in ops), 'packages')
