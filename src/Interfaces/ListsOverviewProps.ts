import type {List} from "./List.ts";

export interface ListsOverviewProps {
    setSelectedList: (list: List | null) => void;
}