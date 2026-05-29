use strict';
exports.main = async () => {
  const wxContext = uniCloud.getWXContext();
  return { code: 0, message: 'ok', data: { openid: wxContext.OPENID, appid: wxContext.APPID, unionid: wxContext.UNIONID || '' } };
};
