const {ImageKit } = require('@imagekit/nodejs');

const IKClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadFile(file) {
    const result = await IKClient.files.upload({
        file,
        fileName: "music_" + Date.now(),
        folder: "yt-backend/music"
    })

    return result;
}

module.exports = { uploadFile };