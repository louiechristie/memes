import Head from "next/head";
import { withErrorBoundary, useErrorBoundary } from "react-use-error-boundary";

import { Meme } from "../memes";

type Props = Pick<
  Meme,
  "title" | "caption" | "image" | "url" | "alt" | "width" | "height"
> & {
  description: string | undefined;
};

const h1 = "Shorts";
const definitionOfMeme =
  "Meme... (Internet) Media, usually humorous, which is copied and circulated online with slight adaptations, such as basic pictures, video templates, etc.";
const originStory =
  "I wanted to send a friend a funny video clip on WhatsApp with a decent preview image. This website sort of spiralled from there.";

const content = { h1, definitionOfMeme, originStory };
const suffix = " | meme | louiechristie.com";

export { content };

export default withErrorBoundary((props: Props) => {
  const [error, resetError] = useErrorBoundary(
    // You can optionally log the error to an error reporting service
    (error, errorInfo) => console.log(error, errorInfo),
  );

  if (error) {
    return (
      <div>
        <p>{JSON.stringify(error)}</p>
        <button onClick={resetError}>Try again</button>
      </div>
    );
  }

  if (!props) {
    return (
      <div>
        <p>Error, missing header properties</p>
      </div>
    );
  }

  const { title, description, image, url, alt, caption, width, height } = props;

  const siteUrl = "https://www.louiechristie.com/memes/";
  let pageDescription = "";

  if (description) {
    pageDescription = description;
  } else if (caption && typeof caption === "string") {
    pageDescription = caption;
  } else if (
    Array.isArray(caption) &&
    caption.every((item) => typeof item === "string")
  ) {
    pageDescription = caption.join(" ");
  }

  pageDescription = pageDescription + suffix;

  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta name="description" content={pageDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content={`${width}`} />
        <meta property="og:image:height" content={`${height}`} />
        <meta property="og:url" content={`${siteUrl}${url}/`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:image:alt" content={alt} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="monetization" content="$ilp.gatehub.net/484331722" />
      </Head>

      <louie-site-header />
    </div>
  );
});
