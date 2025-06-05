import type { Metadata } from "next";
import { Poppins, Bebas_Neue, Inria_Serif } from "next/font/google";
import "./globals.css";
import Footer from '@/components/Footer/Footer'
import { MenuContextProvider } from '@/context/MenuProvider'
import MenuList from '@/components/Navbar/MenuList'
import { draftMode } from 'next/headers'
import Script from 'next/script'
import LivePreviewProvider from '@/context/LivePreviewProvider'
import { ContentfulLivePreview } from '@contentful/live-preview'
import { GET_FOOTER } from "@/queries/getFooter";
import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'

//impport keywords from contenful
//placeholder for customer specific keywords
const customerKeyWords = [
  "Web Design",
  "Web Development",
  "Next.js",
  "React",
  "Minimalistic",
  "Elegance",
  "Design",
  "Frontend Development",
  "UI/UX Design",
  "Responsive Design",
  "Modern Web Design",
  "Performance Optimization",
  "SEO Optimization",
  "Accessibility",
  "Contentful",
  "Content Management",
  "Web Applications",
  "E-commerce Solutions",
]

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: [ "400"],
});
const inriaSerif = Inria_Serif({
  variable: "--font-inria-serif",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const metadataBase = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
const metaCustomer = process.env.NEXT_PUBLIC_META_CUSTOMER || 'Alexander&son';
const metaCustomerSpeceficKeywords = customerKeyWords

export const metadata: Metadata = {
  title: {
    template: "Minimalistic Elegance | %s",
    default: "Minimalistic Elegance",
  },
  description: `Created by Alexander&son for ${metaCustomer}`,
  keywords: metaCustomerSpeceficKeywords,
  metadataBase: new URL(metadataBase),
  authors: [{ name: "Alexander&son" }],
  creator: "Alexander&son",
};



export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Await the draftMode promise to get isEnabled
  const { isEnabled } = await draftMode();
  const client = isEnabled ? previewClient : apolloClient

  const { data } = await client.query({
    query: GET_FOOTER,
    variables: { preview: isEnabled }
  })

  const footerData = {
    sections: data.footerTextSectionsCollection?.items || [],
    partners: data.footerPartnerSectionCollection?.items || [],
    socialMedia: data.footerSectionSocialMediaCollectionCollection?.items || []
  }
  return (
    <html lang='sv' className={`${poppins.variable} ${bebasNeue.variable} ${inriaSerif} antialiased`}>
       <body className={'max-w-[100vw] overflow-x-hidden'}>
       <MenuContextProvider>
          <MenuList />
          <LivePreviewProvider isEnabled={isEnabled}>
            {children}
          </LivePreviewProvider>
        </MenuContextProvider>
        <Footer footerData={footerData} />
      </body>
      {isEnabled && <Script src='/live-preview.mjs' />}
    </html>
  )
}