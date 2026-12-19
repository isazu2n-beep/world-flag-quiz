const {
  SecretsManagerClient,
  GetSecretValueCommand,
} = require("@aws-sdk/client-secrets-manager");

const client = new SecretsManagerClient({
  region: "ap-southeast-2",
});

async function getDatabaseCredentials() {
  const command = new GetSecretValueCommand({
    SecretId: "world-flag-quiz/db-credentials",
  });

  const response = await client.send(command);

  if (!response.SecretString) {
    throw new Error("シークレットが取得できませんでした");
  }

  return JSON.parse(response.SecretString);
}

module.exports = { getDatabaseCredentials };
