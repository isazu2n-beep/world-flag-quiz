/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

exports.seed = async function (knex) {
  // ① FlagCDNから日本語の国名一覧を取得
  const response = await fetch("https://flagcdn.com/ja/codes.json");

  // 通信に失敗した場合はエラーにする
  if (!response.ok) {
    throw new Error("国データの取得に失敗しました");
  }

  // ② JSONデータに変換
  const data = await response.json();

  // ③ データベースに登録する形式へ変換
  const countries = Object.entries(data)
    .filter(([code, name]) => {
      return /^[a-z]{2}$/.test(code);
    })
    .map(([code, name]) => ({
      code: code,
      name: name,
    }));

  // ④ PostgreSQLにデータを登録
  await knex("countries").insert(countries).onConflict("code").merge();

  console.log(`${countries.length}件の国データを登録しました！`);
};
