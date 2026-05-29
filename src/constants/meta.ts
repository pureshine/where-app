import type { MetaOption } from '@/interface/meta';

export const PAGE_SIZE = 12;
export const EXPIRE_DAYS = 30;
export const SORT_LIST = [
  { id: 'updated', name: '最近更新' },
  { id: 'created', name: '最近添加' },
  { id: 'expire', name: '即将过期' },
  { id: 'common', name: '常用优先' }
];
export const UNIT_LIST = ['件', '个', '盒', '瓶', '袋', '本', '套'];
export const DEFAULT_CATEGORIES: MetaOption[] = [
  { id: 'card', name: '证件', icon: 'ID', color: '#6B8F71', sort: 1, isDefault: true },
  { id: 'digital', name: '数码', icon: 'DC', color: '#4E75A8', sort: 2, isDefault: true },
  { id: 'medicine', name: '药品', icon: 'RX', color: '#C76F5D', sort: 3, isDefault: true },
  { id: 'food', name: '食品', icon: 'FD', color: '#C08A3E', sort: 4, isDefault: true },
  { id: 'cloth', name: '衣物', icon: 'CL', color: '#8C6AA8', sort: 5, isDefault: true },
  { id: 'tool', name: '工具', icon: 'TL', color: '#6D7672', sort: 6, isDefault: true },
  { id: 'clean', name: '清洁', icon: 'CN', color: '#4EA3A0', sort: 7, isDefault: true },
  { id: 'kitchen', name: '厨房', icon: 'KT', color: '#A56C45', sort: 8, isDefault: true },
  { id: 'book', name: '书籍', icon: 'BK', color: '#7C8A5A', sort: 9, isDefault: true },
  { id: 'other', name: '杂物', icon: 'OT', color: '#7D807A', sort: 10, isDefault: true }
];
export const DEFAULT_LOCATIONS: MetaOption[] = [
  { id: 'living', name: '客厅', icon: 'LR', color: '#6B8F71', sort: 1, isDefault: true },
  { id: 'bedroom', name: '卧室', icon: 'BR', color: '#9174A7', sort: 2, isDefault: true },
  { id: 'kitchen', name: '厨房', icon: 'KC', color: '#C08A3E', sort: 3, isDefault: true },
  { id: 'bath', name: '卫生间', icon: 'BT', color: '#4EA3A0', sort: 4, isDefault: true },
  { id: 'study', name: '书房', icon: 'ST', color: '#4E75A8', sort: 5, isDefault: true },
  { id: 'balcony', name: '阳台', icon: 'BC', color: '#9A8A55', sort: 6, isDefault: true },
  { id: 'fridge', name: '冰箱', icon: 'FG', color: '#65A6A2', sort: 7, isDefault: true },
  { id: 'drawer', name: '抽屉', icon: 'DW', color: '#8B8175', sort: 8, isDefault: true },
  { id: 'cabinet', name: '柜子', icon: 'CB', color: '#7C8A5A', sort: 9, isDefault: true },
  { id: 'luggage', name: '行李箱', icon: 'LG', color: '#B07B50', sort: 10, isDefault: true },
  { id: 'storage', name: '储物间', icon: 'SR', color: '#6D7672', sort: 11, isDefault: true }
];
