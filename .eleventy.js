import markdownIt from "markdown-it";
import moment from "moment-timezone";
import { readFileSync } from "node:fs";


export default function (eleventyConfig) {
    eleventyConfig.addFilter("dateformat", function(dateIn) {
    return moment(dateIn).tz('GMT').format('DD MMM YYYY');
});

    // Sort a collection A-Z by title, ignoring case
    eleventyConfig.addFilter("byTitle", (items) =>
        [...items].sort((a, b) => a.data.title.localeCompare(b.data.title, "en", { sensitivity: "base" })));

    // Puts a small PNG right into the page, so it shows at once with no separate download:
    // <img src="{% inlinePng "img/logo.png" %}">
    eleventyConfig.addShortcode("inlinePng", (path) =>
        "data:image/png;base64," + readFileSync(path, "base64"));

    let options = {
        html: true,
        breaks: true,
        linkify: true,
    };


    eleventyConfig.addPassthroughCopy("style");
    eleventyConfig.addPassthroughCopy("img");
    eleventyConfig.addPassthroughCopy("fonts");
    eleventyConfig.addPassthroughCopy("files");
    eleventyConfig.addPassthroughCopy("js");
    eleventyConfig.addPassthroughCopy("lab");
    eleventyConfig.addPassthroughCopy("main.js");
    eleventyConfig.addPassthroughCopy({ "lab/plasmoid/bundle.jsdos": "bundle.jsdos" });

    return {
        dir: {
            input: ".",
            includes: "_includes",
            output: "_site"
        }
    };

    eleventyConfig.setTemplateFormats([
      "md",
      "njk",
      "woff2",
      "png",
      "js",
      "css", // css is not yet a recognized template extension in Eleventy
      "pdf"
    ]);

};