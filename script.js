const foods = [
  { name: "親子丼", price: 590, eatTime: 15, mood: "heavy", weather: ["sun", "rain", "hot", "cold"],shopType: "convenience", nutrition: ["meat", "egg", "staple"]},
  { name: "お弁当", price: 480, eatTime: 15, mood: "heavy", weather: ["sun", "rain", "hot", "cold"],shopType: "both", nutrition: ["unknown"]},
  { name: "焼肉定食", price: 1800, eatTime: 25, mood: "heavy", weather: ["sun", "rain", "hot", "cold"], shopType: "restaurant", nutrition: ["meat", "staple"] },
  { name: "チキン定食", price: 850, eatTime: 20, mood: "heavy", weather: ["sun", "rain", "hot", "cold"],shopType: "restaurant", nutrition: ["meat", "staple"]},

  { name: "うどん", price: 500, eatTime: 15, mood: "light", weather: ["sun", "rain", "cold"],shopType: "restaurant", nutrition: ["staple"]},
  { name: "おにぎり", price: 360, eatTime: 6, mood: "light", weather: ["sun", "rain", "hot", "cold"],shopType: "convenience", nutrition: ["staple"]},
  { name: "サンドイッチ", price: 300, eatTime: 5, mood: "light", weather: ["sun", "rain", "hot", "cold"],shopType: "convenience", nutrition: ["staple"]},

  { name: "チキンサラダ", price: 350, eatTime: 10, mood: "healthy", weather: ["sun", "rain", "hot", "cold"],shopType: "both", nutrition: ["meat", "vegetable"]},
  { name: "野菜スープ", price: 450, eatTime: 12, mood: "healthy", weather: ["rain", "cold"],shopType: "restaurant", nutrition: ["vegetable"]},
  { name: "シサラダ", price: 350, eatTime: 6, mood: "healthy", weather: ["sun", "rain", "hot", "cold"],shopType: "both", nutrition: ["unknown"]},

  { name: "担々麺", price: 850, eatTime: 20, mood: "spicy", weather: ["sun", "rain", "cold"], shopType: "restaurant", nutrition: ["meat", "staple"] },
  { name: "辛口カレー", price: 750, eatTime: 18, mood: "spicy", weather: ["sun", "rain", "cold"], shopType: "both", nutrition: ["staple"] }, 
  { name: "キムチチャーハン", price: 650, eatTime: 10, mood: "spicy", weather: ["sun", "rain", "cold"], shopType: "both", nutrition: ["staple", "vegetable"] },
  { name: "旨辛からあげ", price: 550, eatTime: 12, mood: "spicy", weather: ["sun", "rain", "hot", "cold"], shopType: "both", nutrition: ["meat"] },
  { name: "トッポギ", price: 500, eatTime: 12, mood: "spicy", weather: ["sun", "rain", "cold"], shopType: "both", nutrition: ["staple"] },
  { name: "激辛ラーメン", price: 900, eatTime: 20, mood: "spicy", weather: ["rain", "cold"], shopType: "restaurant", nutrition: ["staple"] },
  { name: "チリドッグ", price: 450, eatTime: 10, mood: "spicy", weather: ["sun", "rain", "hot", "cold"], shopType: "both", nutrition: ["meat", "staple"] },
  { name: "スンドゥブチゲ", price: 850, eatTime: 20, mood: "spicy", weather: ["rain", "cold"], shopType: "restaurant", nutrition: ["beans"] },
  { name: "ヤンニョムチキン", price: 600, eatTime: 15, mood: "spicy", weather: ["sun", "rain", "hot", "cold"], shopType: "both", nutrition: ["meat"] },
  { name: "辛味噌ラーメン", price: 850, eatTime: 20, mood: "spicy", weather: ["rain", "cold"], shopType: "restaurant", nutrition: ["staple"] },
  { name: "チリソースチキン弁当", price: 650, eatTime: 15, mood: "spicy", weather: ["sun", "rain", "hot", "cold"], shopType: "both", nutrition: ["meat", "staple"] },
  { name: "キムチうどん", price: 600, eatTime: 15, mood: "spicy", weather: ["rain", "cold"], shopType: "restaurant", nutrition: ["staple", "vegetable"] },
  { name: "スパイシーポテト", price: 300, eatTime: 7, mood: "spicy", weather: ["sun", "rain", "hot", "cold"], shopType: "both", nutrition: ["staple"] },
  { name: "チリトマトヌードル", price: 250, eatTime: 5, mood: "spicy", weather: ["sun", "rain", "hot", "cold"], shopType: "convenience", nutrition: ["staple"] },
  { name: "辛口麻婆豆腐", price: 700, eatTime: 15, mood: "spicy", weather: ["rain", "cold"], shopType: "both", nutrition: ["beans"] },

  { name: "ドーナツ", price: 200, eatTime: 8, mood: "sweet", weather: ["sun", "rain", "hot", "cold"],shopType: "both", nutrition: ["staple"]},
  { name: "ケーキ", price: 600, eatTime: 15, mood: "sweet", weather: ["sun", "rain", "hot", "cold"],shopType: "convenience", nutrition: ["unknown"]},

  { name: "辛いラーメン", price: 750, eatTime: 20, mood: ["spicy","warm"], weather: ["sun", "rain", "cold"],shopType: "both", nutrition: ["staple"]},
  { name: "温かいスープ", price: 350, eatTime: 10, mood: "warm", weather: ["rain", "cold"],shopType: "convenience", nutrition: ["unknown"]},
  { name: "おでん", price: 400, eatTime: 8, mood: "warm", weather: ["rain", "cold"],shopType: "both", nutrition: ["unknown"]},
  { name: "カレーライス", price: 800, eatTime: 15, mood: "warm", weather: ["rain", "cold"],shopType: "both", nutrition: ["staple"]},

  { name: "冷やしうどん", price: 450, eatTime: 12, mood: "refreshing", weather: ["sun", "hot"],shopType: "restaurant", nutrition: ["staple"]},
  { name: "ざるそば", price: 600, eatTime: 15, mood: ["light","refreshing"], weather: ["sun", "hot"],shopType: "restaurant", nutrition: ["staple"]},
  
  { name: "すっぱいレモングミ", price: 150, eatTime: 3, mood: "sour", weather: ["sun", "rain", "hot", "cold"], shopType: "convenience", nutrition: ["unknown"] },
  { name: "きゅうりの浅漬け", price: 200, eatTime: 5, mood: "sour", weather: ["sun", "rain", "hot", "cold"], shopType: "convenience", nutrition: ["vegetable"] },
  { name: "フルーツヨーグルト", price: 180, eatTime: 5, mood: "sour", weather: ["sun", "rain", "hot", "cold"], shopType: "convenience", nutrition: ["fruit", "dairy"] },
  { name: "レモン風味のパスタサラダ", price: 400, eatTime: 12, mood: "sour", weather: ["sun", "hot"], shopType: "convenience", nutrition: ["staple", "vegetable"] },
  { name: "いなり寿司", price: 300, eatTime: 8, mood: "sour", weather: ["sun", "rain", "hot", "cold"], shopType: "both", nutrition: ["staple", "beans"] },
  
  { name: "焼き魚定食", price: 800, eatTime: 20, mood: ["healthy", "heavy"], weather: ["sun", "rain", "hot", "cold"], shopType: "restaurant", nutrition: ["fish", "staple", "vegetable"] },
  { name: "鮭おにぎり", price: 200, eatTime: 6, mood: ["light", "healthy"], weather: ["sun", "rain", "hot", "cold"], shopType: "convenience", nutrition: ["fish", "staple"] },
  { name: "野菜サラダ", price: 300, eatTime: 8, mood: ["light", "healthy", "refreshing"], weather: ["sun", "rain", "hot", "cold"], shopType: "both", nutrition: ["vegetable"] },
];

