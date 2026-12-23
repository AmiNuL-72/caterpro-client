import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/playfair-display/latin-700.css";
import "./style.css";
export const metadata = {
  title: "CaterPro • Event catering",
  description: "Find catering for your event in Bangladesh.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
