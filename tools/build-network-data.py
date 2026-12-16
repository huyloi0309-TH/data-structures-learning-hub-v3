#!/usr/bin/env python3
"""
Generate assets/data/networks/index.js and assets/data/networks/chXX.js
from sources/network-raw.json.
"""
import json
import os
import re

RAW_PATH = os.path.join('sources', 'network-raw.json')
OUT_DIR = os.path.join('assets', 'data', 'networks')

INCOMPLETE_NOTES = {
    'ch01': {
        'zh': '原書缺少第 1-1 至 1-9 頁（本區收錄第 1-10 至 1-31 頁）。',
        'vi': 'Tài liệu gốc thiếu các trang đầu 1-1 → 1-9 (chương này gồm trang 1-10 → 1-31).',
    },
    'ch09': {
        'zh': '原書本章僅附 18 題選擇題（其餘章節為 25 題）。',
        'vi': 'Tài liệu gốc chương này chỉ có 18 câu trắc nghiệm (các chương khác 25 câu).',
    },
    'ch15': {
        'zh': '原書僅含前 7 頁理論內容，無課後選擇題。',
        'vi': 'Tài liệu gốc chỉ có 7 trang đầu phần lý thuyết, không có câu trắc nghiệm.',
    },
}

CH_NOTE_ZH = {
    'ch01': '原書缺少第 1-1 至 1-9 頁。',
    'ch08': 'PDF 原檔未收錄第 8 章兩頁實作練習（arp -a、ping、ping -t），但測驗題仍會考相關指令。',
    'ch09': '原書本章僅有 18 題測驗題。',
    'ch15': '原書本章僅有前 7 頁內容，無課後測驗題。',
}

NUM_MAP = {'1': 'A', '2': 'B', '3': 'C', '4': 'D'}


def extract_source_answer(notes):
    for n in notes:
        m = re.search(r'Bảng đáp án PDF ghi\s*\((\d)\)', n)
        if m:
            return NUM_MAP.get(m.group(1))
    return None


def build_chapter_data(ch_id, raw_ch, raw_qs):
    zh_list = raw_ch['zh']
    vi_list = raw_ch['vi']
    concepts = []
    for idx, (cz, cv) in enumerate(zip(zh_list, vi_list), start=1):
        cid = f'{ch_id}-c{idx:02d}'
        tz_list = cz.get('tables', [])
        tv_list = cv.get('tables', [])
        tables = []
        for ti in range(max(len(tz_list), len(tv_list))):
            tz = tz_list[ti] if ti < len(tz_list) else {'headers': [], 'rows': []}
            tv = tv_list[ti] if ti < len(tv_list) else {'headers': [], 'rows': []}
            tables.append({'zh': tz, 'vi': tv})
        concepts.append({
            'id': cid,
            'no': idx,
            'title': {'zh': cz['title'], 'vi': cv['title']},
            'definition': {'zh': cz['definition'], 'vi': cv['definition']},
            'why': {'zh': cz['why'], 'vi': cv['why']},
            'content': {'zh': cz['content'], 'vi': cv['content']},
            'tables': tables,
        })

    questions = []
    for q in raw_qs:
        no = q['no']
        qid = f'net-{ch_id}-q{no:03d}'
        opts = [
            {'key': o['key'], 'zh': o['text'], 'vi': o['text']}
            for o in q['options']
            if '原書' not in o['text']
        ]
        opt_keys = {o['key'] for o in opts}
        analysis = {}
        for k in sorted(opt_keys):
            txt = q['optionAnalysis'].get(k, '')
            analysis[k] = {'zh': txt, 'vi': txt}

        notes = q.get('notes', [])
        needs_review = bool(notes)
        src_ans = extract_source_answer(notes)
        review_note = None
        if needs_review:
            joined = ' '.join(notes)
            review_note = {'zh': joined, 'vi': joined}

        q_obj = {
            'id': qid,
            'chapter': ch_id,
            'no': no,
            'question': {'zh': q['question'], 'vi': q['question']},
            'options': opts,
            'answer': q['answer'],
            'optionAnalysis': analysis,
            'tip': {'zh': q.get('tip', ''), 'vi': q.get('tip', '')} if q.get('tip') else None,
            'theoryLink': {'zh': q.get('theoryLink', ''), 'vi': q.get('theoryLink', '')} if q.get('theoryLink') else None,
            'needsReview': needs_review,
            'reviewNote': review_note,
            'sourceAnswer': src_ans,
        }
        questions.append(q_obj)

    note_vi = raw_ch.get('note', '')
    note_zh = CH_NOTE_ZH.get(ch_id, note_vi)
    note = {'zh': note_zh, 'vi': note_vi} if (note_zh or note_vi) else None

    return {
        'id': ch_id,
        'title': raw_ch['title'],
        'note': note,
        'keyPoints': raw_ch['keyPoints'],
        'concepts': concepts,
        'questions': questions,
    }


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(RAW_PATH, encoding='utf-8') as f:
        raw = json.load(f)

    meta_list = []
    for ch_id, raw_ch in raw['chapters'].items():
        raw_qs = raw['questions'].get(ch_id, [])
        ch_data = build_chapter_data(ch_id, raw_ch, raw_qs)
        out_file = os.path.join(OUT_DIR, f'{ch_id}.js')
        with open(out_file, 'w', encoding='utf-8') as f:
            f.write(f'// Computer Network {ch_id.upper()} data generated from sources/network-raw.json\n')
            f.write('export const chapter = ')
            json.dump(ch_data, f, ensure_ascii=False, indent=2)
            f.write(';\n')

        inc_note = INCOMPLETE_NOTES.get(ch_id)
        meta_list.append({
            'id': ch_id,
            'number': int(ch_id[2:]),
            'title': raw_ch['title'],
            'conceptCount': len(ch_data['concepts']),
            'questionCount': len(ch_data['questions']),
            'incomplete': ch_id in INCOMPLETE_NOTES,
            'note': inc_note or ch_data['note'],
        })

    idx_path = os.path.join(OUT_DIR, 'index.js')
    with open(idx_path, 'w', encoding='utf-8') as f:
        f.write('// Computer Network chapter registry & dynamic loader (generated from sources/network-raw.json)\n')
        f.write('export const networkChapters = ')
        json.dump(meta_list, f, ensure_ascii=False, indent=2)
        f.write(';\n\n')
        f.write('export const networkChaptersById = Object.fromEntries(networkChapters.map(c => [c.id, c]));\n\n')
        f.write('const cache = new Map();\n')
        f.write('export async function loadNetworkChapter(id) {\n')
        f.write('  if (!networkChaptersById[id]) throw new Error(`Unknown network chapter: ${id}`);\n')
        f.write('  if (!cache.has(id)) {\n')
        f.write('    cache.set(id, import(`./${id}.js`).then(m => m.chapter));\n')
        f.write('  }\n')
        f.write('  return cache.get(id);\n')
        f.write('}\n')

    print(f'Generated {len(meta_list)} chapter files + index.js in {OUT_DIR}')


if __name__ == '__main__':
    main()
