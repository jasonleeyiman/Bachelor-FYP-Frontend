<template>
    <div id="chart" v-if="percentage!='--'">
        <apexchart type="radialBar" height="350" :options="options" :series="series"></apexchart>
    </div>
    <div class="row" v-if="percentage=='--'">
        <h5>Data not found</h5>
    </div>
</template>
<script setup>
    import {ref ,onMounted } from 'vue';
    import { useRoute } from 'vue-router';
    const route=useRoute();
    const options=ref({});
    const series=ref([]);
    const percentage=ref(0);
    onMounted(async()=>{
        if(route.query.symbol){
            var response=await fetch(`/api/dividend/yield/`+route.query.symbol);
            var json=await response.json();
        }else{
            var response=await fetch(`/api/dividend/yield/`+route.params.symbol);
            var json=await response.json();
        }
        series.value=[json.percentage*100];
        percentage.value=json.percentage;
        options.value={
            chart:{
                height: 350,
                type: 'radialBar',
            },
            plotOptions:{
                radialBar:{
                    hollow:{
                        size: '70%',
                    },
                },
                
            },
            labels: ['Higher than peers'],
        }
    });
</script>