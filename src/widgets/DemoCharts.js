import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
Chart.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function DemoCharts(){
  const pieData = {
    labels: ['Agro','Industrial','Social'],
    datasets: [{ data: [40, 30, 30], backgroundColor: ['#14b7a0','#0b3b57','#9cc3d3'] }]
  };
  const barData = {
    labels: ['2019','2020','2021','2022'],
    datasets:[{ label:'Indicador demo', data:[10,12,18,22], borderColor:'#0b3b57', backgroundColor:'#14b7a0' }]
  };
  return (
    <div>
      <div style={{maxWidth:420, marginBottom:20}}>
        <Pie data={pieData}/>
      </div>
      <div style={{maxWidth:420}}>
        <Bar data={barData} />
      </div>
    </div>
  );
}
