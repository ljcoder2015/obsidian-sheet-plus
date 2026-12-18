import { describe, expect, it } from 'vitest'
import { parseMarkdown } from '../src/utils/data'

const workbook = {
  id: 'wb',
  name: 'demo',
  sheetOrder: ['s1'],
  sheets: { s1: { id: 's1', name: '学时' } },
}
const tabs = {
  tabs: [{ key: 'sheet', type: 'sheet', label: 'Sheet' }],
  defaultActiveKey: 'sheet',
}

function makeMarkdown(eol: string): string {
  return [
    '---',
    '',
    'excel-pro-plugin: parsed',
    '',
    '---',
    '```sheet',
    JSON.stringify(workbook),
    '```',
    '',
    '```multiSheet',
    JSON.stringify(tabs),
    '```',
  ].join(eol)
}

describe('parseMarkdown 代码块解析', () => {
  it('兼容 LF 与 CRLF 换行，且能正确识别多个代码块', () => {
    for (const eol of ['\n', '\r\n']) {
      const { blocks } = parseMarkdown(makeMarkdown(eol))
      expect(blocks?.get('sheet')).toEqual(workbook)
      expect(blocks?.get('multiSheet')).toEqual(tabs)
    }
  })
})
