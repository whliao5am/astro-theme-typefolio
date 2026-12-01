/** Keep simple tag URLs stable while escaping every unsafe character without collisions. */
export function getTagSlug(tag: string): string {
	return (
		[...tag]
			.map((character) =>
				/^[a-z0-9_-]$/i.test(character) ? character : `~${character.codePointAt(0)?.toString(16)}~`,
			)
			.join("") || "~empty~"
	);
}

export function getTagUrl(tag: string): string {
	return `/tags/${getTagSlug(tag)}/`;
}
