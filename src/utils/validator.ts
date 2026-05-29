import type { ItemForm } from '@/interface/item';

/**
 * 校验物品表单。
 * @param form 表单数据
 * @returns 错误信息，空字符串表示通过
 */
export function validateItemForm(form: ItemForm): string {
  if (!form.name.trim()) return '请填写物品名称';
  if (!form.categoryId) return '请选择分类';
  if (!form.locationId) return '请选择位置';
  if (!Number.isFinite(form.count) || form.count <= 0) return '请填写有效数量';
  return '';
}
