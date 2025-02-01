// main.js as an ES module

// Data representing performance metrics for various categories
const performanceData = {
  math: {
    title: "Competition Math (AIME 2024)",
    unit: "%",
    models: [
      { name: "o1-mini", value: 70 },
      { name: "o3-mini (medium)", value: 70 },
      { name: "o3-mini (high)", value: 83.6 }
    ]
  },
  science: {
    title: "PhD-level Science (GPQA Diamond)",
    unit: "%",
    models: [
      { name: "o1-mini", value: 65 },
      { name: "o3-mini (medium)", value: 70 },
      { name: "o3-mini (high)", value: 77 }
    ]
  },
  coding: {
    title: "Competition Coding (Codeforces Elo)",
    unit: "Elo",
    models: [
      { name: "o1-mini", value: 1900 },
      { name: "o3-mini (medium)", value: 1900 },
      { name: "o3-mini (high)", value: 2073 }
    ]
  },
  swe: {
    title: "Software Engineering (SWE-bench Verified)",
    unit: "%",
    models: [
      { name: "o1-mini", value: 40 },
      { name: "o3-mini (medium)", value: 40 },
      { name: "o3-mini (high)", value: 48.9 }
    ]
  }
};

const svg = document.getElementById("barChart");
const infoText = document.getElementById("infoText");
const chartWidth = svg.getAttribute("width");
const chartHeight = svg.getAttribute("height");
const padding = 50;

// Initialize current category
let currentCategory = "math";

function clearSVG() {
  while (svg.firstChild) {
    svg.removeChild(svg.firstChild);
  }
}

function drawChart(categoryKey) {
  clearSVG();
  const data = performanceData[categoryKey];
  const models = data.models;
  
  // Determine the maximum value for scaling
  const maxVal = models.reduce((max, m) => m.value > max ? m.value : max, 0);
  
  // Calculate width of each bar
  const barWidth = (chartWidth - padding * 2) / models.length - 20;
  
  // Basic axis lines
  const axisLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
  axisLine.setAttribute("x1", padding);
  axisLine.setAttribute("y1", chartHeight - padding);
  axisLine.setAttribute("x2", chartWidth - padding);
  axisLine.setAttribute("y2", chartHeight - padding);
  axisLine.setAttribute("stroke", "#333");
  svg.appendChild(axisLine);
  
  // Render each bar with animation and hover effects
  models.forEach((model, i) => {
    const barHeight = ((model.value / maxVal) * (chartHeight - 2 * padding));
    const x = padding + i * (barWidth + 20) + 10;
    const y = chartHeight - padding - barHeight;
    
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.classList.add("bar");
    rect.setAttribute("x", x);
    rect.setAttribute("y", chartHeight - padding);
    rect.setAttribute("width", barWidth);
    rect.setAttribute("height", 0);
    
    // Animate bar rise
    setTimeout(() => {
      rect.setAttribute("y", y);
      rect.setAttribute("height", barHeight);
    }, 100);
    
    // Add hover event to show details
    rect.addEventListener("mouseover", () => {
      infoText.textContent = `${model.name}: ${model.value} ${data.unit}`;
    });
    
    rect.addEventListener("mouseout", () => {
      infoText.textContent = "Hover over a bar to see details.";
    });
    
    svg.appendChild(rect);
    
    // Add model label (below the bar)
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", x + barWidth / 2);
    text.setAttribute("y", chartHeight - padding + 15);
    text.setAttribute("text-anchor", "middle");
    text.textContent = model.name;
    svg.appendChild(text);
  });
  
  // Add chart title
  const title = document.createElementNS("http://www.w3.org/2000/svg", "text");
  title.setAttribute("x", chartWidth / 2);
  title.setAttribute("y", padding / 2);
  title.setAttribute("text-anchor", "middle");
  title.setAttribute("font-size", "18");
  title.setAttribute("fill", "#333");
  title.textContent = data.title;
  svg.appendChild(title);
  
  // Add y-axis labels (minimum and maximum)
  const minLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
  minLabel.setAttribute("x", padding - 10);
  minLabel.setAttribute("y", chartHeight - padding);
  minLabel.setAttribute("text-anchor", "end");
  minLabel.setAttribute("font-size", "12");
  minLabel.textContent = "0";
  svg.appendChild(minLabel);
  
  const maxLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
  maxLabel.setAttribute("x", padding - 10);
  maxLabel.setAttribute("y", padding + 5);
  maxLabel.setAttribute("text-anchor", "end");
  maxLabel.setAttribute("font-size", "12");
  maxLabel.textContent = maxVal;
  svg.appendChild(maxLabel);
}

// Tab button event listeners
document.querySelectorAll(".tab-button").forEach(btn => {
  btn.addEventListener("click", (event) => {
    document.querySelectorAll(".tab-button").forEach(b => b.classList.remove("active"));
    event.currentTarget.classList.add("active");
    const category = event.currentTarget.getAttribute("data-category");
    currentCategory = category;
    drawChart(category);
  });
});

// Initial chart
drawChart(currentCategory);