/**
 *
 * documentations:
 * https://www.npmjs.com/package/html-react-parser
 * https://github.com/wooorm/lowlight?tab=readme-ov-file
 * https://github.com/GeoffSelby/tailwind-highlightjs
 * https://highlightjs.org/examples (list of all available themes)
 * https://medium.com/@hizacharylee/simplify-syntax-highlighting-with-highlight-js-b65af3bdc509 (custom css theme, not used here)
 *
 */
import parse, {
  HTMLReactParserOptions, DOMNode, Element, attributesToProps, domToReact,
} from 'html-react-parser';
import { common, createLowlight } from 'lowlight';
import { toHtml } from 'hast-util-to-html';
import './index.css';
import CodeBlockWithCopy from './components/CodeBlockWithCopy';
import { getCodeLanguage } from './utils/code.utils';
import { canHaveFigure, getImageAlignStyle } from './utils/image.utils';
import { isTaskCheckbox } from './utils/task.utils';
import { getTextContent } from './utils/utils';

const lowlight = createLowlight(common);

const DEFAULT_LANGUAGE = 'javascript';

export type ClassNamesProps = {
  codeClassName?: string;
  h1ClassName?: string;
  h2ClassName?: string;
  h3ClassName?: string;
  h4ClassName?: string;
  h5ClassName?: string;
  h6ClassName?: string;
  pClassName?: string;
  ulClassName?: string;
  olClassName?: string;
  liClassName?: string;
  spanClassName?: string;
  divClassName?: string;
  aClassName?: string;
  strongClassName?: string;
  emClassName?: string;
  uClassName?: string;
  sClassName?: string;
  markClassName?: string;
  blockquoteClassName?: string;
  hrClassName?: string;
  tableClassName?: string;
  trClassName?: string;
  thClassName?: string;
  tdClassName?: string;
  iframeClassName?: string;
  imageClassName?: string;
};

const parseHtml = (
  /**
   * The stringified html to be parsed (to HTML).
   * example: `<p><h1>Hello there</h1><code>console.log('Hello, World!')</code></p>`
   */
  text: string,
  classNames?: ClassNamesProps,
  language?: string,
  options?: HTMLReactParserOptions
) => {
  const { codeClassName } = classNames || {};
  /**
   * Parse the html string content and highlight the code snippets
   */

  const parserOptions: HTMLReactParserOptions = {
    /**
     * Replace the `<code>` with the highlighted code snippet
     * the string content of the `<code>` tag is transformed to stringified html using the lowlight library
     * the stringified html is then highlighted using the `highlight` theme
     * for that to work with tailwindcss, we are use tailwindcss plugin `tailwind-highlightjs`
     * hast trees as returned by lowlight can be serialized to HTML using `hast-util-to-html`
     * finally the highlighted code snippet is parsed to react component using the `parse` function of `html-react-parser`
     * @param domProps
     * @returns
     */
    replace: (domProps: DOMNode) => {
      const {
        name, children, attribs, parent,
      } = domProps as Element;

      if (!name) return;

      if (name === 'pre') {
        const props = attributesToProps(attribs);

        return (
          // pre with the copy button
          <CodeBlockWithCopy>
            {domToReact(children as DOMNode[], {
              replace: (codeNode: DOMNode) => {
                /**
                 * Replace the `<code>` tag with the highlighted code snippet
                 * with the `hljs` class name to apply the highlight theme (see: https://highlightjs.org/examples/)
                 */
                if ((codeNode as Element).name === 'code') {
                  const codeStr = getTextContent((codeNode as Element).children);
                  const codeLanguage = language ??
                    getCodeLanguage((codeNode as Element).attribs.class) ??
                    DEFAULT_LANGUAGE;

                  return (
                    <code className={`hljs code-container ${codeClassName || ''}`} {...props}>
                      {/* lowlight throws on unknown languages, so show the code without colors instead */}
                      {lowlight.registered(codeLanguage)
                        ? parse(toHtml(lowlight.highlight(codeLanguage, codeStr)))
                        : codeStr}
                    </code>
                  );
                }
              },
            })}
          </CodeBlockWithCopy>
        );
      }

      // codeClassName is made for code blocks (padding, etc.), so it must not change the inline code of a text
      if (name === 'code' && parent) return;

      const classNameKey = name === 'img' ? 'imageClassName' : `${name}ClassName`;
      const className = classNames?.[classNameKey as keyof ClassNamesProps];

      /*
       * Only set the class and return nothing: html-react-parser then renders the tag itself
       * and calls this function for its children, so the nested tags are handled too.
       * The editor already sets a class on some tags (e.g. the headings), so the class is added to it
       */
      if (className) {
        attribs.class = attribs.class ? `${attribs.class} ${className}` : className;
      }

      if (name === 'img') {
        const alignStyle = getImageAlignStyle(attribs);

        // the editor saves the legend of the image in its title
        if (attribs.title && canHaveFigure(domProps as Element)) {
          return (
            <figure {...attributesToProps({ class: 'image-legend-container', style: alignStyle })}>
              {domToReact([domProps])}
              <figcaption>{attribs.title}</figcaption>
            </figure>
          );
        }

        if (alignStyle) {
          attribs.style = `${alignStyle}${attribs.style}`;
        }
      }

      // the state of a task is not saved here, so the reader must not be able to change it
      if (name === 'input' && isTaskCheckbox(domProps as Element)) {
        attribs.disabled = '';
      }

      if (name === 'table') {
        return (
          // lets a table wider than the page scroll on its own
          <div className="table-container">
            <table {...attributesToProps(attribs)}>
              {domToReact(children as DOMNode[], parserOptions)}
            </table>
          </div>
        );
      }
    },
    ...options,
  };

  /*
   * If the `<code>` tag is not found in the html string content
   * it means that there are no code snippets to be highlighted.
   */
  return parse(text, parserOptions);
};

/*
 * ------------------------------ //
 * ---------- main props -------- //
 * ------------------------------ //
 */
export type TiptapProps = {
  /**
   * the stringified html content to be parsed
   */
  content: string;
  /**
   * object that contains the class names for the html tags
   * they are added to the class already present on the tag
   */
  classNames?: ClassNamesProps;
  /**
   * the programming language of all the code snippets to be highlighted
   * default: the language saved by the editor in each code block (`language-xxx` class), or `javascript`
   * the code is displayed without colors if the language is unknown
   * see all available languages here: https://highlightjs.org/examples
   */
  language?: string;
  /**
   * the class name of the container div, added to its own `tiptap-parser` class
   */
  containerClassName?: string;
  /**
   * HTMLReactParserOptions: the options of the `html-react-parser` library
   */
} & HTMLReactParserOptions;
const TiptapParser = ({
  classNames, containerClassName, language, content, ...rest
}: TiptapProps) => {
  return (
    <div className={containerClassName ? `tiptap-parser ${containerClassName}` : 'tiptap-parser'}>
      {parseHtml(content, classNames, language, rest)}
    </div>
  );
};

export default TiptapParser;
