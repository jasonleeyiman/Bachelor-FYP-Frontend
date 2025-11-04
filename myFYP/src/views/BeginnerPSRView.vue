<template>
    <nav class="navbar navbar-expand-md navbar-dark bg-primary">
        <div class="container-fluid">
            <a class="navbar-brand">Hi! {{userName}}</a>
            <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item active">
                        <a class="nav-link" href="#" id="home">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#" id="lr">Learning Resources</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Popular Stock Recommendations <span class="sr-only">(current)</span></a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#" id="feedback">Feedback</a>
                    </li>
                </ul>
                <button type="submit" class="btn btn-outline-light custom-btn" @click="logout">Logout</button>
            </div>
        </div>
    </nav>
    <br>
    <!-- 搜索功能 -->
    <form class="d-flex" role="search" @submit.prevent="keyWordSearch">
        <input class="form-control me-2" type="search" placeholder="Type the stock you are interested in" aria-label="Search" v-model="search">
        <button class="btn btn-outline-success" type="submit">Search</button>
    </form>
    <br>
    <!-- 股票推薦功能，用o-table的方式實現，由於股票數量較多，因此會用到o-table -->
    <h4>Stock List</h4>
    <div class="row">
        <section>
            <o-table :data="data" :loading="loading" paginated backend-pagination :total="total" :per-page="perPage" aria-next-label="Next page" aria-previous-label="Previous page" aria-page-label="Page" aria-current-label="Current page" backend-sorting :default-sort-direction="defaultSortOrder" :default-sort="[sortField, sortOrder]" @page-change="onPageChange" @sort="onSort">
                <o-table-column v-slot="props" field="logo">
                    <img :src="`${props.row.img}`" style="width: 80px; height: 80px">
                </o-table-column>
                <o-table-column v-slot="props" field="company name" label="Company name">
                    {{props.row.cn}}
                </o-table-column>
                <o-table-column v-slot="props" field="symbol" label="Symbol">
                    {{props.row.symbol}}
                </o-table-column>
                <o-table-column v-slot="props" field="price" label="Price" numeric sortable>
                    {{props.row.price}}
                </o-table-column>
                <o-table-column v-slot="props" field="change" label="Change">
                    {{props.row.change}}%
                </o-table-column>
                <o-table-column v-slot="props" field="mc" label="Market Cap">
                    {{props.row.mc}}
                </o-table-column>
                <o-table-column v-slot="props" field="volume" label="Volume" numeric sortable>
                    {{props.row.volume}}
                </o-table-column>
                <o-table-column v-slot="props" field="sector" label="Sector">
                    {{props.row.sector}}
                </o-table-column>
                <o-table-column v-slot="props" field="weburl" label="Official Website">
                    <button type="submit" class="btn btn-primary" @click="offical(props.row.weburl)">View Website</button>
                </o-table-column>
                <o-table-column v-slot="props" field="action" label="Action" v-if="route.query.type=='google'">
                    <router-link :to="`/beginnerlogin/beginner/recommendation/stock?symbol=${props.row.symbol}&type=google&token=${route.query.token}`" class="btn btn-primary">View</router-link>
                </o-table-column>
                <o-table-column v-slot="props" field="action" label="Action" v-if="route.query.type=='github'">
                    <router-link :to="`/beginnerlogin/beginner/recommendation/stock?symbol=${props.row.symbol}&type=github&token=${route.query.token}`" class="btn btn-primary">View</router-link>
                </o-table-column>
            </o-table>
        </section>
    </div>
    <br>
    <h4>Types</h4>
    <div class="row">
        <main>
            <DonutChart />
        </main>
    </div>
    <button class="btn btn-primary" v-if="sector" v-on:click="viewAll()">View All</button>
    <h6>This data is updated hourly.</h6>
