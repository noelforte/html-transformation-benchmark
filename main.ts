import posthtml from 'posthtml';
import { DOMParser } from 'deno-dom';

async function getPage(pagePath: string) {
	return await Deno.readTextFile(pagePath);
}

const basicPage = await getPage('./documents/basic.html');
const lumeHomepage = await getPage('./documents/lume.html');

//#region posthtml
async function posthtmlBasicTransform() {
	const processor = posthtml([
		(tree) => {
			tree.match({ tag: 'section' }, (node) => {
				node.attrs ??= {
					class: 'new-class',
				};

				return node;
			});
		},
	]);

	await processor.process(basicPage);
}
async function posthtmlLumeHomepage() {
	const processor = posthtml([
		(tree) => {
			tree.match({ tag: 'title' }, (node) => {
				node.content = ['New Page Title'];
				return node;
			});
		},
	]);

	await processor.process(lumeHomepage);
}
//#endregion

//#region deno-dom
function denoDomBasicTransform() {
	const document = new DOMParser().parseFromString(basicPage, 'text/html');

	for (const element of document.querySelectorAll('section')) {
		element.setAttribute('class', 'new-class');
	}
}
function denoDomLumeHomepage() {
	const document = new DOMParser().parseFromString(lumeHomepage, 'text/html');

	const title = document.querySelector('title');

	if (title) {
		title.textContent = 'New Page Title';
	}
}
//#endregion

Deno.bench('posthtml basic transform', posthtmlBasicTransform);
Deno.bench('deno-dom basic transform', denoDomBasicTransform);
Deno.bench('posthtml title update on Lume Homepage', posthtmlLumeHomepage);
Deno.bench('deno-dom title update on Lume Homepage', denoDomLumeHomepage);
