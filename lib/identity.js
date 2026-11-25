/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（中枢神经系统肿瘤 · 小脑宝 CNSPal · NCCN #51）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（cns-main）。
 * `API_PREFIX` 必须为包名 slug（cns-cancer-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'cns-main'
export const PACKAGE_NAME = '@xyb-community/cns-cancer-workbench'
export const API_PREFIX = 'cns-cancer'
export const HOME_DIR = 'cns-cancer'
export const DB_FILE = 'cns_cancer_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7851
