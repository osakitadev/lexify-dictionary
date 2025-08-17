<script>
	import Play from '../../../components/icons/Play.svelte'
	import Separator from '../../../components/Separator.svelte'
	import SpeechLabelSeparator from '../../../components/SpeechLabelSeparator.svelte'
	import Title from '../../../components/Title.svelte'

	const { data } = $props()
	const { meanings, word, phonetics } = data

	const synonyms = meanings.reduce((array, current) => [...array, ...current.synonyms], [])
	const antonyms = meanings.reduce((array, current) => [...array, ...current.antonyms], [])

	function playPronunciationAudio() {
		const parent = this.parentElement
		const audio = parent.querySelector('audio')

		audio && audio.play()
	}
</script>

<h2 class="mb-2 text-6xl font-semibold text-tsecondary">{word}</h2>

<div class="mb-6 flex items-center gap-1">
	{#each meanings as meaning}
		<SpeechLabelSeparator />
		<p class="text-md text-neutral-400">{meaning.partOfSpeech}</p>
	{/each}

	<SpeechLabelSeparator />
</div>

<h2 class="mb-2 text-xl">
	How is <span class="font-medium text-tsecondary">{word}</span> pronounced?
</h2>

<section
	id="audio-section"
	class="mb-10 grid grid-cols-4 items-start md:grid-cols-6 lg:grid-cols-8"
>
	{#each phonetics as phonetic}
		{#if phonetic.text}
			<div class="flex flex-col items-center justify-center">
				<h2 class="text-2xl font-bold">{phonetic.text}</h2>
				<h3 class="mb-2 text-neutral-500">{word}</h3>

				{#if phonetic.audio}
					<button onclick={playPronunciationAudio} class="cursor-pointer">
						<Play />
					</button>

					<audio src={phonetic.audio}> </audio>
				{:else}
					<div class="text-sm text-neutral-300">No Audio :(</div>
				{/if}
			</div>
		{/if}
	{/each}
</section>

<Separator />

<h2 class="mt-10 text-3xl">Definitions</h2>

<ol>
	{#each meanings as meaning, i}
		<li class="mb-4 ml-4 lg:max-w-[80ch]">
			<b>{i + 1}</b>. <i class="text-tsecondary">{meaning.partOfSpeech}</i>. {meaning.definitions[0]
				?.definition ?? 'No definition found'}

			<ul class="mt-2 ml-2 text-sm font-medium text-tsecondary">
				<li>Syn.: {meaning.synonyms.join(', ') || 'not found :('}</li>
				<li>Ant.: {meaning.antonyms.join(', ') || 'not found :('}</li>
			</ul>
		</li>
	{/each}
</ol>

<Separator />

<Title>
	Synonyms of <span class="font-bold text-tsecondary">{word}</span>
</Title>

<ul class="mt-2 flex flex-wrap gap-1">
	{#each synonyms as synonym, i}
		<li>
			<a href="/meaning/{synonym}" class="cursor-pointer font-medium text-tsecondary">{synonym}</a
			>{i < synonyms.length - 1 ? ',' : ''}
		</li>
	{/each}
</ul>

<Title>
	Antonyms of <span class="font-bold text-tsecondary">{word}</span>
</Title>

<ul class="mt-2 flex flex-wrap gap-1">
	{#each antonyms as antonym, i}
		<li>
			<a href="/meaning/{antonym}" class="cursor-pointer font-medium text-tsecondary">{antonym}</a
			>{i < antonyms.length - 1 ? ',' : ''}
		</li>
	{/each}
</ul>
