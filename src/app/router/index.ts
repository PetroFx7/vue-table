import {createRouter, createWebHistory, type RouteRecordRaw} from "vue-router";

const routes: RouteRecordRaw[] = [
    {
        path:"/",
        name:"Home",
        component: () => import("@/pages/Home.vue"),
        meta:{
            title:"Home",
        }
    },
    {
        path:"/admin",
        name:"AdminDashboard",
        component: () => import("@/pages/AdminDashboard.vue"),
        meta:{
            title:"AdminDashboard",
        }
    }
]

const router = createRouter({
    history: createWebHistory("/"),
    routes,
});
export default router;