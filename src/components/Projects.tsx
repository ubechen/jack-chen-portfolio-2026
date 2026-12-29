import { useState, useEffect, useRef } from "react";
import ProjectCard from "./ProjectCard";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

// 專案縮圖
import bgAipc from "@/assets/bg_index_hero_aipc.webp";
import bgDrone from "@/assets/bg_index_hero_drone.webp";
import bgAmr from "@/assets/bg_index_hero_amr.webp";
import bgEsg from "@/assets/bg_index_hero_esg.webp";
import angleasyProduct from "@/assets/angleasy-product.jpg";

const LegacyProjects = () => {
  const [parallaxY, setParallaxY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Only calculate parallax when section is visible
      if (rect.bottom < 0 || rect.top > windowHeight) {
        return;
      }
      
      // Calculate how far into the section we've scrolled (0 = just entering, 1 = leaving)
      const sectionProgress = Math.max(0, (windowHeight - rect.top) / (windowHeight + rect.height));
      
      // Apply parallax: move background UP as we scroll down (max 120px)
      const maxParallax = 120;
      const newParallaxY = Math.min(sectionProgress * maxParallax * 1.5, maxParallax);
      
      setParallaxY(newParallaxY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "AI PC",
      subtitle: "Research & Vision",
      description: "在 AI PC 還很模糊的探索期，透過研究完成 10 項創新功能優先排序與 3 組實際工作情境，讓 PM 可以拿去提案，也讓 ID、ME 能用情境評估新技術價值",
      roleInfo: "Strategic UX / Product Designer",
      tags: ["AI PC Vision", "Strategic UX", "UX Research"],
      projectId: "ai-pc",
      thumbnail: bgAipc,
    },
    {
      title: "Drone System",
      subtitle: "Control Experience",
      description: "與國內無人機大廠合作開發地面控制站，從競品研究到實機測試，設計任務中可靠、低誤操作的控制器與操作介面",
      roleInfo: "UX / UI Designer",
      tags: ["Drone GCS UX", "Control System", "B2B"],
      projectId: "drone",
      thumbnail: bgDrone,
    },
    {
      title: "AMR Robot",
      subtitle: "Service System Design",
      description: "參與服務機器人產品線，從競品研究到前後台與機器人端 App，打造支援賣場／飯店／醫院的多場域營運體驗",
      roleInfo: "Product / UX / UI Designer",
      tags: ["Service Robot", "Operations Dashboard", "B2B2C"],
      projectId: "amr-robot",
      thumbnail: bgAmr,
    },
    {
      title: "Wi-Thrive",
      subtitle: "ESG Storytelling Game",
      description: "與 ESG、HR 與臺科大合作《緯你同行》桌遊，結合生成式圖像與體驗調整，讓同仁與應徵者在遊戲中理解永續行動",
      roleInfo: "Lead Designer",
      tags: ["ESG Storytelling", "Board Game", "Gen AI Visuals"],
      projectId: "esg-board-game",
      thumbnail: bgEsg,
    },
  ];

  return (
    <section 
      ref={sectionRef}
      id="projects" 
      className="py-24 px-0 md:px-6 relative overflow-hidden"
    >
      {/* 背景圖層（帶模糊 + 視差效果） */}
      <div 
        className="absolute -top-[20%] left-0 right-0 -bottom-[20%]"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/projects-bg.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(2px)',
          transform: `translateY(-${parallaxY}px)`,
        }}
      />
      {/* 主藍色遮罩 50% */}
      <div className="absolute inset-0 bg-primary/50" />
      <div className="container mx-auto max-w-6xl relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="animate-fade-in h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const homepageProjects = [
  {
    title: "AI PC",
    projectId: "ai-pc",
    description: "下一代筆電該優先探索哪些功能？我把研究整理成 10 項功能的優先順序與 3 個使用情境，供團隊評估與提案。",
    role: "Strategic UX / Product Designer",
    thumbnail: bgAipc,
    thumbnailAlt: "AI PC 概念筆電與散熱元件示意",
  },
  {
    title: "Wifundity AMR",
    projectId: "amr-robot",
    description: "機器人進入醫院、飯店和賣場後，現場人員怎麼管理任務？我參與管理後台與機器人端的流程及介面設計。",
    role: "Product / UX / UI Designer",
    thumbnail: bgAmr,
    thumbnailAlt: "Wifundity 服務型機器人、管理儀表板與行動介面示意",
  },
  {
    title: "Angleasy",
    subtitle: "從「每日膝」到穿戴式動作訓練",
    projectId: "angleasy",
    description: "我在緯創黑客松提出「每日膝」，為需要膝部復健或受膝痛困擾的人設計抬腿訓練課程。提案後來發展成 Angleasy，我以設計師身分一路參與到專案結束。",
    role: "概念發起人 · Product／UX 設計師",
    thumbnail: angleasyProduct,
    thumbnailAlt: "Angleasy 的兩顆穿戴式感測器、綁帶與顯示訓練紀錄的手機",
    linkLabel: "閱讀 Angleasy 案例",
  },
  {
    title: "Drone System",
    projectId: "drone",
    description: "操作員如何透過地面控制站完成任務？我和研發團隊從競品研究走到實機測試，調整控制器與操作介面。",
    role: "UX / UI Designer",
    thumbnail: bgDrone,
    thumbnailAlt: "手持地面控制站操作無人機的情境示意",
  },
  {
    title: "Wi-Thrive 緯你同行",
    projectId: "esg-board-game",
    description: "如何讓同仁在遊戲中理解永續議題？我與 ESG、HR 和臺科大團隊合作，把規則原型做成可量產的桌遊。",
    role: "Lead Designer",
    thumbnail: bgEsg,
    thumbnailAlt: "緯你同行 ESG 桌遊主視覺，一行人沿山徑望向綠色城市",
  },
];

const HomepageProjects = () => (
  <section aria-labelledby="other-projects-title" className="px-6 py-16 md:py-24">
    <div className="mx-auto max-w-6xl">
      <h2 id="other-projects-title" className="mb-10 text-3xl font-bold text-foreground md:text-4xl">其他精選專案</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {homepageProjects.map((project, index) => (
          <Link
            key={project.projectId}
            to={`/project/${project.projectId}/`}
            className={`group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 ${index < 2 ? "flex flex-col" : "flex flex-col sm:flex-row md:col-span-2"}`}
          >
            <div className="flex-1 p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold text-foreground group-hover:text-primary">{project.title}</h3>
                <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
              </div>
              {project.subtitle && <p className="mt-2 text-base font-medium text-foreground">{project.subtitle}</p>}
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{project.description}</p>
              <p className="mt-5 text-sm text-muted-foreground">{project.role}</p>
              {project.linkLabel && <span className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-4">{project.linkLabel}</span>}
            </div>
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              width={project.projectId === "angleasy" ? 1800 : 1920}
              height={project.projectId === "angleasy" ? 1280 : 1080}
              decoding="async"
              loading="lazy"
              className={index < 2 ? "aspect-[2/1] w-full object-cover" : project.projectId === "angleasy" ? "aspect-square w-full object-cover object-left sm:w-48 sm:self-center md:w-64" : "aspect-[2/1] w-full object-cover sm:aspect-auto sm:w-48 md:w-64"}
            />
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const Projects = ({ layout = "legacy" }: { layout?: "legacy" | "homepage" }) => (
  layout === "homepage" ? <HomepageProjects /> : <LegacyProjects />
);

export default Projects;
