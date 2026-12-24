// usage: run the command `node comic_feed.js`. make sure you have <https://nodejs.org/> installed.
// STUFF WHICH YOU SHOULD SET TO YOUR OWN COMIC'S INFO
const url = 'https://andreifoxes10.github.io/webcomic-test89472/'; // base URL (make sure to include the slash at the end)
const title = 'Rarebit Feed Atom Test'; // title of the RSS feed
const description = 'Enjoy to read the Webcomic Page!'; // description of the RSS feed
const outputFile = 'feed/comic.atom'; // name of file to output to
// END OF STUFF

const url2 = process.cwd();
const path = require('node:path');
const fs = require('node:fs');

const location = {search:''}; // dummy object so rarebit doesn't throw errors

const entityEscape = str => str.replaceAll('<br>','\n')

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
	let rss='<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom">';
	rss += '<title>'+entityEscape(title)+'</title>';
	rss += '<subtitle>'+entityEscape(description)+'</subtitle>';
	rss += '<link href="'+entityEscape(url)+'"/>';
	for (let i=realMaxPg;i>0;--i) {
		const page = pgData.find(x=>x.pgNum==i)||{};
		rss += '<entry>';
		rss += '<title>'+entityEscape(page.title||'Page '+i)+'</title>';
		rss += '<link href="'+entityEscape(url+'?pg='+i)+'" />';
		if (page.date) rss += '<published>'+entityEscape(page.date)+'</published>'
		rss += '<content type="xhtml">'+entityEscape('<div>');
		if (page.imageFiles>1) {
			for (let j=1;j<=page.imageFiles;++j) {
				rss += entityEscape('<img src="'+entityEscape(url+folder+'/'+image+i+imgPart+j+'.'+ext)+(j==1&&page.altText?'" title="'+entityEscape(page.altText)+'"/>':'"/>'));
				if (j<page.imageFiles) rss += entityEscape('<br>');
			}
		} else rss += entityEscape('<img src="'+entityEscape(url+folder+'/'+image+i+'.'+ext)+(page.altText?'" title="'+entityEscape(page.altText)+'"/>':'"/>'));
		rss += entityEscape('</div>');
		rss += entityEscape(page.authorNotes||'')
		rss += '</content>';
		rss += '</entry>';
	}
	rss+='</feed>';
	fs.writeFileSync(outputFile,rss);
	`;
	eval(concat); // yes yes `eval` is a security risk. only run this on your own rarebit code ok
});
// SPDX-License-Identifier: Unlicense
// Powered by "Super Rarebit Webcomic Feed [Rarebit RSS/Atom Node.js Generator]"(https://codeberg.org/AF10_ClickDash_Library/super-rarebit-webcomic-feed)
// Based on "RSS in Rarebit"(https://viatrix.computer/rarebit-rss/), thanks to "Viatrix"(https://viatrix.computer/).