import type { List } from "./List.ts";

export interface ListDetailsProps {
    selectedList: List | null;
    setSelectedList: (list: List | null) => void;
}