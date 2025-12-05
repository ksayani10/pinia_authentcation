import {api} from '../stores/api.js';
import router from ''

export const useAuthStore=defineStore('auth',()=>
{
    let user =ref(JSON.parse(loacalStorage.getitem('user')) || null)

    let isAuthenticated =computed(() =>user.value)
})