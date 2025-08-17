export async function getWord(word = '') {
	const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)

	if (!response.ok) throw new Error(`"${word}" doesn't exist in the dictionary`)

	const data = await response.json()

	return data
}
