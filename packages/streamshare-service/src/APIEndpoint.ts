import { Param } from "./Param";

/**
 * Interface describing an API endpoint.
 */
export interface APIEndpoint {
    /**
     * Whether the endpoint should be hidden from the user interface.
     * @default false
     */
    hidden?: boolean;

    /**
     * Unique identifier for the API endpoint.
     */
    id: string;

    /**
     * Label of the API endpoint.
     */
    label: string;

    /**
     * HTTP method used: "POST" or "GET".
     */
    method: "POST" | "GET";

    /**
     * List of parameters.
     */
    params: Param[];

    /**
     * Represents the path to your access point.
     * For example, if your service has a base URL of http://myservice.com and you want to create an API endpoint for searching at http://myservice.com/search, the path should be "/search."
     */
    pathname: string;
}
