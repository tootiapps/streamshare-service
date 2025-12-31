/**
 * Base interface defining a navigable link.
 */
interface BaseLink {
    /**
     * Target URL of the link.
     */
    href: string;
}
/**
 * Interface describing an endpoint used to browse content.
 */
export interface BrowseEndpoint {
    /**
     * Identifier of the endpoint.
     */
    id: string;
    /**
     * Dynamic parameters associated with the endpoint.
     */
    paramsValues: {
        [key: string]: string;
    };
}
/**
 * Interface defining a playable media link.
 */
export interface PlayLink extends BaseLink {
    /**
     * Codec used for media encoding.
     * ie: "h264", "h265", "av1"
     */
    codec?: string;
    /**
     * Expiration date of the link.
     * ISO timestamp
     */
    expiresAt?: string;
    /**
     * Language of the media.
     * ie: "en", "fr", "es"
     */
    languages?: string[];
    /**
     * Size of the media in bytes.
     */
    size?: number;
    /**
     * Metadata associated with the media link.
     */
    metadata?: {
        /**
         * Label of the metadata.
         */
        label?: string;
        /**
         * Value of the metadata.
         */
        value: string | string[];
        /**
         * Whether the metadata should be hidden.
         */
        hidden?: boolean;
        /**
         * View configuration for the metadata.
         */
        view: {
            /**
             * Type of the view.
             */
            type: "text";
            /**
             * Color of the view.
             * If an array is provided, the first element is the background color and the second element is the text color.
             * If a string is provided, it is used as the theme color.
             */
            color?: [string, string | undefined] | "danger" | "dark" | "light" | "medium" | "primary" | "secondary" | "success" | "tertiary" | "warning";
        };
    }[];
    /**
     * Playback quality.
     * ie: "sd", "hd", "uhd"
     */
    quality?: string;
    /**
     * Subtitle of the media.
     */
    subtitles?: string[];
    /**
     * Title of the media.
     * If not provided, the url is used as title.
     */
    title?: string;
}
/**
 * Base class representing a generic StreamShare search result.
 */
declare class StreamShareResultBase {
    /**
     * URL of the poster image.
     */
    poster?: string;
    /**
     * Rating associated with the result.
     * 10 is the best rating, 0 is the worst.
     */
    rating?: number;
    /**
     * Short descriptive tagline.
     */
    tagline?: string;
    /**
     * Display title of the result.
     */
    title?: string;
    /**
     * Release year of the result.
     */
    year?: number;
    /**
     * Creates a new instance from an existing `StreamShareResultBase`.
     */
    constructor(result: StreamShareResultBase);
}
/**
 * Class representing a media-based StreamShare search result.
 */
declare class StreamShareResultMedia extends StreamShareResultBase {
    /**
     * File name of the media.
     */
    filename?: string;
    /**
     * ISO timestamp of the last playback.
     */
    lastPlayedAt?: string;
    /**
     * Available playback links.
     */
    links: PlayLink[];
    /**
     * TMDB identifier of the media.
     */
    tmdb?: {
        id: number;
        type: "movie" | "tvShow";
    };
    /**
     * Creates a new instance from an existing `StreamShareResultMedia`.
     */
    constructor(result: StreamShareResultMedia);
}
/**
 * Class representing a folder-based StreamShare search result.
 */
export declare class StreamShareResultFolder extends StreamShareResultBase {
    /**
     * Endpoint used to browse the folder content.
     */
    endpoint: BrowseEndpoint;
    /**
     * Episode number when applicable.
     */
    episode?: number;
    /**
     * Season number when applicable.
     */
    season?: number;
    /**
     * Display title of the folder.
     */
    title: string;
    /**
     * TMDB identifier when applicable.
     */
    tmdb?: {
        id: number;
        type: "movie" | "tvShow";
    };
    /**
     * Discriminator identifying the result as a folder.
     */
    type: "folder";
    /**
     * Creates a new instance from an existing `StreamShareResultFolder`.
     */
    constructor(result: StreamShareResultFolder);
}
/**
 * Class representing a movie StreamShare search result.
 */
export declare class StreamShareResultMovie extends StreamShareResultMedia {
    /**
     * Discriminator identifying the result as a movie.
     */
    type: "movie";
}
/**
 * Class representing a TV show StreamShare search result.
 */
export declare class StreamShareResultTVShow extends StreamShareResultMedia {
    /**
     * Episode number of the TV show.
     */
    episode: number;
    /**
     * Season number of the TV show.
     */
    season: number;
    /**
     * Discriminator identifying the result as a TV show.
     */
    type: "tvShow";
    /**
     * Creates a new instance from an existing `StreamShareResultTVShow`.
     */
    constructor(result: StreamShareResultTVShow);
}
/**
 * Class representing an unclassified media StreamShare search result.
 */
export declare class StreamShareResultUnclassified extends StreamShareResultMedia {
    /**
     * Discriminator identifying the result as unclassified.
     */
    type: "unclassified";
}
/**
 * Union type representing all possible StreamShare search results.
 */
export type StreamShareResult = StreamShareResultMovie | StreamShareResultTVShow | StreamShareResultUnclassified | StreamShareResultFolder;
export {};
