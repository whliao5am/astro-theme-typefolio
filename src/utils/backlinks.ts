import { siteConfig } from "../site.config";

const siteOrigin = new URL(siteConfig.url).origin;

export function resolvePostLinkToId(
	href: string,
	{ currentPostId }: { currentPostId?: string } = {},
): string | undefined {
	if (!href || href.startsWith("#")) return;

	try {
		const baseUrl = new URL(`/blog/${currentPostId ? `${currentPostId}/` : ""}`, siteConfig.url);
		const resolvedUrl = new URL(href, baseUrl);
		if (resolvedUrl.origin !== siteOrigin) return;

		const pathSegments = resolvedUrl.pathname.split("/").filter(Boolean);
		if (pathSegments[0] !== "blog" || pathSegments.length < 2) return;

		return decodeURIComponent(pathSegments.slice(1).join("/")).normalize("NFC");
	} catch {
		// Malformed URLs or percent escapes are not links to a known post.
		return;
	}
}
