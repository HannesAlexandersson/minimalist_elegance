/* import { gql } from '@apollo/client';
import apolloClient from '@/lib/apolloClient' */

/* const GET_SLUGS = gql`
    query {
 """  newsCollection{
    items{
      slug
    }
  }
  partnersCollection{
    items{
      slug
    }
  }
  producersCollection{
    items{
      slug
    }
  } """
}
  `; */

export default async function sitemap() {
    const currentDate = new Date();
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000' || 'https://krogare.vercel.app/';
    //const slugs = await apolloClient.query({ query: GET_SLUGS });
   
       


    /* const dynamicRoutes = [
      ...newsSlugs.map(slug => ({
        url: `${baseUrl}/nyheter/${slug}`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.6,
      })),
      ...partnerSlugs.map(slug => ({
        url: `${baseUrl}/partners/${slug}`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.6,
      })),
      ...producerSlugs.map(slug => ({
        url: `${baseUrl}/krogarbonus/${slug}`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.6,
      })),
    ] */

    const staticRoutes = [
      {
        url: `${baseUrl}`,
        lastModified: currentDate,
        changeFrequency: 'yearly',
        priority: 1,
      },
      {
        url: `${baseUrl}/about`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.6,
      },
      {
        url: `${baseUrl}/features`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.6,
      },
      {
        url: `${baseUrl}/contact`,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: 0.8,
      },
     
    ]
    return [...staticRoutes];
    //return [...staticRoutes, ...dynamicRoutes];
    }