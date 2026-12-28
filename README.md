# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## The menu

The menu is `content/carte.json`. The restaurateur edits it in Locabey Editor, https://editor.locabey.com (repo `HadyCloud/locabey-editor`, which owns the format): each publication there is a commit here.

- The editor only writes this file and `public/carte-photos/`: the photos sent, and `version.json`, which tells it that a publication is online.
- The file can also be edited by hand: the editor starts again from what is on GitHub. Prices are in cents.
- `src/lib/carte-schema.ts` checks the file during the build: when it is not valid the build stops, and the site online does not change.
- A text without an up-to-date translation shows in French. Hidden dishes and empty categories are not shown.
- The three dishes of the home page take their name and price from the menu. A new photo sent from Locabey Editor replaces the one of the home page.
- The extras common to a category are its `note`. The editor shows them on the printed menu, but only an edit of the file changes them.
- The allergens a dish lists show as icons under it, and with their names at the end of the menu. Icons and names are in `src/lib/allergens.ts`, the same file as in the editor.
- `content/carte-pdf.css` is the look of the menu the restaurateur prints from the editor. The site does not use it.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
