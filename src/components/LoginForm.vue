<script setup>
import {ref} from 'vue';
import {useAuthStore} from '../stores/auth';

const authStore =useAuthStore();

const isPassword=ref(true);



const rules ={
    usernae :[
        (value)=>{
            if(value) return true;
            return 'username is required';
        },
        (value)=>{
            if(value.length >3)return true;
            return 'username must be atleast 3 characters';
    },
],
passsword :[
    (value) =>{
        if(value) return true;
        return 'password is required';
    },
    (value) =>{
        if(value.length >=6) return true;
        return 'password must be atleast 6 characters';
    },

 ]
}
</script>



<template>
    <v-form>
        <v-text-field label="üsername"  rules ="rules.username" v-model ="authStore.loginFormData.password"></v-text-field>
        <v-text-field label="password"  rules ="rules.password" v-model="authStore.loginFormData.username"></v-text-field>    

        <v-btn @click="login">Login</v-btn>
    </v-form>

</template>