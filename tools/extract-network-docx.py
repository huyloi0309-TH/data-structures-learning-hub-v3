#!/usr/bin/env python3
"""
Extract Computer Network theory & quiz data from sources/1151_ComputerNetwork_OnThi.docx
using Python standard library only (zipfile + xml.etree.ElementTree).
Outputs sources/network-raw.json and verifies chapter/concept/question counts.
"""
import json
import os
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

NS_W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
NS = {'w': NS_W}

EXPECTED_CONCEPTS = {
    'ch01': 8, 'ch02': 9, 'ch03': 8, 'ch05': 9, 'ch07': 9,
    'ch08': 8, 'ch09': 8, 'ch10': 8, 'ch11': 9, 'ch12': 8,
    'ch13': 8, 'ch14': 9, 'ch15': 4,
}
EXPECTED_QUESTIONS = {
    'ch01': 25, 'ch02': 25, 'ch03': 25, 'ch05': 25, 'ch07': 25,
    'ch08': 25, 'ch09': 18, 'ch10': 25, 'ch11': 25, 'ch12': 25,
    'ch13': 25, 'ch14': 25, 'ch15': 0,
}

DOCX_PATH = os.path.join('sources', '1151_ComputerNetwork_OnThi.docx')
OUT_PATH = os.path.join('sources', 'network-raw.json')


def p_text(p_elem):
    return ''.join(t.text or '' for t in p_elem.iter(f'{{{NS_W}}}t')).strip()


def p_style(p_elem):
    ps = p_elem.find('w:pPr/w:pStyle', NS)
    return ps.attrib.get(f'{{{NS_W}}}val', '') if ps is not None else ''


def parse_table(tbl_elem):
    rows = []
    for tr in tbl_elem.findall('w:tr', NS):
        row = []
        for tc in tr.findall('w:tc', NS):
            parts = [p_text(p) for p in tc.findall('w:p', NS)]
            row.append('\n'.join(x for x in parts if x).strip())
        rows.append(row)
    return rows


def extract_blocks(docx_path):
    with zipfile.ZipFile(docx_path) as z:
        media = [n for n in z.namelist() if n.startswith('word/media/')]
        root = ET.fromstring(z.read('word/document.xml'))
    body = root.find('w:body', NS)
    blocks = []
    for child in body:
        tag = child.tag.split('}')[-1]
        if tag == 'p':
            txt = p_text(child)
            st = p_style(child)
            if txt or st:
                blocks.append({'type': 'p', 'style': st, 'text': txt})
        elif tag == 'tbl':
            rows = parse_table(child)
            if rows:
                blocks.append({'type': 'tbl', 'rows': rows})
    return blocks, media


def parse_concept_block(items, lang):
    """Parse paragraphs and tables inside one concept section."""
    if lang == 'zh':
        def_prefix = '定義：'
        why_prefix = '為什麼會出現這個概念：'
        content_prefix = '主要知識內容：'
        formula_prefix = '公式／規則／範例：'
    else:
        def_prefix = 'Định nghĩa:'
        why_prefix = 'Vì sao khái niệm này ra đời:'
        content_prefix = 'Nội dung kiến thức chính:'
        formula_prefix = 'Công thức / Quy tắc / Ví dụ:'

    definition = ''
    why = ''
    content_lines = []
    formula_lines = []
    tables = []
    mode = None

    for b in items:
        if b['type'] == 'tbl':
            rows = b['rows']
            if len(rows) >= 2:
                tables.append({'headers': rows[0], 'rows': rows[1:]})
            continue
        txt = b['text']
        if not txt:
            continue
        if txt.startswith(def_prefix):
            definition = txt[len(def_prefix):].strip()
            mode = 'def'
        elif txt.startswith(why_prefix):
            why = txt[len(why_prefix):].strip()
            mode = 'why'
        elif txt.startswith(content_prefix):
            rest = txt[len(content_prefix):].strip()
            if rest:
                content_lines.append(rest)
            mode = 'content'
        elif txt.startswith(formula_prefix):
            rest = txt[len(formula_prefix):].strip()
            if rest:
                formula_lines.append(rest)
            mode = 'formula'
        else:
            if mode == 'def':
                definition = (definition + '\n' + txt).strip()
            elif mode == 'why':
                why = (why + '\n' + txt).strip()
            elif mode == 'content':
                content_lines.append(txt)
            elif mode == 'formula':
                formula_lines.append(txt)
            else:
                content_lines.append(txt)

    if formula_lines:
        content_lines.append('')
        content_lines.append(formula_prefix)
        content_lines.extend(formula_lines)

    return {
        'definition': definition,
        'why': why,
        'content': '\n'.join(content_lines).strip(),
        'tables': tables,
    }


