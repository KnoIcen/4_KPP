function ucFirst(str) {
  if (!str) return str;
  return str[0].toUpperCase() + str.slice(1);
}

function checkSpam(str) {
  const s = str.toLowerCase();
  return (
    s.includes("росії") ||
    s.includes("росі") ||
    s.includes("xxx") ||
    s.includes("free")
  );
}

function truncate(str, maxlength) {
  if (str.length <= maxlength) return str;
  return str.slice(0, maxlength - 3) + "...";
}

function strikeStr(str) {
  const words = str.trim().split(/\s+/);
  if (words.length <= 3) return str;
  let result = "";
  for (let i = 0; i < words.length; i++) {
    if (i > 0) {
      if (i % 3 === 0) result += "\n ";
      else result += " ";
    }
    result += words[i];
  }
  return result;
}

function showDemo() {
  let lines = [];

  lines.push(
    "Оновлено: " +
      new Date().toLocaleString("uk-UA", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
  );
  lines.push("");

  lines.push('ucFirst("василь") -> ' + ucFirst("василь"));

  lines.push(
    "checkSpam('поїхати до росії') -> " + checkSpam("поїхати до росії")
  );
  lines.push("checkSpam('free xxxxx') -> " + checkSpam("free xxxxx"));
  lines.push('checkSpam("innocent rabbit") -> ' + checkSpam("innocent rabbit"));

  lines.push(
    'truncate("Що я хотів би розповісти на цю тему:", 20) -> ' +
      truncate("Що я хотів би розповісти на цю тему:", 20)
  );
  lines.push(
    'truncate("Всім привіт!", 20) -> ' +
      truncate("Всім привіт!", 20)
  );

  let long = "Що я хотів би розповісти на цю тему:";
  lines.push("strikeStr (довгий рядок):");
  lines.push(JSON.stringify(strikeStr(long)));
  lines.push(
    'strikeStr("Всім привіт!") -> ' + JSON.stringify(strikeStr("Всім привіт!"))
  );

  document.getElementById("out").textContent = lines.join("\n");
}

function init() {
  document.getElementById("btn").addEventListener("click", showDemo);
  showDemo();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
