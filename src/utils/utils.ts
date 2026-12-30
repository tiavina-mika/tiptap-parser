import { type Element } from 'html-react-parser';
import { Children, isValidElement, ReactNode } from 'react';

/**
 * transform the children array to a string
 * @param children
 * @returns
 */
export const childrenToString = (children: ReactNode): string => {
  if (!children) return ''; // Return empty string if no children
  // Using React.Children to map over the children
  const array = Children.map(children, (child): string => {
    if (!child) return ''; // Return empty string if the child is null or undefined
    // Convert the child to string by checking the type
    if (isValidElement<{ children?: ReactNode }>(child)) {
      // For React elements, convert them back to their string representation
      return child.props.children ? childrenToString(child.props.children) : '';
    }
    // Children.map flattens arrays, so only strings and numbers are left here
    return typeof child === 'string' || typeof child === 'number' ? String(child) : '';
  }) || [];

  return array.join(''); // Join all parts into a single string
};

/**
 * get the text of the parsed html nodes, without the tags
 * @param nodes
 * @returns
 */
export const getTextContent = (nodes: Element['children']): string => {
  return nodes.map((node) => {
    if ('children' in node) return getTextContent(node.children);

    return node.type === 'text' ? node.data : '';
  }).join('');
};