def parse_part1(blocks):
    chapters = {}
    cur_ch = None
    cur_lang = None
    cur_concept_title = None
    cur_items = []
    ch_notes = {}

    def flush_concept():
        nonlocal cur_concept_title, cur_items
        if cur_ch and cur_lang and cur_concept_title is not None:
            m = re.match(r'^(\d+)\.\s*(.+)$', cur_concept_title)
            num = int(m.group(1)) if m else len(chapters[cur_ch][cur_lang]) + 1
            title = m.group(2).strip() if m else cur_concept_title
            parsed = parse_concept_block(cur_items, cur_lang)
            chapters[cur_ch][cur_lang].append({'no': num, 'title': title, **parsed})
        cur_concept_title = None
        cur_items = []

    for b in blocks:
        if b['type'] == 'p' and b['style'] == 'Heading2':
            flush_concept()
            m = re.search(r'\((Ch\d+)\)\s*:\s*(.+)$', b['text'])
            if not m:
                continue
            cur_ch = m.group(1).lower()
            full_title = m.group(2).strip()
            parts = re.split(r'\s+[–-]\s+', full_title, maxsplit=1)
            zh_t = parts[0].strip()
            vi_t = parts[1].strip() if len(parts) > 1 else full_title
            chapters[cur_ch] = {
                'id': cur_ch,
                'title': {'zh': zh_t, 'vi': vi_t},
                'note': '',
                'zh': [],
                'vi': [],
                'keyPoints': {'zh': '', 'vi': ''},
            }
            cur_lang = None
        elif b['type'] == 'p' and b['style'] == 'Heading3':
            txt = b['text']
            if txt.startswith('Mảng A'):
                flush_concept()
                cur_lang = 'zh'
            elif txt.startswith('Mảng B'):
                flush_concept()
                cur_lang = 'vi'
            elif cur_ch and cur_lang:
                flush_concept()
                cur_concept_title = txt
        elif cur_ch:
            # Check for 1x1 Key Points callout table
            if b['type'] == 'tbl' and len(b['rows']) == 1 and len(b['rows'][0]) == 1:
                cell = b['rows'][0][0]
                if cell.startswith('重點整理'):
                    chapters[cur_ch]['keyPoints']['zh'] = re.sub(r'^重點整理\s*（?重點回顧）?\s*', '', cell).replace('(重點回顧)', '').strip()
                    continue
                if cell.startswith('Cần nhớ'):
                    chapters[cur_ch]['keyPoints']['vi'] = re.sub(r'^Cần nhớ\s*\(Tóm tắt trọng tâm\)\s*', '', cell).strip()
                    continue
            if cur_concept_title is not None:
                cur_items.append(b)
            elif b['type'] == 'p' and cur_lang is None and b['text']:
                ch_notes[cur_ch] = (ch_notes.get(cur_ch, '') + ' ' + b['text']).strip()

    flush_concept()
    for ch_id, note in ch_notes.items():
        if ch_id in chapters:
            chapters[ch_id]['note'] = note
    return chapters


