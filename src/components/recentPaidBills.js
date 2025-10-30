import React from "react";
import Chart from "react-apexcharts";

const BrokenGauge = ({ value = 83 }) => {
  const series = [value];
  const options = {
    chart: {
      type: "radialBar",
      height: 150,
      sparkline: { enabled: true },
    },
    plotOptions: {
      radialBar: {
        startAngle: -130,
        endAngle: 130,
        hollow: {
          size: "60%",
        },
        track: {
          background: "#f2f2f2",
          strokeWidth: "100%",
          margin: 4, // space between dashes
        },
        dataLabels: {
          name: { show: false },
          value: {
            fontSize: "22px",
            fontWeight: 700,
            show: true,
            formatter: (val) => `${val}%`,
          },
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "horizontal",
        shadeIntensity: 0.4,
        gradientToColors: ["#00BFFF"],
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
      },
    },
    stroke: {
      lineCap: "butt",
      width: 2, // make it thin
    },
    colors: ["#007bff"],
  };

  return (
    <div id="chart">
      <Chart options={options} series={series} type="radialBar" height={250} />
    </div>
  );
};

export default BrokenGauge;
