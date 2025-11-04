<template>
    <div class="row">
        <div class="col-sm-10 col-md-10 col-lg-10">
            <nav class="navbar navbar-expand-md navbar-custom">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item" v-if="type=='google'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic/forum/'+route.params.topic, query: { type: 'google', token: tokenValue } }">Forum</router-link></li>
                    <li class="breadcrumb-item" v-if="type=='github'"><router-link :to="{ path: '/publicenthusiasticlogin/publicenthusiastic/forum/'+route.params.topic, query: { type: 'github', token: tokenValue } }">Forum</router-link></li>
                    <li class="breadcrumb-item active" aria-current="page">Report</li>
                </ol>
            </nav>
        </div>
    </div>
    <br>
    <h3>Welcome to report uncivilized chat behaviour</h3>
    <div class="row">
        <div class="col-sm-6 col-md-6 col-lg-6">
            <form class="continer my-3" @submit.prevent="submitReport">
                <label for="inputReportReason">The reason for reporting</label>
                <!-- <br> -->
                <select class="form-select form-select-md" aria-label="Small select example" v-model="report.reason" required>
                    <option value="" selected disabled>Select an option</option>
                    <option value="Swear words">Swear words</option>
                    <option value="Personal insulting">Personal insulting</option>
                    <option value="Maliciously spreading false information">Maliciously spreading false information</option>
                    <option value="Off-topic discussion">Off-topic discussion</option>
                    <option value="Other">Other</option>
                </select>
                <br>
                <label for="inputExplanation">Explaination</label>
                <textarea class="form-control" id="exampleFormControlTextarea1" rows="3" v-model="report.explaination" required></textarea>
                <br>
                <div class="form-check">
                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" required>
                    <label class="form-check-label" for="flexCheckDefault">
                        I can ensure that the reported situation is true.
                    </label>
                </div>
                <br>
                <button type="submit" class="btn btn-primary">Submit</button>
            </form>
        </div>
        <div class="col-sm-6 col-md-6 col-lg-6">
            <div class="col-sm-10 col-md-10 col-lg-10">
                <div class="card mb-3">
                    <img src="https://c8.alamy.com/zooms/6/a4486d409f584e33b77ac5c60f75a68d/2jfhd99.jpg" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">Welcome to report uncivilized chat behaviour!</h5>
                        <p class="card-text">Every correct report you make is an effort to create a civilized chat environment.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
    import { jwtDecode } from 'jwt-decode';
    import {ref,onMounted} from 'vue';
    import {useRoute,useRouter} from 'vue-router';
    const route=useRoute();
    const router=useRouter();
    const type = route.query.type;
    const tokenValue = route.query.token;
    const ban=ref(false);
    const exp=ref(0);
    const report=ref({
        reason:'',
        explaination:''
    });
    const message=ref({
        msgID: route.params.id,
    });
    const submitReport=async function(){
        const token=route.query.token;
        const response=await fetch('/api/report',{
            method:'POST',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                messageInformation: message.value,
                report: report.value
            }),
        });
        const json = await response.json();
        alert(JSON.stringify(json));
        location.assign('/publicenthusiasticlogin/publicenthusiastic/forum/'+route.params.topic+'?type='+route.query.type+'&token='+route.query.token)
    }
    onMounted(async()=>{
        const token=route.query.token;
        if(!token) {
            router.push('/publicenthusiasticlogin');
        }else{
            checkToken();
            checkBan();
            const decode=jwtDecode(token);
            exp.value=decode.exp;
            checkExp();
        }
    });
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
    const checkBan=async function(){
        const token=route.query.token;
        const response=await fetch('/api/check/ban',{
            method:'POST',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        const json=await response.json();
        ban.value=json.ban;
        if(ban.value){
            router.push('/publicenthusiasticlogin/publicenthusiastic/forum/'+route.params.topic+'?type='+route.query.type+'&token='+route.query.token)
        }
    }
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