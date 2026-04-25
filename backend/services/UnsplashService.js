const { createApi } = require('unsplash-js');
const nodeFetch = require('node-fetch');

const unsplash = createApi({
    accessKey: process.env.UNSPLASH_ACCESS_KEY,
    fetch: nodeFetch,
});

const searchPhotos = async (query, count = 9) => {
    const result = await unsplash.search.getPhotos({
        query,
        perPage: count,
        orientation: 'landscape',
    });

    if (result.errors) throw new Error(result.errors[0]);

    return result.response.results.map(photo => ({
        id: photo.id,
        url: photo.urls.regular,
        thumb: photo.urls.thumb,
        full: photo.urls.full,
        alt: photo.alt_description,
        author: photo.user.name,
        authorLink: photo.user.links.html,
        downloadLink: photo.links.download_location,
    }));
};

const getRandomPhoto = async (query = 'abstract') => {
    const result = await unsplash.photos.getRandom({
        query,
        orientation: 'landscape',
    });

    if (result.errors) throw new Error(result.errors[0]);

    const photo = result.response;
    return {
        id: photo.id,
        url: photo.urls.regular,
        thumb: photo.urls.thumb,
        full: photo.urls.full,
        alt: photo.alt_description,
        author: photo.user.name,
        authorLink: photo.user.links.html,
        downloadLink: photo.links.download_location,
    };
};

const triggerDownload = async (downloadLocation) => {
    await unsplash.photos.trackDownload({ downloadLocation });
};

module.exports = { searchPhotos, getRandomPhoto, triggerDownload };