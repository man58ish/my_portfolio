// app/page.tsx
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="text-center mt-10">
        <h1 className="text-4xl font-bold">Hi, I&apos;m Manish 👋</h1>
        <p className="mt-4 text-lg lead">
          A frontend developer crafting real-world apps with React, Next.js & Tailwind CSS.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <ProjectCard
            title="💬 Chat + Multilingual Comments"
            description="Encrypted chat and comment system with translation, location, likes/dislikes."
            github="https://github.com/man58ish/chat-multilang"
            demo="#"
            tags={['React', 'Firebase', 'Socket.io']}
          />
          <ProjectCard
            title="📺 Artistly An fantacyApp"
            description="Responsive portfolio site built using Next.js 14, Tailwind, ShadCN."
            github="https://github.com/man58ish/Artistly.com"
            demo="https://artistly-com-kappa.vercel.app/"
            tags={['Next.js', 'Tailwind', 'ShadCN']}
          />
          <ProjectCard
            title="🌐 Admin Dashboard UI"
            description="Custom sidebar, filters, user cards — Intercom-style dashboard."
            github="https://github.com/man58ish/intercom-admin-panel"
            demo="https://delicate-nasturtium-1e30c8.netlify.app/"
            tags={['React', 'Tailwind', 'Router']}
          />
        </div>
      </section>
    </div>
  );
}
