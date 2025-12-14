import markdownIt from "markdown-it";
import markdownItTaskLists from 'markdown-it-task-lists';

export default async function(eleventyConfig) {

	eleventyConfig.addPassthroughCopy({
    "./public": "/"
  });

  eleventyConfig.addBundle("css", { toFileDirectory: "dist", })
	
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
		}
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
