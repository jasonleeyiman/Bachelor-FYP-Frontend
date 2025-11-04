<template>
    <div id="chart">
        <apexchart type="radialBar" :options="options" :series="series"></apexchart>
    </div>
    <div class="row">
        <div class="tri">
            <div class="greenTriangle" v-if="pc>0"></div>
            <div class="redTriangle" v-if="pc<0"></div>
        </div>
    </div>
</template>
<style>
    .tri {
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .greenTriangle{
        width: 0;
        height: 0;
        border-left: 10px solid transparent;
        border-right: 10px solid transparent;
        border-bottom: 20px solid green;
        margin: auto;
    }
    .redTriangle{
        width: 0;
        height: 0;
        border-left: 10px solid transparent;
        border-right: 10px solid transparent;
        border-top: 20px solid red;
        margin: auto;
    }
</style>
<script setup>
    import {ref,onMounted} from "vue";
    import {useRoute} from "vue-router";
    const options=ref({});
    const series=ref([]);
    const route=useRoute();
    const pc=ref(0);
    onMounted(async()=>{
        if(route.query.symbol){
            var response=await fetch(`/api/percentage/change/`+route.query.symbol);
            var json=await response.json();
        }else{
            var response=await fetch(`/api/percentage/change/`+route.params.symbol);
            var json=await response.json();
        }
        console.log(json.percentage);
        pc.value=json.percentage;
        series.value=[Math.abs(json.percentage)];
        options.value={
            chart:{
                type: 'radialBar'
            },
            plotOptions: {
                radialBar:{
                    startAngle: -90,
                    endAngle: 90,
                    track:{
                        background:"#e7e7e7",
                        strokeWidth: '97%',
                        margin: 5,
                        dropShadow:{
                            enabled: true,
                            top: 2,
                            left: 0,
                            color: '#999',
                            opacity: 1,
                            blur: 2
                        }
                    },
                    dataLabels: {
                        name: {
                            show: false
                        },
                        value: {
                            offsetY: -2,
                            fontSize: '22px'
                        }
                    }
                }
            }
        };
    });
</script>    