// ② 時間の目安（分）
const waitTime = 5;    // 待ち時間（仮）
const safetyTime = 5;  // 余裕時間

// ③ ボタンを押したらおすすめを表示
function findFood() {
  const breakTime = Number(document.getElementById("breakTime").value);
  const budget = Number(document.getElementById("budget").value);
  const mood = document.getElementById("mood").value;
  const weather = document.getElementById("weather").value;
  const message = document.getElementById("message");
  const result = document.getElementById("result");

  message.textContent = "";
  result.replaceChildren();

  if (!breakTime || !budget || !mood || !weather) {
    message.textContent = "すべての条件を選んでください。";
    return;
  }

  // 予算・気分・天気で選ぶ。
  // 移動時間はまだ不明なので、食事＋待ち＋余裕時間だけ先に確認する。
  const recommendations = foods.filter(function(food) {
    const budgetOK = budget === 1500 || food.price <= budget;
    const moodOK = mood === "any" || [food.mood].flat().includes(mood);
    const weatherOK = food.weather.includes(weather);
    const minimumTime = food.eatTime + waitTime + safetyTime;
    const timeOK = minimumTime <= breakTime;
    return budgetOK && moodOK && weatherOK && timeOK;
  });

  if (recommendations.length === 0) {
    message.textContent = "条件に合う食べ物が見つかりませんでした。条件を変えてみてください。";
    return;
  }

  const preferred = getNutritionAdvice().preferred;
  recommendations.sort((a, b) => score(b, preferred) - score(a, preferred));

  const title = document.createElement("h2");
  title.textContent = "🍽️ おすすめの食事";
  result.appendChild(title);

  recommendations.forEach(function(food) {
    // おすすめの食べ物ごとにカードを作る
    const card = document.createElement("article");
    card.className = "food-card";

  // 料理画像
const img = document.createElement("img");
img.src = "images/" + food.name + ".jpg";
img.alt = food.name;
img.className = "food-image";
card.appendChild(img);

// 写真の注意書き
const imageNote = document.createElement("p");
imageNote.textContent = "※料理画像はイメージです。";
imageNote.className = "image-note";
card.appendChild(imageNote);

    const name = document.createElement("h3");
    name.textContent = "🍱 " + food.name;
    card.appendChild(name);

    const price = document.createElement("p");
    price.textContent = "💰 参考価格：約" + food.price + "円";
    card.appendChild(price);

    const eat = document.createElement("p");
    eat.textContent = "🍽️ 食事時間の目安：約" + food.eatTime + "分";
    card.appendChild(eat);
    const nutrition = document.createElement("p");
    nutrition.textContent = "食材グループ（目安）：" + food.nutrition.map(key => labels[key]).join("・");
    card.appendChild(nutrition);

    // Google Maps で食べ物を検索（APIキー不要）
    const mapLink = document.createElement("a");
    mapLink.className = "map-link";
    mapLink.textContent = "🗺️ Google Mapsで近くのお店を探す";
    
let searchWord = "";

if (food.shopType === "convenience") {
  searchWord = "近くのコンビニ";
} else if (food.shopType === "restaurant") {
  searchWord = food.name + " 近くの飲食店";
} else if (food.shopType === "both") {
  searchWord = food.name + " 近くの店 コンビニ";
}

mapLink.href =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(searchWord);
    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
    card.appendChild(mapLink);

    const note = document.createElement("p");
    note.className = "note";
    note.textContent = "地図でお店・実際の価格・徒歩時間を確認してください。";
    card.appendChild(note);

    // 徒歩時間を入力して計算
    const checkBox = document.createElement("div");
    checkBox.className = "time-check";

    const label = document.createElement("label");
    label.textContent = "🚶 Google Mapsで確認した片道徒歩時間（分）";
    const walkInput = document.createElement("input");
    walkInput.type = "number";
    walkInput.min = "0";
    walkInput.max = "180";
    walkInput.step = "1";
    walkInput.placeholder = "例：5";
    label.appendChild(walkInput);
    checkBox.appendChild(label);

    const checkButton = document.createElement("button");
    checkButton.type = "button";
    checkButton.textContent = "⏱️ 休憩時間に間に合うか確認";
    checkBox.appendChild(checkButton);

    const judgment = document.createElement("p");
    judgment.className = "judgment";
    judgment.setAttribute("role", "status");
    checkBox.appendChild(judgment);

    checkButton.addEventListener("click", function() {
      if (walkInput.value.trim() === "") {
        judgment.className = "judgment ng";
        judgment.textContent = "片道徒歩時間を入力してください。";
        return;
      }

      const walkTime = Number(walkInput.value);
      if (!Number.isInteger(walkTime) || walkTime < 0 || walkTime > 180) {
        judgment.className = "judgment ng";
        judgment.textContent = "0〜180の整数を入力してください。";
        return;
      }

      // 往復移動時間 ＋ 食事時間 ＋ 待ち時間 ＋ 余裕時間
      const totalTime = walkTime * 2 + food.eatTime + waitTime + safetyTime;
      const remaining = breakTime - totalTime;

      if (remaining >= 0) {
        judgment.className = "judgment ok";
        judgment.textContent = "✅ 合計約" + totalTime + "分。休憩時間内に戻れる見込みです（残り" + remaining + "分）。";
      } else {
        judgment.className = "judgment ng";
        judgment.textContent = "⚠️ 合計約" + totalTime + "分。休憩時間を" + (-remaining) + "分超える見込みです。";
      }
    });

    card.appendChild(checkBox);
    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.className = "save-button";
    saveButton.textContent = "🍴 この食事を食べた";
    saveButton.addEventListener("click", function() {
      if (saveMeal(food)) {
        saveButton.textContent = "✓ 記録しました";
        saveButton.disabled = true;
      }
    });
    card.appendChild(saveButton);
    result.appendChild(card);
  });
}

