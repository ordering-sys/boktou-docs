import { localeString, localeText } from "./locale";
import { paragraphBlock, stepsBlock, listBlock, noteBlock, imageBlock, codeBlock, cardsBlock, permissionsBlock } from "./blocks";
import { docGroup, docPage, permission } from "./documents";

export const schemaTypes = [
  localeString, localeText,
  paragraphBlock, stepsBlock, listBlock, noteBlock, imageBlock, codeBlock, cardsBlock, permissionsBlock,
  docGroup, docPage, permission,
];
