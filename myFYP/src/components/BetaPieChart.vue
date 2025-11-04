<template>
    <div id="chart">
        <apexchart type="pie" width="380" :options="options" :series="series"></apexchart>
    </div>
</template>
<script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute } from 'vue-router';
  const series=ref([]);
  const options=ref({});
  const route=useRoute();
  onMounted(async()=>{
    if(route.query.symbol){
      var response=await fetch('/api/beta/peer/'+route.query.symbol);
      var json=await response.json();
    }else{
      var response=await fetch('/api/beta/peer/'+route.params.symbol);
      var json=await response.json();
    }
    console.log(json.beta)
    options.value={
      chart: {
        width: 380,
        type: 'pie',
      },
      responsive: [{
        breakpoint: 480,
        options: {
          chart: {
            width: 200
          },
          legend: {
            position: 'bottom'
          }
        }
      }],
      labels: json.beta.map((item)=>item.range),
    };
    series.value=json.beta.map((item)=>item.amount); 
  });
</script>