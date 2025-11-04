<template>
    <div>
        <apexchart type="donut" :options="options" :series="series" />
    </div>
</template>
<script setup>
    import {ref,onMounted} from "vue";
    import {useRoute, useRouter} from 'vue-router';
    const options=ref({});
    const series=ref([]);
    const sector=ref("");
    const route=useRoute();
    const router=useRouter();
    onMounted(async()=>{
        var response=await fetch("/api/stats/stock");
        var json=await response.json();
        options.value={
            labels: json.map((item) => item.Sector),
            // Donut chart點擊部分
            tooltip:{
                custom: function({series, seriesIndex, w}) {
                    // alert(JSON.stringify(json));
                    var j=JSON.stringify(json);
                    var i=JSON.parse(j);
                    var a=JSON.stringify(i[seriesIndex])
                    var b=JSON.parse(a);
                    // console.log(JSON.stringify(b.Sector))
                    var c=JSON.stringify(b.Sector);
                    sector.value=c.replace(/"/g, "");
                    // console.log(sector.value);
                    // alert(labels)
                    // return `<div class="arrow_box">${series}, ${seriesIndex}, ${dataPointIndex}, ${w}</div>`
                }
            },
            chart:{
                events:{
                    click: function(){
                        location.assign('/beginnerlogin/beginner/recommendation?sector='+sector.value+'&type='+route.query.type+'&token='+route.query.token);
                        // location.reload();
                    }
                }
            }
        };
        series.value=json.map((item)=>item.Count);
    });
</script>