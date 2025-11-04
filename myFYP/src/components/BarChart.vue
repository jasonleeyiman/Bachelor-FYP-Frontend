<template>
    <div>
        <apexchart type="bar" :options="options" :series="series" />
    </div>
</template>
<script setup>
    import { ref, onMounted } from "vue";
    import { useRoute } from "vue-router";
    const options=ref({});
    const series=ref([]);
    const route=useRoute();
    onMounted(async()=>{
        if(route.query.symbol){
            var response=await fetch(`/api/recommendation/trend/`+route.query.symbol);
            var json=await response.json();
        }else{
            var response=await fetch(`/api/recommendation/trend/`+route.params.symbol);
            var json=await response.json();
        }
        options.value={
            chart:{
                type:'bar',
                stacked: true,
                height: 400,
            },
            plotOptions: {
                bar: {
                    horizontal: false
                }
            },
            series:[
                {
                    name: 'Strong Buy',
                    data: json.trend.map(item => ({ x: item.period, y: item.strongBuy }))
                },
                {
                    name: 'Buy',
                    data: json.trend.map(item => ({ x: item.period, y: item.buy }))
                },
                {
                    name: 'Hold',
                    data: json.trend.map(item => ({ x: item.period, y: item.hold }))
                },
                {
                    name: 'Sell',
                    data: json.trend.map(item => ({ x: item.period, y: item.sell }))
                },
                {
                    name: 'Strong Sell',
                    data: json.trend.map(item => ({ x: item.period, y: item.strongSell }))
                }
            ]
        }
    });
</script>