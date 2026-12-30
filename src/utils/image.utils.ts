import { attributesToProps, type Element } from 'html-react-parser';

/** `text-align` does not move the image itself, so it is converted to margins */
const ALIGN_STYLES: Record<string, string> = {
  left: 'display:block;margin-left:0;margin-right:auto;',
  center: 'display:block;margin-left:auto;margin-right:auto;',
  right: 'display:block;margin-left:auto;margin-right:0;',
};

/**
 * get the inline style which aligns an image as its `text-align` asks for
 * @param attribs the attributes of the image
 * @returns empty if the image has no alignment
 */
export const getImageAlignStyle = (attribs: Element['attribs']): string => {
  const textAlign = attributesToProps(attribs).style?.textAlign;

  return (textAlign && ALIGN_STYLES[textAlign]) || '';
};

/**
 * check if a `<figure>` can be rendered in place of the image:
 * it is not valid inside a paragraph, and the image of an existing figure already has its own legend
 * @param image
 * @returns
 */
export const canHaveFigure = (image: Element): boolean => {
  let { parent } = image;

  while (parent) {
    const { name } = parent as Element;

    if (name === 'p' || name === 'figure') return false;
    parent = parent.parent;
  }

  return true;
};
