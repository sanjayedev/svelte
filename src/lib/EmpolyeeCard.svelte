<script lang="ts">
	interface Props {
		name: string;
		salary: number;
		active?: boolean;
	}
	let { name, salary, active = true }: Props = $props();
</script>

<div class="flex gap-2">
	<h1>{name}</h1>
	<p>salary :{salary}</p>
	<p>{active ? 'Active' : 'Inactive'}</p>
</div>
