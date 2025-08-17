import { getWord } from '$lib/assets/getWord.js'
import { redirect } from '@sveltejs/kit'

export async function load({ params }) {
	const { word } = params

	try {
		const wordMeaning = await getWord(word)

		return wordMeaning[0]
	} catch (err) {
		console.log(err)

		redirect(308, '/unknown-word')
	}
}
