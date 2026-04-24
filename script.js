function showPage(pageId) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");

if (pageId === "trackingPage") {
  drawChart();
}
}

function generateRecommendation() {
  const name = document.getElementById("petName").value;
  const age = document.getElementById("age").value;
  const weight = document.getElementById("weight").value;
  const condition = document.getElementById("condition").value;
  const activity = document.getElementById("activity").value;

  if (!name || !age || !weight) {
    alert("請完整輸入毛孩名字、年齡與體重。");
    return;
  }

  showPage("resultPage");

  document.getElementById("resultBox").innerHTML = `
    <div class="result-card loading-box">
      <div class="spinner"></div>
      <h3>AI 正在分析中...</h3>
      <p>正在比對毛孩健康資料與飲食需求</p>
    </div>
  `;

  let conditionText = "";
  let foodAdvice = "";
  let healthAdvice = "";
  let productName = "";
  let productTag = "";

  if (condition === "diabetes") {
    conditionText = "糖尿病";
    foodAdvice = "建議以低碳水、高蛋白、濕食為主，避免高澱粉乾糧，並固定記錄進食量。";
    productName = "低碳高蛋白主食罐";
    productTag = "低碳水 / 高蛋白";
    healthAdvice = "建議配合獸醫追蹤血糖變化，並維持穩定餵食時間。";
  }

  if (condition === "kidney") {
    conditionText = "腎臟病";
    foodAdvice = "建議選擇中低磷、適量蛋白質且含水量較高的主食。";
    productName = "中低磷腎臟照護主食";
    productTag = "低磷 / 高含水";
    healthAdvice = "建議定期追蹤飲水量、尿量與腎指數，避免自行大幅更換飲食。";
  }

  if (condition === "urinary") {
    conditionText = "泌尿問題";
    foodAdvice = "建議以高含水量主食罐為主，增加水分攝取，減少泌尿道負擔。";
    productName = "泌尿保健高含水主食";
    productTag = "高含水 / 泌尿友善";
    healthAdvice = "建議觀察排尿頻率、尿量與是否頻繁進出貓砂盆。";
  }

  if (condition === "obesity") {
    conditionText = "肥胖";
    foodAdvice = "建議選擇熱量較低、高蛋白且飽足感較佳的主食，避免自由採食。";
    productName = "體重控制高蛋白主食";
    productTag = "低熱量 / 高蛋白";
    healthAdvice = "建議每週固定量體重，搭配定時定量餵食與增加活動量。";
  }

  if (activity === "low") {
    healthAdvice += " 由於活動量偏低，需更注意每日熱量控制。";
  }

  if (activity === "high") {
    healthAdvice += " 活動量較高，可依獸醫建議微調每日熱量。";
  }

  const sustainAdvice = "建議優先購買小包裝或試吃包，減少買錯造成浪費；若有未開封食品，可透過共享轉讓機制提高資源再利用。";

  setTimeout(() => {
    document.getElementById("resultBox").innerHTML = `
      <div class="result-card">
        <h3>${name} 的健康分析</h3>
        <p><strong>年齡：</strong>${age} 歲</p>
        <p><strong>體重：</strong>${weight} kg</p>
        <p><strong>健康狀況：</strong>${conditionText}</p>

        <span class="tag">AI健康分析</span>
        <span class="tag">個人化推薦</span>
        <span class="tag">永續減浪費</span>

        <h3>飲食建議</h3>
        <p>${foodAdvice}</p>

        <h3>推薦主食</h3>
        <div class="food-card">
          <h4>${productName}</h4>
          <p>AI 根據健康狀況推薦此類型食品。</p>
          <span class="tag">${productTag}</span>
          <span class="tag">AI推薦</span>
          <span class="tag">永續減浪費</span>
        </div>

        <h3>健康追蹤提醒</h3>
        <p>${healthAdvice}</p>

        <h3>永續建議</h3>
        <p>${sustainAdvice}</p>

        <p class="note">※ 本系統為飲食管理輔助工具，不能取代獸醫診斷與治療。</p>
      </div>
    `;
  }, 1800);
}

function drawChart() {
  const ctx = document.getElementById("weightChart");

  if (!ctx) return;

  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["第1週", "第2週", "第3週", "第4週"],
      datasets: [{
        label: "體重 (kg)",
        data: [5.8, 5.6, 5.4, 5.2],
        tension: 0.3
      }]
    },
    options: {
      responsive: true
    }
  });
}