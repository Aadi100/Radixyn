export type Work = {
  img: string;
  client: string;
  title: string;
  category: string;
  problem: string;
  built: string;
  result: string;
  tech: string[];
  quote?: { text: string; who: string; role: string };
  href?: string;
};

// Real client projects only. While this is empty, the Client work page, its menu
// and footer links, the home-page section and the client quotes are all hidden.
// Example entry (put the screenshot in src/assets and import it):
//   {
//     img: screenshot, client: "Client name or Confidential client", title: "What you built",
//     category: "Web app", problem: "...", built: "...", result: "A measurable result",
//     tech: ["React"], quote: { text: "...", who: "Name", role: "Role, Company" },
//   },
export const work: Work[] = [];
