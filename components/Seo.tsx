import { SITE_URL } from "@/lib/site";
import Head from "next/head";

type Props = {
  title: string;
  description: string;
  path: string;
};

// Page title and description, plus the card shown when a link is shared.
const Seo = ({ title, description, path }: Props) => {
  const url = SITE_URL + path;
  const image = `${SITE_URL}/link-preview.jpg`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Abdul Razak" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Abdul Razak, freelance web developer"
      />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
};

export default Seo;
