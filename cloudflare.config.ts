// cf 使用本机全局安装的版本，项目内不安装 cf 依赖，因此直接导出配置对象。
export default {
  worker: {
    name: 'new-tab-components',
    compatibilityDate: '2026-12-08',
    workersDev: true,
    observability: {
      enabled: true,
    },
  },
}
