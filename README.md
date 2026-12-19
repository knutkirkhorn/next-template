# next-template

> Template for building Next.js apps

## Usage

```sh
bunx create-next-app@latest -e https://github.com/knutkirkhorn/next-template/tree/main
```

## Run

```sh
bun run dev
```

## Build a standalone executable (experimental)

Build on the target OS and architecture with Bun 1.5 or later.

```sh
bun run build:aot
./build/server
```

The executable (`build/server.exe` on Windows) includes the Next.js server,
static assets and any `public/` files. You can deploy it without Node.js or Bun.
Set `HOSTNAME` and `PORT` at runtime to override the default `0.0.0.0:3000`.

[Bun AOT](https://bun.com/docs/compiler/libraries#frameworks) currently prevents
Next.js from installing its `Date` extension. This triggers a startup warning
and can affect how Cache Components detect reads of the current time.
If your app relies on that behavior, use `bun run build` and `bun run start`.

## Features

- [Next.js App router](https://nextjs.org/docs/app)
- [shadcn UI](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Prettier](https://prettier.io/)
- Dark and light theme
