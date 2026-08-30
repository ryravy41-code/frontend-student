import { createRouter, createWebHistory } from "vue-router";
import Home from "../view/Home.vue";
import About from "../view/About.vue";
import Contact from "../view/Contact.vue";
import Productlist from "../view/product/Productlist.vue";
import ProductDetail from "../view/product/ProductDetail.vue";
import Product from "../view/FecthFakeStore/Product.vue";



const routes = [
    {
        path: '/',
        name: 'home',
        component: Home,
    },
    {
        path: '/about',
        name: 'about',
        component: About,
    },
    {
        path: '/contact',
        name: 'contact',
        component: Contact,
    },
    {
        path: '/products',
        name: 'products',
        component: Productlist,
    },
    {
        path: '/products/:id',
        name: 'product-detail',
        component: ProductDetail,
        props: true,
    },
    {
        path: '/products-api',
        component:Product
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: '/',
    },
]
const router = createRouter({
    history: createWebHistory(),
    routes
})
export default router