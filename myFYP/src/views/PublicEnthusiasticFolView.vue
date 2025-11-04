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
            <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic?type=${route.query.type}&token=${route.query.token}`">Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/follow?type=${route.query.type}&token=${route.query.token}`">Choose Follow List<span class="sr-only">(current)</span></a>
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
  <br />
  <div class="row">
    <h2>Choose the Stock You Want to Follow</h2>
  </div>
  <br />
  <div class="row">
    <div class="card mb-3 col-sm-3 col-md-3 col-lg-3 mx-5" v-for="item in popularStockList" :key="item.id">
      <img :src="item.img" class="card-img-top" />
      <div class="card-body">
        <h5 class="card-title">{{ item.name }}</h5>
        <p class="card-text">
          Symbol: {{ item.symbol }}<br />
          Sector: {{ item.sector }}
        </p>
        <button class="btn btn-primary" @click="follow(item)" v-if="followList.indexOf(item.symbol) === -1">Follow</button>
        <button class="btn btn-outline-primary" @click="unfollow(item)" v-if="followList.indexOf(item.symbol) >= 0">Unfollow</button>
      </div>
    </div>
    <br />
    <nav aria-label="Page navigation example">
      <ul class="pagination">
        <li class="page-item">
          <button class="page-link" v-if="!route.query.page" disabled>
            Previous
          </button>
        </li>
        <li class="page-item">
          <button class="page-link" v-if="route.query.page" @click="renderPage(route.query.page - 1)">
            Previous
          </button>
        </li>
        <li class="page-item" v-for="i in pageList" :key="i">
          <button class="page-link" @click="renderPage(i)">{{ i }}</button>
        </li>
        <li class="page-item">
          <button class="page-link" v-if="route.query.page != totalPage && route.query.page" @click="renderPage(page + 1)">
            Next
          </button>
        </li>
        <li class="page-item">
          <button class="page-link" v-if="route.query.page != totalPage && !route.query.page" @click="renderPage(2)">
            Next
          </button>
        </li>
        <li class="page-item">
          <button class="page-link" v-if="route.query.page == totalPage" disabled>
            Next
          </button>
        </li>
      </ul>
    </nav>
  </div>
</template>
<script setup>
  import { ref, onMounted } from "vue";
  import { useRoute, useRouter } from "vue-router";
  import { jwtDecode } from "jwt-decode";
  import axios from 'axios';
  // 用於pagination的變量
  const totalPage=ref(0);
  const exp=ref(0);
  const pageList=ref([]);
  const route = useRoute();
  const router = useRouter();
  const page = ref(parseInt(route.query.page,10)||1);
  const userName = ref("");
  const followList = ref([]);
  // 若該用戶未關注任何股票，則會出現一個頁面讓該用戶選擇其想關注的股票
  const popularStockList = ref([]);
  // 通過訪問backend API的方式以知曉該股票是否被該用戶關注
  const checkIsNull = async function () {
    // 1. 將該用戶的platform和token發給後端讓後端先在MongoDB裏面查找該用戶
    // 2. 後端將該用戶找到之後，將該用戶關注的股票返回給前端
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
  };
  // 從後端抓數據
  const fetchStockData=async function(){
    if(route.query.page){
      const response=await fetch('/api/popular/nine?page='+route.query.page);
      const json=await response.json();
      popularStockList.value=json.result;
      totalPage.value=json.totalPage;
      if(page.value==totalPage.value){
        pageList.value=[totalPage.value-2,totalPage.value-1,totalPage.value];
      }else{
        pageList.value=[page.value-1,page.value,page.value+1];
      }
    }else{
      const response=await fetch('/api/popular/nine');
      const json=await response.json();
      popularStockList.value=json.result;
      totalPage.value=json.totalPage;
      pageList.value=[1,2,3];
    }
  }
  // 未關注股票的用戶通過點擊的方式實現對股票的關注
  const follow=async function(item){
    const token=route.query.token;
    // 集合打包要傳給backend API endpoint的數據
    const data=ref({
      symbol: item.symbol,
      image: item.img,
      name: item.name,
      sector: item.sector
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
    if(route.name=='public enthusiastic follow view'){
      location.assign('/publicenthusiasticlogin/publicenthusiastic/news?type='+route.query.type+'&token='+route.query.token)
    }else{
      location.assign('/publicenthusiasticlogin/publicenthusiastic/visual?type='+route.query.type+'&token='+route.query.token)
    }
  }
  // 關注股票的用戶取消對該股票的關注
  const unfollow=async function(item){
    // 1.將用戶信息諸如platform, token，以及該股票的symbol傳給後端
    const data=ref({
      symbol: item.symbol
    });
    const token=route.query.token;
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
      if(route.name=='public enthusiastic follow view'){
        location.assign('/publicenthusiasticlogin/publicenthusiastic/news?type='+route.query.type+'&token='+route.query.token)
      }else{
        location.assign('/publicenthusiasticlogin/publicenthusiastic/visual?type='+route.query.type+'&token='+route.query.token)
      }
    }else{
      location.assign('/publicenthusiasticlogin/publicenthusiastic/follow?type='+route.query.type+'&token='+route.query.token);
    }
  }
  // 翻頁
  const renderPage=async function(i){
    if(i==1){
      location.assign('/publicenthusiasticlogin/publicenthusiastic/follow?type='+route.query.type+'&token='+route.query.token)
    }else{
      location.assign('/publicenthusiasticlogin/publicenthusiastic/follow?page='+i+'&type='+route.query.type+'&token='+route.query.token)
    }
  }
  onMounted(async () => {
    const token = route.query.token;
    if (!token) {
      router.push("/publicenthusiasticlogin");
    } else {
      localStorage.setItem("token", token);
    }
    const retrieveToken = localStorage.getItem("token");
    if (retrieveToken) {
      // 檢查該token是否有效
      checkToken();
      // Detoken
      const decode=jwtDecode(token);
      userName.value=decode.given_name;
      exp.value=decode.exp;
      checkExp();
      checkIsNull();
    } else {
      router.push("/publicenthusiasticlogin");
    }
    fetchStockData();
  });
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
