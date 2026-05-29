import { defineStore } from 'pinia';
import type { UserProfile } from '@/interface/user';

interface UserState {
  userInfo: UserProfile | null;
  isLogin: boolean;
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({ userInfo: null, isLogin: false }),
  actions: {
    /**
     * 初始化本地用户状态。
     */
    initUser() {
      const cache = uni.getStorageSync('userInfo') as UserProfile | '';
      if (!cache) return;
      this.userInfo = cache;
      this.isLogin = true;
    },
    /**
     * 保存用户信息。
     * @param userInfo 用户资料
     */
    setUser(userInfo: UserProfile) {
      this.userInfo = userInfo;
      this.isLogin = true;
      uni.setStorageSync('userInfo', userInfo);
    }
  }
});
