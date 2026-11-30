import recovery from '../../extensions/r2-recovery/index.js';

// Pages 路由入口：/r2re
export async function onRequest(context) {
  return recovery.fetch(context.request, context.env);
}
