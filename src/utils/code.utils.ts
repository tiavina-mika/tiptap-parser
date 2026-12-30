/**
 * get the language of a code block from the class saved by the editor
 * @example `language-python` => `python`
 * @param className class of the `<code>` tag
 * @returns
 */
export const getCodeLanguage = (className = ''): string | undefined => {
  return /(?:^|\s)language-(\S+)/.exec(className)?.[1];
};
