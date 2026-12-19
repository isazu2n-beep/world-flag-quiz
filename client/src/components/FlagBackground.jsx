import "./FlagBackground.css";

const countryCodes = [
  "jp",
  "us",
  "fr",
  "de",
  "gb",
  "it",
  "es",
  "br",
  "ca",
  "au",
  "kr",
  "cn",
  "in",
  "mx",
  "ar",
  "se",
  "no",
  "fi",
  "ch",
  "nl",
];

function FlagBackground() {
  const flags = [...countryCodes].sort(() => Math.random() - 0.5).slice(0, 4);

  return (
    <div className="flag-background">
      {flags.map((code) => (
        <img key={code} src={`https://flagcdn.com/w320/${code}.png`} alt="" />
      ))}
    </div>
  );
}

export default FlagBackground;
