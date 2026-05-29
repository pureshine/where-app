/**
 * 显示轻量提示信息。
 * @param title 提示文字
 * @param icon 提示图标类型
 */
export function showToast(title: string, icon: UniApp.ShowToastOptions['icon'] = 'none') {
  uni.showToast({ title, icon, duration: 1800 });
}

/**
 * 显示确认弹窗并返回用户选择。
 * @param content 弹窗内容
 * @returns 是否确认
 */
export function showConfirm(content: string): Promise<boolean> {
  return new Promise((resolve) => {
    uni.showModal({ title: '请确认', content, confirmColor: '#2F6B5F', success: (result) => resolve(Boolean(result.confirm)), fail: () => resolve(false) });
  });
}

/**
 * 复制文本到剪贴板。
 * @param text 需要复制的文本
 */
export async function copyText(text: string) {
  if (!text) {
    showToast('没有可复制的内容');
    return;
  }
  await uni.setClipboardData({ data: text });
  showToast('已复制', 'success');
}
