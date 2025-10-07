'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade } from "swiper/modules";
import Image from "next/image";
import { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { ChevronLeft, ChevronRight, Smartphone } from "lucide-react";
import { FaGithub, FaImage } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

export default function ProjectsSlider() {
  const [expanded, setExpanded] = useState<string | null>(null);

      const projects = [
  {
  id: "01",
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
  tech: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Python (AI/ML Models)"," Google Colab", "Stripe", "Flutter", "Unity 6 (AR)", "TailwindCSS", "Material UI", "VideoCipher", "AI Content Moderation", "Advanced Data Visualization", "JWT Authentication"," Role-Based Access Control", "Real-time Notifications", "Flask"],
  img: "/image.png",
 links: [
      { url: "https://github.com/Gesille/AI-Powered-Smart-Education-BackEnd-", label: "GitHub(web Development)", icon: "github" },
      { url: "https://github.com/Gesille/AI-Powered-Smart-Education-flutter", label: "Github(Mobile Appliaction)", icon:<Smartphone className="w-4 h-4" />},
    ],
},
{
  id: "02",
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
  tech:["ASP.NET Core"," TypeScript", "SQL-Server","  React JS",  "Jupyter Notebooks","Keras", "Python (AI/ML Models)", "TensorFlow/PyTorch"," TailwindCSS"," Material UI"," ImageMagick"," Cloud Storage","Entity Framework Core", "Hangfire", "SMTP4DEV"],
  img: "/editor.png",
 links: [
      { url: "https://github.com/Gesille/Image-Editing/tree/master", label: "GitHub(Full-Stack)", icon: "github" },
      { url: "https://github.com/Gesille/Image-Editing/tree/main", label: "Github(BackEnd)", icon: <FaImage /> },
    ],
},
{
  id: "03",
  title: "Java-Based Student Examination System",
  desc: `A practical Java desktop application with a graphical user interface (GUI) for managing student exams, backed by SQL Server. The system provides a clear and user-friendly interface for both administrators and students.

- **Administrator Module**: Manage exam questions, create and edit exams, and maintain student records via an intuitive GUI.

- **Student Module**: Take exams with real-time answer submission through the GUI. All attempts are securely stored in SQL Server.

- **Security**: Basic role-based access control ensures that only authorized users can perform actions.

This project showcases a maintainable exam management system built with Java and SQL Server, demonstrating GUI development, database integration, and structured exam workflows.`,
  tech: ["Java", "SQL Server", "JDBC", "Java Swing (GUI)", "Role-Based Access Control"],
  img: "/final-exam-results-test-reading-books-words-concept.jpg",
  links: [
      { url: "https://github.com/Gesille/Student-Examination", label: "GitHub", icon: "github" },
      
    ],
},
{
  id: "04",
  title: "ASP.NET Core MVC BookStore Management System",
  desc: `A full-featured web application for managing a bookstore, built with ASP.NET Core MVC and Entity Framework. The system follows a clean MVC architecture, separating concerns between Models, Views, and Controllers, and provides a user-friendly interface for CRUD operations on books and authors.

- **Book Management**: Add, edit, delete, and view detailed information about books. The system supports categories, pricing, and related author information.

- **Author Management**: Manage authors with full CRUD functionality. Link authors to books using ViewModels for clean data representation.

- **Database Integration**: Uses Entity Framework Core with a DbContext to interact with the underlying database, ensuring data consistency and relationships between books and authors.

- **MVC Architecture**: Controllers handle user requests, Models represent data, and Views render clean and responsive pages using Razor templates.

- **Repository Pattern**: Implements the repository pattern for abstracted and maintainable database operations, enabling easier testing and scalability.

- **User Interface**: Clean and intuitive Razor pages for managing books and authors, including details, create, edit, and delete pages.

This project demonstrates strong understanding of ASP.NET Core MVC, database management, and web application best practices.`,
  tech:[ "C#"," ASP.NET Core MVC"," Entity Framework Core", "SQL Server", "Razor Pages"," Repository Pattern"],
  img: "/focused-teen-schoolgirl-reading-book-seat.jpg",
  links: [
      { url: "https://github.com/Gesille/MVC-Book-Store-Management", label: "GitHub", icon: "github" },
     
    ],
},
{
  id: "05",
  title: "Simple Coffee Shop Web Page",
  desc: `A basic web page for a coffee shop, built using HTML, CSS, and JavaScript. The page showcases a clean and responsive design, allowing users to view menu items and interact with simple features.

- **Menu Display**: Shows coffee types, prices, and images in a visually appealing layout.
- **Interactive Elements**: JavaScript is used to handle simple interactions like adding items to a cart or highlighting menu items on hover.
- **Responsive Design**: The layout adjusts for different screen sizes using CSS Flexbox and Grid.
- **Styling**: Custom CSS for colors, fonts, and spacing to give a cozy coffee shop feel.
- **User Experience**: Simple navigation with smooth scrolling and interactive buttons for a friendly browsing experience.

This project demonstrates fundamental web development skills, including layout design, styling, and basic JavaScript interactivity.`,
  tech: ["HTML", "CSS", "JavaScript"],
  img: "/coffe.png",
  links: [
      { url: "https://github.com/Gesille/Coffee-Shop-", label: "GitHub", icon: "github" },
   
    ],
},
{
  id: "06",
  title: "Photo Editor UI/UX Design",
  desc: `A professional and user-centered photo editor interface designed entirely in Figma. This project emphasizes intuitive interactions, visual hierarchy, and a seamless editing experience.

- **Clean & Minimalist Layout**: Focused on simplicity and ease of use, with well-organized toolbars and panels.
- **Interactive Prototyping**: Demonstrates user flows for uploading images, applying filters, cropping, and adjusting settings.
- **Visual Hierarchy & Usability**: Elements are arranged to guide users naturally through editing tasks.
- **Responsive Design Considerations**: Designed to adapt to different screen sizes for desktop and tablet usage.
- **UI/UX Best Practices**: Thoughtful spacing, typography, and iconography to enhance clarity and overall user experience.` ,
  tech: ["Figma"," UI/UX Design", "Prototyping"],
  img: "/figma.png",
  links: [
      { url: "https://github.com/Gesille/Photo-Editor-UI-UX-Design", label: "GitHub", icon: "github" },
      
    ],
}


];

  return (
    <div className="px-8 lg:px-16 py-16 text-white relative  pt-32">
      <Swiper
        modules={[Navigation, EffectFade]}
        loop
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={800} // سرعة التحريك عند الضغط على الأسهم
        navigation={{
          nextEl: ".next-btn",
          prevEl: ".prev-btn",
        }}
        spaceBetween={50}
        slidesPerView={1}
      >
        {projects.map((project) => {
          const isExpanded = expanded === project.id;
          return (
            <SwiperSlide key={project.id}>
              <div className="grid md:grid-cols-2 gap-10 items-center">
                {/* Left Side */}
                <div>
                  <h2 className="text-7xl font-extrabold text-gray-600/20 select-none">{project.id}</h2>
                  <h2 className="text-3xl md:text-4xl font-bold mt-2">{project.title}</h2>
                  <p className={`text-gray-300 mt-4 text-lg leading-relaxed ${!isExpanded ? "line-clamp-3" : ""}`}>
                    {project.desc}
                  </p>
                  {project.desc.length > 150 && (
                    <button
                      onClick={() => setExpanded(isExpanded ? null : project.id)}
                      className="mt-2 text-sm text-pink-500 font-semibold hover:underline transition"
                    >
                      {isExpanded ? "Read Less" : "Read More"}
                    </button>
                  )}

                  {/* Tech Stack */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-6">
                    {project.tech.map((tech: string, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900/70 border border-gray-700 shadow-md hover:scale-105 hover:border-pink-500 transition-all duration-300"
                      >
                        <span className="w-3 h-3 rounded-full bg-pink-500"></span>
                        <span className="text-sm font-medium">{tech}</span>
                      </div>
                    ))}
                  </div>

                  {/* Buttons */}
                <div className="flex flex-wrap gap-4 mt-6">
  {project.links?.map((link, i) => (
    <a
      key={i}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 shadow-lg text-white font-semibold
      hover:scale-105 hover:from-pink-500 hover:to-purple-600 transition-all duration-500"
    >
      {link.icon === "github" && <FaGithub className="w-5 h-5" />}
      {link.icon === "external" && <FiExternalLink className="w-5 h-5" />}
      {link.label}
    </a>
  ))}
</div>

                </div>

                {/* Right Side */}
                <div className="relative flex justify-center">
                  <div className="group relative w-[500px] h-[350px] rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                      src={project.img}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                  </div>

                  {/* Navigation arrows */}
                  <button className="prev-btn absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-3 rounded-full transition">
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <button className="next-btn absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-3 rounded-full transition">
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </div>

              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