def parse_part2(blocks):
    questions_by_ch = {}
    cur_ch = None
    cur_q = None
    in_analysis = False

    def flush_q():
        nonlocal cur_q
        if cur_ch and cur_q is not None:
            questions_by_ch[cur_ch].append(cur_q)
        cur_q = None

    for b in blocks:
        if b['type'] != 'p':
            continue
        txt = b['text']
        if not txt:
            continue
        if b['style'] == 'Heading2':
            flush_q()
            m = re.search(r'\((Ch\d+)\)', txt)
            if m:
                cur_ch = m.group(1).lower()
                questions_by_ch.setdefault(cur_ch, [])
            in_analysis = False
            continue
        if not cur_ch:
            continue

        mq = re.match(r'^Câu\s+(\d+)\.\s*(.+)$', txt)
        if mq:
            flush_q()
            cur_q = {
                'no': int(mq.group(1)),
                'question': mq.group(2).strip(),
                'options': [],
                'answer': '',
                'rawAnswerText': '',
                'notes': [],
                'optionAnalysis': {},
                'tip': '',
                'theoryLink': '',
            }
            in_analysis = False
            continue

        if cur_q is None:
            continue

        mopt = re.match(r'^([A-D])\.\s*(.+)$', txt)
        if mopt and not in_analysis and not cur_q['answer']:
            cur_q['options'].append({'key': mopt.group(1), 'text': mopt.group(2).strip()})
            continue

        mans = re.match(r'^Đáp án:\s*([A-D])\b(.*)$', txt)
        if mans:
            cur_q['answer'] = mans.group(1)
            cur_q['rawAnswerText'] = txt
            continue

        if txt.startswith('Phân tích:'):
            in_analysis = True
            continue

        if txt.startswith('Ghi chú'):
            cur_q['notes'].append(txt)
            continue

        if in_analysis:
            ma = re.match(r'^[✔✘]\s*Vì sao đáp án\s+([A-D])\s+(?:đúng|sai):\s*(.+)$', txt)
            if ma:
                cur_q['optionAnalysis'][ma.group(1)] = ma.group(2).strip()
            elif txt.startswith('💡'):
                cur_q['tip'] = re.sub(r'^💡\s*Mẹo nhớ\s*/\s*bẫy thường gặp:\s*', '', txt).strip()
            elif txt.startswith('📖'):
                cur_q['theoryLink'] = re.sub(r'^📖\s*Liên kết lý thuyết:\s*', '', txt).strip()
            else:
                # Append continuation line to last option or question
                if cur_q['optionAnalysis']:
                    last_k = list(cur_q['optionAnalysis'].keys())[-1]
                    cur_q['optionAnalysis'][last_k] += ' ' + txt
        else:
            if not cur_q['options']:
                cur_q['question'] += '\n' + txt

    flush_q()
    return questions_by_ch


def main():
    if not os.path.exists(DOCX_PATH):
        print(f'ERROR: Missing {DOCX_PATH}', file=sys.stderr)
        sys.exit(1)

    blocks, media = extract_blocks(DOCX_PATH)
    print(f'Embedded media files: {len(media)} (total bytes: 0)')

    p1_idx = next(i for i, b in enumerate(blocks) if b['type'] == 'p' and b['style'] == 'Heading1' and 'PHẦN I' in b['text'])
    p2_idx = next(i for i, b in enumerate(blocks) if b['type'] == 'p' and b['style'] == 'Heading1' and 'PHẦN II' in b['text'])

    part1 = parse_part1(blocks[p1_idx + 1:p2_idx])
    part2 = parse_part2(blocks[p2_idx + 1:])

    ok = True
    print(f"{'Chapter':<8} {'Concepts':>10} {'Expected':>10} {'Questions':>10} {'Expected':>10}")
    print('-' * 52)
    total_c = 0
    total_q = 0
    for ch_id in EXPECTED_CONCEPTS:
        c_zh = len(part1.get(ch_id, {}).get('zh', []))
        c_vi = len(part1.get(ch_id, {}).get('vi', []))
        q_cnt = len(part2.get(ch_id, []))
        exp_c = EXPECTED_CONCEPTS[ch_id]
        exp_q = EXPECTED_QUESTIONS[ch_id]
        total_c += c_zh
        total_q += q_cnt
        flag = ''
        if c_zh != exp_c or c_vi != exp_c or q_cnt != exp_q:
            flag = f'  <-- MISMATCH (zh={c_zh}, vi={c_vi}, q={q_cnt})'
            ok = False
        print(f'{ch_id:<8} {c_zh:>10} {exp_c:>10} {q_cnt:>10} {exp_q:>10}{flag}')

    print('-' * 52)
    print(f"{'TOTAL':<8} {total_c:>10} {sum(EXPECTED_CONCEPTS.values()):>10} {total_q:>10} {sum(EXPECTED_QUESTIONS.values()):>10}")

    if not ok:
        print('ERROR: Counts do not match expected specification. Stopping.', file=sys.stderr)
        sys.exit(2)

    out = {'chapters': part1, 'questions': part2, 'mediaCount': len(media)}
    with open(OUT_PATH, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f'Wrote {OUT_PATH} successfully.')


if __name__ == '__main__':
    main()
