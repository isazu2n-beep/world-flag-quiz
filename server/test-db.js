const knex = require("knex");
const config = require("./knexfile");
// データベース接続の設定
const db = knex(config.development);
// 接続テスト
async function testConnection() {
  try {
    // PostgreSQLに接続してSQLを実行
    const result = await db.raw("SELECT 1");
    console.log("DB接続成功！");
    console.log(result.rows);
  } catch (error) {
    console.error("DB接続失敗:", error.message);
  } finally {
    // 接続を終了
    await db.destroy();
  }
}
testConnection();
