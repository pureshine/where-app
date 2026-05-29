<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app';
import { useUserStore } from '@/stores/user';

onLaunch(() => {
  useUserStore().initUser();
});
</script>

<style lang="less">
@import './assets/styles/reset.less';
</style>
