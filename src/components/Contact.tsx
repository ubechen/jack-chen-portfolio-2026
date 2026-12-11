import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github } from "lucide-react";

const MediumIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
  </svg>
);

interface ContactProps {
  title?: string;
  description?: string;
  emailLabel?: string;
  prioritizeContact?: boolean;
}

const Contact = ({
  title = "Let's Work Together",
  description = "歡迎與我聊聊合作機會",
  emailLabel = "Send Email",
  prioritizeContact = false,
}: ContactProps) => {
  return (
    <section id="contact" aria-labelledby="contact-title" className={`scroll-mt-24 px-6 bg-background ${prioritizeContact ? "py-16 md:py-24" : "py-24"}`}>
      <div className="container mx-auto max-w-4xl text-center">
        <h2 id="contact-title" className={`font-bold mb-6 text-foreground ${prioritizeContact ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl"}`}>
          {title}
        </h2>
        <p className={`text-muted-foreground max-w-2xl mx-auto ${prioritizeContact ? "text-base md:text-lg leading-relaxed mb-10" : "text-xl mb-12"}`}>
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" variant="contactLink" className="text-lg w-full sm:w-auto">
              <a href="mailto:taiyun0614@gmail.com">
              <span className="relative z-10 flex items-center">
                <Mail aria-hidden="true" className="mr-2 h-5 w-5" />
                {emailLabel}
              </span>
              </a>
            </Button>
            <Button asChild size="lg" variant="contactLink" className="text-lg w-full sm:w-auto">
              <a href="https://www.linkedin.com/in/tai-yun-chen/" target="_blank" rel="noopener noreferrer">
              <span className="relative z-10 flex items-center">
                <Linkedin aria-hidden="true" className="mr-2 h-5 w-5" />
                LinkedIn
              </span>
              </a>
            </Button>
          {!prioritizeContact && <>
            <Button asChild size="lg" variant="contactLink" className="text-lg w-full sm:w-auto">
              <a href="https://medium.com/@taiyunchen" target="_blank" rel="noopener noreferrer">
              <span className="relative z-10 flex items-center">
                <MediumIcon />
                <span className="ml-2">Medium</span>
              </span>
              </a>
            </Button>
            <Button asChild size="lg" variant="contactLink" className="text-lg w-full sm:w-auto">
              <a href="https://github.com/ubechen" target="_blank" rel="noopener noreferrer">
              <span className="relative z-10 flex items-center">
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </span>
              </a>
            </Button>
          </>}
        </div>
        <div className="pt-12 border-t border-border">
          {prioritizeContact && (
            <div className="mb-6 flex justify-center gap-6 text-sm text-muted-foreground">
              <a href="https://medium.com/@taiyunchen" target="_blank" rel="noopener noreferrer" className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">Medium</a>
              <a href="https://github.com/ubechen" target="_blank" rel="noopener noreferrer" className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">GitHub</a>
            </div>
          )}
          <p className="text-sm text-muted-foreground">
            © 2025 Jack Chen Portfolio. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
