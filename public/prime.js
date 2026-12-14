export const primeItems = [
  {id:'volt-prime', name:'Volt Prime', kind:'primeFrame', source:'Volt/Prime',
    parts:{blueprint:1, neuroptics:1, chassis:1, systems:1}},
  {id:'braton-prime', name:'Braton Prime', kind:'primeWeapon', source:'Braton_Prime',
    parts:{blueprint:1, barrel:1, receiver:1, stock:1}},
  {id:'fang-prime', name:'Fang Prime', kind:'primeWeapon', source:'Fang_Prime',
    parts:{blueprint:1, blade:2, handle:2}},
];

export const primeKey = 'warframe-prime-progress:v1';
export function validatePrime(progress) {
  if (!progress || typeof progress !== 'object' || Array.isArray(progress) || Object.keys(progress).length > 1000) throw Error('arsenalFileInvalid');
  for (const [id, count] of Object.entries(progress)) {
    if (!/^[a-z0-9-]{1,100}:[a-z0-9-]{1,100}$/.test(id) || !Number.isInteger(count) || count < 0 || count > 100) throw Error('arsenalFileInvalid');
  }
  return progress;
}
export function readPrime(storage) {
  try { return validatePrime(JSON.parse(storage.getItem(primeKey) ?? '{}')); }
  catch { throw Error('arsenalStorageInvalid'); }
}
export function primeChanges(incoming, current) {
  const changes = [];
  for (const item of primeItems) {
    for (const [part, required] of Object.entries(item.parts)) {
      const key = item.id + ':' + part;
      const count = incoming[key] ?? 0;
      if (count > required) throw Error('arsenalFileInvalid');
      const before = current[key] ?? 0;
      if (count > before) changes.push({item, part, key, count, before});
    }
  }
  return changes;
}
export function primeMissing(item, progress) {
  return Object.entries(item.parts).reduce((missing,[part,count]) =>
    missing + Math.max(0, count - (progress[item.id + ':' + part] ?? 0)), 0);
}
