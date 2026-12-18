<script lang="ts">
    interface Props{
      name: string;
      salary: number;
    }
    let {name , salary,}: Props = $props();
</script>
<div class="flex gap-2">
    <h1>{name}</h1> 
    :<p> salary -{salary}</p>
</div>

