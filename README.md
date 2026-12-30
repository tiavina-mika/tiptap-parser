# tiptap-parser

<p align="left">
 HTML parser for <a href="https://www.npmjs.com/package/mui-tiptap-editor">Tiptap editor</a> build on the of <a href="https://www.npmjs.com/package/html-react-parser">html-react-parser</a> with code syntax highlighting.
</p>

<!-- [START BADGES] -->
<!-- Please keep comment here to allow auto update -->
[![NPM Version](https://img.shields.io/npm/v/tiptap-parser?style=flat-square)](https://www.npmjs.com/package/tiptap-parser)
[![Language](https://img.shields.io/badge/language-TypeScript-blue.svg?style=flat-square)](https://www.typescriptlang.org)
<!-- [END BADGES] -->

## Use case
The Tiptap editor is primarily used as a text editor for blogging, particularly in back-office applications. However, if the goal is simply to display content (for example, on a Next.js website), it may be excessive to install either the <a href="https://tiptap.dev/">Tiptap</a> or <a href="https://www.npmjs.com/package/mui-tiptap-editor">the mui-tiptap-editor</a> along with the entire MUI library.

This library is specifically designed to display the contents of the mui-tiptap-editor, which saves HTML as text. If you're using a developer-oriented blogging platform like Medium, this library is ideal for you.

## Demo
Try it yourself in this **[CodeSandbox live demo](https://codesandbox.io/p/github/tiavina-mika/tiptap-parser-demo)**

<img alt="Screenshot" src="https://github.com/tiavina-mika/tiptap-parser/blob/main/screenshots/screenshot.png" />

## Installation

```shell

npm install tiptap-parser

```
or
```shell

yarn add tiptap-parser
```


## Get started

#### Simple usage

```tsx
import TiptapParser from "tiptap-parser";

const html = `<h1>Hello world</h1>`;

function App() {
  return (
    <TiptapParser content={html} />
  );
}
```

#### Content with code

```tsx
const html = `<><h1>Hello there</h1><pre><code>console.log("Log something here")</code></pre></>`;

<TiptapParser content={html} language="typescript" />
```

#### Customization

```tsx
const html = `<p><h1>Hello there</h1></p>`;

<TiptapParser
  containerClassName="bg-gray-100"
  classNames={{
    codeClassName: 'p-6',
    h1ClassName: 'text-xl',
    aClassName: 'underline',
    pClassName: 'text-gray-400'
  }}
  content={html}
/>
```

#### Content of the mui-tiptap-editor

- **Code blocks**: each block is highlighted with the language chosen in the editor, unless the `language` prop is set
- **Images**: the legend (`title` attribute) is displayed below the image, and its alignment is applied
- **Tables, task lists, quotes, highlights and Youtube videos**: they look the same as in the editor. The styles are limited to the `tiptap-parser` class of the container. Giving a class to a tag with `classNames` replaces its default style
- **Checkboxes of the task lists**: they are disabled, since their state would not be saved

#### Security

The HTML is displayed as it is, without being sanitized. If it can come from someone you do not trust, sanitize it first, for example with [DOMPurify](https://github.com/cure53/DOMPurify):

```tsx
import DOMPurify from "dompurify";

<TiptapParser content={DOMPurify.sanitize(html)} />
```

Its default options remove the `<iframe>` of the Youtube videos: allow them with `ADD_TAGS: ['iframe']`, after checking where they come from.

## Props

|props |type                          | Default value                         | Description |
|----------------|-------------------------------|-----------------------------|-----------------------------|
|content|`string`|empty| html string to be displayed
|containerClassName|`string`|empty| class name of the container, added to its own `tiptap-parser` class
|classNames|`ClassNameProps`|empty| class names of each element withing the container, added to the class already present on the element
|language|`string`|language saved in each code block, or javascript| language of all the code blocks, displayed without colors if unknown. [see the list](https://github.com/wooorm/lowlight?tab=readme-ov-file#data)

## Types

|props |type                          | Default value                         | Description |
|----------------|-------------------------------|-----------------------------|-----------------------------|
|codeClassName|`string`|empty| class name of the code blocks (not the inline code)
|h1ClassName|`string`|empty| class name of h1 element
|h2ClassName|`string`|empty| class name of h2 element
|h3ClassName|`string`|empty| class name of h3 element
|h4ClassName|`string`|empty| class name of h4 element
|h5ClassName|`string`|empty| class name of h5 element
|h6ClassName|`string`|empty| class name of h6 element
|pClassName|`string`|empty| class name of p element
|ulClassName|`string`|empty| class name of ul element
|olClassName|`string`|empty| class name of ol element
|liClassName|`string`|empty| class name of li element
|spanClassName|`string`|empty| class name of span element
|divClassName|`string`|empty| class name of div element
|aClassName|`string`|empty| class name of a element
|strongClassName|`string`|empty| class name of strong element
|emClassName|`string`|empty| class name of em element
|uClassName|`string`|empty| class name of u element
|sClassName|`string`|empty| class name of s element
|markClassName|`string`|empty| class name of mark element
|blockquoteClassName|`string`|empty| class name of blockquote element
|hrClassName|`string`|empty| class name of hr element
|tableClassName|`string`|empty| class name of table element
|trClassName|`string`|empty| class name of tr element
|thClassName|`string`|empty| class name of th element
|tdClassName|`string`|empty| class name of td element
|iframeClassName|`string`|empty| class name of iframe element
|imageClassName|`string`|empty| class name of image element
|other props|`HTMLReactParserOptions`|empty| [all html-react-parser props](https://www.npmjs.com/package/html-react-parser)


## Contributing

Get started [here](https://github.com/tiavina-mika/tiptap-parser/blob/main/CONTRIBUTING.md).
