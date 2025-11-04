<template>
    <div class="row">
        <div class="col-sm-10 col-md-10 col-lg-10" v-if="route.name=='stock recommendation view'">
            <nav class="navbar navbar-expand-md navbar-custom">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item" v-if="route.query.type=='google'"><router-link :to="{ path: '/beginnerlogin/beginner/recommendation', query: { type: 'google', token: route.query.token } }">Popular Stock Recommendation</router-link></li>
                    <li class="breadcrumb-item" v-if="route.query.type=='github'"><router-link :to="{ path: '/beginnerlogin/beginner/recommendation', query: { type: 'github', token: route.query.token } }">Popular Stock Recommendation</router-link></li>
                    <li class="breadcrumb-item active" aria-current="page"> Popular Stock Graphs</li>
                </ol>
            </nav>
        </div>
        <div class="col-sm-10 col-md-10 col-lg-10" v-if="route.name=='plaza view'">
            <nav class="navbar navbar-expand-md navbar-custom">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item" v-if="route.query.type=='google'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic/visual', query: { type: 'google', token: route.query.token } }">Back to Stock Plaza</router-link></li>
                    <li class="breadcrumb-item" v-if="route.query.type=='github'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic/visual', query: { type: 'github', token: route.query.token } }">Back to Stock Plaza</router-link></li>
                    <li class="breadcrumb-item active" aria-current="page">Graphs</li>
                </ol>
            </nav>
        </div>
    </div>
    <br>
    <div class="row">
        <h3>{{stock.Name}}</h3>
        <h6>{{stock.Sector}}</h6>
    </div>
    <br>
    <div class="row">
        <h6>Introduction: {{intro.introduction}}</h6>
    </div>
    <br>
    <div class="row">
        <h4>Open: {{Quote.o}}  Close: {{Quote.pc}}  High: {{Quote.h}}  Low: {{Quote.l}}</h4>
        <h5>Current Price: {{Quote.c}}  Change: {{Quote.d}}</h5>
    </div>
    <br>
    <div class="row">
        <div class="col-sm-12 col-md-12 col-lg-12">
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
                    <!-- <li class="nav-item">
                        <a class="nav-link" :href="getMaxLink()">Max</a>
                    </li> -->
                </ul>
            </div>
            <div class="row" v-if="route.name=='stock recommendation view'">
                <CandlestickChart :symbol="route.query.symbol" :period="route.query.period" />
            </div>
            <div class="row" v-if="route.name=='plaza view'">
                <CandlestickChart :symbol="route.params.symbol" :period="route.query.period" />
            </div>
        </div>
    </div>
    <br>
    <div class="row">
        <div class="col-sm-12 col-md-12 col-lg-12">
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
                    <!-- <li class="nav-item">
                        <a class="nav-link" :href="getMaxVolumeLink()">Max</a>
                    </li> -->
                </ul>
            </div>
            <div class="row">
                <div ref="volumeContainer"></div>
                <div ref="volumeData" v-if="showvolumeData" class="tooltip-box" :style="{ top: volumeData.top, left: volumeData.left }">
                    <p>{{ volumeData.date }}</p>
                    <p>{{ `Volume: ${volumeData.volume}` }}</p>
                </div>
            </div>
        </div>
    </div>
    <!-- A bar chart used for showing recommending trends -->
    <br>
    <div class="row">
        <div class="col-sm-6 col-md-6 col-lg-6">
            <h4>Recommendation Trends</h4>
            <main>
                <BarChart />
            </main>
        </div>
        <!-- A barchart with markers to show the difference between actural and estimate, and the direction is horizontal -->
        <div class="col-sm-6 col-md-6 col-lg-6">
            <h4>Earnings Surprises</h4>
            <main>
                <BarChartWithMarker />
            </main>
        </div>
    </div>
    <br>
    <div class="row">
        <!-- A piechart to show total share value -->
        <div class="col-sm-6 col-md-6 col-lg-6">
            <h4>EPS (Earning Per Share)</h4>
            <BarChartEPS />
        </div>
        <div class="col-sm-6 col-md-6 col-lg-6">
            <h4>Beta: {{beta}}</h4>
            <h5>Compare with peers:</h5>
            <PieChart />
        </div>
    </div>
    <!-- <div class="row" v-if="route.name=='stock recommendation view'">
        <h3>View Similar</h3>
    </div> -->
    <br>
    <div class="row" v-if="route.name=='plaza view'">
        <div class="col-sm-11 col-md-11 col-lg-11"></div>
        <div class="col-sm-1 col-md-1 col-lg-1">
            <div class="col-mb-3">
                <div class="col-sm-3 col-md-3 col-lg-3">
                    <button class="btn btn-primary" v-if="followList.indexOf(route.params.symbol) === -1 && stock.Name!='' &&stock.Image!=''" @click="follow(route.params.symbol)">Follow</button>
                    <button class="btn btn-outline-primary" v-if="followList.indexOf(route.params.symbol)>=0" @click="unfollow(route.params.symbol)">Unfollow</button>
                </div>
            </div>
        </div>
    </div>
    

