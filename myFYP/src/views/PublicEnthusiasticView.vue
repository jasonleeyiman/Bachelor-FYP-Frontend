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
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic?type=${route.query.type}&token=${route.query.token}`" id="homepage">Home <span class="sr-only">(current)</span></a>
                    </li>
                    <li class="nav-item" v-if="followList.length == 0">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/follow?type=${route.query.type}&token=${route.query.token}`" id="stockfol" >Choose Follow List</a>
                    </li>
                    <li class="nav-item" v-if="followList.length > 0">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/news?type=${route.query.type}&token=${route.query.token}`" id="stocknews" >Stock News</a>
                    </li>
                    <li class="nav-item" v-if="followList.length > 0">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/visual?type=${route.query.type}&token=${route.query.token}`">Stock Graph</a>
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
        <p>Active stocks</p>
        <section>
            <o-table :data="data" :loading="loading">
                <o-table-column v-slot="props" field="img">
                    <img :src="`${props.row.img}`" style="width: 80px; height: 80px">
                </o-table-column>
                <o-table-column v-slot="props" field="name" label="Stock name">
                    {{props.row.name}}
                </o-table-column>
                <o-table-column v-slot="props" field="price" label="Stock price">
                    {{props.row.c}}
                </o-table-column>
                <o-table-column v-slot="props" field="change" label="Quote change">
                    {{props.row.d}}
                </o-table-column>
                <o-table-column v-slot="props" field="percentage" label="Percentage change">
                    {{props.row.dp}}%
                </o-table-column>
                <o-table-column v-slot="props" field="action" label="Action" v-if="route.query.type=='google'">
                    <router-link :to="`/publicenthusiasticlogin/publicenthusiastic/stocks?symbol=${props.row.symbol}&type=google&token=${route.query.token}`" class="btn btn-primary">View</router-link>
                </o-table-column>
                <o-table-column v-slot="props" field="action" label="Action" v-if="route.query.type=='github'">
                    <router-link :to="`/publicenthusiasticlogin/publicenthusiastic/stocks?symbol=${props.row.symbol}&type=github&token=${route.query.token}`" class="btn btn-primary">View</router-link>
                </o-table-column>
            </o-table>
        </section>
    </div>
    <br>
    <p>Latest News</p>
    <div class="row">
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4" v-for="item in news" :key="item.id">
            <a :href="`${item.url}`" class="event detail" ><img :src="item.image" class="card-img-top"></a>
            <div class="card-body">
                <h5 class="card-title">{{item.headline}}</h5>
                <p class="card-text">{{item.summary}}</p>
                <ul class="list-group list-group-flush">
                    <li class="list-group-item">{{item.source}}</li>
                    <li class="list-group-item">{{item.datatime}}</li>
                </ul>
                <a :href="`${item.url}`" class="btn btn-primary">View</a>
            </div>
        </div>
    </div>
</template>
<style>

</style>
<script setup>
    import {ref, onMounted} from 'vue';
    import {useRoute, useRouter} from 'vue-router';
    import { jwtDecode } from 'jwt-decode';
    const route=useRoute();
    const router=useRouter();
    const userName=ref('');
    const loading = ref(false);
    const load = ref(false);
    const followList = ref([]);
    const isnull = ref(true);
    const data=ref([]);
    const news=ref([]);
    const exp=ref(0);
    // 檢查該用戶有無關注股票
    const checkIsNull = async function () {
        const token=route.query.token;
        const response = await fetch("/api/follow/list", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        const json = await response.json();
        console.log(JSON.stringify(json));
        followList.value = json.follow;
        console.log(followList.value)
        console.log(followList.value.length);
        if (followList.value.length == 0) {
            isnull.value = true;
        } else {
            isnull.value = false;
        }
        console.log(isnull.value);
    };
    const loadStockData=()=>{
        loading.value = true;
        fetch(`/api/popularstocks/information`).then((response) => response.json()).then((result)=>{
            data.value=result.stocks.map((item)=>{
                return item;
            });
            loading.value = false;
        }).catch((error)=>{
            data.value=[];
            loading.value = false;
            throw error;
        });
    }
    const fetchNews=()=>{
        load.value=true;
        fetch(`/api/latestnews`).then((response)=> response.json()).then(result=>{
            news.value=result.News;
            load.value=false;        
        }).catch((error)=>{
            news.value=[];
            load.value=false;
            throw error;
        });
    }
    onMounted(async () => {
        const token=route.query.token;
        if(!token) {
            router.push('/publicenthusiasticlogin');
        } else {
            localStorage.setItem('token', token)
        }
        const retrieveToken=localStorage.getItem('token')
        // 因爲該vue page是收到密碼保護的，因此要先有token才會進入到這個頁面，否則就返回登錄頁面，因此使用if(token)這個if判斷條件實現密碼保護的功能
        if(retrieveToken){
            // 檢查token是否有效
            checkToken();
            checkIsNull();        
            // Decode token
            const decode=jwtDecode(token);
            userName.value=decode.given_name;
            exp.value=decode.exp;
            checkExp();
        }else{
            console.log('a');
            router.push('/publicenthusiasticlogin');
        }
        loadStockData();
        fetchNews();
    });
    // 處理登出程序
    const logout= async function() {
        // 將token從localstorage裏面移除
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
            // 回到登陸前的頁面
            router.push('/publicenthusiasticlogin');
        }
    };
    // token驗證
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
        var timestamp = Math.floor(Date.now() / 1000)+28800;
        console.log(timestamp);
        if(timestamp>exp.value){
            localStorage.removeItem('token');
            router.push('/beginnerlogin');
        }
    }
</script>