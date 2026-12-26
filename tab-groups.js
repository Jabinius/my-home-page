(() => {
  const groupsApi = globalThis.chrome?.tabGroups;
  if (!groupsApi) return;

  const row = document.getElementById('tab-groups');
  const windowId = chrome.windows.WINDOW_ID_CURRENT;
  let refreshVersion = 0;

  async function activateGroup(groupId) {
    try {
      const tabs = await chrome.tabs.query({ windowId, groupId });
      const firstTab = tabs.sort((a, b) => a.index - b.index)[0];
      if (!firstTab) return;
      await groupsApi.update(groupId, { collapsed: false });
      await chrome.tabs.update(firstTab.id, { active: true });
    } catch (error) {
      console.warn('切换标签页分组失败', error);
      await refresh();
    }
  }

  async function refresh() {
    const version = ++refreshVersion;
    try {
      const [groups, tabs] = await Promise.all([
        groupsApi.query({ windowId }),
        chrome.tabs.query({ windowId }),
      ]);
      if (version !== refreshVersion) return;

      const positions = new Map();
      for (const tab of tabs) {
        positions.set(tab.groupId, Math.min(positions.get(tab.groupId) ?? Infinity, tab.index));
      }
      groups.sort((a, b) => (positions.get(a.id) ?? Infinity) - (positions.get(b.id) ?? Infinity));

      const focusedId = row.contains(document.activeElement) && document.activeElement.dataset.groupId;
      const scrollLeft = row.scrollLeft;
      const buttons = groups.map(group => {
        const button = document.createElement('button');
        button.className = 'tab-group';
        button.type = 'button';
        button.dataset.groupId = group.id;
        button.dataset.color = group.color;
        button.title = group.title?.trim() || '未命名分组';
        const label = document.createElement('span');
        label.textContent = button.title;
        button.append(label);
        button.addEventListener('click', () => activateGroup(group.id));
        return button;
      });
      row.replaceChildren(...buttons);
      row.hidden = buttons.length === 0;
      row.scrollLeft = scrollLeft;
      buttons.find(button => button.dataset.groupId === focusedId)?.focus({ preventScroll: true });
    } catch (error) {
      if (version === refreshVersion) console.warn('读取标签页分组失败', error);
    }
  }

  for (const event of [groupsApi.onCreated, groupsApi.onUpdated, groupsApi.onMoved, groupsApi.onRemoved]) {
    event.addListener(refresh);
  }
  refresh();
})();
