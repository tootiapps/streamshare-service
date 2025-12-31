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
    paramsValues: { [key: string]: string };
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
        label?: string,
        /**
         * Value of the metadata.
         */
        value: string | string[],
        /**
         * Whether the metadata should be hidden.
         */
        hidden?: boolean,
        /**
         * View configuration for the metadata.
         */
        view: {
            /**
             * Type of the view.
             */
            type: "text",
            /**
             * Color of the view.
             * If an array is provided, the first element is the background color and the second element is the text color.
             * If a string is provided, it is used as the theme color.
             */
            color?: [string, string | undefined] | "danger" | "dark" | "light" | "medium" | "primary" | "secondary" | "success" | "tertiary" | "warning"
        }
    }[]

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
class StreamShareResultBase {
    /**
     * URL of the poster image.
     */
    public poster?: string;

    /**
     * Rating associated with the result.
     * 10 is the best rating, 0 is the worst.
     */
    public rating?: number;

    /**
     * Short descriptive tagline.
     */
    public tagline?: string;

    /**
     * Display title of the result.
     */
    public title?: string;

    /**
     * Release year of the result.
     */
    public year?: number;

    /**
     * Creates a new instance from an existing `StreamShareResultBase`.
     */
    constructor(result: StreamShareResultBase) {
        this.title = result.title;
        this.tagline = result.tagline;
        this.poster = result.poster;
        this.rating = result.rating;
        this.year = result.year;
    }
}

/**
 * Class representing a media-based StreamShare search result.
 */
class StreamShareResultMedia extends StreamShareResultBase {
    /**
     * File name of the media.
     */
    public filename?: string;

    /**
     * ISO timestamp of the last playback.
     */
    public lastPlayedAt?: string;

    /**
     * Available playback links.
     */
    public links: PlayLink[];

    /**
     * TMDB identifier of the media.
     */
    public tmdb?: {
        id: number;
        type: "movie" | "tvShow";
    }

    /**
     * Creates a new instance from an existing `StreamShareResultMedia`.
     */
    constructor(result: StreamShareResultMedia) {
        super(result);
        this.links = result.links;
        this.filename = result.filename;
        this.lastPlayedAt = result.lastPlayedAt;
        this.tmdb = result.tmdb;
    }
}

/**
 * Class representing a folder-based StreamShare search result.
 */
export class StreamShareResultFolder extends StreamShareResultBase {
    /**
     * Endpoint used to browse the folder content.
     */
    public endpoint: BrowseEndpoint;

    /**
     * Episode number when applicable.
     */
    public episode?: number;

    /**
     * Season number when applicable.
     */
    public season?: number;

    /**
     * Display title of the folder.
     */
    public title: string;

    /**
     * TMDB identifier when applicable.
     */
    public tmdb?: {
        id: number;
        type: "movie" | "tvShow";
    }

    /**
     * Discriminator identifying the result as a folder.
     */
    public type: "folder" = "folder";

    /**
     * Creates a new instance from an existing `StreamShareResultFolder`.
     */
    constructor(result: StreamShareResultFolder) {
        super(result);
        this.title = result.title;
        this.endpoint = result.endpoint;
        this.tmdb = result.tmdb;
        this.season = result.season;
        this.episode = result.episode;
    }
}

/**
 * Class representing a movie StreamShare search result.
 */
export class StreamShareResultMovie extends StreamShareResultMedia {
    /**
     * Discriminator identifying the result as a movie.
     */
    public type: "movie" = "movie";
}

/**
 * Class representing a TV show StreamShare search result.
 */
export class StreamShareResultTVShow extends StreamShareResultMedia {
    /**
     * Episode number of the TV show.
     */
    public episode: number;

    /**
     * Season number of the TV show.
     */
    public season: number;

    /**
     * Discriminator identifying the result as a TV show.
     */
    public type: "tvShow" = "tvShow";

    /**
     * Creates a new instance from an existing `StreamShareResultTVShow`.
     */
    constructor(result: StreamShareResultTVShow) {
        super(result);
        this.episode = result.episode;
        this.season = result.season;
    }
}

/**
 * Class representing an unclassified media StreamShare search result.
 */
export class StreamShareResultUnclassified extends StreamShareResultMedia {
    /**
     * Discriminator identifying the result as unclassified.
     */
    public type: "unclassified" = "unclassified";
}

/**
 * Union type representing all possible StreamShare search results.
 */
export type StreamShareResult =
    | StreamShareResultMovie
    | StreamShareResultTVShow
    | StreamShareResultUnclassified
    | StreamShareResultFolder;
