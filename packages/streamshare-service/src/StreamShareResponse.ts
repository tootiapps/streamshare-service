import { StreamShareResult } from "./StreamShareResult";

export interface StreamShareResponse {
    items: StreamShareResult[];
    pagination?: {
        /** Current page for pagination. */
        currentPage: number;

        /** Number of items per page. Should not exceed 100 items per page for better performance. */
        itemsPerPage: number;

        /** Length of the page. */
        pageLength: number;
    };
}
