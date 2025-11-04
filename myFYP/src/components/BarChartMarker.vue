<template>
    <div>
        <apexchart type="bar" :options="options" :series="series" />
    </div>
</template>
<script setup>
    import { ref,onMounted } from 'vue';
    import { useRoute } from 'vue-router';
    const options=ref({});
    const series=ref([]);
    const route=useRoute();
    onMounted(async()=>{
        if(route.query.symbol){
            var response=await fetch(`/api/earning/surprise/`+route.query.symbol);
            var json=await response.json();
        }else{
            var response=await fetch(`/api/earning/surprise/`+route.params.symbol);
            var json=await response.json();
        }
        options.value={
            series:[
                {
                    name: 'Actual',
                    data: json.surprise.map(item=>({
                        x: item.period,
                        y: item.actual,
                        goals: [
                            {
                                name: 'Expected',
                                value: item.estimate,
                                strokeWidth: 5,
                                strokeHeight: 10,
                                strokeColor: '#775DD0'
                            }
                        ]
                    }))
                }
            ],
            chart: {
                height: 400,
                type: 'bar'
            },
            plotOptions: {
                bar: {
                    horizontal: true,
                }
            },
            colors: ['#00E396'],
            dataLabels: {
                formatter: function(val, opt) {
                    const goals = opt.w.config.series[opt.seriesIndex].data[opt.dataPointIndex].goals
                    if (goals && goals.length) {
                        return `${val} / ${goals[0].value}`
                    }
                    return val
                }
            },
            legend: {
                show: true,
                showForSingleSeries: true,
                customLegendItems: ['Actual', 'Expected'],
                markers: {
                    fillColors: ['#00E396', '#775DD0']
                }
            }
        };
        // var chart = new ApexCharts(document.querySelector("#chart"), options);
        // chart.render();
    });
</script>