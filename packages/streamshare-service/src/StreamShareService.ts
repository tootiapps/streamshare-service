import { APIEndpoint } from "./APIEndpoint";

/**
 * Class representing a stream sharing service.
 * These are the main data that StreamShare needs to obtain when querying your service's main URL.
 */
export class StreamShareService {
    /**
     * List of supported API endpoints.
     */
    public api: APIEndpoint[] = [];

    /**
     * If authentication is required to access your service, specify the authentication method:
     * - `basic` requests a username and password from the user to access your service. These credentials are then included in the headers of calls to your service. Example: "Authorization: Basic YWxhZGRpbjpvcGVuc2VzYW1l"
     * - `apikey` requests a key from the user to access your service. This key is added as a URL parameter "apikey" in each request.
     */
    public auth?: {
        method: "basic" | "apikey";
    };

    /**
     * Service description.
     */
    public description?: string;

    /**
     * Path to your logo.
     */
    public logoPath?: string;

    /**
     * Service name.
     */
    public name: string;

    constructor(config: StreamShareService) {
        this.name = config.name;
        this.description = config.description;
        this.api = config.api;
        this.auth = config.auth;
        this.logoPath = config.logoPath;
    }
}
