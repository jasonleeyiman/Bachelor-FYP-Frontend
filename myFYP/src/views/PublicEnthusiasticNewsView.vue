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
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/news?type=${route.query.type}&token=${route.query.token}`" id="stocknews" >Stock News <span class="sr-only">(current)</span></a>
                    </li>
                    <li class="nav-item">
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
        <div class="col-sm-10 col-md-10 col-lg-10">
            <nav class="navbar navbar-expand-md navbar-custom">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item" v-if="type=='google'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic/follow', query: { type: 'google', token: tokenValue } }">Choose Follow List</router-link></li>
                    <li class="breadcrumb-item" v-if="type=='github'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic/follow', query: { type: 'github', token: tokenValue } }">Choose Follow List</router-link></li>
                    <li class="breadcrumb-item active" aria-current="page">News</li>
                </ol>
            </nav>
        </div>
    </div>
    <br>
    <div class="row">
        <div class="col-sm-4 col-md-4 col-lg-4">
            <h4>Stocks You Focused</h4>
            <div class="row">
                <section>
                    <o-table :data="followList" :loading="loading" paginated backend-pagination :total="total" :per-page="perPage" aria-next-label="Next page" aria-previous-label="Previous page" aria-page-label="Page" aria-current-label="Current page" backend-sorting :default-sort-direction="defaultSortOrder" :default-sort="[sortField, sortOrder]" @page-change="onPageChange" @sort="onSort">
                        <o-table-column v-slot="props" field="logo">
                            <button @click="reload(props.row.symbol)" style="border: none; background-color: transparent; padding: 0; margin: 0;"><img :src="props.row.image" style="width: 80px; height: 80px" /></button>
                        </o-table-column>
                        <o-table-column v-slot="props" field="name">
                            <button @click="reload(props.row.symbol)" style="border: none; background-color: transparent; padding: 0; margin: 0;">{{props.row.name}}</button>
                        </o-table-column>
                    </o-table>
                </section>
            </div>
        </div>
        <div class="col-sm-8 col-md-8 col-lg-8">
            <h4>News</h4>
            <div class="row">
                <div class="list-group" v-for="item in newsList" :key="item.id">
                    <a :href="item.url" class="list-group-item list-group-item-action">
                        <div class="d-flex w-100 justify-content-between">
                            <h5 class="mb-1">{{ item.headline }}</h5>
                            <small>{{ item.datetime }}</small>
                        </div>
                        <p class="mb-1">{{ item.summary }}</p>
                        <small>{{ item.source }}</small>
                    </a>
                </div>
            </div>
            <br>
            <nav aria-label="Page navigation example">
                <ul class="pagination">
                  <li class="page-item"><button class="page-link" v-if="!route.query.page" disabled>Previous</button></li>
                  <li class="page-item"><button class="page-link" v-if="route.query.page" @click="renderPage(newsPage-1)">Previous</button></li>
                  <li class="page-item" v-for="i in pageList" :key="i"><button class="page-link" @click="renderPage(i)">{{ i }}</button></li>
                  <li class="page-item"><button class="page-link" v-if="newsPage!=totalPage" @click="renderPage(newsPage+1)">Next</button></li>
                  <li class="page-item"><button class="page-link" v-if="newsPage==totalPage" disabled>Next</button></li>
                </ul>
            </nav>
        </div>
    </div>
</template>
<script setup>
    import { ref,onMounted } from 'vue';
    import { useRoute,useRouter } from 'vue-router';
    import { jwtDecode } from 'jwt-decode';
    const route=useRoute();
    const router=useRouter();
    const tokenValue = route.query.token;
    const type = route.query.type;
    // 創建一個variable用於儲存該用戶關注的股票數據
    const followList=ref([]);
    const loading=ref(false);
    // 對於o-table，存在相應的pagination，因此用以下變量來處理pagination
    const page=ref(1);
    const perPage=ref(5);
    const total=ref(0);
    const userName=ref('');
    // 對於該網頁右端的新聞，也應當有相應的pagination
    const newsPage=ref(parseInt(route.query.page)||1);
    const symbol=ref(route.params.symbol||'');
    const totalPage=ref(0);
    const newsList=ref([]);
    const pageList=ref([]);
    const exp=ref(0);
    const reload=async function(s){
        location.assign('/publicenthusiasticlogin/publicenthusiastic/news/'+s+'?type='+route.query.type+'&token='+route.query.token);
    }
    const fetchNews=async function(){
        if(newsPage.value==1){
            const response=await fetch('/api/lastweek/news');
            const json=await response.json();
            newsList.value=json.News;
            pageList.value=[1,2,3];
        }else{
            console.log(newsPage.value)
            const response=await fetch('/api/lastweek/news?page='+newsPage.value);
            const json=await response.json();
            newsList.value=json.News;
            totalPage.value=json.totalPage;
            console.log(totalPage.value)
            if(newsPage.value==totalPage.value){
                console.log(newsPage.value)
                console.log(totalPage.value)
                pageList.value=[newsPage.value-2,newsPage.value-1,newsPage.value];
            }else{
                pageList.value=[newsPage.value-1,newsPage.value,newsPage.value+1];
            }
        }
    }
    // 頁面跳轉功能
    const renderPage=async function(i){
        if(symbol.value==''){
            if(i==1){
                location.assign('/publicenthusiasticlogin/publicenthusiastic/news?type='+route.query.type+'&token='+route.query.token);
            }else{
                location.assign('/publicenthusiasticlogin/publicenthusiastic/news?page='+i+'&type='+route.query.type+'&token='+route.query.token)
            }
        }else{
            if(i==1){
                location.assign('/publicenthusiasticlogin/publicenthusiastic/news/'+symbol.value+'?type='+route.query.type+'&token='+route.query.token);
            }else{
                location.assign('/publicenthusiasticlogin/publicenthusiastic/news/'+symbol.value+'?page='+i+'&type='+route.query.type+'&token='+route.query.token)
            }
        }
    }
    const fetchNewsWithSymbol=async function(){
        if(newsPage.value==1){
            const response=await fetch('/api/symbol/news/'+symbol.value);
            const json=await response.json();
            newsList.value=json.News;
            pageList.value=[1,2,3];
        }else{
            console.log(newsPage.value)
            const response=await fetch('/api/symbol/news/'+symbol.value+'?page='+newsPage.value);
            const json=await response.json();
            newsList.value=json.News;
            totalPage.value=json.totalPage;
            console.log(totalPage.value)
            if(newsPage.value==totalPage.value){
                console.log(newsPage.value)
                console.log(totalPage.value)
                pageList.value=[newsPage.value-2,newsPage.value-1,newsPage.value];
            }else{
                pageList.value=[newsPage.value-1,newsPage.value,newsPage.value+1];
            }
        }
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
            if(route.params.symbol){
                fetchNewsWithSymbol();
            }else{
                fetchNews();
            }
            fetchFocus();
        }else{
            router.push("/publicenthusiasticlogin");
        }
    });
    // 抓取該用戶關注的股票信息以顯示在前端的o-table上面
    const fetchFocus=async function(){
        loading.value=true;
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
            console.log(followList.value)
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
    const onPageChange = (p) => {
        page.value = p;
        fetchFocus();
    };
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