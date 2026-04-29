import { DEFAULT_PAGE_TITLE } from '@/assets/data/constants';
import AppProvidersWrapper from '@/components/wrappers/AppProvidersWrapper';
import { Be_Vietnam_Pro, Instrument_Sans } from 'next/font/google';
import 'swiper/css';
import 'swiper/css/navigation';
import 'glightbox/dist/css/glightbox.min.css';
import 'jarallax/dist/jarallax.min.css';
import 'aos/dist/aos.css';
import '@/assets/scss/theme.scss';
const BeVietnamPro = Be_Vietnam_Pro({
  display: 'swap',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  style: 'normal'
});
const Instrument = Instrument_Sans({
  display: 'swap',
  style: ['normal'],
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
});
export const metadata = {
  title: {
    template: '%s | Premium Landing Pages',
    default: DEFAULT_PAGE_TITLE
  },
  description: 'A fully featured multi purpose template'
};
export default function RootLayout({
  children
}) {
  return <html lang="en">
      <head>
        <style suppressHydrationWarning></style>
      </head>
      <body className={`${BeVietnamPro.className} ${Instrument.className}`}>
        <AppProvidersWrapper>{children}</AppProvidersWrapper>
      </body>
    </html>;
}