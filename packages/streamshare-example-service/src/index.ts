import express from 'express'
import { StreamShareResponse, StreamShareService } from '@streamshare/service';
import cors from 'cors';
import url from 'url';
import os from 'os';

const app = express()
const port = 3000;

function getLocalIp() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]!) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

const host = process.env.HOST || 'localhost';
const baseURL = host === '0.0.0.0' ? getLocalIp() : host;
const serviceUrl = `http://${baseURL}:${port}`

app.use(cors());
app.use('/assets', express.static('assets'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


const folderImage = url.resolve(serviceUrl, 'assets/folder.png')


/**
 * Create an instance of StreamShareService with the specified configuration.
 */
const service = new StreamShareService({
    name: "My Great Service",
    description: "The best streaming service.",
    logoPath: url.resolve(serviceUrl, 'assets/Service-Symbol.png'),
    auth: {
        method: "basic"
    },
    api: [
        {
            id: "search",
            label: "Search",
            method: "GET",
            pathname: "/search",
            params: [
                {
                    id: "q",
                    label: "Keyword",
                    description: "Allows passing a keyword",
                    type: "text",
                },
                {
                    id: "genre",
                    label: "Genre",
                    description: "Allows passing a genre filter",
                    type: "select",
                    options: [
                        {
                            label: "Horror",
                            value: "1",
                        },
                        {
                            label: "Action",
                            value: "2",
                        },
                    ],
                },
            ],
        },
        {
            id: "top-250",
            label: "TOP 250",
            method: "GET",
            params: [],
            pathname: "/top-250"
        },
        {
            id: "details",
            label: "Details",
            method: "GET",
            hidden: true,
            params: [
                {
                    id: "id",
                    label: "ID",
                    description: "Allows passing an ID",
                    type: "text",
                    hidden: true
                },
            ],
            pathname: "/details"
        }
    ],
});

// Authorization Middleware
app.use((req, res, next) => {
    const authorizationHeader = req.headers.authorization;
    console.log("authorizationHeader", authorizationHeader);
    next();
});

app.get('/', (req, res) => {
    res.json(service)
})

app.get('/assets', (req, res) => {
    res.send('Liste des fichiers du dossier "assets"');
});

app.get('/details', (req, res) => {
    const id = req.query.id;
    const result: StreamShareResponse = {
        items: [
            {
                title: "Sub Folder",
                tagline: "Sub Folder description",
                poster: folderImage,
                rating: 5,
                endpoint: {
                    id: "details",
                    paramsValues: {
                        id: "123"
                    },
                },
                type: "folder"
            },
            {
                filename: "Avatar",
                tmdb: {
                    id: 19995,
                    type: "movie",
                },
                type: "movie",
                links: [
                    {
                        title: "Stream 1",
                        href: `http://mystreamservice.com/0`,
                        codec: "h264",
                        quality: "sd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        expiresAt: "2025-12-31T23:59:59Z",
                        size: 1000000,
                        metadata: [
                            {
                                label: "Host",
                                value: "mystreamservice.com",
                                view: {
                                    type: "text",
                                    color: "danger"
                                }
                            }
                        ]
                    },
                    {
                        title: "Stream 2",
                        href: `http://mystreamservice.com/1`,
                        codec: "h265",
                        quality: "hd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        expiresAt: "2025-12-31T23:59:59Z",
                        size: 1000000,
                        metadata: [
                            {
                                label: "Host",
                                value: "mystreamservice.com",
                                view: {
                                    type: "text",
                                    color: ["#000111", "#ffea00"]
                                }
                            }
                        ]
                    }
                ],
            },
        ]
    }
    res.json(result)
})

app.get('/search', (req, res) => {
    const results: StreamShareResponse = {
        items: [
            {
                title: "Folder #1",
                tagline: "Folder #1 description",
                poster: folderImage,
                rating: 5,
                endpoint: {
                    id: "details",
                    paramsValues: {
                        id: "123"
                    },
                },
                type: "folder"
            },
            {
                type: "folder",
                title: "Stranger Things Season 1",
                rating: 5,
                tmdb: {
                    id: 66732,
                    type: "tvShow",
                },
                endpoint: {
                    id: "details",
                    paramsValues: {
                        id: "66732"
                    },
                },
            },
            {
                type: "tvShow",
                title: "Stranger Things Season 1 Episode 1",
                rating: 5,
                tmdb: {
                    id: 66732,
                    type: "tvShow",
                },
                episode: 1,
                season: 1,
                links: [
                    {
                        title: "Stream 1",
                        href: `http://mystreamservice.com/0`,
                        codec: "h264",
                        quality: "sd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        expiresAt: "2025-12-31T23:59:59Z",
                        size: 1000000,
                        metadata: [
                            {
                                label: "Host",
                                value: "mystreamservice.com",
                                view: {
                                    type: "text",
                                    color: ["#770000", "#ffffff"]
                                }
                            }
                        ]
                    },
                    {
                        title: "Stream 2",
                        href: `http://mystreamservice.com/1`,
                        codec: "h265",
                        quality: "hd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        expiresAt: "2025-12-31T23:59:59Z",
                    },
                ],
            },
            {
                type: "folder",
                title: "Stranger Things Season 1",
                rating: 5,
                tmdb: {
                    id: 66732,
                    type: "tvShow",
                },
                season: 1,
                endpoint: {
                    id: "details",
                    paramsValues: {
                        id: "123"
                    },
                },
            },
            {
                type: "folder",
                title: "Stranger Things Season 2",
                rating: 5,
                tmdb: {
                    id: 66732,
                    type: "tvShow",
                },
                season: 2,
                endpoint: {
                    id: "details",
                    paramsValues: {
                        id: "123"
                    },
                },
            },
            {
                filename: "Avatar",
                tmdb: {
                    id: 19995,
                    type: "movie",
                },
                type: "movie",
                links: [
                    {
                        title: "Stream 1",
                        href: `http://mystreamservice.com/0`,
                        codec: "h264",
                        quality: "sd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        size: 1000000,
                        metadata: [
                            {
                                label: "Host",
                                value: "mystreamservice.com",
                                view: {
                                    type: "text",
                                    color: ["#770000", "#ffffff"]
                                }
                            }
                        ],
                        expiresAt: "2025-12-31T23:59:59Z",
                    },
                    {
                        title: "Stream 2",
                        href: `http://mystreamservice.com/1`,
                        codec: "h265",
                        quality: "hd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        expiresAt: "2025-12-31T23:59:59Z",
                    },
                ],
            },
            {
                filename: "Pirates of the Caribbean: At World's End",
                tmdb: {
                    id: 285,
                    type: "movie",
                },
                type: "movie",
                links: [
                    {
                        title: "Stream 1",
                        href: `http://mystreamservice.com/0`,
                        codec: "h264",
                        quality: "sd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        expiresAt: "2025-12-31T23:59:59Z",
                    },
                    {
                        title: "Stream 2",
                        href: `http://mystreamservice.com/1`,
                        codec: "h265",
                        quality: "hd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        expiresAt: "2025-12-31T23:59:59Z",
                        size: 1000000,
                        metadata: [
                            {
                                label: "Host",
                                value: "mystreamservice.com",
                                view: {
                                    type: "text",
                                    color: ["#770000", "#ffffff"]
                                }
                            }
                        ],
                    },
                ],
            },
            {
                filename: "Spectre",
                tmdb: {
                    id: 206647,
                    type: "movie",
                },
                type: "movie",
                links: [
                    {
                        title: "Stream 1",
                        href: `http://mystreamservice.com/0`,
                        codec: "h264",
                        quality: "sd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        expiresAt: "2025-12-31T23:59:59Z",
                        size: 1000000,
                        metadata: [
                            {
                                label: "Host",
                                value: "mystreamservice.com",
                                view: {
                                    type: "text",
                                    color: ["#770000", "#ffffff"]
                                }
                            }
                        ],
                    },
                    {
                        title: "Stream 2",
                        href: `http://mystreamservice.com/1`,
                        codec: "h265",
                        quality: "hd",
                        languages: ["en", "fr"],
                        subtitles: ["en", "fr"],
                        expiresAt: "2025-12-31T23:59:59Z",
                    },
                ],
            }],
        pagination: {
            currentPage: 2,
            pageLength: 100,
            itemsPerPage: 50
        }
    }
    res.json(results)
})


app.get('/top-250', (req, res) => {
    const results: StreamShareResponse = {
        items: [{
            filename: "Avatar",
            tmdb: {
                id: 19995,
                type: "movie",
            },
            type: "movie",
            links: [
                {
                    title: "Stream 1",
                    href: `http://mystreamservice.com/0`,
                    codec: "h264",
                    quality: "sd",
                    languages: ["en", "fr"],
                    subtitles: ["en", "fr"],
                    expiresAt: "2025-12-31T23:59:59Z",
                },
                {
                    title: "Stream 2",
                    href: `http://mystreamservice.com/1`,
                    codec: "h265",
                    quality: "hd",
                    languages: ["en", "fr"],
                    subtitles: ["en", "fr"],
                    expiresAt: "2025-12-31T23:59:59Z",
                },
            ],
        },
        {
            filename: "Pirates of the Caribbean: At World's End",
            tmdb: {
                id: 285,
                type: "movie",
            },
            type: "movie",
            links: [
                {
                    title: "Stream 1",
                    href: `http://mystreamservice.com/0`,
                    codec: "h264",
                    quality: "sd",
                    languages: ["en", "fr"],
                    subtitles: ["en", "fr"],
                    expiresAt: "2025-12-31T23:59:59Z",
                },
                {
                    title: "Stream 2",
                    href: `http://mystreamservice.com/1`,
                    codec: "h265",
                    quality: "hd",
                    languages: ["en", "fr"],
                    subtitles: ["en", "fr"],
                    expiresAt: "2025-12-31T23:59:59Z",
                },
            ],
        },
        {
            filename: "Spectre",
            tmdb: {
                id: 206647,
                type: "movie",
            },
            type: "movie",
            links: [
                {
                    title: "Stream 1",
                    href: `http://mystreamservice.com/0`,
                    codec: "h264",
                    quality: "sd",
                    languages: ["en", "fr"],
                    subtitles: ["en", "fr"],
                    expiresAt: "2025-12-31T23:59:59Z",
                },
                {
                    title: "Stream 2",
                    href: `http://mystreamservice.com/1`,
                    codec: "h265",
                    quality: "hd",
                    languages: ["en", "fr"],
                    subtitles: ["en", "fr"],
                    expiresAt: "2025-12-31T23:59:59Z",
                },
            ],
        }],
        pagination: {
            currentPage: 2,
            pageLength: 100,
            itemsPerPage: 50
        }
    }
    res.json(results)
})

app.listen(port, baseURL, () => {
    console.log(`Example app listening on port ${baseURL}:${port}`)
})