# tiptap-parser

Display the HTML saved by a [Tiptap](https://tiptap.dev/) editor in React, with syntax-highlighted code blocks, and without installing Tiptap or MUI.

<!-- [START BADGES] -->
<!-- Please keep comment here to allow auto update -->
[![NPM Version](https://img.shields.io/npm/v/tiptap-parser?style=flat-square)](https://www.npmjs.com/package/tiptap-parser)
[![Language](https://img.shields.io/badge/language-TypeScript-blue.svg?style=flat-square)](https://www.typescriptlang.org)
<!-- [END BADGES] -->

![The HTML saved by the editor on the left, and the same article displayed by tiptap-parser on the right](https://raw.githubusercontent.com/tiavina-mika/tiptap-parser/main/screenshots/screenshot.png)

- **Code blocks** with syntax highlighting and a copy button
- **Same look as in [mui-tiptap-editor](https://www.npmjs.com/package/mui-tiptap-editor)** for tables, task lists, quotes, highlights, Youtube videos and image legends
- **Customizable** with a class name for each tag, for example with Tailwind CSS
- **Server components** are supported

## Installation

```shell
npm install tiptap-parser
# or
yarn add tiptap-parser
```

It requires React 16.14 or later, and a bundler that supports CSS imports from `node_modules`, such as Vite or Next.js. The styles are included: there is no CSS file to import.

## Usage

```tsx
import TiptapParser from 'tiptap-parser';

const html = '<h1>Hello world</h1><pre><code class="language-python">print("Hello")</code></pre>';

const App = () => <TiptapParser content={html} />;

export default App;
```

> **The HTML is not sanitized.** If you do not trust its source, see [Security](#security).

### Props

| Prop | Type | Description |
|---|---|---|
| `content` (required) | `string` | HTML string to display |
| `classNames` | `ClassNamesProps` | [Class names](#class-names) of the tags |
| `containerClassName` | `string` | Class name of the container, added to its own `tiptap-parser` class |
| `language` | `string` | [Language](#code-blocks) of all the code blocks. By default, the one saved in each block, or `javascript` |
| Other props | `HTMLReactParserOptions` | [Parser options](#parser-options) |

The `TiptapProps`, `ClassNamesProps` and `HTMLReactParserOptions` types are exported.

### Class names

```tsx
<TiptapParser
  content={html}
  containerClassName="bg-gray-100"
  classNames={{
    h1ClassName: 'text-xl',
    aClassName: 'underline',
    codeClassName: 'p-6',
  }}
/>
```

| Content | Keys |
|---|---|
| Headings | `h1ClassName`, `h2ClassName`, `h3ClassName`, `h4ClassName`, `h5ClassName`, `h6ClassName` |
| Text | `pClassName`, `aClassName`, `spanClassName`, `strongClassName`, `emClassName`, `uClassName`, `sClassName`, `markClassName` |
| Blocks | `divClassName`, `blockquoteClassName`, `hrClassName`, `codeClassName` (code blocks only, not the inline code) |
| Lists | `ulClassName`, `olClassName`, `liClassName` |
| Tables | `tableClassName`, `trClassName`, `thClassName`, `tdClassName` |
| Media | `imageClassName`, `iframeClassName` |

The class is added to the one already present on the tag. It also removes the default style of the tables, cells, quotes, highlights and videos, so that yours applies.

### Code blocks

The language comes from the `language-xxx` class that the editor saves on each `<code>`. The `language` prop replaces it for **all** the blocks:

```tsx
<TiptapParser content={html} language="typescript" />
```

The languages checked in the [lowlight list](https://github.com/wooorm/lowlight#data) are available. With any other one, the code is displayed without colors.

### Images and task lists

- The `title` of an image is displayed below it as a legend, except inside a paragraph or an existing `<figure>`
- The checkboxes of the task lists are disabled, since their state would not be saved

### Parser options

The other props are the [options of html-react-parser](https://github.com/remarkablemark/html-react-parser#options), for example `trim`.

**Passing `replace` disables the built-in behavior**: syntax highlighting, copy button, `classNames`, image legends, etc.

The `parse` function of `html-react-parser` is also exported, to convert a string without this behavior:

```tsx
import { parse } from 'tiptap-parser';

const element = parse('<p>Hello</p>');
```

## Security

Sanitize any HTML that you do not trust before displaying it, for example with [DOMPurify](https://github.com/cure53/DOMPurify):

```tsx
import DOMPurify from 'dompurify';

<TiptapParser content={DOMPurify.sanitize(html)} />
```

- On the server, DOMPurify needs [jsdom](https://github.com/jsdom/jsdom)
- By default, it removes the `<iframe>` of the Youtube videos: allow them with `ADD_TAGS: ['iframe']`, after checking where they come from

## Contributing

See the [contributing guidelines](https://github.com/tiavina-mika/tiptap-parser/blob/main/CONTRIBUTING.md).

## License

MIT