</template>
<script setup>
    import {ref,onMounted,watch} from 'vue';
    import {RouterLink, useRoute, useRouter} from 'vue-router';
    import { jwtDecode } from 'jwt-decode';
    import DonutChart from '../components/DonutChart.vue';
    const userName=ref('');
    const route=useRoute();
    const router=useRouter();
    var data=ref([]);
    const loading=ref(false);
    const page=ref(1);
    const perPage=ref(10);
    const total=ref(0)
    const sortField = ref("volume");
    const sortOrder = ref("desc");
    const defaultSortOrder = ref("desc");
    const sector=route.query.sector;
    const tokenValue = route.query.token;
    const type = route.query.type;
    const search=ref("");
    const exp=ref(0);
    const offical=(url)=>{
        location.assign(url);
    }
    onMounted(async()=>{
        const token=route.query.token;
        if(!token) {
            router.push('/beginnerlogin');
        } else {
            localStorage.setItem('token', token)
        }
        const retrieveToken=localStorage.getItem('token')
        if(retrieveToken){
            const type=route.query.type;
            if(type=='github'){
                // 針對homepage的頁面跳轉
                var home=document.getElementById("home");
                home.href="http://localhost:5173/beginnerlogin/beginner?type=github&token="+token;
                // 針對learning resources的頁面跳轉
                var lr=document.getElementById("lr");
                lr.href="http://localhost:5173/beginnerlogin/beginner/learning/resources?type=github&token="+token;
                var feedback=document.getElementById("feedback");
                feedback.href="http://localhost:5173/beginnerlogin/beginner/feedback?type=github&token="+token;
                checkValidGithub();
                // Decode the token
                const decode=jwtDecode(token);
                userName.value=decode.given_name;
                exp.value=decode.exp;
                console.log(exp.value)
            }else if(type=='google'){
                // 針對homepage的頁面跳轉
                var home=document.getElementById("home");
                home.href="http://localhost:5173/beginnerlogin/beginner?type=google&token="+token;
                // 針對learning resources的頁面跳轉
                var lr=document.getElementById("lr");
                lr.href="http://localhost:5173/beginnerlogin/beginner/learning/resources?type=google&token="+token;
                var feedback=document.getElementById("feedback");
                feedback.href="http://localhost:5173/beginnerlogin/beginner/feedback?type=google&token="+token;
                checkValidGoogle();
                // Decode the token
                const decode=jwtDecode(token);
                userName.value=decode.given_name;
                exp.value=decode.exp;
                console.log(exp.value);
            }
            checkExp();
        }else{
            console.log('a');
            router.push('/beginnerlogin');
        }
        console.log(sector);
        if(sector){
            loadSector();
        }else{
            loadStockData();
        }
        // 設定一個計時的功能，在每小時第59分的時候進行頁面重新加載以更新數據
        
    });
    // 抓取指定類型的股票數據
    const loadSector=()=>{
        var params=[];
        if(route.params.keyword){
            console.log('a')
            params=[
                `sector=${route.query.sector}`,
                `stock=${route.params.keyword}`,
                `sort_by=${sortField.value}.${sortOrder.value}`,
                `page=${page.value}`,
            ].join("&");
            console.log(route.params.keyword)
        }else{
            params=[
                `sector=${route.query.sector}`,
                `sort_by=${sortField.value}.${sortOrder.value}`,
                `page=${page.value}`,
            ].join("&");
        }
        loading.value=true;
        console.log(sortField.value)
        fetch(`/api/stocklist?${params}`).then((response)=>response.json()).then((result)=>{
            // 從API進行數據抓取,以取得總共有多少個entity
            console.log(params)
            let currentTotal = result.total;
            total.value = currentTotal;
            console.log(currentTotal)
            data.value=result.list.map((item)=>{
                return item;
            });
            loading.value=false;
        }).catch((error)=>{
            data.value = [];
            total.value = 0;
            loading.value = false;
            throw error;
        });
    }
    // 抓取stock data
    const loadStockData=()=>{
        var params=[];
        if(route.params.keyword){
            console.log('a')
            params=[
                `stock=${route.params.keyword}`,
                `sort_by=${sortField.value}.${sortOrder.value}`,
                `page=${page.value}`,
            ].join("&");
            console.log(route.params.keyword)
        }else{
            params=[
                `sort_by=${sortField.value}.${sortOrder.value}`,
                `page=${page.value}`,
            ].join("&");
        }
        loading.value=true;
        console.log(sortField.value)
        fetch(`/api/stocklist?${params}`).then((response)=>response.json()).then((result)=>{
            // 從API進行數據抓取,以取得總共有多少個entity
            console.log(params)
            let currentTotal = result.total;
            total.value = currentTotal;
            console.log(currentTotal)
            data.value=result.list.map((item)=>{
                return item;
            });
            loading.value=false;
        }).catch((error)=>{
            data.value = [];
            total.value = 0;
            loading.value = false;
            throw error;
        });
    }
    // 翻頁
    const onPageChange = (p) => {
        page.value = p;
        if(sector){
            loadSector();
        }else{
            loadStockData();
        }
    };
    // 登出程序
    const logout= async function() {
        // 將token從localstorage裏面移除
        localStorage.removeItem('token');
        alert('Logout successfully')
        // 回到登陸前的頁面
        router.push('/beginnerlogin');
    };
    const onSort = (field, order) => {
        sortField.value = field;
        sortOrder.value = order;
        if(sector){
            loadSector();
        }else{
            loadStockData();
        }
    };
    const viewAll=async function(){
        location.assign('/beginnerlogin/beginner/recommendation?type='+type+'&token='+tokenValue);
    }
    // 關鍵詞搜索功能，頁面跳轉部分
    const keyWordSearch=async function(){
        if(search.value!=''){
            location.assign('/beginnerlogin/beginner/recommendation/search/'+`${search.value}`+'?type='+route.query.type+'&token='+route.query.token);
        }else{
            location.assign('/beginnerlogin/beginner/recommendation?type='+route.query.type+'&token='+route.query.token);
        }
    }
    // 檢查token是否有效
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
    const checkExp=async function(){
        var date = new Date();
        var timestamp = Math.floor(date.getTime() / 1000)+28800; // Convert to Unix timestamp
        console.log(timestamp);
        if(timestamp>exp.value){
            localStorage.removeItem('token');
            router.push('/beginnerlogin');
        }
    }
</script>