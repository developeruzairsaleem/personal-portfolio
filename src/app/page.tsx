import { About, Experience, Footer, Hero, Projects, Stack } from "@/components/site/sections";
import { SiteChatLoader } from "@/components/chat/site-chat-loader";
import { SiteNav } from "@/components/site/site-nav";
import "@/components/site/site.css";

// One page: title and photo, about, stack, experience, projects, contact.
// Case studies and writing are out for now; their text is kept in src/content.
export default function Home() {
  return (
    <div className="site">
      <SiteNav />
      <main id="main">
        <Hero />
        <About />
        <Stack />
        <Experience />
        <Projects />
      </main>
      <Footer />
      <SiteChatLoader />
    </div>
  );
}
