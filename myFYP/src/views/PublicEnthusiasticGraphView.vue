<template>
    <div class="row">
        <div class="col-sm-10 col-md-10 col-lg-10">
            <nav class="navbar navbar-expand-md navbar-custom">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item" v-if="type=='google'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic', query:{ type: 'google',token:tokenValue } }">Home</router-link></li>
                    <li class="breadcrumb-item" v-if="type=='github'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic', query:{ type: 'github',token:tokenValue } }">Home</router-link></li>
                    <li class="breadcrumb-item active" aria-current="page">Stock Graphs</li>
                </ol>
            </nav>
        </div>
    </div>
    <br>
    <div class="row">
        <h3>{{stock.name}}</h3>
    </div>
    <br>
    <div class="row">
        <ul class="nav nav-tabs">
            <li class="nav-item">
                <a class="nav-link" aria-current="page" :href="get1MonthLink()">1 Month</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" :href="get6MonthLink()">6 Months</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" :href="get1YearLink()">1 Year</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" :href="get5YearLink()">5 Year</a>
            </li>
        </ul>
    </div>
    <br>
    <!-- 價格數據折綫圖 -->
    <div class="row">
        <div ref="chartContainer"></div>
        <div ref="tooltipBox" v-if="showTooltipBox" :style="{ top: tooltipBox.top, left: tooltipBox.left }">
            <p>{{ tooltipBox.date }}</p>
            <p>{{ `Price: ${tooltipBox.price}` }}</p>
        </div>
    </div>
    <br>
    <div class="row">
        <p>Latest News</p>
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4" v-for="item in news" :key="item.id">
            <a :href="`${item.url}`" class="event detail" ><img :src="item.image" class="card-img-top"></a>
            <div class="card-body">
                <h5 class="card-title">{{item.headline}}</h5>
                <p class="card-text">{{item.summary}}</p>
                <ul class="list-group list-group-flush">
                    <li class="list-group-item">{{item.source}}</li>
                    <li class="list-group-item">{{item.time}}</li>
                </ul>
                <a :href="`${item.url}`" class="btn btn-primary">View</a>
            </div>
        </div>
    </div>
</template>
<script setup>
    import { ref, onMounted } from 'vue';
    import { useRoute, useRouter, RouterLink } from 'vue-router';
    import Highcharts from 'highcharts';
    import { jwtDecode } from 'jwt-decode';
    const route=useRoute();
    const router=useRouter();
    const symbol=route.query.symbol;
    const type=route.query.type;
    const tokenValue=route.query.token;
    const chartContainer = ref(null);
    const news=ref([]);
    const showTooltipBox = ref(false);
    const exp=ref(0);
    const stock=ref({
        name:''
    });
    const tooltipBox=ref({
        top: 0,
        left: 0,
        date: '',
        price: '',
    });
    const get1MonthLink=()=>{
        const baseUrl = 'http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/stocks';
        const queryParams = `?symbol=${symbol}&type=${type}&token=${tokenValue}`;
        return baseUrl + queryParams;
    }
    const get6MonthLink=()=>{
        const baseUrl = 'http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/stocks';
        const queryParams = `?symbol=${symbol}&period=6mo&type=${type}&token=${tokenValue}`;
        return baseUrl + queryParams;
    }
    const get1YearLink=()=>{
        const baseUrl = 'http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/stocks';
        const queryParams = `?symbol=${symbol}&period=1y&type=${type}&token=${tokenValue}`;
        return baseUrl + queryParams;
    }
    const get5YearLink=()=>{
        const baseUrl = 'http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/stocks';
        const queryParams = `?symbol=${symbol}&period=5y&type=${type}&token=${tokenValue}`;
        return baseUrl + queryParams;
    }
    onMounted(async()=>{
        // 若沒有token則無法訪問該頁面
        if(!tokenValue){
            router.push('/publicenthusiasticlogin');
        }else{
            checkToken();
        }
        const token=route.query.token;
        const decode=jwtDecode(token);
        exp.value=decode.exp;
        checkExp();
        getStockName();
        getStockPrice();
        fetchNews();
    });
    const getStockName=async function(){
        const response=await fetch('/api/pe/stockName/'+route.query.symbol);
        const json=await response.json();
        stock.value=json
        console.log(stock.value)
    }
    const fetchNews=async function(){
        const response=await fetch('/api/company/news/'+route.query.symbol);
        const json=await response.json();
        news.value=json.cn;
    }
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
    const getStockPrice=async function(){
        try {
            if(route.query.period){
                fetch(`/api/stock/pricedata/`+route.query.symbol+'/'+route.query.period).then(response=>response.json()).then(data=>{
                    const history = data.history;
                    // 從股票數據中獲取到最大值和最小值
                    const lowestPrice = Math.min(...history.map(item => item.Close));
                    const highestPrice = Math.max(...history.map(item => item.Close));
                    Highcharts.chart(chartContainer.value,{
                        title:{
                            text:"Stock Price"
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
                                text: 'Price'
                            },
                            min: 0.98*lowestPrice,
                            max: 1.02*highestPrice
                        },
                        series: [{
                            name: 'Stock Price',
                            data: history.map(item => [new Date(item.Date).getTime(), item.Close]),
                            type: 'line'
                        }]
                    });
                })
            }else{
                fetch(`/api/stock/pricedata/`+route.query.symbol).then(response=>response.json()).then(data=>{
                    const history = data.history;
                    // 從股票數據中獲取到最大值和最小值
                    const lowestPrice = Math.min(...history.map(item => item.Close));
                    const highestPrice = Math.max(...history.map(item => item.Close));
                    Highcharts.chart(chartContainer.value,{
                        title:{
                            text:"Stock Price"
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
                                text: 'Price'
                            },
                            min: 0.98*lowestPrice,
                            max: 1.02*highestPrice
                        },
                        series: [{
                            name: 'Stock Price',
                            data: history.map(item => [new Date(item.Date).getTime(), item.Close]),
                            type: 'line'
                        }]
                    });
                })
            }
        } catch (error) {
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
</style>