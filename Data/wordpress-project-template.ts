import { PortfolioProject } from "./page";

export const wordpressProjectTemplate: PortfolioProject = {
  id: "10",
  category: "wordpress",  
  title: "<WORDPRESS PROJECT NAME>",
  client: "<CLIENT NAME>",
  year: "<YEAR>",
  logo: "/logos/<PROJECT-LOGO-FILE>.png",
  desc: `<WRITE THE PROJECT DESCRIPTION HERE>

- **Theme**: <THEME NAME OR CUSTOM THEME>.
- **Page Builder**: <ELEMENTOR, GUTENBERG, DIVI, OR OTHER>.
- **Plugins**: <DESCRIBE THE IMPORTANT PLUGINS AND WHAT THEY DO>.
- **Custom Development**: <DESCRIBE CUSTOM PHP, JAVASCRIPT, CSS, REST API, OR OTHER WORK>.
- **Business Features**: <DESCRIBE THE MAIN FEATURES DELIVERED FOR THE CLIENT>.
- **Performance and SEO**: <DESCRIBE OPTIMIZATION, SEO, SECURITY, OR ACCESSIBILITY WORK>.

This project demonstrates WordPress development, customization, responsive design, and practical content management.` ,
  tech: [
    "WordPress",
    "PHP",
    "HTML5",
    "CSS3",
    "JavaScript",
    "<THEME OR PAGE BUILDER>"
  ],
  plugins: [
    "<PLUGIN 1>",
    "<PLUGIN 2>",
    "<PLUGIN 3>"
  ],
  features: [
    "<FEATURE 1>",
    "<FEATURE 2>",
    "<FEATURE 3>",
    "<FEATURE 4>"
  ],
  images: [
    "/wordpress/<PROJECT-SCREENSHOT-1>.png",
    "/wordpress/<PROJECT-SCREENSHOT-2>.png"
  ],
  links: [
    {
      url: "<LIVE WEBSITE URL>",
      label: "Live Website",
      icon: "external"
    }
  ]
};
