export const incarnonItems = [
  {id:'incarnon-braton',name:'Braton Incarnon Genesis',variants:['Braton','Mk1-Braton','Braton Prime','Braton Vandal']},
  {id:'incarnon-paris',name:'Paris Incarnon Genesis',variants:['Paris','Mk1-Paris','Paris Prime']},
  {id:'incarnon-skana',name:'Skana Incarnon Genesis',variants:['Skana','Skana Prime','Prisma Skana']},
];
export const incarnonPrefix = 'warframe-incarnon-wanted:v1:';
export function validateIncarnon(ids) {
  if (!Array.isArray(ids) || ids.length > 1000 || new Set(ids).size !== ids.length ||
      ids.some(id => typeof id !== 'string' || !/^incarnon-[a-z0-9-]{1,90}$/.test(id))) throw Error('arsenalFileInvalid');
}
export function readIncarnon(storage) {
  return incarnonItems.filter(({id}) => storage.getItem(incarnonPrefix + id) === '1').map(({id}) => id);
}
