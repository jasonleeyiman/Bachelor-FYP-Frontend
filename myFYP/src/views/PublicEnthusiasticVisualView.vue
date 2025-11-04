<template>
    <nav class="navbar navbar-expand-md navbar-dark bg-primary">
        <div class="container-fluid">
            <a class="navbar-brand">Hi! {{ userName }}</a>
            <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item active">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic?type=${route.query.type}&token=${route.query.token}`" id="homepage">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/news?type=${route.query.type}&token=${route.query.token}`" id="stocknews" >Stock News</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/visual?type=${route.query.type}&token=${route.query.token}`">Stock Graph <span class="sr-only">(current)</span></a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/forum?type=${route.query.type}&token=${route.query.token}`" id="forum">Forum</a>
                    </li>
                </ul>
                <button type="submit" class="btn btn-outline-light custom-btn" @click="logout">Logout</button>
            </div>
        </div>
    </nav>
    <br>
    <div class="row">
        <div class="col-sm-10 col-md-10 col-lg-10">
            <nav class="navbar navbar-expand-md navbar-custom">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item" v-if="type=='google'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic/followGraph', query: { type: 'google', token: tokenValue } }">Choose Follow List</router-link></li>
                    <li class="breadcrumb-item" v-if="type=='github'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic/followGraph', query: { type: 'github', token: tokenValue } }">Choose Follow List</router-link></li>
                    <li class="breadcrumb-item active" aria-current="page">Graphs</li>
                </ol>
            </nav>
        </div>
    </div>
    <!-- 使用o-table裝已經關注的股票 -->
    <br>
    <div class="row">
        <div class="col-sm-6 col-md-6 col-lg-6" v-if="symbol==''">
            <h4>Stock You Focused</h4>
            <div class="row">
                <section>
                    <o-table :data="followList" :loading="loading" paginated backend-pagination :total="total" :per-page="perPage" aria-next-label="Next page" aria-previous-label="Previous page" aria-page-label="Page" aria-current-label="Current page" backend-sorting :default-sort-direction="defaultSortOrder" :default-sort="[sortField, sortOrder]" @page-change="onPageChange" @sort="onSort">
                        <o-table-column v-slot="props" field="logo">
                            <button @click="reload(props.row.symbol)" style="border: none; background-color: transparent; padding: 0; margin: 0;"><img :src="`${props.row.image}`" style="width: 80px; height: 80px"></button>
                        </o-table-column>
                        <o-table-column v-slot="props" field="name">
                            <button @click="reload(props.row.symbol)" style="border: none; background-color: transparent; padding: 0; margin: 0;">{{props.row.name}}</button>
                        </o-table-column>
                    </o-table>
                </section>
            </div>
        </div>
        <div class="col-sm-4 col-md-4 col-lg-4" v-if="symbol!=''">
            <h4>Stock You Focused</h4>
            <div class="row">
                <section>
                    <o-table :data="followList" :loading="loading" paginated backend-pagination :total="total" :per-page="perPage" aria-next-label="Next page" aria-previous-label="Previous page" aria-page-label="Page" aria-current-label="Current page" backend-sorting :default-sort-direction="defaultSortOrder" :default-sort="[sortField, sortOrder]" @page-change="onPageChange" @sort="onSort">
                        <o-table-column v-slot="props" field="logo">
                            <button @click="reload(props.row.symbol)" style="border: none; background-color: transparent; padding: 0; margin: 0;"><img :src="`${props.row.image}`" style="width: 60px; height: 60px" /></button>
                        </o-table-column>
                        <o-table-column v-slot="props" field="name">
                            <button @click="reload(props.row.symbol)" style="border: none; background-color: transparent; padding: 0; margin: 0;">{{props.row.name}}</button>
                        </o-table-column>
                    </o-table>
                </section>
            </div>
            <br>
            <button @click="backToPlaza" class="btn btn-primary">Back to Stock Plaza</button>
        </div>
        <div class="col-sm-6 col-md-6 col-lg-6" v-if="symbol==''">
            <h4>Stock Plaza</h4>
            <br>
            <div id="carouselExampleCaptions" class="carousel slide">
                <div class="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" v-for="(item, index) in plaza" :key="item._id" :data-bs-slide-to="index" :class="{ active: index === 0 }" data-bs-target="#carouselExampleCaptions" :aria-label="'Slide ' + (index + 1)"></button>
                </div>
                <div class="carousel-inner">
                    <div class="carousel-item" v-for="(item, index) in plaza" :key="item._id" :class="{ active: index === 0 }">
                        <router-link :to="`/publicenthusiasticlogin/publicenthusiastic/plaza/${item.symbol}?type=${route.query.type}&token=${route.query.token}`"><img :src="item.image" class="d-block w-100"></router-link>
                        <div class="carousel-caption d-none d-md-block">
                          <h5>{{item.name}}</h5>
                          <p>Price: {{item.price}} Volume: {{item.volume}}</p>
                        </div>
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
        </div>
        <div class="col-sm-8 col-md-8 col-lg-8" v-if="symbol!=''">
            <div class="row">
                <div class="col-12">
                    <div class="container" style="max-height:70vh; overflow:scroll">
                        <h4>Historical Price</h4>
                        <div class="row">
                            <ul class="nav nav-tabs">
                                <li class="nav-item">
                                    <a class="nav-link" aria-current="page" :href="get1MonthLink()">1 Month</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="get3MonthLink()">3 Months</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="get6MonthLink()">6 Months</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="getytdLink()">YTD</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="get1YearLink()">1 Year</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="get5YearLink()">5 Year</a>
                                </li>
                            </ul>
                        </div>
                        <div class="row">
                            <CandlestickChart :symbol="route.params.symbol" :period="route.query.period" />
                        </div>
                        <h4>Historical Volume</h4>
                        <div class="row">
                            <ul class="nav nav-tabs">
                                <li class="nav-item">
                                    <a class="nav-link" aria-current="page" :href="get1MonthVolumeLink()">1 Month</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="get3MonthVolumeLink()">3 Months</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="get6MonthVolumeLink()">6 Months</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="getytdVolumeLink()">YTD</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="get1YearVolumeLink()">1 Year</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" :href="get5YearVolumeLink()">5 Year</a>
                                </li>
                            </ul>
                        </div>
                        <div class="row">
                            <div ref="volumeContainer"></div>
                            <div ref="volumeData" v-if="showvolumeData" class="tooltip-box" :style="{ top: volumeData.top, left: volumeData.left }">
                                <p>{{ volumeData.date }}</p>
                                <p>{{ `Volume: ${volumeData.volume}` }}</p>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-6">
                                <h4>Recommend Trends</h4>
                                <BarChart />
                            </div>
                            <div class="col-6">
                                <h4>Earning Surprises</h4>
                                <BarChartWithMarker />
                            </div>
                            <div class="col-12">
                                <h4>EPS(Earning Per Share)</h4>
                                <BarChartEPS />
                            </div>
                            <div class="col-4"></div>
                            <div class="col-4">
                                <h4>Beta: {{beta}}</h4>
                                <h5>Compare with peers:</h5>
                                <PieChart />
                            </div>
                        </div>
                        <!-- <br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/> -->
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
    import { ref,onMounted } from 'vue';
    import { useRoute,useRouter } from 'vue-router';
    import { jwtDecode } from 'jwt-decode';
    import Highcharts from 'highcharts';
    import CandlestickChart from '../components/CandlestickChart.vue';
    import BarChart from '../components/BarChart.vue';
    import BarChartWithMarker from '../components/BarChartMarker.vue';
    import BarChartEPS from '../components/BarChartEPS.vue';
    import PercentageChange from '../components/PercentageChange.vue';
    import DividendYield from '../components/DividendYield.vue';
    import PieChart from '../components/BetaPieChart.vue';
    const route=useRoute();
    const router=useRouter();
    const volumeContainer = ref(null);
    const tokenValue = route.query.token;
    const period=route.query.period;
    const periodVolume=route.query.periodVolume;
    const showvolumeData=ref(false);
    const exp=ref(0);
    const volumeData=ref({
        top:0,
        left:0,
        date:'',
        volume:'',
    });
    const type = route.query.type;
    const userName=ref('');
    const followList=ref([]);
    const loading=ref(false);
    const page=ref(1);
    const perPage=ref(5);
    const total=ref(0);
    const symbol=ref(route.params.symbol||'');
    const plaza=ref([]);
    const backToPlaza=async function(){
        location.assign(`/publicenthusiasticlogin/publicenthusiastic/visual?type=${route.query.type}&token=${route.query.token}`);
    }
    const plazaStock=async function(){
        const response=await fetch('/api/plaza');
        const json=await response.json();
        plaza.value=json.result;
        console.log(plaza.value)
    }
    // Candlestick每一個navbar的鏈接
    const get1MonthLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(periodVolume){
            query=`?period=1mo&periodVolume=${periodVolume}&type=${type}&token=${tokenValue}`;
        }else{
            query=`?period=1mo&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const get3MonthLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(periodVolume){
            query=`?period=3mo&periodVolume=${periodVolume}&type=${type}&token=${tokenValue}`;
        }else{
            query=`?period=3mo&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const get6MonthLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(periodVolume){
            query=`?period=6mo&periodVolume=${periodVolume}&type=${type}&token=${tokenValue}`;
        }else{
            query=`?period=6mo&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const getytdLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(periodVolume){
            query=`?period=ytd&periodVolume=${periodVolume}&type=${type}&token=${tokenValue}`;
        }else{
            query=`?period=ytd&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const get1YearLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(periodVolume){
            query=`?period=1y&periodVolume=${periodVolume}&type=${type}&token=${tokenValue}`;
        }else{
            query=`?period=1y&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const get5YearLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(periodVolume){
            query=`?period=5y&periodVolume=${periodVolume}&type=${type}&token=${tokenValue}`;
        }else{
            query=`?period=5y&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    // 銷量折綫圖每一個navbar的鏈接
    const get1MonthVolumeLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(period){
            query=`?period=${period}&periodVolume=1mo&type=${type}&token=${tokenValue}`;
        }else{
            query=`?periodVolume=1mo&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const get3MonthVolumeLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(period){
            query=`?period=${period}&periodVolume=3mo&type=${type}&token=${tokenValue}`;
        }else{
            query=`?periodVolume=3mo&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const get6MonthVolumeLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(period){
            query=`?period=${period}&periodVolume=6mo&type=${type}&token=${tokenValue}`;
        }else{
            query=`?periodVolume=6mo&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const getytdVolumeLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(period){
            query=`?period=${period}&periodVolume=ytd&type=${type}&token=${tokenValue}`;
        }else{
            query=`?periodVolume=ytd&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const get1YearVolumeLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(period){
            query=`?period=${period}&periodVolume=1y&type=${type}&token=${tokenValue}`;
        }else{
            query=`?periodVolume=1y&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const get5YearVolumeLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(period){
            query=`?period=${period}&periodVolume=5y&type=${type}&token=${tokenValue}`;
        }else{
            query=`?periodVolume=5y&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    const getMaxVolumeLink=()=>{
        const url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/visual/'+symbol.value;
        var query=``;
        if(period){
            query=`?period=${period}&periodVolume=max&type=${type}&token=${tokenValue}`;
        }else{
            query=`?periodVolume=max&type=${type}&token=${tokenValue}`;
        }
        return url+query;
    }
    onMounted(async()=>{
        const token=route.query.token;
        if(!token){
            router.push("/publicenthusiasticlogin");
        }else{
            localStorage.setItem("token", token);
        }
        const retrieveToken = localStorage.getItem("token");
        if(retrieveToken){
            checkToken();
            const decode=jwtDecode(token);
            userName.value=decode.given_name;
            exp.value=decode.exp;
            checkExp();
            fetchFocus();
            plazaStock();
            fetchStockVolume();
        }else{
            router.push("/publicenthusiasticlogin");
        }
    });
    const reload=async function(i){
        location.assign('/publicenthusiasticlogin/publicenthusiastic/visual/'+i+'?type='+route.query.type+'&token='+route.query.token);
    }
    const fetchFocus=async function(){
        loading.value=true;
        const data=ref({
            platform: route.query.type,
            token: route.query.token
        });
        const token=route.query.token;
        const params = [
            `page=${page.value}`,
        ].join("&");
        if(page.value==1){
            const response=await fetch('/api/follow/list/detail',{
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const json = await response.json();
            console.log(JSON.stringify(json.result));
            followList.value=json.result;
            total.value=json.total;
            loading.value=false;
        }else{
            const response=await fetch(`/api/follow/list/detail?${params}`,{
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            const json = await response.json();
            console.log(JSON.stringify(json.result));
            followList.value=json.result;
            total.value=json.total;
            loading.value=false;
        }
    }
    const logout= async function() {
        const token=route.query.token;
        localStorage.removeItem('token');
        const response=await fetch('/api/logout',{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        if(response.ok){
            const json = await response.json();
            alert(JSON.stringify(json));
            router.push('/publicenthusiasticlogin');
        }
    };
    const checkToken=async function(){
        const token=route.query.token;
        const response=await fetch('/api/pe/checktoken',{
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if(response.ok){
            const json=await response.json();
            if(!json.result){
                localStorage.removeItem('token');
                router.push('/publicenthusiasticlogin');
            }
        }else{
            localStorage.removeItem('token');
            router.push('/publicenthusiasticlogin');
        }
    };
    const onPageChange = (p) => {
        page.value = p;
        fetchFocus();
    };
    const fetchStockVolume=async function(){
        try{
            if(!route.query.periodVolume){
                fetch(`/api/stock/pricedata/`+route.params.symbol).then(response=>response.json()).then(data=>{
                    const history = data.history;
                    const lowestVolume = Math.min(...history.map(item => item.Volume));
                    console.log(lowestVolume)
                    const highestVolume = Math.max(...history.map(item => item.Volume));
                    Highcharts.chart(volumeContainer.value,{
                        title:{
                            text:"Stock Sell Volume"
                        },
                        xAxis:{
                            type: 'datetime',
                            labels: {
                                formatter: function() {
                                    return Highcharts.dateFormat('%Y-%m-%d', this.value);
                                }
                            }
                        },
                        yAxis:{
                            title: {
                                text: 'Volume'
                            },
                            min: 0.98*lowestVolume,
                            max: 1.02*highestVolume
                        },
                        series: [{
                            name: 'Volume',
                            data: history.map(item => [new Date(item.Date).getTime(), item.Volume]),
                            type: 'line'
                        }]
                    });
                })
            }else{
                fetch(`/api/stock/pricedata/`+route.params.symbol+`/`+route.query.periodVolume).then(response=>response.json()).then(data=>{
                    const history = data.history;
                    const lowestVolume = Math.min(...history.map(item => item.Volume));
                    console.log(lowestVolume)
                    const highestVolume = Math.max(...history.map(item => item.Volume));
                    Highcharts.chart(volumeContainer.value,{
                        title:{
                            text:"Stock Sell Volume"
                        },
                        xAxis:{
                            type: 'datetime',
                            labels: {
                                formatter: function() {
                                    return Highcharts.dateFormat('%Y-%m-%d', this.value);
                                }
                            }
                        },
                        yAxis:{
                            title: {
                                text: 'Volume'
                            },
                            min: 0.98*lowestVolume,
                            max: 1.02*highestVolume
                        },
                        series: [{
                            name: 'Volume',
                            data: history.map(item => [new Date(item.Date).getTime(), item.Volume]),
                            type: 'line'
                        }]
                    });
                })
            }
        }catch(error){
            console.error(error);
        }
    }
    const checkExp=async function(){
        var timestamp = Math.floor(Date.now() / 1000)+28800;
        console.log(timestamp);
        console.log(exp.value);
        if(timestamp>exp.value){
            localStorage.removeItem('token');
            router.push('/beginnerlogin');
        }
    }
</script>
<style>
    .navbar-custom {
        background-color: #CCCCCC; /* 设置背景色为深灰色 */
        width: 250px; /* 设置导航栏长度为 2.5 */
        transform: translate(10px, 10px);
    }
    .tooltip-box {
        position: absolute;
        padding: 8px;
        background-color: #fff;
        border: 1px solid #ccc;
    }
    .custom-image {
        width: 100px; 
        height: 80px;
    }
    .Link {
        text-decoration: none;
        color: black;
    }
</style>