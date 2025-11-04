<template>
    <BModal title="Warning" v-model="warning" ok-only @ok="receiveWarning">
        We are regret to inform you that you have been suspended for a period of one month due to engaging in uncivilized chat behavior. During this suspension, you will not be able to participate in any communication activities on our platform. We remind you to adhere to our community guidelines and maintain respectful conduct in the future.
    </BModal>
    <nav class="navbar navbar-expand-md navbar-dark bg-primary">
        <!-- Navbar -->
        <div class="container-fluid">
            <a class="navbar-brand">Hi! {{userName}}</a>
            <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item active">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic?type=${route.query.type}&token=${route.query.token}`" id="homepage">Home</a>
                    </li>
                    <li class="nav-item" v-if="isnull">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/follow?type=${route.query.type}&token=${route.query.token}`" id="stockList">Choose Follow List</a>
                    </li>
                    <li class="nav-item" v-if="!isnull">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/news?type=${route.query.type}&token=${route.query.token}`" id="stocknews">Stock News</a>
                    </li>
                    <li class="nav-item" v-if="!isnull">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/visual?type=${route.query.type}&token=${route.query.token}`" id="stockgraph">Stock Gragh</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" :href="`/publicenthusiasticlogin/publicenthusiastic/forum?type=${route.query.type}&token=${route.query.token}`" id="forum">Forum <span class="sr-only">(current)</span></a>
                    </li>
                </ul>
                <button type="submit" class="btn btn-outline-light custom-btn" @click="logout">Logout</button>
            </div>
        </div>
    </nav>
    <br>
    <div class="row"> 
        <!-- 顯示最新的5個話題 -->
        <div class="col-sm-3 col-md-3 col-lg-3">
            <div class="button-container">
                <button type="button" class="btn btn-outline-primary" @click="searchTopic">Search</button>
                <button type="button" class="btn btn-outline-primary" @click="startTopic" v-if="!ban">Start a New Topic</button>
                <button type="button" class="btn btn-outline-primary" v-if="ban" disabled>Start a New Topic</button>
            </div>
            <br>
            <div class="list-group" v-for="item in newestTopic">
                <button class="list-group-item list-group-item-action" @click="switchTopic(item)">
                    <div class="d-flex w-100 justify-content-between">
                        <h5 class="mb-1">{{item.topic}}</h5>
                        <small>{{ item.modifiedAt }}</small>
                    </div>
                    <p class="mb-1">{{item.lastMessage}}</p>
                    <small>Please chat in a civilized manner</small>
                    <span class="position-absolute top-50 start-90 translate-middle p-2 bg-danger border border-light rounded-circle" v-if="!item.read">
                        <span class="visually-hidden">New alerts</span>
                    </span>
                </button>
            </div>
            <br>
            <div class="list-group">
                <button type="button" class="list-group-item list-group-item-action" @click="viewAllTopic">View all</button>
            </div>
            <br>
            <!-- 該按鍵用於接收新消息，點贊或者direct message -->
            <button type="button" class="btn btn-primary position-relative" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
                New Like
                <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle" v-if="newMsg">
                    <span class="visually-hidden">New alerts</span>
                </span>
            </button>
            <br>
            <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                <div class="modal-dialog modal-xl">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="staticBackdropLabel">New like</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="modal-dialog modal-dialog-scrollable">
                                <div v-for="item in newMessage">
                                    <div v-if="item.name!=userName">
                                        <h5>{{ item.name }} liked your message: {{ item.chat }}</h5>
                                        <p>{{ item.time }}</p>
                                        <hr>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary" data-bs-dismiss="modal" @click="accept">Accept</button>
                        </div>
                    </div>
                </div>
            </div>
            <br>
            <button type="button" class="btn btn-primary position-relative" data-bs-toggle="modal" data-bs-target="#staticBackdrop1">
                Direct message
                <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle" v-if="newDir">
                    <span class="visually-hidden">New alerts</span>
                </span>
            </button>
            <div class="modal fade" id="staticBackdrop1" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                <div class="modal-dialog modal-xl">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="staticBackdropLabel">New direct message</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="modal-dialog modal-dialog-scrollable">
                                <div v-for="item in directList">
                                    <div v-if="item.name!=userName">
                                        <h5>{{ item.name }} @ you and commented your message: {{ item.chat }} in the topic of {{ item.topic }}</h5>
                                        <p>{{ item.time }}</p>
                                        <hr>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary" data-bs-dismiss="modal" @click="acceptDM">Accept</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-sm-9 col-md-9 col-lg-9">
            <div class="mt-5">
                <!-- 開啓一個新話題 -->
                <div class="row" v-if="newTopic">
                    <div class="col-sm-8 col-md-8 col-lg-8 offset-md-2">   
                        <h1>Welcome to Start a New Topic</h1>
                        <br>
                        <div class="row">
                            <form @submit.prevent="addTopic">
                                <div class="input-group mb-3">
                                    <input type="text" class="form-control" placeholder="Start a New Topic" aria-label="start a new topic" aria-describedby="button-addon2" v-model="topic.topic" required>
                                    <button type="submit" class="btn btn-outline-primary" id="button-addon2">Add</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <!-- 尋找現有話題并支持partial matching -->
                <div class="row" v-if="search">
                    <div class="col-sm-8 col-md-8 col-lg-8 offset-md-2">
                        <div class="row">
                            <form @submit.prevent="searchTopicValue">
                                <div class="input-group mb-3">
                                    <input type="text" class="form-control" placeholder="Search a Topic" aria-label="search a topic" aria-describedby="button-addon2" v-model="userInformartion.st" required>
                                    <button type="submit" class="btn btn-outline-primary" id="button-addon2">Search</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <!-- 所有話題都會在該版右邊出現 -->
                <div class="list-group" v-if="showAll" v-for="item in topicList">
                    <button class="list-group-item list-group-item-action" @click="switchTopic(item)">
                        <div class="d-flex w-100 justify-content-between">
                            <h5 class="mb-1">{{item.topic}}</h5>
                            <small>{{ item.modifiedAt }}</small>
                        </div>
                        <p class="mb-1">{{item.lastMessage}}</p>
                        <small>Please chat in a civilized manner.</small>
                        <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle" v-if="!item.read">
                            <span class="visually-hidden">New alerts</span>
                        </span>
                    </button>
                </div>
                <br>
                <div class="row" v-if="this.$route.params.topic">
                    <div class="col-12">
                        <!-- 用於查看消息歷史記錄 -->
                        <div class="container" ref="messageContainer" style="max-height:70vh; overflow:scroll">
                            <!-- <br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/> -->
                            <div class="list-group" v-for="item in msgList">
                                <li class="list-group-item list-group-item-action" v-if="(route.query.type=='github'&&item.username!=userName) || (route.query.type=='google'&&item.email!=email)" style="width: 80%;">
                                    <div class="d-flex w-100 justify-content-between">
                                        <h5 class="mb-1">{{item.username}}</h5>
                                        <small>{{item.time}}</small>
                                    </div>
                                    <p class="mb-1">{{item.chat}}</p>
                                    <small>
                                        <BDropdown right text="More" variant="primary">
                                            <BDropdownItem @click="giveLike(item)" v-if="!item.isLike&&!ban">Like</BDropdownItem>
                                            <BDropdownItem v-if="item.isLike||ban" disabled>Like</BDropdownItem>
                                            <BDropdownItem @click="directMsg(item)" v-if="!ban">Direct message</BDropdownItem>
                                            <BDropdownItem @click="directMsg(item)" v-if="ban" disabled>Direct message</BDropdownItem>
                                            <BDropdownDivider />
                                            <BDropdownItem @click="goToReportPage(item._id)" v-if="!ban">Report</BDropdownItem>
                                            <BDropdownItem @click="goToReportPage(item._id)" v-if="ban" disabled>Report</BDropdownItem>
                                        </BDropdown>
                                        Like: {{item.like}} comment: {{item.comment}}
                                    </small>
                                </li>
                                <br v-if="item.username!==userName">
                                <li class="list-group-item list-group-item-action active ms-auto" aria-current="true" v-if="route.query.type=='github'&&item.username===userName" style="width: 80%;">
                                    <div class="d-flex w-100 justify-content-between">
                                        <!-- <h5 class="mb-1 text-end">{{item.username}}</h5> -->
                                        <small class="text-start">{{item.time}}</small>
                                        <h5 class="mb-1 text-end">You</h5>
                                    </div>
                                    <p class="mb-1  text-end">{{item.chat}}</p>
                                    <small>like: {{item.like}}  comment: {{item.comment}}</small>
                                </li>
                                <br v-if="route.query.type=='github'&&item.username===userName">
                                <li class="list-group-item list-group-item-action active ms-auto" aria-current="true" v-if="route.query.type=='google'&&item.email===email" style="width: 80%;">
                                    <div class="d-flex w-100 justify-content-between">
                                        <!-- <h5 class="mb-1 text-end">{{item.username}}</h5> -->
                                        <small class="text-start">{{item.time}}</small>
                                        <h5 class="mb-1 text-end">You</h5>
                                    </div>
                                    <p class="mb-1  text-end">{{item.chat}}</p>
                                    <small>like: {{item.like}}  comment: {{item.comment}}</small>
                                </li>
                                <br v-if="route.query.type=='google'&&item.email===email">
                            </div>
                        </div>
                        <!-- 用於發送消息 -->
                        <br>
                        <form @submit.prevent="sendMessage">
                            <div class="input-group mb-3" v-if="!ban">
                                <textarea ref="inputBox" type="text" class="form-control" placeholder="Send a message" aria-label="send a message" aria-describedby="button-addon2" v-model="message.text" row='1' required></textarea>
                                <button class="btn btn-primary" type="submit" id="button-addon2">Send</button>
                            </div>
                            <div class="input-group mb-3" v-if="ban">
                                <textarea ref="inputBox" type="text" class="form-control" placeholder="You are banned for sending message" aria-label="send a message" aria-describedby="button-addon2" v-model="message.text" row='1' required></textarea>
                                <button class="btn btn-primary" type="submit" id="button-addon2" disabled>Send</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>

    import {ref,onMounted} from 'vue';
    import {useRoute,useRouter} from 'vue-router';
    import { reactive } from "vue";
    import { io } from "socket.io-client";
    import {jwtDecode} from 'jwt-decode';
    const inputBox = ref(null)
    const route=useRoute();
    const router=useRouter();
    const userName=ref('');
    const email=ref('');
    const newTopic=ref(false);
    const showAll=ref(false);
    const search=ref(false);
    const newestTopic=ref([]);
    const topicList=ref([]);
    const ml=ref([]);
    const msgList=ref([]);
    const isnull = ref(true);
    const followList = ref([]);
    const newMessage=ref([]);
    const newMsg=ref(false);
    const lo=ref('');
    const directList=ref([]);
    const newDir=ref(false);
    const direct=ref('');
    // 用於消息同步化的功能
    const URL = process.env.NODE_ENV === "production" ? undefined : "http://localhost:5000";
    const socket = io(URL);
    const ban=ref(false);
    const warning = ref(false);
    const exp=ref(0);
    // 檢查該用戶有無關注股票
    // 跳轉到舉報頁面
    const goToReportPage=async function(id){
        const platform=route.query.type;
        const token=route.query.token;
        location.assign('/publicenthusiasticlogin/publicenthusiastic/forum/'+route.params.topic+'/report/'+id+'?type='+platform+'&token='+token);
    }
    // 點贊功能
    const giveLike=async function(item){
        const token=route.query.token;
        console.log(newMsg.value)
        const response=await fetch("/api/give/like",{
            method: "POST",
            headers:{
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                message: item._id
            }),
        });
        console.log(newMsg.value)
        historicalMsg();
        const json = await response.json();
        alert(JSON.stringify(json));
    }
    // Direct message
    const directMsg=async function(item){
        message.value.text='@'+item.username+' '+'Re: '+'"'+item.chat+'"'+'\n';
        direct.value=item._id;
        inputBox.value.focus();
    }
    // 新點贊消息接收功能
    const accept=async function(){
        const token=route.query.token;
        const response=await fetch('/api/receive/like',{
            method:'POST',
            headers:{
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        const json=await response.json();
        newMsg.value=json.newmsg;
    }
    // 新DM接收功能，判斷有無未讀的direct message
    const acceptDM=async function(){
        const token=route.query.token;
        const response=await fetch('/api/accept/dm',{
            method:'POST',
            headers:{
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        const json=await response.json();
        newDir.value=json.newDM;
    }
    // 接收歷史點贊消息
    const fetchHistoryLike=async function(){
        const token=route.query.token;
        const response=await fetch('/api/like',{
            method: "POST",
            headers:{
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        const json=await response.json();
        newMessage.value=json.result;
        console.log(newMessage)
        if(newMessage.value.length>0){
            console.log(newMessage.value[newMessage.value.length-1].view)
            if(!newMessage.value[newMessage.value.length-1].view){
                newMsg.value=true;
            }else{
                newMsg.value=false;
            }
        }
    }
    // 接收歷史DM
    const fetchHistoryDM=async function(){
        const token=route.query.token;
        const response=await fetch('/api/dm',{
            method:'POST',
            headers:{
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        const json=await response.json();
        directList.value=json.result;
        // console.log(directList.value[directList.value.length-1].view)
        if(directList.value.length>0){
            if(!directList.value[directList.value.length-1].view){
                newDir.value=true;
            }else{
                newDir.value=false;
            }
        }
        console.log(newDir.value)
    }
    // 搜索與自己有關的聊天記錄
    const msg=async function(){
        const token=route.query.token;
        const response=await fetch('/api/msg',{
            method: "POST",
            headers:{
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        const json=await response.json();
        ml.value=json.result;
        console.log(ml.value)
    }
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
        console.log(followList.value.length);
        if (followList.value.length == 0) {
            isnull.value = true;
        } else {
            isnull.value = false;
        }
        console.log(isnull.value);
    };
    const startTopic=async function(){
        newTopic.value=true;
        showAll.value=false;
        search.value=false;
        console.log(newTopic);
    }
    const searchTopic=async function(){
        showAll.value=true;
        console.log(showAll.value)
        search.value=true;
        newTopic.value=false;
        const token=route.query.token;
        var response=await fetch('/api/forum/topic',{
            method: 'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization: `Bearer ${token}`,
            },
        }).catch((error)=>{
            topicList.value=[];
            throw error;
        });
        const json=await response.json();
        console.log(json.topic);
        topicList.value=json.topic;
    }
    const topic=ref({
        topic:'',
    });
    const message=ref({
        text:'',
        topic: ''
    });
    // 消息發送功能
    const sendMessage=async function(){
        if(message.value.text.trim()===''){
            alert('Cannot send an empty message');
            message.value.text='';
            return;
        }
        message.value.topic=route.params.topic;
        const token=route.query.token;
        const response=await fetch('/api/message/sending',{
            method: 'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                message: message.value,
                userInformation: userInformartion.value
            }),
        });
        if(direct.value!=''){
            const res=await fetch('/api/send/direct/message',{
                method: 'POST',
                headers:{
                    'Content-Type':'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    id: direct.value
                }),
            });
        }
        message.value.text='';
        const json=await response.json();
        historicalMsg();
        // fetchNewestTopic();
    }
    // 搜集歷史消息功能
    const historicalMsg=async function(){
        message.value.topic=route.params.topic;
        console.log(message.value.topic);
        const token=route.query.token;
        const response=await fetch('/api/message/sending',{
            method: 'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                message: message.value,
                userInformation: userInformartion.value
            }),
        });
        const json=await response.json();
        console.log(json.result);
        msgList.value=json.result;
        
    }
    const searchTopicValue=async function(){
        const token=route.query.token;
        const response=await fetch('/api/forum/topic',{
            method: 'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(userInformartion.value),
        });
        console.log(userInformartion.value)
        const json=await response.json();
        topicList.value=json.topic;
    }
    // 在左半頁展示最新的5個話題
    const fetchNewestTopic=async function (){
        const token=route.query.token;
        var response=await fetch('/api/forum/topic?query=5',{
            method: 'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(userInformartion.value)
        }).catch((error)=>{
            newestTopic.value=[];
            throw error;
        });
        const json=await response.json();
        console.log(json.topic);
        newestTopic.value=json.topic;
        console.log(newestTopic.value)
    }
    const addTopic=async function(){
        const response=await fetch('/api/add/topic',{
            method: 'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify(topic.value),
        });
        const json=await response.json();
        alert(JSON.stringify(json));
        location.reload();
    }
    const userInformartion=ref({
        st: ''
    })
    const sendUserInformation=async function(){
        const token=route.query.token;
        const response=await fetch('/api/forum/topic',{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(userInformartion.value)
        });
        const json=await response.json();
        console.log(JSON.stringify(json))
    }
    // 轉換話題，以及看新消息
    const switchTopic=async function(t){
        showAll.value=false;
        newTopic.value=false;
        search.value=false;
        topic.value.topic = t.topic;
        console.log(topic.value.topic)
        // alert('Welcome to engege in this chat, please mind your behavior when chating. Uncivilized chat behavior may result in ban or topic discarding');
        // location.assign('/publicenthusiasticlogin/publicenthusiastic/forum/'+t.topic+"?type="+route.query.type+"&token="+route.query.token);
        const token=route.query.token;
        console.log(token)
        const response=await fetch('/api/see/topic',{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization: `Bearer ${token}`,
            },
            body:JSON.stringify({
                topic:t.topic
            }),
        });
        const json=await response.json();
        console.log(json)
        t.read=json.read;
        alert('Welcome to engege in this chat, please mind your behavior when chating. Uncivilized chat behavior may result in ban or topic discarding');
        location.assign('/publicenthusiasticlogin/publicenthusiastic/forum/'+t.topic+"?type="+route.query.type+"&token="+route.query.token);
        console.log(t.read)
        // window.addEventListener('load', () => {
        //     const container = document.getElementById('message-container');
        //     container.scrollTop = container.scrollHeight;
        // });
        // location.reload();
    }
    // View all部分
    const viewAllTopic=async function(){
        showAll.value=true;
        newTopic.value=false;
        search.value=false;
        userInformartion.value.st='';
        const token=route.query.token;
        var response=await fetch('/api/forum/topic',{
            method: 'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(userInformartion.value)
        }).catch((error)=>{
            topicList.value=[];
            throw error;
        });
        const json=await response.json();
        console.log(json.topic);
        topicList.value=json.topic;
    }
    onMounted(async()=>{
        const token=route.query.token;
        if(!token) {
            router.push('/publicenthusiasticlogin');
        } else {
            localStorage.setItem('token', token)
        }
        const retrieveToken=localStorage.getItem('token')
        if(retrieveToken){
            checkToken();
            const decode=jwtDecode(token);
            userName.value=decode.given_name;
            exp.value=decode.exp;
            if (decode.platform=='google'){
                email.value=decode.email;
            } 
            checkExp();
            checkIsNull();
            sendUserInformation();
            fetchHistoryLike();
            fetchHistoryDM();
            msg();
            checkBan();
            if(route.params.topic){
                historicalMsg();
            // console.log('fetch historical message')
            }
            // if(route.params.topic){
            // }
            socket.connect();
            socket.on("response",(...args)=>{
                console.log(args)
                const index=msgList.value.findIndex((item)=>item._id==args[0]._id);
                if(index==-1 && args[0].topic==route.params.topic){
                    msgList.value.push(args[0]);
                }
                fetchNewestTopic();
            });
            socket.on("like",(...args)=>{
                console.log(args[0])
                const index=msgList.value.findIndex((item)=>item._id==args[0]._id);
                const i=ml.value.findIndex((item)=>item._id==args[0]._id);
                console.log(index)
                var isPerson=false;
                if(route.query.type=='google'&&email.value==args[0].email){
                    isPerson=true;
                }
                if(route.query.type=='github'&&userName.value==args[0].name){
                    isPerson=true;
                }
                if(index==-1||isPerson){
                    // msgList.value[index].like=args[0].like;
                    // if(i!=-1){
                    newMsg.value=false; 
                    // }
                    console.log('boolean:',newMsg.value)
                }
                if(index!=-1){
                    msgList.value[index].like=args[0].like;
                }
                console.log(i)
                if(i!=-1){
                    ml.value[i].like=args[0].like;
                    newMsg.value=true;
                }
                newMessage.value.push(args[0]);
            });
            socket.on("comment",(...args)=>{
                const index=msgList.value.findIndex((item)=>item._id==args[0]._id);
                const i=ml.value.findIndex((item)=>item._id==args[0]._id);
                console.log(i)
                var isPerson=false;
                if(route.query.type=='google'&&email.value==args[0].email){
                    isPerson=true;
                }
                if(route.query.type=='github'&&userName.value==args[0].name){
                    isPerson=true;
                }
                if(index==-1||isPerson){ 
                    newDir.value=false; 
                }
                if(index!=-1){
                    msgList.value[index].like=args[0].like;
                }
                if(i!=-1){
                    ml.value[i].like=args[0].like;
                    newDir.value=true;
                }
                directList.value.push(args[0]);
            });
            socket.on("ban",(...args)=>{
                var isReport=false;
                if(route.query.type=='google'&&args[0].platform=='google'){
                    if(email.value==args[0].name){
                        isReport=true;
                        console.log(isReport)
                    }
                }
                if(route.query.type=='github'&&args[0].platform=='github'){
                    if(userName.value==args[0].name){
                        isReport=true;
                        console.log(isReport)
                    }
                }
                if(isReport){
                    warning.value=true;
                }
            })
        }else{
            router.push('/publicenthusiasticlogin');
        }
        fetchNewestTopic();
        console.log(showAll.value)
    });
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
    }
    // 檢查該用戶是否被禁言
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
            warning.value=!json.view;
        }
    }
    // 用戶接收警告
    const receiveWarning=async function(){
        const token=route.query.token;
        const response=await fetch('/api/receive/ban',{
            method:'POST',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        const json=await response.json();
        warning.value=!json.result;
        location.reload();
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