import { useEffect } from "react";
import ApexCharts from "apexcharts";

export function BasicDetailCard({
  title,
  amount,
  colorClass,
  additionid,
  series,
}) {
  useEffect(() => {
    // Chart setup
    const options = {
      chart: {
        type: "line",
        height: 60,
        sparkline: { enabled: true },
      },
      series: [{ data: series || [] }],
      stroke: {
        curve: "smooth",
        width: 2,
      },
      fill: {
        opacity: 0.3,
      },
      colors: ["#fff"], // makes the line white
      tooltip: {
        enabled: false,
      },
    };

    const chartId = `compositeline${additionid}`;
    const chartEl = document.querySelector(`#${chartId}`);
    if (chartEl) {
      const chart = new ApexCharts(chartEl, options);
      chart.render();
      return () => chart.destroy();
    }
  }, [additionid, series]);

  return (
    <div className={`card overflow-hidden sales-card ${colorClass}`}>
      <div className="px-3 pt-3 pb-2">
        <h6 className="mb-3 fs-12 text-fixed-white">{title}</h6>
        <div className="d-flex">
          <h4 className="fs-20 fw-bold mb-1 text-fixed-white">{amount}</h4>
        </div>
      </div>
      <div id={`compositeline${additionid}`}></div>
    </div>
  );
}
