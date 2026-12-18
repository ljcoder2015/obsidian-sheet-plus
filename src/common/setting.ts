export interface ExcelProSettings {
  // 设置结构版本号：用于识别旧版数据并执行一次性迁移
  settingsVersion: number
  showSheetButton: string
  folder: string
  fileLocationMode: string
  fileSubFolder: string
  excelFilenamePrefix: string
  excelFilenameDateTime: string
  sheetHeight: string
  sheetHeightMode: string // 'auto' 自适应 | 'custom' 自定义
  rowHeight: string
  colWidth: string
  authorizationCode: string
  embedLinkShowFooter: string
  embedLinkOpenMode: string
  mobileRenderMode: string
  numberFormatLocal: string
  darkModal: string
  isBigSheet: string
  fontFolder: string
  rtlDirection: string // 'ltr' 从左到右 | 'rtl' 从右到左
  defaultFontFamily: string
}

export const CURRENT_SETTINGS_VERSION = 1

export const DEFAULT_SETTINGS: ExcelProSettings = {
  settingsVersion: CURRENT_SETTINGS_VERSION,
  showSheetButton: 'true',
  folder: '/',
  fileLocationMode: 'specified',
  fileSubFolder: '',
  excelFilenamePrefix: 'Excel ',
  excelFilenameDateTime: 'YYYY-MM-DD HH.mm.ss',
  sheetHeight: '300',
  sheetHeightMode: 'auto', // 默认自适应，与现状嵌入行为一致
  rowHeight: '25',
  colWidth: '100',
  authorizationCode: '',
  embedLinkShowFooter: 'false',
  embedLinkOpenMode: 'split-right',
  numberFormatLocal: 'en',
  mobileRenderMode: 'desktop',
  darkModal: 'auto', // 'auto' 跟随 Obsidian | 'light' | 'dark'
  isBigSheet: 'false',
  fontFolder: '',
  rtlDirection: 'ltr',
  defaultFontFamily: '',
}
