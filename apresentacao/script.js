// Dados gerados por atividade7_falso_amigo/falso_amigo.py
const LATENCIAS = [10, 10, 10, 10, 10, 10, 10, 10, 10, 2000];
const MEDIA = 209;
const P99 = 2000;

const COR_DARK = "#ffffff";        // pontos normais (fundo escuro)
const COR_OUTLIER = "#ff7585";     // pico
const COR_LINHA_MEDIA = "#b0b6c2"; // linha da média (cinza claro)
const COR_LINHA_P99 = "#ff7585";   // linha do P99 (vermelho-claro)

const ctx = document.getElementById("chartLatencia").getContext("2d");

const dataset = {
  labels: LATENCIAS.map((_, i) => `#${i + 1}`),
  datasets: [
    {
      label: "Latência por amostra (ms)",
      data: LATENCIAS,
      borderColor: "rgba(255,255,255,0.45)",
      pointRadius: 6,
      pointHoverRadius: 9,
      pointBackgroundColor: LATENCIAS.map((v) =>
        v >= 1000 ? COR_OUTLIER : COR_DARK
      ),
      pointBorderColor: LATENCIAS.map((v) =>
        v >= 1000 ? COR_OUTLIER : COR_DARK
      ),
      borderWidth: 1.5,
      tension: 0,
      showLine: true,
    },
  ],
};

const linhasReferencia = {
  id: "linhasReferencia",
  beforeDatasetsDraw(chart) {
    const { ctx, chartArea, scales } = chart;
    if (!chartArea) return;
    const draw = (y, color, label, dash) => {
      const yPx = scales.y.getPixelForValue(y);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(chartArea.left, yPx);
      ctx.lineTo(chartArea.right, yPx);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.fillStyle = color;
      ctx.font = "600 12px 'IBM Plex Sans', sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(label, chartArea.right - 10, yPx - 6);
      ctx.restore();
    };
    draw(MEDIA, COR_LINHA_MEDIA, `Média = ${MEDIA} ms`, [5, 5]);
    draw(P99, COR_LINHA_P99, `P99 = ${P99} ms`, []);
  },
};

new Chart(ctx, {
  type: "line",
  data: dataset,
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#14171c",
        titleColor: "#ffffff",
        bodyColor: "#e7e9ee",
        borderColor: "rgba(255,255,255,0.18)",
        borderWidth: 1,
        titleFont: { family: "IBM Plex Sans" },
        bodyFont: { family: "IBM Plex Sans" },
        callbacks: {
          label: (item) => `${item.parsed.y.toLocaleString("pt-BR")} ms`,
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Amostra",
          color: "#b0b6c2",
          font: { family: "IBM Plex Sans", size: 12 },
        },
        ticks: { color: "#b0b6c2", font: { family: "IBM Plex Sans" } },
        grid: { color: "rgba(255,255,255,0.06)" },
      },
      y: {
        title: {
          display: true,
          text: "Latência (ms)",
          color: "#b0b6c2",
          font: { family: "IBM Plex Sans", size: 12 },
        },
        ticks: { color: "#b0b6c2", font: { family: "IBM Plex Sans" } },
        grid: { color: "rgba(255,255,255,0.06)" },
        suggestedMin: 0,
        suggestedMax: 2200,
      },
    },
  },
  plugins: [linhasReferencia],
});
