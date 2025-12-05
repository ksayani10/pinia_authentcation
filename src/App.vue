


<script setup>
import {useAuthStore} from './stores/auth';

const authStore =useAuthStore();

authStore.$subscribe(mutation,state) => {
  localStorage.setItem('user',JSON.stringify(state.user));
}

</script>

<template>
    <v-app>
      <v-header>
        
      </v-header>
      <v-main>
      <routerview/>
  
    

    </v-main>
    </v-app>
</template>

