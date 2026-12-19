const express = require("express");
const knex = require("knex");
const config = require("./knexfile");
const serverless = require("serverless-http");

const app = express();
const PORT = process.env.PORT || 3000;
const enviroment = process.env.NODE_ENV || "development";
const db = knex(config[enviroment]);

//動作確認用
app.get("/", (req, res) => {
  res.send("Expressサーバーが動いています！");
});

//国データを取得するAPI
app.get("/api/countries", async (req, res) => {
  try {
    //PostgreSQLからすべての国データを取得
    const countries = await db("countries").select("*");
    res.json(countries);
  } catch (error) {
    console.error("国データ取得エラー：", error.message);
    res.status(500).json({
      error: "国データの取得に失敗しました",
    });
  }
});

//４択問題を10問作るAPI
app.get("/api/questions", async (req, res) => {
  try {
    //①国データ取得
    const countries = await db("countries").select("*");
    //②取得データをランダムに並べ替え
    const shuffled = [...countries].sort(() => Math.random() - 0.5);
    //③ランダム配列の前から１０カ国を取得。これが正解国になる。
    const selectedCountries = shuffled.slice(0, 10);
    //④10問分の問題を生成
    const questions = selectedCountries.map((correctCountry) => {
      //正解の国以外を取得
      const otherCountries = countries.filter(
        (country) => country.code !== correctCountry.code,
      );

      //不正解の選択肢をランダムに3つ選ぶ
      const wrongCountries = [...otherCountries]
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

      //正解と不正解を組合わせる
      const options = [
        correctCountry.name,
        ...wrongCountries.map((country) => country.name),
      ];

      //選択肢をシャッフル
      const shuffledOptions = options.sort(() => Math.random() - 0.5);

      return {
        code: correctCountry.code,
        correctAnswer: correctCountry.name,
        options: shuffledOptions,
      };
    });

    //⑦Reactにデータを返す
    res.json(questions);
  } catch (error) {
    console.error("問題生成エラー：", error.message);
    res.status(500).json({
      error: "問題の生成に失敗しました",
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports.handler = serverless(app);
