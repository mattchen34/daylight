export function mergeChanges(base,local,remote){const old=new Map((base?.items||[]).map(i=>[i.id,i])), own=new Map(local.items.map(i=>[i.id,i])), merged=new Map(remote.items.map(i=>[i.id,i]));for(const [id,item] of own)if(JSON.stringify(old.get(id))!==JSON.stringify(item))merged.set(id,item);for(const id of old.keys())if(!own.has(id))merged.delete(id);return {...remote,items:[...merged.values()],embed:local.embed!==base?.embed?local.embed:remote.embed,importedAt:local.importedAt!==base?.importedAt?local.importedAt:remote.importedAt};}
export function hasConflictingChanges(base,local,remote){
 const old=new Map((base?.items||[]).map(i=>[i.id,i])),mine=new Map(local.items.map(i=>[i.id,i])),theirs=new Map(remote.items.map(i=>[i.id,i]));
 const differs=(a,b)=>JSON.stringify(a)!==JSON.stringify(b);
 for(const id of new Set([...old.keys(),...mine.keys(),...theirs.keys()]))if(differs(old.get(id),mine.get(id))&&differs(old.get(id),theirs.get(id))&&differs(mine.get(id),theirs.get(id)))return true;
 return local.embed!==base?.embed&&remote.embed!==base?.embed&&local.embed!==remote.embed;
}
