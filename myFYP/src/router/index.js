import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from '../App.vue'
import beginner from '../views/BeginnerView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name:'home',
      component: () => import('../views/HomePageView.vue')
    },
    {
      path: '/beginnerlogin',
      name: 'beginnerlogin',
      component: () => import('../views/BeginnerLoginView.vue'),
    },
    {
      path:'/adminlogin',
      name:'Admin Login',
      component:()=>import('../views/AdminLoginView.vue'),
    },
    {
      path:'/adminlogin/adminbeginner',
      name:'admin beginner',
      component:()=>import('../views/AdminBeginnerView.vue'),
    },
    {
      path:'/adminlogin/adminpe',
      name:'admin pe',
      component:()=>import('../views/AdminPEView.vue'),
    },
    // 以下頁面均爲受密碼保護的頁面
    {
      path: '/beginnerlogin/beginner',
      name: 'beginner',
      component: beginner,
      props:(route) => ({token: route.query.token}),
      // 添加Meta以進行身份驗證
      meta: {requiresAuth: true}
    },
    {
      path: '/beginnerlogin/beginner/stocks',
      name: 'beginner graph view',
      component: () => import('../views/BeginnerGraphView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/beginnerlogin/beginner/learning/resources',
      name: 'beginner learning resources',
      component: () => import('../views/BeginnerLRView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/beginnerlogin/beginner/recommendation',
      name: 'beginner stock recommendation',
      component: () => import('../views/BeginnerPSRView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/beginnerlogin/beginner/recommendation/search/:keyword',
      name: 'search stocks',
      component: () => import('../views/BeginnerPSRView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/beginnerlogin/beginner/recommendation/stock',
      name: 'stock recommendation view',
      component: () => import('../views/BeginnerPSRGView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/beginnerlogin/beginner/feedback',
      name: 'feedback',
      component: () => import('../views/FeedbackView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    // 之後的vue router用於處理public enthusiastic
    {
      path: '/publicenthusiasticlogin',
      name: 'publicehthusiasticlogin',
      component: () => import('../views/PublicEnthusiasticLoginView.vue')
    },
    // 以下頁面為受密碼保護的頁面
    {
      path: '/publicenthusiasticlogin/publicenthusiastic',
      name: 'publicenthusiastic',
      component: () => import('../views/PublicEnthusiasticView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/publicenthusiasticlogin/publicenthusiastic/stocks',
      name: 'public enthusiastic graph',
      component: () =>import('../views/PublicEnthusiasticGraphView.vue'),
      props:(route) => ({token: route.query.token }),
      meta: {requiresAuth: true}
    },
    {
      path: '/publicenthusiasticlogin/publicenthusiastic/forum',
      name: 'forum',
      component: () =>import('../views/ForumView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/publicenthusiasticlogin/publicenthusiastic/forum/:topic',
      name: 'forum topic',
      component: () =>import('../views/ForumView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/publicenthusiasticlogin/publicenthusiastic/follow',
      name: 'public enthusiastic follow view',
      component: () =>import('../views/PublicEnthusiasticFolView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/publicenthusiasticlogin/publicenthusiastic/followGraph',
      name: 'public enthusiastic graph follow view',
      component: () =>import('../views/PublicEnthusiasticFolView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/publicenthusiasticlogin/publicenthusiastic/news',
      name: 'public enthusiastic news view',
      component: () =>import('../views/PublicEnthusiasticNewsView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path:'/publicenthusiasticlogin/publicenthusiastic/news/:symbol',
      name:'public enthusiastic news view for a symbol',
      component: () =>import('../views/PublicEnthusiasticNewsView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/publicenthusiasticlogin/publicenthusiastic/visual',
      name: 'public enthusiastic graph view',
      component: () =>import('../views/PublicEnthusiasticVisualView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/publicenthusiasticlogin/publicenthusiastic/visual/:symbol',
      name: 'public enthusiastic graph view for a company',
      component: () =>import('../views/PublicEnthusiasticVisualView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path: '/publicenthusiasticlogin/publicenthusiastic/plaza/:symbol',
      name: 'plaza view',
      component: () => import('../views/BeginnerPSRGView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
    {
      path:'/publicenthusiasticlogin/publicenthusiastic/forum/:topic/report/:id',
      name:'report view',
      component: () => import('../views/ReportView.vue'),
      props:(route) => ({token: route.query.token}),
      meta: {requiresAuth: true}
    },
  ]
});
createApp(App).use(router).mount('#app')
export default router
