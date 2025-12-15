import { HtmlBasePlugin } from '@11ty/eleventy';
import markdownIt from "markdown-it";
import markdownItTaskLists from 'markdown-it-task-lists';
// import markdownItReplaceLink from 'markdown-it-replace-link';

export default async function(eleventyConfig) {

	eleventyConfig.addPlugin(HtmlBasePlugin);

	eleventyConfig.addPassthroughCopy({
    "./public": "/"
  });

  eleventyConfig.addBundle("css", { toFileDirectory: "public/css", })
	
  eleventyConfig.setQuietMode(true);

	let options = {
		html: true,
		breaks: true,
		linkify: true,
	};

	eleventyConfig.setLibrary("md", markdownIt(options));
	eleventyConfig.amendLibrary("md", (mdLib => mdLib.use(
		markdownItTaskLists, {
			enabled: true,
			label: true,
			labelAfter: true
		},
		// markdownItReplaceLink, {
		// 	processHTML: true,
		// 	replaceLink: function (link, env, token, htmlToken) {
    //     return "localhost:8080/" + link;
		// 	}
		// }
	)));
};

export const config = {
	templateFormats: [
		"md",
		"njk",
		"html",
		"liquid",
		"11ty.js",
	],
	markdownTemplateEngine: "njk",
	htmlTemplateEngine: "njk",
	dir: {
		input: "content",
    includes: "../_includes",
		data: "../_data",
		output: "_site"
	},
};
