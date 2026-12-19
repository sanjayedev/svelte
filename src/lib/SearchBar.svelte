<script lang="ts">
    interface Props {
          onSearch: (query:string) => void;
    }
    let {onSearch}: Props = $props();
    let query = $state('');
</script>
<input type="text" bind:value={query}/>
<button onclick = {() => onSearch(query)}> Search</button>