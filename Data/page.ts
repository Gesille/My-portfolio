import { RawImage } from "@/app/Work/page";

export type LogoDesign = {
  id: string;
  name: string; // logo/brand name
  client: string; // client or business name
  desc: string; // short description
  images: string[]; // path to the logo file
};

export const logoDesigns: LogoDesign[] = [
  {
    id: "l01",
    name: "Jacquio Beach Club",
    client: "Next International",
    desc: "Elegant monogram logo combining a flowing 'J' and 'Q' with a fine circular swash — designed for a beachfront restaurant and lounge brand.",
    images: [
      "/logos/business logo template company logo design ( - Made with PosterMyWall.jpg",
      "/logos/c1a6d341-97e4-4117-abad-5c15ee9e8c4e.jpg",
      "/logos/logo - Made with PosterMyWall (2).jpg",
      "/logos/Logo - Made with PosterMyWall.jpg",
    ],
  },
];
export type ProjectLink = {
  url: string;
  label: string;
  icon: "github" | "external" | "device" | "image";
};

export type PortfolioProject = {
  id: string;
  title: string;
  desc: string;
  tech: string[];
 images: RawImage[]; 
  links?: ProjectLink[];
  category?: "web" | "wordpress" | "mobile" | "desktop" | "design";
  logo?: string;
  plugins?: string[];
  features?: string[];
  client?: string;
  year?: string;
};
export const projects: PortfolioProject[] = [
  {
    id: "01",
    title: "HR Recruitment & Customer Feedback Platform",
    desc: `A **live, production HR ecosystem** spanning three integrated platforms — a public careers website, a full HR dashboard, and a React Native mobile app — built end-to-end to manage recruitment and restaurant customer feedback in one place.

- **Public Careers Site**: Open job listings with online applications, plus general CV submissions for candidates without a specific position in mind. Includes a company Q&A/FAQ section fed directly by the HR dashboard, and a contact form so visitors can reach HR directly.

- **Automated Email Notifications**: Every application, general CV, and contact message triggers an automated email to HR and the reviewing manager, keeping the hiring pipeline moving without manual follow-up.

- **CV Tracking Portal**: Candidates look up their application status anytime using their email and phone number, and can see exactly which hiring stage they're in as HR moves them through the pipeline.

- **HR Dashboard**: Manage job postings and incoming CVs, advance candidates through custom hiring stages, reply to visitor contact messages with read/answered status tracking, and answer submitted questions with the option to publish selected Q&A live on the public site.

- **Restaurant Feedback Module (QR-Based)**: HR creates a profile for each restaurant and generates a unique QR code for in-store display. Customers scan it to complete a feedback survey on the spot — no app download required.

- **Analytics & Reporting**: Real-time dashboards for CV pipeline health, contact/response activity, and restaurant feedback trends, all with exportable PDF reports for stakeholders.

- **Enterprise-Grade Security**: JWT-based authentication and role-based access control protect the HR dashboard and candidate data throughout.

This project reflects real production use — it's live, currently in active use by HR to run recruitment and gather customer feedback end-to-end.`,
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "React Native",
      "Vercel",
      "Railway",
      "TailwindCSS",
      "JWT Authentication",
      "Email Automation",
      "QR Code Generation",
    ],
    images: ["/HR .png"],
    links: [
      {
        url: "https://restaurant-feedback-dashboard.vercel.app/",
        label: "Live Demo",
        icon: "external",
      },
      {
        url: "https://github.com/Gesille/restaurant-feedback-dashboard",
        label: "GitHub(web Development)",
        icon: "external",
      },
      {
        url: "https://github.com/Gesille/restaurant-feedback-frontend",
        label: "Github(Mobile Appliaction)",
        icon: "device",
      },
      {
        url: "https://github.com/Gesille/Customer-Services-backend",
        label: "Github(Backend)",
        icon: "device",
      },
    ],
  },
  {
    id: "02",
    title: "Integrated Retail System — E-Commerce, Admin Dashboard & POS",
    desc: `A **live, production retail system** running at a real business — three interconnected interfaces (storefront, admin dashboard, and cashier POS) sharing a single real-time data layer synced with Odoo ERP. As sole developer, I owned the architecture, integration, and delivery of the full system.

- **Storefront (E-Commerce)**: Customer-facing shop for 500+ products, synced in real time with inventory and pricing from Odoo ERP, with Stripe-powered checkout.

- **Custom Odoo Sync Layer**: A purpose-built synchronization layer keeps the storefront, admin dashboard, and POS consistent in real time without data conflicts, so stock levels and orders are always accurate across every channel.

- **Cashier POS**: Full in-store cashier workflows including shift opening/closing, drawer reconciliation, barcode scanning, receipt printing, and returns handling.

- **Admin Dashboard**: Live sales analytics, revenue trends, and stock-level alerts across 500+ products, with automated low-inventory reports so restocking decisions happen before shelves run empty.

- **Automation**: Automated transactional emails and invoice generation reduce manual admin work on every order.

- **Enterprise-Grade Security**: JWT authentication with role-based access control separates cashier, admin, and customer-facing permissions.

This system has been live and running day-to-day retail operations for a real business, handling e-commerce, POS, and inventory as one connected platform.`,
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Odoo API",
      "TailwindCSS",
      "JWT Authentication",
      "Vercel",
      "Railway",
      "Stripe",
      "Redis",
    ],
    images: ["/store.png"],
    links: [
      {
        url: "https://e-commerce-store-full-stack-oear.vercel.app/",
        label: "Live Demo",
        icon: "external",
      },
      {
        url: "https://github.com/Gesille/E-Commerce-Store-full-stack",
        label: "GitHub(Full Stack)",
        icon: "external",
      },
    ],
  },
  {
    id: "03",
    title: "AI-Powered Smart Education & Immersive AR Learning Ecosystem",
    desc: `A cutting-edge, enterprise-grade Web & Mobile platform designed to revolutionize modern digital education by seamlessly integrating **Artificial Intelligence, Augmented Reality, and advanced analytics**. Built for scalability, security, and immersion, this ecosystem empowers students, educators, and administrators with intelligent, interactive, and adaptive learning experiences.

- **Next-Gen Smart Digital Library**: AI-powered book recommendations, context-aware search & filtering, interactive reader with annotations, highlighting, note-taking, and persistent session storage. Stripe-enabled purchases with secure tokenization and real-time order tracking. Related content and advanced recommendation algorithms enhance discovery and learning efficiency.

- **Premium Course Marketplace (Udemy-Style)**: Full-featured online courses with intelligent filters, course previews, ratings, reviews, discount codes, bulk-purchase incentives, secure VideoCipher streaming, and engagement gamification. Teachers manage content, analytics, and student interactions via powerful dashboards; admins supervise moderation and platform-wide insights.

- **Intelligent AI-Driven Quiz & Assessment Engine**: Adaptive quiz generation allowing students to select topics and question types (MCQ/Fill-in-the-blank). Real-time evaluation, automatic feedback, performance analytics, gamified XP tracking, and secure result storage. Teachers retain the ability to publish conventional quizzes alongside AI-powered assessments. Trending topics generated automatically by AI.

- **Comprehensive Multi-Dashboard Ecosystem**:
  - **Students**: Learning progress, quiz history, purchase management, XP leaderboard, interactive AR experiences.
  - **Teachers**: Course creation, content management, student analytics, AI insights, automated notifications.
  - **Admins**: Platform-wide analytics, AI-powered content moderation, notifications, security monitoring, and usage insights. Advanced visualizations for strategic decision-making.

- **Interactive Social & Blog Platform**: AI-moderated trending posts, favorites, comment moderation, engagement analytics, and topic-based filters for safe and productive community interaction.

- **Augmented Reality University Experience**: Fully immersive AR campus navigation built with Unity & Flutter. Explore 3D facilities, interact with AI-driven avatars for real-time guidance, and move freely using AR tracking or touch navigation. Seamlessly combines gamification, real-world navigation, and AI learning guidance.

- **Enterprise-Grade Security & Compliance**: JWT authentication, Role-Based Access Control (RBAC), encrypted data storage, Stripe tokenization, secure streaming, real-time security monitoring, and GDPR-compliant data handling.

This all-in-one Smart Education Ecosystem sets a **global benchmark**, bridging AI, AR, gamification, and enterprise-grade Web & Mobile infrastructure. It delivers highly adaptive, secure, and immersive learning experiences, designed for educational institutions, enterprises, and edtech innovators worldwide.`,
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Python (AI/ML Models)",
      "Google Colab",
      "Stripe",
      "Flutter",
      "Unity 6 (AR)",
      "TailwindCSS",
      "Material UI",
      "VideoCipher",
      "AI Content Moderation",
      "Advanced Data Visualization",
      "JWT Authentication",
      "Role-Based Access Control",
      "Real-time Notifications",
      "Flask",
    ],
    images: ["/image.png"],
    links: [
      {
        url: "https://github.com/Gesille/AI-Powered-Smart-Education-BackEnd-",
        label: "GitHub(web Development)",
        icon: "github",
      },
      {
        url: "https://github.com/Gesille/AI-Powered-Smart-Education-flutter",
        label: "Github(Mobile Appliaction)",
        icon: "device",
      },
    ],
  },
  {
    id: "04",
    title: "AI-Powered Professional Image Editing & Coloring Platform",
    desc: `A state-of-the-art, web-based image editing platform designed for professionals and creative enthusiasts. Leveraging **Artificial Intelligence**, this platform goes beyond traditional editors by providing AI-assisted coloring, layer-based editing, and advanced graphic manipulation. It combines industry-standard editing features with intelligent automation to enhance productivity and creativity.

- **Advanced Layer-Based Editing**: Support for multiple layers, masking, blending modes, and non-destructive editing. Users can manipulate images with precision similar to Photoshop or Fotor.

- **AI-Powered Coloring Engine**: Fully trained AI models analyze uploaded images and apply intelligent coloring based on user-defined styles or auto-suggestions. Supports realistic colorization for black-and-white images, stylized rendering, and selective object coloring.

- **Intuitive Editing Tools**: Crop, resize, rotate, shapes, brushes, text overlays, filters, and effects. Real-time previews ensure a smooth workflow.

- **Interactive User Experience**: Drag-and-drop interface, responsive UI, undo/redo history, and keyboard shortcuts for professional-grade usability.

- **Secure Cloud-Based Storage**: Users can save projects online, access them across devices, and manage versions. AI processing is performed server-side for optimal performance without heavy local computation.

- **Performance & Scalability**: Built to handle high-resolution images efficiently, supporting multiple simultaneous users with low latency and real-time feedback.

- **Enterprise-Grade Security**: JWT-based authentication, encrypted project storage, secure API endpoints, and role-based access control.

This platform combines **creative freedom, intelligent automation, and enterprise-level web infrastructure**, making it a powerful tool for digital artists, content creators, and professionals. By merging AI-driven colorization with traditional editing capabilities, it redefines the modern web-based image editor experience.`,
    tech: [
      "ASP.NET Core",
      "TypeScript",
      "SQL-Server",
      "React JS",
      "Jupyter Notebooks",
      "Keras",
      "Python (AI/ML Models)",
      "TensorFlow/PyTorch",
      "TailwindCSS",
      "Material UI",
      "ImageMagick",
      "Cloud Storage",
      "Entity Framework Core",
      "Hangfire",
      "SMTP4DEV",
    ],
    images: ["/editor.png"],
    links: [
      {
        url: "https://github.com/Gesille/Image-Editing/tree/master",
        label: "GitHub(Full-Stack)",
        icon: "github",
      },
      {
        url: "https://github.com/Gesille/Image-Editing/tree/main",
        label: "Github(BackEnd)",
        icon: "image",
      },
    ],
  },
  {
    id: "05",
    title: "Enterprise Maintenance Management Web App",
    desc: `An in-progress enterprise web application built to eliminate paperwork and delays in industrial maintenance workflows, replacing manual request forms with an instant QR-based system.

- **Unique QR Code Per Machine**: Every machine gets its own QR code. Employees scan it on-site to instantly submit a pre-filled maintenance request — no manual data entry, no missing machine details.

- **Work Order Lifecycle Tracking**: Requests move through a clear pipeline — open → in-progress → resolved — so nothing falls through the cracks and managers always know the status of every request.

- **Procurement Module**: Tracks parts and materials needed for repairs alongside the work order, connecting maintenance needs directly to purchasing.

- **Analytics Dashboards**: Visibility into request volume, resolution times, and recurring machine issues, helping teams spot patterns before they become bigger problems.

- **Invoice Generation**: Automatically generates invoices tied to completed work orders and procurement, closing the loop from request to billing.

- **Security**: JWT-based authentication keeps machine data and work orders restricted to authorized staff.

Currently in active development, this project applies the same QR-based, real-time philosophy from the HR restaurant feedback module to industrial maintenance operations.`,
    tech: [
      "Next.js",
      "Node.js",
      "Type Script",
      "MongoDB",
      "QR Code Generation",
      "TailwindCSS",
      "Vercel",
      "Railway",
      "JWT Authentication",
    ],
    images: [
      "/maintenance/26.jpeg",
      "/maintenance/1.png",
      "/maintenance/2.png",
      "/maintenance/3.png",
      "/maintenance/4.png",
      "/maintenance/5.png",
      "/maintenance/6.png",
      "/maintenance/7.png",
      "/maintenance/8.png",
      "/maintenance/9.png",
      "/maintenance/10.jpeg",
      "/maintenance/11.jpeg",
      "/maintenance/12.jpeg",
      "/maintenance/13.jpeg",
      "/maintenance/14.jpeg",
      "/maintenance/15.jpeg",
      "/maintenance/16.jpeg",
      "/maintenance/17.jpeg",
      "/maintenance/18.jpeg",
      "/maintenance/19.jpeg",
      "/maintenance/20.jpeg",
      "/maintenance/21.jpeg",
      "/maintenance/22.jpeg",
      "/maintenance/23.jpeg",
      "/maintenance/24.jpeg",
      "/maintenance/25.jpeg",
    ],
    links: [
      { url: "https://github.com/Gesille", label: "GitHub", icon: "github" },
    ],
  },
  {
    id: "06",
    title: "Java-Based Student Examination System",
    desc: `A practical Java desktop application with a graphical user interface (GUI) for managing student exams, backed by SQL Server. The system provides a clear and user-friendly interface for both administrators and students.

- **Administrator Module**: Manage exam questions, create and edit exams, and maintain student records via an intuitive GUI.

- **Student Module**: Take exams with real-time answer submission through the GUI. All attempts are securely stored in SQL Server.

- **Security**: Basic role-based access control ensures that only authorized users can perform actions.

This project showcases a maintainable exam management system built with Java and SQL Server, demonstrating GUI development, database integration, and structured exam workflows.`,
    tech: [
      "Java",
      "SQL Server",
      "JDBC",
      "Java Swing (GUI)",
      "Role-Based Access Control",
    ],
    images: ["/final-exam-results-test-reading-books-words-concept.jpg"],
    links: [
      {
        url: "https://github.com/Gesille/Student-Examination",
        label: "GitHub",
        icon: "github",
      },
    ],
  },
  {
    id: "07",
    title: "ASP.NET Core MVC BookStore Management System",
    desc: `A full-featured web application for managing a bookstore, built with ASP.NET Core MVC and Entity Framework. The system follows a clean MVC architecture, separating concerns between Models, Views, and Controllers, and provides a user-friendly interface for CRUD operations on books and authors.

- **Book Management**: Add, edit, delete, and view detailed information about books. The system supports categories, pricing, and related author information.

- **Author Management**: Manage authors with full CRUD functionality. Link authors to books using ViewModels for clean data representation.

- **Database Integration**: Uses Entity Framework Core with a DbContext to interact with the underlying database, ensuring data consistency and relationships between books and authors.

- **MVC Architecture**: Controllers handle user requests, Models represent data, and Views render clean and responsive pages using Razor templates.

- **Repository Pattern**: Implements the repository pattern for abstracted and maintainable database operations, enabling easier testing and scalability.

- **User Interface**: Clean and intuitive Razor pages for managing books and authors, including details, create, edit, and delete pages.

This project demonstrates strong understanding of ASP.NET Core MVC, database management, and web application best practices.`,
    tech: [
      "C#",
      "ASP.NET Core MVC",
      "Entity Framework Core",
      "SQL Server",
      "Razor Pages",
      "Repository Pattern",
    ],
    images: ["/focused-teen-schoolgirl-reading-book-seat.jpg"],
    links: [
      {
        url: "https://github.com/Gesille/MVC-Book-Store-Management",
        label: "GitHub",
        icon: "github",
      },
    ],
  },
  {
    id: "08",
    title: "Simple Coffee Shop Web Page",
    desc: `A basic web page for a coffee shop, built using HTML, CSS, and JavaScript. The page showcases a clean and responsive design, allowing users to view menu items and interact with simple features.

- **Menu Display**: Shows coffee types, prices, and images in a visually appealing layout.
- **Interactive Elements**: JavaScript is used to handle simple interactions like adding items to a cart or highlighting menu items on hover.
- **Responsive Design**: The layout adjusts for different screen sizes using CSS Flexbox and Grid.
- **Styling**: Custom CSS for colors, fonts, and spacing to give a cozy coffee shop feel.
- **User Experience**: Simple navigation with smooth scrolling and interactive buttons for a friendly browsing experience.

This project demonstrates fundamental web development skills, including layout design, styling, and basic JavaScript interactivity.`,
    tech: ["HTML", "CSS", "JavaScript"],
    images: ["/coffe.png"],
    links: [
      {
        url: "https://github.com/Gesille/Coffee-Shop-",
        label: "GitHub",
        icon: "github",
      },
    ],
  },
  {
    id: "09",
    title: "Photo Editor UI/UX Design",
    desc: `A professional and user-centered photo editor interface designed entirely in Figma. This project emphasizes intuitive interactions, visual hierarchy, and a seamless editing experience.

- **Clean & Minimalist Layout**: Focused on simplicity and ease of use, with well-organized toolbars and panels.
- **Interactive Prototyping**: Demonstrates user flows for uploading images, applying filters, cropping, and adjusting settings.
- **Visual Hierarchy & Usability**: Elements are arranged to guide users naturally through editing tasks.
- **Responsive Design Considerations**: Designed to adapt to different screen sizes for desktop and tablet usage.
- **UI/UX Best Practices**: Thoughtful spacing, typography, and iconography to enhance clarity and overall user experience.`,
    tech: ["Figma", "UI/UX Design", "Prototyping"],
    images: ["/figma.png"],
    links: [
      {
        url: "https://github.com/Gesille/Photo-Editor-UI-UX-Design",
        label: "GitHub",
        icon: "github",
      },
    ],
  },
  {
    id: "10",
    title: "Jacquio Beach Club WordPress Website",
    desc: `A professional WordPress website created for Next International.

- **Website Development**: Built and customized a responsive WordPress website for desktop, tablet, and mobile users.

- **Design and User Experience**: Implemented a clean visual layout, clear navigation, reusable sections, and conversion-focused calls to action.

- **WordPress Customization**: Customized the theme, page layouts, typography, colors, menus, widgets, and reusable content sections.

- **Features and Integrations**: Added <LIST YOUR FEATURES, SUCH AS CONTACT FORMS, BLOG, BOOKING, MEMBERSHIP, OR WOOCOMMERCE>.

- **Performance and SEO**: Configured responsive images, metadata, search-engine-friendly page structure, and performance improvements.

- **Maintenance and Content Management**: Structured the website so the client can update pages, posts, images, and business content through WordPress.

This project demonstrates practical WordPress development, responsive design, content management, and the delivery of a polished business website.`,
    category: "wordpress",
    tech: [
      "WordPress",
      "PHP",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Kadence Blocks — Page Builder Toolkit for Gutenberg Editor",
      "WordPress Importer",
    ],
    images: [
  "/wordpress/jacqiuo.png",                                
  { src:  "/wordpress/Jacqui O-4.png", type: "image" },  
]
  ,
    links: [
      {
        url: "/",
        label: "Live Demo",
        icon: "external",
      },
    ],
  },
];
