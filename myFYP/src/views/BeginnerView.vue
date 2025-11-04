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
                        <a class="nav-link" href="#">Home <span class="sr-only">(current)</span></a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#" id="lr">Learning Resources</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#" id="psr">Popular Stock Recommendations</a>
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
    <div class="row">
        <p>Stocks You May be Interested</p>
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
                    <router-link :to="`/beginnerlogin/beginner/stocks?symbol=${props.row.symbol}&type=google&token=${route.query.token}`" class="btn btn-primary">View</router-link>
                </o-table-column>
                <o-table-column v-slot="props" field="action" label="Action" v-if="route.query.type=='github'">
                    <router-link :to="`/beginnerlogin/beginner/stocks?symbol=${props.row.symbol}&type=github&token=${route.query.token}`" class="btn btn-primary">View</router-link>
                </o-table-column>
            </o-table>
        </section>
    </div>
    <br>
    <!-- 新聞部分，用card的形式存儲 -->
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
    .custom-link {
        color: black;
        text-decoration: none;
    }
    .custom-image {
        width: 100px; 
        height: 80px;
    }
</style>
<script setup>
    import {ref, onMounted} from 'vue';
    import {useRoute, useRouter} from 'vue-router';
    import { jwtDecode } from "jwt-decode";
    const route=useRoute();
    const router=useRouter();
    const userName=ref('');
    const loading = ref(false);
    const load = ref(false);
    // 存放股票表格内數據的變量
    const data=ref([]);
    // 存放新聞欄内數據的變量
    const news=ref([]);
    const exp=ref(0);
    // 去後端API取得數據
    const loadAsyncData = () => {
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
    const filterNews= () =>{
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
            router.push('/beginnerlogin');
        } else {
            localStorage.setItem('token', token)
        }
        const retrieveToken=localStorage.getItem('token')
        // 因爲該vue page是收到密碼保護的，因此要先有token才會進入到這個頁面，否則就返回登錄頁面，因此使用if(token)這個if判斷條件實現密碼保護的功能
        if(retrieveToken){
            // 先獲取到其登陸方式
            const type=route.query.type;
            if(type=='github'){
                // 針對homepage的頁面跳轉
                // var link=document.getElementById("homepage");
                // link.href="http://localhost:5173/beginnerlogin/beginner?type=github&token="+token;
                // // 針對學習資源的頁面跳轉
                var lr=document.getElementById("lr");
                lr.href="http://localhost:5173/beginnerlogin/beginner/learning/resources?type=github&token="+token;
                // 針對股票推薦的頁面跳轉
                var psr=document.getElementById("psr");
                psr.href="http://localhost:5173/beginnerlogin/beginner/recommendation?type=github&token="+token;
                // 針對feedback的頁面跳轉
                var feedback=document.getElementById("feedback");
                feedback.href="http://localhost:5173/beginnerlogin/beginner/feedback?type=github&token="+token;
                checkValidGithub();
                // Decode the token
                const decode=jwtDecode(token);
                userName.value=decode.given_name;
                exp.value=decode.exp;
            }else if(type=='google'){
                // 針對homepage的頁面跳轉
                // var link=document.getElementById("homepage");
                // link.href="http://localhost:5173/beginnerlogin/beginner?type=google&token="+token;
                // // 針對學習資源的頁面跳轉
                var lr=document.getElementById("lr");
                lr.href="http://localhost:5173/beginnerlogin/beginner/learning/resources?type=google&token="+token;
                // 針對股票推薦的頁面跳轉
                var psr=document.getElementById("psr");
                psr.href="http://localhost:5173/beginnerlogin/beginner/recommendation?type=google&token="+token;
                // 針對feedback的頁面跳轉
                var feedback=document.getElementById("feedback");
                feedback.href="http://localhost:5173/beginnerlogin/beginner/feedback?type=google&token="+token;
                checkValidGoogle();
                // Decode the token
                const decoded = jwtDecode(token);
                console.log(decoded);
                userName.value=decoded.given_name;
                exp.value=decoded.exp;
            }
            checkExp();
        }else{
            console.log('a');
            router.push('/beginnerlogin');
        }
        loadAsyncData();
        filterNews();
    });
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
    // 處理登出程序
    const logout= async function() {
        // 將token從localstorage裏面移除
        localStorage.removeItem('token');
        alert('Logout successfully')
        // 回到登陸前的頁面
        router.push('/beginnerlogin');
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