import "./globals.css";

export const metadata = { 
  title: "Waterer",
  description: "Hydrating Your Community, One Drop at a Time"
};

export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}