import { showToast } from '@/utils/feedback';

/**
 * 调用云函数并统一处理异常。
 * @param name 云函数名称
 * @param data 请求参数
 * @returns 云函数返回数据
 */
export async function callCloud<T>(name: string, data: Record<string, unknown> = {}) {
  try {
    const result = await uniCloud.callFunction({ name, data });
    return result.result as T;
  } catch (error) {
    showToast('服务暂时不可用，请稍后再试');
    throw error;
  }
}

/**
 * 获取云数据库实例。
 * @returns 云数据库对象
 */
export function getCloudDb() {
  return uniCloud.database();
}
