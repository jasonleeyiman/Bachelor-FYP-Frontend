<template>
    <div>
        <apexchart type="bar" height="400" :options="options" :series="series"></apexchart>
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
            var response=await fetch(`/api/eps/`+route.query.symbol);
            var json=await response.json();
        }else{
            var response=await fetch(`/api/eps/`+route.params.symbol);
            var json=await response.json();
        }
        console.log(json)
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
                    name: 'EPS',
                    data: json.EPS.map(item=>({
                        x: item.date,
                        y: item.EPS,
                    }))
                }
            ]
        }
    });
</script>