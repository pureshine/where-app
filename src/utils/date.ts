import { EXPIRE_DAYS } from '@/constants/meta';

/**
 * 格式化日期为 YYYY-MM-DD。
 * @param value 日期对象或时间戳
 * @returns 标准日期字符串
 */
export function formatDate(value: Date | number = new Date()): string {
  const date = new Date(value);
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 计算到期剩余天数。
 * @param expireDate 到期日期
 * @returns 剩余天数，空日期返回 null
 */
export function getRemainDays(expireDate: string): number | null {
  if (!expireDate) return null;
  const today = new Date(formatDate()).getTime();
  const target = new Date(expireDate).getTime();
  return Math.ceil((target - today) / 86400000);
}

/**
 * 获取到期状态文字和类型。
 * @param expireDate 到期日期
 * @returns 到期状态描述
 */
export function getExpireState(expireDate: string) {
  const remainDays = getRemainDays(expireDate);
  if (remainDays === null) return { text: '未设置', status: 'none', remainDays };
  if (remainDays < 0) return { text: '已过期', status: 'expired', remainDays };
  if (remainDays <= EXPIRE_DAYS) return { text: `${remainDays}天后到期`, status: 'soon', remainDays };
  return { text: '状态正常', status: 'normal', remainDays };
}
