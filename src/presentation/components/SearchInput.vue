<script setup lang='ts'>
const props = defineProps<{
    modelValue: string
}>();

const emit = defineEmits<{
    (event: 'update:modelValue', value: string): void
    (event: 'search', value: string): void
}>()


function handleInput(event: Event) {
    const target = event.target as HTMLInputElement;
    emit('update:modelValue', target.value)
}

function handleSearch() {
    emit('search', props.modelValue);
}


</script>

<template>
    
    <div class='search-container'>
        
        <input :value='modelValue'
            type='text'
             placeholder='Search articles' 
            @input="handleInput"
            @keyup.enter="handleSearch"
            class="search-input" />

        <!-- <button type="button" @click="handleSearch" class="search-button">Search</button> -->

    </div>

</template>
<style scoped>
.search-container{
     width: 100%;
     text-align: center;
}
.search-input{
   width: 40%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;

}
.search-button {
    padding: 10px 20px;
    margin-left: 10px;
    background-color: #007BFF;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    height: 40px;
}
</style>