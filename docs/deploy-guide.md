# 放哪了小程序部署说明

## 本地运行

1. 安装依赖：`npm install`
2. 微信小程序开发：`npm run dev:mp-weixin`
3. H5 预览：`npm run dev:h5`
4. 构建微信小程序：`npm run build:mp-weixin`

## 申请 AppID 后

1. 将 `src/manifest.json` 的 `mp-weixin.appid` 替换为正式 AppID。
2. 开通云开发或绑定 uniCloud 服务空间。
3. 创建集合：`items`、`categories`、`locations`、`users`。
4. 配置 `database-permissions` 目录中的权限规则。
5. 上传 `cloudfunctions/login` 云函数。
6. 完成真机测试后提交审核。

## 上线检查清单

- 已替换正式 AppID。
- 云数据库权限已设置为仅创建者可读写。
- 图片上传、删除、搜索、筛选、详情、编辑均已真机测试。
- 空状态、加载态、异常提示已检查。
- 已补充小程序头像、名称、简介、服务类目和隐私说明。

## 后续迭代建议

- 分类和位置新增/编辑弹窗。
- 到期订阅消息提醒。
- 数据导出与加密备份。
- 条码或二维码快速录入。
