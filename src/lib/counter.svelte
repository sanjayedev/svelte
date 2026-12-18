<script lang="ts">
    interface Props{
      count: number;
      onIncrement: () => void;
    }
    let {count, onIncrement}: Props = $props();
</script>
<p> Count: {count}</p>
<button onclick={onIncrement}> Increment</button>