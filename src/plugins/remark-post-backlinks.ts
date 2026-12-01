import type { Root } from "mdast";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

interface AstroFileData {
	astro?: {
		frontmatter?: Record<string, unknown>;
	};
}

interface RemarkFile {
	history: string[];
	path?: string;
	data: AstroFileData;
}

export const remarkPostBacklinks: Plugin<[], Root> = () => (tree, file) => {
	const astroFile = file as RemarkFile;
	const filePath = (astroFile.path ?? astroFile.history[0] ?? "").replaceAll("\\", "/");
	if (!filePath.includes("/src/content/blog/")) return;

	const definitions = new Map<string, string>();
	visit(tree, "definition", (node) => {
		// CommonMark uses the first definition when a label is repeated.
		if (!definitions.has(node.identifier)) definitions.set(node.identifier, node.url);
	});

	const outboundPostHrefs = new Set<string>();
	visit(tree, ["link", "linkReference"], (node) => {
		if (node.type !== "link" && node.type !== "linkReference") return;
		const href = node.type === "link" ? node.url : definitions.get(node.identifier);
		if (href) outboundPostHrefs.add(href);
	});

	astroFile.data.astro ??= {};
	astroFile.data.astro.frontmatter ??= {};
	astroFile.data.astro.frontmatter.outboundPostHrefs = [...outboundPostHrefs];
};
