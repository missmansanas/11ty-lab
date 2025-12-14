export default async function(eleventyConfig) {

	eleventyConfig.addPassthroughCopy({
    "./public": "/"
  });

  eleventyConfig.addBundle("css", { toFileDirectory: "dist", })
	
  // Set console quiet mode
  eleventyConfig.setQuietMode(true);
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
