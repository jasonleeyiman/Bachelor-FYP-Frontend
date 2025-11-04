<script setup>
    import {ref, onMounted, defineProps} from "vue";
    import VueApexCharts from 'vue3-apexcharts';
    const props=defineProps({
        symbol: String,
        period: String,
    });
    const chartOptions=ref({});
    const series = ref([]);
    onMounted(async()=>{
        fetchStock();
    });
    const fetchStock=async function(){
        try{
            if(props.period){
                var response= await fetch(`/api/stock/pricedata/`+props.symbol+`/`+props.period);
                var json= await response.json();
                console.log(json)
                series.value=[{
                    name:'Price',
                    data: json.history.map(item=>({
                        x: `${new Date(item.Date).getUTCFullYear()}-${String(new Date(item.Date).getUTCMonth() + 1).padStart(2, '0')}-${String(new Date(item.Date).getUTCDate()).padStart(2, '0')}`,
                        y: [item.Open, item.High, item.Low, item.Close]
                    }))
                }],
                chartOptions.value={
                    chart:{
                        type: 'candlestick',
                        height: 350,
                    },
                    title:{
                        text: 'CandleStick Chart',
                        align: 'left',
                    },
                    xaxis: {
                        type: 'datetime',
                    },
                    yaxis: {
                        tooltip: {
                            enabled: true,
                        },
                    },
                }
            }else{
                var response=await fetch(`/api/stock/pricedata/`+props.symbol);
                console.log(props.symbol)
                var json=await response.json();
                console.log(json);
                series.value=[{
                    name:'Price',
                    data: json.history.map(item=>({
                        x: `${new Date(item.Date).getUTCFullYear()}-${String(new Date(item.Date).getUTCMonth() + 1).padStart(2, '0')}-${String(new Date(item.Date).getUTCDate()).padStart(2, '0')}`,
                        y: [item.Open, item.High, item.Low, item.Close]
                    }))
                }],
                chartOptions.value={
                    chart:{
                        type: 'candlestick',
                        height: 350,
                    },
                    title:{
                        text: 'CandleStick Chart',
                        align: 'left',
                    },
                    xaxis: {
                        type: 'datetime',
                    },
                    yaxis: {
                        tooltip: {
                            enabled: true,
                        },
                    },
                }
            }
        }catch(error){
            console.error(error);
        }
    }
</script>
<template>
    <div>
        <div id="chart">
            <VueApexCharts type="candlestick" :options="chartOptions" :series="series"></VueApexCharts>
        </div>
        <div id="html-dist"></div>
    </div>
</template>