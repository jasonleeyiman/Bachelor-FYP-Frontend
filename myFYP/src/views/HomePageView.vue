<template>
    <div class="page-container">
        <div class="option-container">
            <h3>Please Choose Your Identity</h3>
            <br>
            <div @click="GoToPageA" class="centered-content">
                <button class="btn btn-primary">Beginner to Stocks</button>
            </div>
            <br>
            <div @click="GoToPageB" class="centered-content">
                <button class="btn btn-primary">Public Enthusiastics</button>
            </div>
            <br>
            <div @click="GoToPageC" class="centered-content">
                <button class="btn btn-primary">Admin</button>
            </div>
        </div>
    </div>
</template>
<style>
body{
    min-height: 100vh;
    background-image: url('https://images.wsj.net/im-818101?width=860&height=574');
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
.option-container {
    max-width: 2000px;
    padding: 100px;
    border: 1px solid #ccc;
    border-radius: 5px;
    background-color: rgba(245, 244, 244, 0.5);
}
.centered-content{
    display: flex;
    justify-content: center; /* 水平居中 */
}
</style>
<script>
    import { useRouter } from 'vue-router';
    export default{
        setup(){
            const router=useRouter();
            const GoToPageA =()=>{
                router.push('/beginnerlogin');
            };
            const GoToPageB =()=>{
                router.push('/publicenthusiasticlogin');
            };
            const GoToPageC=()=>{
                router.push('/adminlogin');
            }
            return{
                GoToPageA,
                GoToPageB,
                GoToPageC
            };
        }
    };
</script>