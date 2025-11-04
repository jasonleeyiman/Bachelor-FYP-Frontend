<template>
    <div class="row">
        <div class="col-sm-10 col-md-10 col-lg-10">
            <nav class="navbar navbar-expand-md navbar-custom">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item"><a href="http://localhost:5173/">Home</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Beginner</li>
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
                <button id="github-login-btn" class="col btn btn-outline-dark">Login with Github</button>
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
        // 用於處理通過GitHub的登陸
        document.getElementById('github-login-btn').addEventListener('click', function() {
            // 构建Github登录的授权请求URL
            var redirectUri = encodeURIComponent('http://localhost:5000/beginnerlogin/beginner');
            var scope = encodeURIComponent('openid email profile');
            var microsoftAuthUrl = 'https://github.com/login/oauth/authorize';
            var microsoftClientId = '308fa7649d2e7d49a164';
            var microsoftAuthRequestUrl = microsoftAuthUrl + '?client_id=' + microsoftClientId + '&redirect_uri=' + redirectUri + '&response_type=code&scope=' + scope;
            // 重定向到Github的登录页面
            window.location.href = microsoftAuthRequestUrl;
        });
        // 用於處理通過Google的登陸
        document.getElementById('google-login-btn').addEventListener('click', function(){
            var redirectUri=encodeURIComponent('http://localhost:5000/api/beginnerlogin/google');
            var scope=encodeURIComponent('openid email profile');
            var googleAuthUrl = 'https://accounts.google.com/o/oauth2/v2/auth';
            var googleClientId = '903436010910-q544fkssjqh6vvepjuho8qllq1tpagnk.apps.googleusercontent.com';
            var googleAuthRequestUrl = googleAuthUrl + '?client_id=' + googleClientId + '&redirect_uri=' + redirectUri + '&response_type=code&access_type=offline&scope=' + scope;
            window.location.href = googleAuthRequestUrl;
        });
    });
</script>