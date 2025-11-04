<template>
    <div class="row">
        <div class="col-sm-10 col-md-10 col-lg-10">
            <nav class="navbar navbar-expand-md navbar-custom">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item"><a href="http://localhost:5173/">Home</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Public Enthusiastics</li>
                </ol>
            </nav>
        </div>
    </div>
    <div class="page-container">
        <div class="form-container">
            <div>
                <button id="google-login-btn" class="col btn btn-outline-dark">Login with Google</button>
            </div>
            <br>
            <div>
               <button id="github-login-btn" class="col btn btn-outline-dark">Login with GitHub</button>
            </div>
        </div>
    </div>
</template>
<style>
    body{
        min-height: 100vh;
        background-image: url('https://www.discoverhongkong.com/content/dam/dhk/intl/explore/attractions/best-ways-to-marvel-at-iconic-victoria-harbour/best-ways-to-marvel-at-iconic-victoria-harbour-1920x1080.jpg');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
    }
    .page-container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
    }

    .form-container {
        max-width: 2000px;
        padding: 100px;
        border: 1px solid #ccc;
        border-radius: 5px;
        background-color: rgba(252, 250, 250, 0.5);
    }
    .navbar-custom {
        background-color: #CCCCCC; /* 设置背景色为深灰色 */
        width: 250px; /* 设置导航栏长度为 2.5 */
        transform: translate(10px, 10px);
    }
</style>
<script setup>
    import { onMounted } from 'vue';
    onMounted(async ()=>{
        //用於處理GitHub的登錄請求
        document.getElementById('github-login-btn').addEventListener('click', function(){
            var redirectUri=encodeURIComponent('http://localhost:5000/api/publicenthusiastic/login/github');
            var scope=encodeURIComponent('openid email profile');
            var githubAuthUrl = 'https://github.com/login/oauth/authorize';
            var githubClientId = '3c66a2766245e07530fa';
            var githubAuthRequestUrl =githubAuthUrl + '?client_id=' + githubClientId + '&redirect_uri=' + redirectUri + '&response_type=code&scope=' + scope;
            window.location.href = githubAuthRequestUrl;
        });
        // 用於處理Google的登陸請求
        document.getElementById('google-login-btn').addEventListener('click', function(){
            var redirectUri=encodeURIComponent('http://localhost:5000/api/publicenthusiastic/login/google');
            var scope=encodeURIComponent('openid email profile');
            var googleAuthUrl = 'https://accounts.google.com/o/oauth2/v2/auth';
            var googleClientId = '832023087962-o0uaniqlk8u82rfvj6ng94jbuaa9gghp.apps.googleusercontent.com';
            var googleAuthRequestUrl = googleAuthUrl + '?client_id=' + googleClientId + '&redirect_uri=' + redirectUri + '&response_type=code&scope=' + scope;
            window.location.href = googleAuthRequestUrl;
        });
    });
</script>