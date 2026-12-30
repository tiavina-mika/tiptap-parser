import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import TiptapParser, { type TiptapProps } from '../src';

const render = (content: string, props?: Omit<TiptapProps, 'content'>) => {
  return renderToStaticMarkup(<TiptapParser content={content} {...props} />);
};

describe('container', () => {
  it('keeps its own class next to the one of the application', () => {
    expect(render('<p>a</p>')).toBe('<div class="tiptap-parser"><p>a</p></div>');
    expect(render('<p>a</p>', { containerClassName: 'page' }))
      .toBe('<div class="tiptap-parser page"><p>a</p></div>');
  });
});

describe('classNames', () => {
  it('adds the class to nested tags', () => {
    const html = render('<ul><li><p>a</p></li></ul>', { classNames: { pClassName: 'text' } });

    expect(html).toContain('<li><p class="text">a</p></li>');
  });

  it('is added to the class set by the editor', () => {
    const html = render('<h1 class="custom-heading">a</h1>', { classNames: { h1ClassName: 'big' } });

    expect(html).toContain('<h1 class="custom-heading big">a</h1>');
  });

  it('applies codeClassName to the code blocks but not to the inline code', () => {
    const html = render('<p><code>a</code></p><pre><code>b</code></pre>', {
      classNames: { codeClassName: 'block' },
    });

    expect(html).toContain('<p><code>a</code></p>');
    expect(html).toContain('<code class="hljs code-container block">');
  });
});

describe('code blocks', () => {
  const python = '<pre><code class="language-python">def f(): pass</code></pre>';
  const highlightedKeyword = '<span class="hljs-keyword">def</span>';

  it('uses the language saved by the editor', () => {
    expect(render(python)).toContain(highlightedKeyword);
  });

  it('uses the language prop first', () => {
    expect(render(python, { language: 'json' })).not.toContain(highlightedKeyword);
  });

  it('uses javascript by default', () => {
    expect(render('<pre><code>const a = 1</code></pre>')).toContain('<span class="hljs-keyword">const</span>');
  });

  it('shows the code without colors if the language is unknown', () => {
    expect(render('<pre><code class="language-foo">const a = 1</code></pre>')).toContain('>const a = 1</code>');
  });

  it('labels the copy button', () => {
    expect(render('<pre><code>a</code></pre>')).toContain('<button aria-label="Copy" type="button">');
  });
});

describe('images', () => {
  it('shows the title as a legend', () => {
    expect(render('<img src="/a.png" title="My legend">')).toContain(
      '<figure class="image-legend-container"><img src="/a.png" title="My legend"/>' +
      '<figcaption>My legend</figcaption></figure>'
    );
  });

  it('does not add a figure where it is not valid', () => {
    const inParagraph = render('<p><img src="/a.png" title="a"></p>');
    const inFigure = render('<figure><img src="/a.png" title="a"><figcaption>b</figcaption></figure>');

    expect(inParagraph).not.toContain('<figure');
    expect(inFigure.match(/<figcaption/g)).toHaveLength(1);
  });

  it('applies the alignment', () => {
    const html = render('<img src="/a.png" style="text-align: right;">');

    expect(html).toContain('style="display:block;margin-left:auto;margin-right:0;text-align:right"');
  });

  it('leaves an image without legend nor alignment as it is', () => {
    expect(render('<img src="/a.png" alt="a">')).toContain('<div class="tiptap-parser"><img src="/a.png" alt="a"/></div>');
  });
});

describe('tables', () => {
  it('are scrollable, and their cells are still handled', () => {
    const html = render('<table><tbody><tr><td>a</td></tr></tbody></table>', {
      classNames: { tdClassName: 'cell' },
    });

    expect(html).toContain('<div class="table-container"><table><tbody><tr><td class="cell">a</td>');
  });
});

describe('task lists', () => {
  it('disables the checkboxes and keeps their state', () => {
    const html = render(
      '<ul data-type="taskList"><li data-type="taskItem"><label><input type="checkbox" checked="checked">' +
      '<span></span></label><div><p>a</p></div></li></ul>'
    );

    expect(html).toContain('<input type="checkbox" disabled="" checked=""/>');
  });

  it('leaves the other checkboxes as they are', () => {
    expect(render('<label><input type="checkbox">a</label>')).toContain('<input type="checkbox"/>');
  });
});

describe('replace option', () => {
  it('disables the built-in behavior', () => {
    const html = render('<pre><code>a</code></pre>', { replace: () => undefined });

    expect(html).toBe('<div class="tiptap-parser"><pre><code>a</code></pre></div>');
  });
});
