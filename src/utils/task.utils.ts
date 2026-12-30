import { type Element } from 'html-react-parser';

/**
 * check if an input is the checkbox of a task list made with the editor
 * @example `<li data-type="taskItem"><label><input type="checkbox"></label>...</li>`
 * @param input
 * @returns
 */
export const isTaskCheckbox = (input: Element): boolean => {
  const item = input.parent?.parent as Element | null | undefined;

  return input.attribs.type === 'checkbox' && item?.attribs?.['data-type'] === 'taskItem';
};
