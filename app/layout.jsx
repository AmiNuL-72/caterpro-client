import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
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
