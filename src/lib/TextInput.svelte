<script lang="ts">
    interface Props {
      enabled?: boolean;
    }
     let {enabled =$bindable()}: Props = $props();
</script>
 <button onclick = {()=> enabled = !enabled} > {enabled ? 'enabled' : 'diabled' } </button>