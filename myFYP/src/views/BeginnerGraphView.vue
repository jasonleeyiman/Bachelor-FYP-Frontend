<template>
    <div class="row">
        <div class="col-sm-10 col-md-10 col-lg-10">
            <nav class="navbar navbar-expand-md navbar-custom">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item" v-if="type=='google'"><router-link :to="{ path: '/beginnerlogin/beginner', query: { type: 'google', token: tokenValue } }">Home</router-link></li>
                    <li class="breadcrumb-item" v-if="type=='github'"><router-link :to="{ path: '/beginnerlogin/beginner', query: { type: 'github', token: tokenValue } }">Home</router-link></li>
                    <li class="breadcrumb-item active" aria-current="page">Stock Graphs</li>
                </ol>
            </nav>
        </div>
    </div>
    <br>
    <div class="row">
        <h3>{{stock.Name}}</h3>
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
    <!-- 股票折綫圖部分 -->
    <div class="row">
        <div ref="chartContainer"></div>
        <div ref="tooltipBox" v-if="showTooltipBox" class="tooltip-box" :style="{ top: tooltipBox.top, left: tooltipBox.left }">
            <p>{{ tooltipBox.date }}</p>
            <p>{{ `Price: ${tooltipBox.price}` }}</p>
        </div>
    </div>
    <!-- 與該公司有關的新聞部分 -->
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
<script setup>
    //先處理navbar裏面的鏈接問題
    import {ref, onMounted} from 'vue';
    import {useRoute, useRouter, RouterLink} from 'vue-router';
    import { jwtDecode } from 'jwt-decode';
    import Highcharts from 'highcharts';
    const route=useRoute();
    const router=useRouter();
    const tokenValue = route.query.token;
    const type = route.query.type;
    const stock=ref({
        Name: ''
    });
    const symbol=route.query.symbol;
    const exp=ref(0);
    const get1MonthLink=()=>{
        const baseUrl = 'http://localhost:5173/beginnerlogin/beginner/stocks';
        const queryParams = `?symbol=${symbol}&type=${type}&token=${tokenValue}`;
        return baseUrl + queryParams;
    }
    const get6MonthLink=()=>{
        const baseUrl = 'http://localhost:5173/beginnerlogin/beginner/stocks';
        const queryParams = `?symbol=${symbol}&period=6mo&type=${type}&token=${tokenValue}`;
        return baseUrl + queryParams;
    }
    const get1YearLink=()=>{
        const baseUrl = 'http://localhost:5173/beginnerlogin/beginner/stocks';
        const queryParams = `?symbol=${symbol}&period=1y&type=${type}&token=${tokenValue}`;
        return baseUrl + queryParams;
    }
    const get5YearLink=()=>{
        const baseUrl = 'http://localhost:5173/beginnerlogin/beginner/stocks';
        const queryParams = `?symbol=${symbol}&period=5y&type=${type}&token=${tokenValue}`;
        return baseUrl + queryParams;
    }
    const chartContainer = ref(null);
    const tooltipBox = ref({
        top: 0,
        left: 0,
        date: '',
        price: '',
    });
    const showTooltipBox = ref(false);
    const news=ref([]);
    const loading=ref(false);
    onMounted(async()=>{
        // 此頁面為涉密頁面，因此需要一些操作作爲保護
        const token=route.query.token;
        if(!token) {
            router.push('/beginnerlogin');
        }else {
            localStorage.setItem('token', token)
        }
        if(type=='google'){
            checkValidGoogle();
        }else if(type=='github'){
            checkValidGithub();
        }
        const decode=jwtDecode(token);
        exp.value=decode.exp;
        getStockData();
        // initChart();
        fetchStockData();
        fetchnews();
        checkExp();
    });
    // 查找該頁面對應的股票名字
    const getStockData=async function(){
        const response=await fetch('/api/popularstocks/information/'+route.query.symbol);
        const json=await response.json();
        stock.value=json;
    }
    const fetchStockData=async function(){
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
    // 從後端去獲取新聞信息
    const fetchnews=()=>{
        loading.value=true;
        fetch(`/api/company/news/`+route.query.symbol).then((response)=>response.json()).then(result=>{
            news.value=result.cn;
            loading.value=false; 
        }).catch((error)=>{
            news.value=[];
            loading.value=false;
            throw error
        })
    }
    const checkValidGoogle=async function(){
        const token=localStorage.getItem('token');
        const response=await fetch('/api/beginnerlogin/google/check',{
            method: 'POST',
            headers:{
                Authorization: `Bearer ${token}`,
            }
        });
        if(response.ok){
            const json=await response.json();
            console.log(json.result)
            if(!json.result){
                logout();
            }
        }else{
            logout();
        }
    }
    const checkValidGithub=async function(){
        const token=localStorage.getItem('token');
        const response=await fetch('/api/beginnerlogin/github/check',{
            method: 'POST',
            headers:{
                Authorization: `Bearer ${token}`,
            }
        });
        if(response.ok){
            const json=await response.json();
            console.log(json.result)
            if(!json.result){
                logout();
            }
        }else{
            logout();
        }
    }
    // 處理登出程序
    const logout= async function() {
        // 將token從localstorage裏面移除
        localStorage.removeItem('token');
        // 回到登陸前的頁面
        router.push('/beginnerlogin');
    };
    const checkExp=async function(){
        var date = new Date();
        var timestamp = Math.floor(date.getTime() / 1000)+28800; // Convert to Unix timestamp
        console.log(timestamp);
        console.log(exp.value);
        if(timestamp>exp.value){
            localStorage.removeItem('token');
            router.push('/beginnerlogin');
        }
    }
</script>