// ④ 検索ボタンと関数をつなぐ
document.getElementById("searchButton").addEventListener("click", findFood);

// ⑤ 食事履歴と栄養バランス
const labels = { meat: "肉類", fish: "魚類", vegetable: "野菜類", staple: "主食", egg: "卵類", beans: "豆類", dairy: "乳製品", fruit: "果物", unknown: "詳細不明" };
const historyKey = "breakbiteMealHistory";

function getHistory() {
  try {
    const data = JSON.parse(localStorage.getItem(historyKey) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function writeHistory(history) {
  try {
    localStorage.setItem(historyKey, JSON.stringify(history));
    return true;
  } catch (error) {
    alert("食事履歴を保存できませんでした。ブラウザの設定を確認してください。");
    return false;
  }
}

function saveMeal(food) {
  const history = getHistory();
  history.push({ name: food.name, nutrition: food.nutrition, date: new Date().toISOString() });
  if (!writeHistory(history)) return false;
  renderHistory();
  return true;
}

function getNutritionAdvice() {
  const now = Date.now();
  const recent = getHistory().filter(meal => {
    const time = new Date(meal.date).getTime();
    return time >= now - 7 * 24 * 60 * 60 * 1000 && time <= now;
  });
  const counts = {};
  for (const key of Object.keys(labels)) {
    counts[key] = recent.filter(meal => meal.nutrition.includes(key)).length;
  }
  const preferred = [];
  const advice = [];
  if (recent.length < 3) {
    advice.push("まずは食事を3回以上記録しましょう。");
  } else {
    if (counts.vegetable < 2) {
      preferred.push("vegetable");
      advice.push("最近、野菜を含む食事の記録が少ないです。野菜料理もおすすめです。");
    }
    if (counts.meat > counts.fish) {
      preferred.push("fish");
      advice.push("肉料理の記録が魚料理より多いです。魚料理も取り入れてみましょう。");
    }
    if (!advice.length) advice.push("いろいろな食材を取り入れてみましょう。");
  }
  return { counts, preferred, advice, total: recent.length };
}

function score(food, preferred) {
  return preferred.filter(key => food.nutrition.includes(key)).length;
}

function renderHistory() {
  const history = getHistory();
  const list = document.getElementById("mealHistory");
  list.replaceChildren();
  if (!history.length) list.textContent = "まだ食事履歴がありません。";
  for (let i = history.length - 1; i >= 0; i--) {
    const meal = history[i];
    const row = document.createElement("div");
    row.className = "history-row";
    const text = document.createElement("span");
    text.textContent = new Date(meal.date).toLocaleString("ja-JP") + "：" + meal.name;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "delete-button";
    button.textContent = "削除";
    button.addEventListener("click", function() {
      if (!confirm("この記録を削除しますか？")) return;
      const current = getHistory();
      current.splice(i, 1);
      if (writeHistory(current)) renderHistory();
    });
    row.append(text, button);
    list.appendChild(row);
  }
  const summary = getNutritionAdvice();
  const chart = document.getElementById("nutritionCounts");
  chart.replaceChildren();
  for (const key of ["meat", "fish", "vegetable", "staple"]) {
    const row = document.createElement("div");
    row.className = "nutrition-row";
    const label = document.createElement("span");
    label.textContent = labels[key] + "：" + summary.counts[key] + "回";
    const bar = document.createElement("progress");
    bar.max = Math.max(1, summary.total);
    bar.value = summary.counts[key];
    bar.setAttribute("aria-label", labels[key]);
    row.append(label, bar);
    chart.appendChild(row);
  }
  document.getElementById("nutritionAdvice").textContent = summary.advice.join(" ");
}

renderHistory();