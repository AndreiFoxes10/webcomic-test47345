// usage: run the command `node comic_feed.js`. make sure you have <https://nodejs.org/> installed.
// STUFF WHICH YOU SHOULD SET TO YOUR OWN COMIC'S INFO
const url = 'https://rarebit.neocities.org/rarebit/'; // base URL (make sure to include the slash at the end)
const title = 'My webcomic feed'; // title of the RSS feed
const description = 'Hello, enjoy to read my Webcomic Page!'; // description of the RSS feed
const outputFile = 'feed/comic.rss'; // name of file to output to
// END OF STUFFf

const url2 = process.cwd();
const path = require('node:path');
const fs = require('node:fs');

const location = {search:''}; // dummy object so rarebit doesn't throw errors

const entityEscape = str => str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll("'",'&apos;').replaceAll('<','&lt;').replaceAll('>','&gt;')

const filePath = path.join(url2, 'js', 'comic_settings.js');

fs.readFile(filePath, 'utf8', (err, contents) => { // here we have incredibly kludgy code
	if (err) {
		console.error(err);
		return;
	}
	
	let concat = contents;
	concat+=`
	function writeDate(year, month, ...dayEtc) {return new Date(year, month-1, ...dayEtc).toUTCString()} // overwrite writeDate to RSS feed format
	const realMaxPg = Math.max(maxpg,pgData.reduce((accum,current)=>Math.max(current.pgNum,accum),0)); // because SOMEONE didn't update their maxpg correctly
	let rss='<?xml version="1.0" encoding="utf-8"?><rss version="2.0"><channel>';
	rss += '<title>'+entityEscape(title)+'</title>';
	rss += '<description>'+entityEscape(description)+'</description>';
	rss += '<link>'+entityEscape(url)+'</link>';
	for (let i=realMaxPg;i>0;--i) {
		const page = pgData.find(x=>x.pgNum==i)||{};
		rss += '<item>';
		rss += '<title>'+entityEscape(page.title||'Page '+i)+'</title>';
		rss += '<guid isPermaLink="true">'+entityEscape(url+'?pg='+i)+'</guid>';
		if (page.date) rss += '<pubDate>'+entityEscape(page.date)+'</pubDate>'
		rss += '<description>'+entityEscape('<div>');
		if (page.imageFiles>1) {
			for (let j=1;j<=page.imageFiles;++j) {
				rss += entityEscape('<img src="'+entityEscape(url+folder+'/'+image+i+imgPart+j+'.'+ext)+(j==1&&page.altText?'" title="'+entityEscape(page.altText)+'"/>':'"/>'));
				if (j<page.imageFiles) rss += entityEscape('<br>');
			}
		} else rss += entityEscape('<img src="'+entityEscape(url+folder+'/'+image+i+'.'+ext)+(page.altText?'" title="'+entityEscape(page.altText)+'"/>':'"/>'));
		rss += entityEscape('</div>');
		rss += entityEscape(page.authorNotes||'')
		rss += '</description>';
		rss += '</item>';
	}
	rss+='</channel></rss>';
	fs.writeFileSync(outputFile,rss);
	`;
	eval(concat); // yes yes `eval` is a security risk. only run this on your own rarebit code ok
});
// SPDX-License-Identifier: Unlicense
// Powered by "Super Rarebit Webcomic Feed [Rarebit RSS/Atom Node.js Generator]"(https://codeberg.org/AF10_ClickDash_Library/super-rarebit-webcomic-feed)
// Based on "RSS in Rarebit"(https://viatrix.computer/rarebit-rss/), thanks to "Viatrix"(https://viatrix.computer/).
