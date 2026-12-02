import type { TreeItem } from "@/types/academic";

interface TreeSource {
  id: string;
  parentId: string | null;
}

/** Flat rows with parentId → nested roots, keeping the given sibling order. Orphans become roots. */
export const buildTree = <T extends TreeSource>(rows: T[]): TreeItem<T>[] => {
  const byParent = new Map<string | null, T[]>();
  const ids = new Set(rows.map((row) => row.id));
  for (const row of rows) {
    const key = row.parentId && ids.has(row.parentId) ? row.parentId : null;
    byParent.set(key, [...(byParent.get(key) ?? []), row]);
  }
  const attach = (parentId: string | null, depth: number): TreeItem<T>[] =>
    (byParent.get(parentId) ?? []).map((row) => ({
      ...row,
      depth,
      children: attach(row.id, depth + 1),
    }));
  return attach(null, 0);
};

/** Depth-first order, for selects and lists that show the hierarchy by indentation. */
export const flattenTree = <T extends TreeSource>(roots: TreeItem<T>[]): TreeItem<T>[] =>
  roots.flatMap((root) => [root, ...flattenTree(root.children)]);
