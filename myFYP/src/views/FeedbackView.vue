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
                        <a class="nav-link" href="#" id="psr">Popular Stock Recommendations</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Feedback  <span class="sr-only">(current)</span></a>
                    </li>
                </ul>
                <button type="submit" class="btn btn-outline-light custom-btn" @click="logout">Logout</button>
            </div>
        </div>
    </nav>
    <br>
    <!-- 新手用戶表格反饋部分 -->
    <h3>Welcome to Give Feedback</h3>
    <div class="row">
        <div class="col-sm-6 col-md-6 col-lg-6">
            <form class="continer my-3" @submit.prevent="submitFeedback">
                <label for="inputExperience3">How's your overall sense of experience</label>
                <select class="form-select form-select-md" aria-label="Small select example" v-model="feedback.experience" required>
                    <option value="" selected disabled>Select an option</option>
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Satisfactory">Satisfactory</option>
                    <option value="Unsatisfactory">Unsatisfactory</option>
                </select>
                <br>
                <label for="inputquality3">How do you think of the quality of news</label>
                <select class="form-select form-select-md" aria-label="Small select example" v-model="feedback.quality" required>
                    <option value="" selected disabled>Select an option</option>
                    <option value="Very high">Very high</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>
                <br>
                <label for="inputUsefulness">How do you think of the usefulness of learning resources</label>
                <select class="form-select form-select-md" aria-label="Small select example" v-model="feedback.usefulness" required>
                    <option value="" selected disabled>Select an option</option>
                    <option value="Very useful">Very useful</option>
                    <option value="Useful">Useful</option>
                    <option value="Neutral">Neutral</option>
                    <option value="Useless">Useless</option>
                </select>
                <br>
                <label for="inputUnderstanding">How do you think of the stock graph</label>
                <select class="form-select form-select-md" aria-label="Small select example" v-model="feedback.understanding" required>
                    <option value="" selected disabled>Select an option</option>
                    <option value="Easy to understand">Easy to understand</option>
                    <option value="Neutral">Neutral</option>
                    <option value="Difficult to understand">Difficult to understand</option>
                </select>
                <br>
                <label for="inputAppearance">How do you think of the overall appearance</label>
                <select class="form-select form-select-md" aria-label="Small select example" v-model="feedback.appearance" required>
                    <option value="" selected disabled>Select an option</option>
                    <option value="Very beautiful">Very beautiful</option>
                    <option value="Beautiful">Beautiful</option>
                    <option value="Neutral">Neutral</option>
                    <option value="Ugly">Ugly</option>
                </select>
                <br>
                <label for="suggestion" class="form-label">Suggestion</label>
                <textarea class="form-control" id="exampleFormControlTextarea1" rows="3" v-model="feedback.suggestion" required></textarea>
                <br>
                <div class="form-check">
                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" required>
                    <label class="form-check-label" for="flexCheckDefault">
                        I have carefully checked before submitting
                    </label>
                </div>
                <br>
                <button type="submit" class="btn btn-primary" v-if="times<11&&!isDisabled">Submit</button>
                <button type="submit" class="btn btn-primary" v-if="times>=11||isDisabled" disabled>Submit</button>
            </form>
        </div>
        <div class="col-sm-6 col-md-6 col-lg-6">
            <div class="col-sm-10 col-md-10 col-lg-10">
                <div class="card mb-3">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/42/HK_%E4%B8%AD%E7%92%B0_Central_%E5%B9%B2%E8%AB%BE%E9%81%93%E4%B8%AD_Connaught_Road_%E9%A6%99%E6%B8%AF%E4%BA%A4%E6%98%93%E5%BB%A3%E5%A0%B4_Exchange_Square_May_2020_SS2_01.jpg" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">Welcome to give feedback!</h5>
                        <p class="card-text">Every feedback you give us is of great help to us.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
    import {ref, onMounted} from 'vue';
    import {useRoute, useRouter} from 'vue-router';
    import { jwtDecode } from 'jwt-decode';
    const route=useRoute();
    const router=useRouter();
    const userName=ref('');
    const times=ref(1);
    const isDisabled = ref(false);
    const exp=ref(0);
    const feedback=ref({
        experience:'',
        quality:'',
        usefulness:'',
        understanding:'',
        appearance:'',
        suggestion:'',
    });
    const submitFeedback=async function(){
        const token=localStorage.getItem('token');
        const response=await fetch('/api/send/feedback',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({'feedback':feedback.value}),
        });
        if(response.ok){
            const json = await response.json();
            alert(JSON.stringify(json.message));
            location.reload();
        }
    }
    // 檢查該用戶有無填表記錄
    const historyFeedback=async function(){
        const token=route.query.token;
        const response=await fetch('/api/fetch/feedback',{
            method: 'POST',
            headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
        });
        if(response.ok){
            const json = await response.json();
            console.log(json)
            times.value=json.result;
        }
    }
    onMounted(async()=>{
        const token=route.query.token;
        if(!token) {
            router.push('/beginnerlogin');
        } else {
            localStorage.setItem('token', token);
        }
        const retrieveToken=localStorage.getItem('token');
        if(retrieveToken){
            const now = new Date();
            const hours = now.getHours();
            if (hours >= 21) {
                isDisabled.value = true;
            }
            const type=route.query.type;
            if(type=='github'){
                var home=document.getElementById("home");
                home.href="http://localhost:5173/beginnerlogin/beginner?type=github&token="+token;
                var lr=document.getElementById("lr");
                lr.href="http://localhost:5173/beginnerlogin/beginner/learning/resources?type=github&token="+token;
                var psr=document.getElementById("psr");
                psr.href="http://localhost:5173/beginnerlogin/beginner/recommendation?type=github&token="+token;
                checkValidGithub();
                const decode=jwtDecode(token);
                userName.value=decode.given_name;
                exp.value=decode.exp;
            }else if(type=='google'){
                var home=document.getElementById("home");
                home.href="http://localhost:5173/beginnerlogin/beginner?type=google&token="+token;
                var lr=document.getElementById("lr");
                lr.href="http://localhost:5173/beginnerlogin/beginner/learning/resources?type=google&token="+token;
                var psr=document.getElementById("psr");
                psr.href="http://localhost:5173/beginnerlogin/beginner/recommendation?type=google&token="+token;
                checkValidGoogle();
                const decode=jwtDecode(token);
                userName.value=decode.given_name;
                exp.value=decode.exp;
            }
            historyFeedback();
            checkExp();
        }else{
            router.push('/beginnerlogin');
        }
    });
    const logout= async function() {
        localStorage.removeItem('token');
        alert('Logout successfully');
        router.push('/beginnerlogin');
    };
    setInterval(() => {
        const now = new Date();
        const hours = now.getHours();
        if (hours >= 21 || hours < 1) {
            isDisabled.value = true;
        } else {
            isDisabled.value = false;
        }
    }, 1000 * 60);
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