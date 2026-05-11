// Dados de atividade7_falso_amigo/falso_amigo.py
const LATENCIAS = [10, 10, 10, 10, 10, 10, 10, 10, 10, 2000];
const MEDIA = 209;
const P99 = 2000;

const ctx = document.getElementById("chartLatencia").getContext("2d");

const linhasReferencia = {
  id: "linhasReferencia",
  beforeDatasetsDraw(chart) {
    const { ctx, chartArea, scales } = chart;
    if (!chartArea) return;
    const draw = (y, color, label, dash) => {
      const yPx = scales.y.getPixelForValue(y);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(chartArea.left, yPx);
      ctx.lineTo(chartArea.right, yPx);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = color;
      ctx.font = "600 12px 'IBM Plex Sans', sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(label, chartArea.right - 8, yPx - 6);
      ctx.restore();
    };
    draw(MEDIA, "#6a7079", `Média = ${MEDIA} ms`, [5, 5]);
    draw(P99, "#c8102e", `P99 = ${P99} ms`, []);
  },
};

new Chart(ctx, {
  type: "line",
  data: {
    labels: LATENCIAS.map((_, i) => `#${i + 1}`),
    datasets: [{
      label: "Latência (ms)",
      data: LATENCIAS,
      borderColor: "#cfd2d8",
      pointRadius: 6,
      pointHoverRadius: 9,
      pointBackgroundColor: LATENCIAS.map(v => v >= 1000 ? "#c8102e" : "#14171c"),
      pointBorderColor: LATENCIAS.map(v => v >= 1000 ? "#c8102e" : "#14171c"),
      borderWidth: 1.5,
      tension: 0,
      showLine: true,
    }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#14171c",
        callbacks: { label: (i) => `${i.parsed.y.toLocaleString("pt-BR")} ms` },
      },
    },
    scales: {
      x: {
        title: { display: true, text: "Amostra", color: "#6a7079" },
        ticks: { color: "#6a7079" },
        grid: { color: "#f0f1f4" },
      },
      y: {
        title: { display: true, text: "Latência (ms)", color: "#6a7079" },
        ticks: { color: "#6a7079" },
        grid: { color: "#f0f1f4" },
        suggestedMin: 0,
        suggestedMax: 2200,
      },
    },
  },
  plugins: [linhasReferencia],
});
