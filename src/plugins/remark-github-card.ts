import type { Root } from "mdast";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";
import { h, isNodeDirective } from "../utils/remark";

const DIRECTIVE_NAME = "github";

export const remarkGithubCard: Plugin<[], Root> = () => (tree) => {
	visit(tree, (node, index, parent) => {
		if (!parent || index === undefined || !isNodeDirective(node)) return;

		// We only want a leaf directive named DIRECTIVE_NAME
		if (node.type !== "leafDirective" || node.name !== DIRECTIVE_NAME) return;

		let repoName = node.attributes?.repo ?? node.attributes?.user ?? null;
		if (!repoName) return; // Leave the directive as-is if no repo is provided

		repoName = repoName.endsWith("/") ? repoName.slice(0, -1) : repoName; // Remove trailing slash
		repoName = repoName.startsWith("https://github.com/")
			? repoName.replace("https://github.com/", "")
			: repoName; // Remove leading URL

		const repoParts = repoName.split("/");
		const realUrl = `https://github.com/${repoName}`;

		// If its a repo link
		if (repoParts.length > 1) {
			const hTitle = h("div", { class: "gh-title title" }, [
				h("span", { class: "gh-avatar" }),
				h("a", { class: "gh-text not-prose typefolio-link", href: realUrl }, [
					{ type: "text", value: `${repoParts[0]}/${repoParts[1]}` },
				]),
				h("span", { class: "gh-icon" }),
			]);

			const hChips = h("div", { class: "gh-chips" }, [
				h("span", { class: "gh-stars" }, [{ type: "text", value: "00K" }]),
				h("span", { class: "gh-forks" }, [{ type: "text", value: "00K" }]),
				h("span", { class: "gh-license" }, [{ type: "text", value: "MIT" }]),
				h("span", { class: "gh-language" }, [{ type: "text", value: "" }]),
			]);

			const hDescription = h("div", { class: "gh-description" }, [
				{
					type: "text",
					value: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
				},
			]);

			parent.children.splice(
				index,
				1,
				h(
					"github-card",
					{
						class: "github-card gh-loading block",
						"data-github-kind": "repo",
						"data-github-name": repoName,
					},
					[hTitle, hDescription, hChips],
				),
			);
		}

		// If its a user link
		else if (repoParts.length === 1) {
			parent.children.splice(
				index,
				1,
				h(
					"github-card",
					{
						class: "github-card gh-simple gh-loading block",
						"data-github-kind": "user",
						"data-github-name": repoName,
					},
					[
						h("div", { class: "gh-title title" }, [
							h("span", { class: "gh-avatar" }),
							h("a", { class: "gh-text not-prose typefolio-link", href: realUrl }, [
								{ type: "text", value: repoParts[0] },
							]),
							h("span", { class: "gh-icon" }),
						]),
						h("div", { class: "gh-chips" }, [
							h("span", { class: "gh-followers" }, [{ type: "text", value: "00K" }]),
							h("span", { class: "gh-repositories" }, [{ type: "text", value: "00K" }]),
							h("span", { class: "gh-region" }, [{ type: "text", value: "" }]),
						]),
					],
				),
			);
		}
	});
};
