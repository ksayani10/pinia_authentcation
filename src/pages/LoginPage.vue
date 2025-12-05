

<script setup>
 import login from '../components/LoginForm.vue';

</script>

<template>
    <div>
        <v-card>
            <v-card-title>Todo Manager</v-card-title>
            <v-card-subtitle>login to continue</v-card-subtitle>
            <v-didvider class ="my-5"> </v-didvider>

                <LoginForm />
            
        </v-card>

    </div>
    
</template>