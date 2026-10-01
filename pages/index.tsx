import { useEffect } from "react";
import Head from "next/head";

const DEFAULT_LANG = "ko";
const BASE_PATH = process.env.NODE_ENV === "production" ? "/log" : "";

function getPreferredLanguage(): string {
  if (typeof window === "undefined") return DEFAULT_LANG;
  
  const saved = localStorage.getItem("preferred-lang");
  if (saved && ["ko", "en"].includes(saved)) {
    return saved;
  }
  
  const browserLang = navigator.language?.toLowerCase() || "";
  if (browserLang.startsWith("ko")) {
    return "ko";
  }
  return "en";
}

export default function Home() {
  useEffect(() => {
    const lang = getPreferredLanguage();
    if (lang !== "ko") {
      window.location.href = `${BASE_PATH}/${lang}/`;
    }
  }, []);

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              const lang = localStorage.getItem('preferred-lang') || 
                (navigator.language?.toLowerCase().startsWith('ko') ? 'ko' : 'en');
              if (lang !== 'ko') {
                window.location.replace('${BASE_PATH}/' + lang + '/');
              }
            })();
          `,
        }}
      />
      <meta httpEquiv="refresh" content={`0; url=${BASE_PATH}/ko/`} />
      <Head>
        <title>JustAnotherBlog</title>
        <meta name="description" content="Built for AI. Humans welcome." />
        <link rel="canonical" href="https://headf1rst.github.io/log/ko/" />
      </Head>
      <div className="flex items-center justify-center h-screen dark:bg-[#0d1117] dark:text-[#c9d1d9]">
        <div className="text-lg">
          <a href={`${BASE_PATH}/ko/`}>클릭하여 이동하기...</a>
        </div>
      </div>
    </>
  );
}
