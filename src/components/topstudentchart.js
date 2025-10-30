import Chart from "react-apexcharts";

const TopStudentChart = () => {
  const series = [
    {
      name: "First Term",
      data: [95, 90, 60], // Scores for Mathematics, English, Yoruba
    },
    {
      name: "Second Term",
      data: [80, 70, 65],
    },
    {
      name: "Third Term",
      data: [70, 60, 0],
    },
  ];

  const options = {
    chart: {
      type: "bar",
      height: 300,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
        borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: ["MATHEMATICS", "ENGLISH LANGUAGE", "YORUBA"],
      labels: { style: { colors: "#9aa0ac", fontSize: "13px" } },
    },
    yaxis: {
      title: { text: "Score" },
      labels: { style: { colors: "#9aa0ac" } },
    },
    fill: {
      opacity: 1,
      colors: ["#0d6efd", "#dc3545", "#fcbf49"], // Blue, Red, Yellow
    },
    legend: {
      position: "bottom",
      markers: { radius: 12 },
    },
    tooltip: {
      y: {
        formatter: (val) => `${val} pts`,
      },
    },
    grid: {
      borderColor: "#e9ecef",
    },
  };

  return (
    <div id="Sales-bar" className="sales-bar mt-4">
      <Chart options={options} series={series} type="bar" height={250} />
    </div>
  );
};

export default TopStudentChart;
