import Layout from "@/components/Layout/Layout";

export const metadata = {
  title: "Portal de Viagens",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
