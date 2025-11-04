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
                        <a class="nav-link" href="#">Beginner Feedback <span class="sr-only">(current)</span></a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" :href="`/adminlogin/adminpe?type=google&token=${route.query.token}`">Public Enthusiastic Report</a>
                    </li>
                </ul>
                <button type="submit" class="btn btn-outline-light custom-btn" @click="logout">Logout</button>
            </div>
        </div>
    </nav>
    <br>
    <h4>View Feedback from Beginner</h4>
    <br>
    <div class="row">
        <section>
            <o-table :data="feedbackList" :loading="loading" paginated backend-pagination :total="total" :per-page="perPage" aria-next-label="Next page" aria-previous-label="Previous page" aria-page-label="Page" aria-current-label="Current page" backend-sorting :default-sort-direction="defaultSortOrder" :default-sort="[sortField, sortOrder]" @page-change="onPageChange" @sort="onSort">
                <o-table-column v-slot="props" field="feedbackGiver" label="Feedback giver">
                    {{props.row.name}}
                </o-table-column>
                <o-table-column v-slot="props" field="platform" label="Platform">
                    {{props.row.platform}}
                </o-table-column>
                <o-table-column v-slot="props" field="time" label="Time">
                    {{props.row.time}}
                </o-table-column>
                <o-table-column v-slot="props" field="action" label="Action">
                    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" @click="viewDetail(props.row)">
                        View
                    </button>
                </o-table-column>
            </o-table>
        </section>
    </div>
    <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h1 class="modal-title fs-5" id="exampleModalLabel">Feedback</h1>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <p>Experience: {{experience}}</p>
              <p>Quality: {{quality}}</p>
              <p>Usefulness: {{usefulness}}</p>
              <p>Understanding: {{understanding}}</p>
              <p>Appearance: {{appearance}}</p>
              <p>Suggestion: {{suggestion}}</p>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-primary" @click="viewed(id)">Viewed</button>
            </div>
          </div>
        </div>
      </div>
</template>
<script setup>
    import {ref,onMounted} from 'vue';
    import {useRoute,useRouter} from 'vue-router';
    const route=useRoute();
    const router=useRouter();
    const total = ref(0);
    const userName=ref('');
    const platform=ref('');
    const tokenValue=ref('');
    const feedbackList=ref([]);
    const loading = ref(false);
    const page = ref(1);
    const perPage = ref(10);
    const sortField = ref("time");
    const sortOrder = ref("asc");
    const defaultSortOrder = ref("asc");
    const id=ref('');
    const experience=ref('');
    const quality=ref('');
    const usefulness=ref('');
    const understanding=ref('');
    const appearance=ref('');
    const suggestion=ref('');
    onMounted(async()=>{
        const token=route.query.token;
        platform.value=route.query.type;
        tokenValue.value=route.query.token;
        if(!token) {
            router.push('/adminlogin');
        } else {
            localStorage.setItem('token', token)
        }
        const url='https://www.googleapis.com/oauth2/v3/userinfo?access_token='+token
        fetch(url).then((response)=>response.json()).then((result)=>{
            userName.value=result.given_name;
        })
        check();
        retrieveFeedback();
    });
    const check=async function(){
        const response=await fetch('/api/check/admin',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify({
                'platform':platform.value,
                'token':tokenValue.value
            }),
        });
        const json=await response.json();
        var isValid=json.check;
        console.log(platform.value)
        console.log(tokenValue.value)
        if(!isValid){
            logout();
        }
    };
    const retrieveFeedback=async function(){
        const params = [
            `page=${page.value}`,
        ].join("&");
        loading.value = true;
        const response=await fetch(`/api/retrieve/feedback?${params}`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify({
                'platform':platform.value,
                'token':tokenValue.value
            }),
        });
        const json=await response.json();
        total.value=json.total;
        feedbackList.value=json.result.map((item)=>{
            return item;
        });
        loading.value = false;
    }
    const logout= async function() {
        localStorage.removeItem('token');
        router.push('/adminlogin');
    };
    const onPageChange = (p) => {
        page.value = p;
        retrieveFeedback();
    };
    const onSort = (field, order) => {
        sortField.value = field;
        sortOrder.value = order;
        retrieveFeedback();
    };
    const viewDetail=async function(item){
        id.value=item._id;
        experience.value=item.experience;
        quality.value=item.quality;
        usefulness.value=item.usefulness;
        understanding.value=item.understanding;
        appearance.value=item.appearance;
        suggestion.value=item.suggestion;
    }
    const viewed=async function(id){
        const response=await fetch('/api/viewed/feedback',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify({
                'platform':platform.value,
                'token':tokenValue.value,
                'id':id
            }),
        });
        const json=await response.json();
        alert(json.message);
        location.reload();
    }
</script>