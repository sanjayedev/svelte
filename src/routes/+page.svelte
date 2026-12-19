<!-- <script lang="ts">
	import { onMount } from 'svelte';

	let student = $state({
		name: 'sam',
		progress: 0,
		skills: ['java']
	});
	$effect(() => {
		document.title = `${student.name} - ${student.progress}%`;
	});

	$effect(() => {
		console.log('Total skills:', student.skills.length);
	});
	let skillCount = $derived(student.skills.length);
	let completed = $derived(student.progress === 100);
	let remaining = $derived(100 - student.progress);
	let level = $derived.by(() => {
		const progress = student.progress;
		if (progress < 40) return 'beginner';
		if (progress < 70) return 'intermediate';
		if (progress < 100) return 'advanced';
		return 'completed';
	});

	function updateProgress() {
		student.progress = Math.min(student.progress + 10, 100);
	}
	function addSkill(skill: string) {
		if (!student.skills.includes(skill)) {
			student.skills.push(skill);
		}
	}
	function removeSkill(skill: string) {
		student.skills = student.skills.filter((s) => s !== skill);
	}
	function reset() {
		student.progress = 0;
	}
	onMount(() => {
		const saved = localStorage.getItem('student');

		if (saved) {
			student = JSON.parse(saved);
		}
	});
	let loaded = $state(false);

	

	$effect(() => {
		if (!loaded) return;

		localStorage.setItem('student', JSON.stringify(student));
	});
</script>

<h1>{student.name}</h1>
<p>progress:{student.progress}%</p>
<p>skills:{student.skills.join(', ')}</p>
<p>Total Skills :{skillCount}</p>
<p>completed: {completed}</p>
<p>Remaining : {remaining}</p>
<p>Level: {level}</p>
<button onclick={updateProgress}> update progress</button>
<button onclick={() => addSkill('svelte')}>Add svelte</button>
<button onclick={() => addSkill('python')}> Add Python </button>
<button onclick={() => removeSkill('svelte')}> Remove svelte </button>
<button onclick={reset}>Reset progress</button> -->

<!-- Empolyee card  -->
<!-- <script lang="ts">
	import EmployeeCard from '#lib/EmpolyeeCard.svelte';
	let active = $state(true);
</script>

<div class="flex flex-col gap-2">
	<EmployeeCard name="Naveen" salary={15000} {active} />
	<EmployeeCard name="Suson" salary={20000} active={false} />
	<button onclick={() => (active = !active)}> Not active </button>
</div> -->
<!-- endd -->

<!-- Toggle -->
<!-- <script lang="ts">
    import TextInput from "#lib/TextInput.svelte";

    let enabled= $state(true);
</script>
<TextInput bind:enabled />
<p> Parent state: {enabled} </p> -->
<!-- End -->
<!-- Counter -->
<!-- <script lang="ts">
    import Counter from '#lib/counter.svelte';
    let count = $state(0);
     function increment(){
       count++;
     }
</script>
   <Counter {count} onIncrement = {increment}/> -->
<!-- End -->
<!-- SearchBar -->
<!-- <script lang="ts">
    import SearchBar from '#lib/SearchBar.svelte';

    let SearchTerm = $state('');
    function handleSearch(query:string){
      SearchTerm = query.trim();
      
    }
</script>
<SearchBar onSearch = {handleSearch}/>
<p>Seraching for : {SearchTerm}</p> -->
<!-- End -->
<script lang="ts">
    interface Employee{
      id: number;
      name: string;
      department: string;
    }
    let employees = $state<Employee[]>([
      {id:1, name:"vikas", department:"Design"},
      {id:2, name:"gokul", department:"development"},
      {id:3, name:"sam", department:"consulting"}
    ]);
    function removeEmployee(id: number) {
        employees = employees.filter(
            employee => employee.id !== id
        );
    }
</script>
{#each employees as employee(employee.id)}
<div class="flex gap-2">
    <h1>{employee.name}</h1>,
    <p>Department : {employee.department}</p>
    <button onclick = {()=> removeEmployee(employee.id)}> Remove </button>
</div>
{:else}
<p> no employee found.</p>
{/each}
    