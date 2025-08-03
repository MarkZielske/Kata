import { createItem, Item, ItemId } from '../domain/types'
 
// die UUIDs habe ich hier durch Beispielwerte ersetzt.
// Ich wuerde UUIDs anstelle von GUIDs fuer die id verwenden, da diese aufsteigend sortiert sind und somit in den 
// meisten DBs in konstanter Zeit hinzugefuegt (bzw. indiziert) werden koennen.
export const items: Item[] = [
    createItem('uuid1', 'Apple', 30),
    createItem('uuid2', 'Banana', 50),
    createItem('uuid3', 'Peach', 60),
    createItem('uuid4', 'Kiwi', 20),
];

const itemMap: Map<ItemId, Item> = new Map(
  getAllItems().map(item => [item.id, item])
);

export function getAllItems(): Item[] {
    return items;
}

export function getItems(ids: ItemId[]): Item[] {
    return ids
        .map(id => itemMap.get(id))
        .filter(item => item !== undefined);
}