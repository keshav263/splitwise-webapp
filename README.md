# splitwise-webapp

The web front end for a shared-expense app, built with Next.js and Material UI. It talks to splitwise-server, which holds the data. Users can join a group through an invite link, read the privacy policy and terms, and manage their account through emailed links.

## Status

A personal project built to learn full-stack development. It is not deployed as a public service.

## Pages

- **Home (/):** landing page
- **Groups:** /[groupId]/login/add-member and /[groupId]/signup/add-member let a person join a group from an invite link
- **Accounts:** /accounts/change-password/[userId]/[token] and /accounts/delete-account/[userId]/[token] are opened from the links in the emails the server sends. /accounts/delete-account is the page for requesting deletion
- **Other:** /contact-us, /privacy-policy, /terms and /download-now

## Stack

- Next.js 13 with the App Router
- React 18
- Material UI 5, with a shared theme in app/theme
- axios for requests to the server

## Configuration

Set NEXT_PUBLIC_SERVER_URL to the base URL of splitwise-server, for example http://localhost:5001. The value is visible in the browser, so it should contain no secrets.

## Running it

You need Node.js and a running splitwise-server.

~~~
npm install
export NEXT_PUBLIC_SERVER_URL=http://localhost:5001
npm run dev
~~~

The app runs at http://localhost:3000 by default. For a production build, run npm run build and then npm start.

## Notes

- The account links in emails rely on the server's CLIENT_URI setting. It has to point to this app.
