// The Pages client has always stored progress under this origin-local prefix.
const prefix = "dirt-to-keys:";

function savedKeys() {
  const keys: string[] = [];
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);
    if (key?.startsWith(prefix)) keys.push(key);
  }
  return keys;
}

export const api = {
  async getState(_args: object) {
    const items: Record<string, string> = {};
    for (const key of savedKeys()) items[key.slice(prefix.length)] = localStorage.getItem(key) ?? "";
    return { items };
  },
  async setItem({key, value}: {key: string; value: string}) {
    localStorage.setItem(prefix + key, value);
    return {ok: true};
  },
  async deleteItem({key}: {key: string}) {
    localStorage.removeItem(prefix + key);
    return {ok: true};
  },
  async resetAll(_args: object) {
    savedKeys().forEach(key => localStorage.removeItem(key));
    return {ok: true};
  },
};
