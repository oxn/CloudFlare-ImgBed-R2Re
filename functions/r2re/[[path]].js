import recovery from '../../extensions/r2-recovery/index.js';

// Pages 通配路由：/r2re 下的 API 等子路径
export async function onRequest(context) {
  return recovery.fetch(context.request, context.env);
}
