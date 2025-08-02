import { Item } from '../domain/types'
 
// die UUIDs habe ich hier durch Beispielwerte ersetzt.
// Ich wuerde UUIDs anstelle von GUIDs fuer die id verwenden, da diese aufsteigend sortiert sind und somit in den 
// meisten DBs in konstanter Zeit hinzugefuegt (bzw. indiziert) werden koennen.
export const items: Item[] = [
    { id: 'uuid1', name: 'Apple', price: 30 },
    { id: 'uuid2', name: 'Banana', price: 50 },
    { id: 'uuid3', name: 'Peach', price: 60 },
    { id: 'uuid4', name: 'Kiwi', price: 20 },
];

export function getAllItems(): Item[] {
    return items;
}