export function toggleSolutionSelection(selectedIds: string[], id: string) {
  return selectedIds.includes(id)
    ? selectedIds.filter(selectedId => selectedId !== id)
    : [...selectedIds, id];
}

export function removeSolutionSelection(selectedIds: string[], id: string) {
  return selectedIds.filter(selectedId => selectedId !== id);
}

export function canCompareSolutions(selectedIds: string[]) {
  return selectedIds.length >= 2;
}

// The most recently selected item is the one passed into the simulation form.
export function getPrimarySolutionId(selectedIds: string[]) {
  return selectedIds.at(-1);
}