</template>
<style>
    .navbar-custom {
        background-color: #CCCCCC; /* 设置背景色为深灰色 */
        width: 500px; /* 设置导航栏长度为 2.5 */
        transform: translate(10px, 10px);
    }
    .chart-container {
        height: auto; /* or "auto" */
    }
</style>
<script setup>
    import {ref, onMounted} from 'vue';
    import { RouterLink, useRoute, useRouter } from 'vue-router';
    import { jwtDecode } from 'jwt-decode';
    import Highcharts from 'highcharts';
    import { Chart, LinearScale, registerables } from 'chart.js';
    import CandlestickChart from '../components/CandlestickChart.vue';
    import BarChart from '../components/BarChart.vue';
    import BarChartWithMarker from '../components/BarChartMarker.vue';
    import BarChartEPS from '../components/BarChartEPS.vue';
    import PercentageChange from '../components/PercentageChange.vue';
    import PieChart from '../components/BetaPieChart.vue';
    import DividendYield from '../components/DividendYield.vue';
    const followList=ref([]);
    const chartContainer = ref(null);
    const volumeContainer = ref(null);
    const exp=ref(0);
    // 調出一個array，該array將會裝上該用戶關注的所有股票
    const tooltipBox = ref({
        top: 0,
        left: 0,
        date: '',
        price: '',
    });
    const volumeData=ref({
        top:0,
        left:0,
        date:'',
        volume:'',
    });
    const barChartRef=ref(null);
    const showTooltipBox = ref(false);
    const showvolumeData=ref(false);
    const route=useRoute();
    const router=useRouter();
    const symbol=route.query.symbol;
    const type=route.query.type;
    const token=route.query.token;
    const period=route.query.period;
    const periodVolume=route.query.periodVolume;
    const loading=ref(false);
    const page=ref(1);
    const perPage=ref(3);
    const total=ref(0);
    const beta=ref(0);
    var data=ref([]);
    const followArray=async function(){
        const token=route.query.token;
        const response=await fetch('/api/follow/list',{
            method: 'POST',
            headers:{
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        const json = await response.json();
        followList.value = json.follow;
        console.log('abcabc')
        console.log(followList.value)
    }
    Chart.register(LinearScale,...registerables);
    // 價錢折綫圖每一個navbar的鏈接
    const get1MonthLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(periodVolume){
                query=`?symbol=${symbol}&period=1mo&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&period=1mo&type=${type}&token=${token}`;
            }
        }else{
            if(periodVolume){
                query=`${route.params.symbol}?period=1mo&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?period=1mo&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    const get3MonthLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(periodVolume){
                query=`?symbol=${symbol}&period=3mo&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&period=3mo&type=${type}&token=${token}`;
            }
        }else{
            if(periodVolume){
                query=`${route.params.symbol}?period=3mo&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?period=3mo&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    const get6MonthLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(periodVolume){
                query=`?symbol=${symbol}&period=6mo&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&period=6mo&type=${type}&token=${token}`;
            }
        }else{
            if(periodVolume){
                query=`${route.params.symbol}?period=6mo&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?period=6mo&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    const getytdLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(periodVolume){
                query=`?symbol=${symbol}&period=ytd&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&period=ytd&type=${type}&token=${token}`;
            }
        }else{
            if(periodVolume){
                query=`${route.params.symbol}?period=ytd&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?period=ytd&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    const get1YearLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(periodVolume){
                query=`?symbol=${symbol}&period=1y&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&period=1y&type=${type}&token=${token}`;
            }
        }else{
            if(periodVolume){
                query=`${route.params.symbol}?period=1y&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?period=1y&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    const get5YearLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(periodVolume){
                query=`?symbol=${symbol}&period=5y&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&period=5y&type=${type}&token=${token}`;
            }
        }else{
            if(periodVolume){
                query=`${route.params.symbol}?period=5y&periodVolume=${periodVolume}&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?period=5y&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    // const getMaxLink=()=>{
    //     if(route.name=='stock recommendation view'){
    //         var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
    //     }else{
    //         var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
    //     }
    //     var query=``;
    //     if(route.name=='stock recommendation view'){
    //         if(periodVolume){
    //             query=`?symbol=${symbol}&period=max&periodVolume=${periodVolume}&type=${type}&token=${token}`;
    //         }else{
    //             query=`?symbol=${symbol}&period=max&type=${type}&token=${token}`;
    //         }
    //     }else{
    //         if(periodVolume){
    //             query=`${route.params.symbol}?period=max&periodVolume=${periodVolume}&type=${type}&token=${token}`;
    //         }else{
    //             query=`${route.params.symbol}?period=max&type=${type}&token=${token}`;
    //         }
    //     }
    //     return url+query;
    // }
    // 銷量柱狀圖每一個navbar的鏈接
    const get1MonthVolumeLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(period){
                query=`?symbol=${symbol}&period=${period}&periodVolume=1mo&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&periodVolume=1mo&type=${type}&token=${token}`;
            }
        }else{
            if(period){
                query=`${route.params.symbol}?period=${period}&periodVolume=1mo&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?periodVolume=1mo&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    const get3MonthVolumeLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(period){
                query=`?symbol=${symbol}&period=${period}&periodVolume=3mo&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&periodVolume=3mo&type=${type}&token=${token}`;
            }
        }else{
            if(period){
                query=`${route.params.symbol}?period=${period}&periodVolume=3mo&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?periodVolume=3mo&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    const get6MonthVolumeLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(period){
                query=`?symbol=${symbol}&period=${period}&periodVolume=6mo&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&periodVolume=6mo&type=${type}&token=${token}`;
            }
        }else{
            if(period){
                query=`${route.params.symbol}?period=${period}&periodVolume=6mo&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?periodVolume=6mo&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    const getytdVolumeLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(period){
                query=`?symbol=${symbol}&period=${period}&periodVolume=ytd&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&periodVolume=ytd&type=${type}&token=${token}`;
            }
        }else{
            if(period){
                query=`${route.params.symbol}?period=${period}&periodVolume=ytd&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?periodVolume=ytd&type=${type}&token=${token}`;
            }
        }
        return url+query;;
    }
    const get1YearVolumeLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(period){
                query=`?symbol=${symbol}&period=${period}&periodVolume=1y&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&periodVolume=1y&type=${type}&token=${token}`;
            }
        }else{
            if(period){
                query=`${route.params.symbol}?period=${period}&periodVolume=1y&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?periodVolume=1y&type=${type}&token=${token}`;
            }
        }
        return url+query;
    }
    const get5YearVolumeLink=()=>{
        if(route.name=='stock recommendation view'){
            var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
        }else{
            var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
        }
        var query=``;
        if(route.name=='stock recommendation view'){
            if(period){
                query=`?symbol=${symbol}&period=${period}&periodVolume=5y&type=${type}&token=${token}`;
            }else{
                query=`?symbol=${symbol}&periodVolume=5y&type=${type}&token=${token}`;
            }
        }else{
            if(period){
                query=`${route.params.symbol}?period=${period}&periodVolume=5y&type=${type}&token=${token}`;
            }else{
                query=`${route.params.symbol}?periodVolume=5y&type=${type}&token=${token}`;
            }
        }
        return url+query
    }
    // const getMaxVolumeLink=()=>{
    //     if(route.name=='stock recommendation view'){
    //         var url='http://localhost:5173/beginnerlogin/beginner/recommendation/stock';
    //     }else{
    //         var url='http://localhost:5173/publicenthusiasticlogin/publicenthusiastic/plaza/';
    //     }
    //     var query=``;
    //     if(route.name=='stock recommendation view'){
    //         if(period){
    //             query=`?symbol=${symbol}&period=${period}&periodVolume=max&type=${type}&token=${token}`;
    //         }else{
    //             query=`?symbol=${symbol}&periodVolume=max&type=${type}&token=${token}`;
    //         }
    //     }else{
    //         if(period){
    //             query=`${route.params.symbol}?period=${period}&periodVolume=max&type=${type}&token=${token}`;
    //         }else{
    //             query=`${route.params.symbol}?periodVolume=max&type=${type}&token=${token}`;
    //         }
    //     }
    //     return url+query
    // }
    const render=(s)=>{
        location.assign("/beginnerlogin/beginner/recommendation/stock?symbol="+s+"&type=google&token="+route.query.token);
    }
    const offical=(url)=>{
        location.assign(url);
    }
    // 銷量柱狀圖每一個navbar的鏈接
    const stock=ref({
        Name:'',
        Sector: '',
        Image: ''
    });
    // 關於該公司介紹的數據
    const intro=ref({
        introduction:''
    });
    // 關於股票的Quote的數據
    const Quote=ref({
        c: 0,
        d: 0,
        dp: 0,
        h: 0,
        l: 0,
        o: 0,
        pc: 0,
        t: 0
    });
    const dy=ref({
        "dividendYield": 0,
        "percentage": 0
    })
    onMounted(async()=>{
        const token=route.query.token;
        if(!token) {
            router.push('/beginnerlogin');
        }else{
            localStorage.setItem('token',token);
        }
        if(route.name=='stock recommendation view'){
            if(route.query.type=='google'){
                checkValidGoogle();
            }
            if(route.query.type=='github'){
                checkValidGithub();
            }
        }else{
            // 對於public enthusiasts的token檢查問題
            checkToken();
        }
        const decoded = jwtDecode(token);
        exp.value=decoded.exp;
        if(route.name=='plaza view'){
            followArray();
        }
        fetchStockData();
        fetchStockPrice();
        fetchStockVolume();
        fetchIntro();
        // if(route.name=='stock recommendation view'){
        //     fetchOtable();
        // }
        fetchDY();
        fetchBeta();
        checkExp();
    });
    // 未關注股票的用戶通過點擊的方式實現對股票的關注
    const follow=async function(item){
        // 集合打包要傳給backend API endpoint的數據
        const data=ref({
            symbol: item,
            image: stock.value.Image,
            name: stock.value.Name,
            sector: stock.value.Sector
        });
        console.log(data.value)
        // 1.獲取到相應的token和platform以方便在MongoDB裏面查找到相應的用戶
        const response = await fetch("/api/focus/insert", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(data.value),
        });
        // 2.將該股票的symbol記低下來，插入相應用戶MongoDB的follow array裏面
        // 3.在MongoDB裏面建立另外一個collection，用於記低股票的symbol, name, logo
        // 4.以上所有步驟完成後跳到看新聞的頁面
        const json = await response.json();
        alert(JSON.stringify(json.message))
        location.assign('/publicenthusiasticlogin/publicenthusiastic/visual?type='+route.query.type+'&token='+route.query.token)
    }
    // 關注股票的用戶取消對該股票的關注
    const unfollow=async function(item){
        // 1.將用戶信息諸如platform, token，以及該股票的symbol傳給後端
        const data=ref({
            symbol: item
        });
        var response=await fetch('/api/focus/delete',{
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(data.value),
        });
        // 2.後端查找存放在MongoDB裏面的對應的用戶信息
        // 3.後端成功查找到之後刪除該array中的symbol
        // 4.後端將array信息返回給前端
        const json = await response.json();
        // 5.前端檢查array length是否為0，不爲0則跳轉回新聞頁面，反之則重新加載一遍並停留於當前頁面
        alert(JSON.stringify(json.message));
        if(json.list.length>0){
            location.assign('/publicenthusiasticlogin/publicenthusiastic/visual?type='+route.query.type+'&token='+route.query.token)
        }else{
            location.assign('/publicenthusiasticlogin/publicenthusiastic/follow?type='+route.query.type+'&token='+route.query.token);
        }
    }
    const fetchBeta=async function(){
        if(route.query.symbol){
            var response=await fetch('/api/beta/'+route.query.symbol);
        }else{
            var response=await fetch('/api/beta/'+route.params.symbol);
        }
        const json=await response.json();
        beta.value=json.beta;
    }
    const fetchDY=async function(){
        if(route.query.symbol){
            var response=await fetch('/api/dividend/yield/'+route.query.symbol);
        }else{
            var response=await fetch('/api/dividend/yield/'+route.params.symbol);
        }
        const json=await response.json();
        dy.value=json;
    }
    const fetchIntro=async function(){
        if(route.query.symbol){
            var response=await fetch('/api/introduction/'+route.query.symbol);
        }else{
            var response=await fetch('/api/introduction/'+route.params.symbol);
        }
        const json=await response.json();
        intro.value=json;
    }
    const fetchStockData=async function(){
        if(route.query.symbol){
            var response=await fetch('/api/stock/basicinformation/'+route.query.symbol);
        }else{
            var response=await fetch('/api/stock/basicinformation/'+route.params.symbol);
        }
        const json=await response.json();
        stock.value=json;
    }
    const fetchStockPrice=async function(){
        if(route.query.symbol){
            var response=await fetch('/api/quote/'+route.query.symbol);
        }else{
            var response=await fetch('/api/quote/'+route.params.symbol);
        }
        const json=await response.json();
        Quote.value=json;
        console.log(Quote.value)
    }
    const fetchOtable=async function(){
        var params=[];
        try{
            params=[
                `page=${page.value}`
            ]
            loading.value=true;
            fetch(`/api/similar/`+route.query.symbol+`?${params}`).then((response)=>response.json()).then((result)=>{
                let currentTotal=result.total;
                total.value=currentTotal;
                data.value=result.list.map((item)=>{
                    console.log(item)
                    return item;
                });
                loading.value=false;
            }).catch((error)=>{
                data.value = [];
                total.value = 0;
                loading.value = false;
                throw error;
            });
        }catch(error){
            console.error(error);
        }
    }
    // 翻頁
    // const onPageChange = (p) => {
    //     page.value = p;
    //     fetchOtable();
    // };
    const fetchStockVolume=async function(){
        try{
            if(!route.query.periodVolume){
                if(route.query.symbol){
                    fetch(`/api/stock/pricedata/`+route.query.symbol).then(response=>response.json()).then(data=>{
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
                }
            }else{
                if(route.query.symbol){
                    fetch(`/api/stock/pricedata/`+route.query.symbol+`/`+route.query.periodVolume).then(response=>response.json()).then(data=>{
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
            }
        }catch(error){
            console.error(error);
        }
    }
    // 檢查token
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
                localStorage.removeItem('token');
                router.push('/beginnerlogin');
            }
        }else{
            localStorage.removeItem('token');
            router.push('/beginnerlogin');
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
                localStorage.removeItem('token');
                router.push('/beginnerlogin');
            }
        }else{
            localStorage.removeItem('token');
            router.push('/beginnerlogin');
        }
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