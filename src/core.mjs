export function planResources(desired, actual) {
  if (!Array.isArray(desired) || !Array.isArray(actual)) throw new TypeError('arrays required');
  const index = items => {
    const map = new Map();
    for (const item of items) {
      if (!item || typeof item.id !== 'string' || !item.id || map.has(item.id)) throw new TypeError('invalid or duplicate resource id');
      map.set(item.id,item);
    }
    return map;
  };
  const d=index(desired), a=index(actual);
  return [...d.keys()].filter(id=>!a.has(id)).map(id=>({action:'create',id}))
    .concat([...a.keys()].filter(id=>!d.has(id)).map(id=>({action:'review-removal',id})));
}
