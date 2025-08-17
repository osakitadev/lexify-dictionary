<script>
	import '../app.css'
	import favicon from '$lib/assets/favicon.svg'
	import Search from '../components/icons/Search.svelte'

	let { children } = $props()

	function handleSubmit(e) {
		e.preventDefault()

		const formData = new FormData(e.target)
		const word = formData.get('query-word')?.toString().trim()

		if (word) {
			window.location.href = `/meaning/${encodeURIComponent(word)}`
		}
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="px-2 py-3">
	<a href="/">
		<h1 class="text-4xl font-bold text-yellow-500">Lexify</h1>
	</a>
</header>

<form class="bg-secondary px-3 py-6" onsubmit={handleSubmit}>
	<div class="inline-flex w-full items-center">
		<input
			type="text"
			name="query-word"
			pattern="^[A-Za-z\s]+$"
			required
			autocomplete="on"
			title="Please enter english characters"
			placeholder="Search any word"
			class="flex-1 bg-white p-3 focus:outline-none"
		/>
		<button type="submit" class="h-full bg-[#fbb826] p-4">
			<Search />
		</button>
	</div>

	<p class="mt-4 text-center text-sm text-neutral-200">
		Thanks to <b>
			<a href="https://dictionaryapi.dev/" target="_blank" rel="nofollow">dictionaryapi</a>
		</b> for making the dictionary API!
	</p>
</form>

<main class="p-4 md:p-8">
	{@render children?.()}
</main>
