// Copy to <AUDIOBOOK_WORK>/<slug>/drama/config.mjs (default work dir C:/ab)
export default {
  slug: 'my-fable',
  title: 'My Fable',
  byline: 'Taleidea Stories',
  V: { NARR: 'am_puck' },   // Kokoro voice id (list_voices); one voice per book
  key: {},                  // speaker label -> voice key; empty for single voice
  narrSpeed: 1.0,
  // gamebook: true,        // only for choice books: intro line on track 0 and "The end."
  // introLine: 'Book 1 of My Series.', // with gamebook: replaces the title track's second line ("Play the tracks in order."); false drops it
  // endLine: 'beforeNotes', // with gamebook: say "The end." before the closing notes (e.g. a crisis note), not after them. Default 'afterNotes'.
  // notesStart: '^If you are struggling', // regex for the first line of those notes; needed by 'beforeNotes'
}
