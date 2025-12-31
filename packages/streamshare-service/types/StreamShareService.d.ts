import { APIEndpoint } from "./APIEndpoint";
/**
 * Class representing a stream sharing service.
 * These are the main data that StreamShare needs to obtain when querying your service's main URL.
 */
export declare class StreamShareService {
    /** List of supported API endpoints. */
    api: APIEndpoint[];
    /**
     * If authentication is required to access your service, specify the authentication method:
     * - `basic` requests a username and password from the user to access your service. These credentials are then included in the headers of calls to your service. Example: "Authorization: Basic YWxhZGRpbjpvcGVuc2VzYW1l"
     * - `apikey` requests a key from the user to access your service. This key is added as a URL parameter "apikey" in each request.
     */
    auth?: {
        method: "basic" | "apikey";
    };
    /** Service description. */
    description?: string;
    /** Path to your logo. */
    logoPath?: string;
    /** Service name. */
    name: string;
    constructor(config: StreamShareService);
}
