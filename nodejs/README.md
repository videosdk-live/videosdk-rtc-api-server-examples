# Video SDK RTC Node JS API server example

## Requirements

- Node.js 12+
- NPM

## Getting started

1. Clone the repo

   ```bash
   $ git clone https://github.com/videosdk-live/videosdk-rtc-api-server-examples
   $ cd nodejs
   ```

2. Copy the `.env.example` file to `.env` file.

   ```bash
   $ cp .env.example .env
   ```

3. Update the api key and secret values in the `.env` file with the ones generated from the developer console.

   ```
   PORT=9000
   VIDEOSDK_API_KEY=''
   VIDEOSDK_SECRET_KEY=''
   VIDEOSDK_API_ENDPOINT=https://api.videosdk.live/v2
   ```

4. Install NPM packages

   ```bash
   $ npm install
   ```

5. Run the server

   ```bash
   $ npm run start
   ```

### More info

Visit, [videosdk.live](https://www.videosdk.live/) to know more about VideoSDK and generate API key & secret.
