interface ProjectProps {
  name: string;
  image: string | null;
  description: string;
  link: string;
}

function Project({
  name,
  image,
  description,
  link,
}: ProjectProps) {
  return (
    <a class="project-card group" target="_blank" href={link}>
      {image && (
        <div class="project-image">
          <img
            src={image}
            height="300"
            alt="A Project"
            class="h-full w-full rounded-lg object-contain"
            loading="lazy"
          />
        </div>
      )}

      <div class="flex flex-1 flex-col gap-2 p-6">
        <h3 class="text-lg font-semibold tracking-tight group-hover:underline underline-offset-4">{name}</h3>
        <p class="text-sm leading-6 text-muted">{description}</p>
      </div>
    </a>
  )
}

export default function Portfolio() {
  return (
    <div class="page-shell page-section">
      <section class="w-full">
        <h1 class="page-title">
          {"Portfolio"}
        </h1>

        <p class="body-copy mt-5 max-w-2xl">
          {"Listed here are some projects I am (more) proud of. All are linked and can be found on my GitHub page."}
        </p>

        <div class="mt-10 sm:mt-12">
          <div class="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            <Project
              name="vobos"
              image="/projects/vobos.jpg"
              description="Smart and interactive desktop AI assistant"
              link="https://github.com/Logan-010/vobos"
            />
            <Project
              name="Linquo"
              image="/projects/linquo.jpg"
              description="AI powered offline language learning app."
              link="https://github.com/Logan-010/linquo"
            />
            <Project
              name="RPWS"
              image="/projects/rpws.jpg"
              description="Reliable P2P password manager."
              link="https://github.com/Logan-010/rpws"
            />
            <Project
              name="Airdroppe"
              image="/projects/airdroppe.jpg"
              description="Share your files from anywhere, even in your browser."
              link="https://github.com/Logan-010/airdroppe"
            />
            <Project
              name="heft"
              image="/projects/heft.jpg"
              description="A pure app for managing your personal financial assets."
              link="https://github.com/Logan-010/heft"
            />
            <Project
              name="mbrot"
              image="/projects/mbrot.jpg"
              description="Simple to use CLI mandelbrot fractal generator."
              link="https://github.com/Logan-010/mbrot"
            />
            <Project
              name="fishsticks"
              image="/projects/fishsticks.jpg"
              description="A speedy research agent"
              link="https://github.com/Logan-010/fishsticks"
            />
            <Project
              name="thetachat"
              image="/projects/thetachat.jpg"
              description="Secure decentralized chat protocol"
              link="https://github.com/Logan-010/thetachat"
            />
            <Project
              name="(Re)cycle"
              image="/projects/re-cycle.jpg"
              description="A simple 2d game about recycling built in bevy"
              link="https://github.com/Logan-010/re-cycle"
            />
            <Project
              name="Mini.nz"
              image="/projects/mini-nz.jpg"
              description="Lightweight file upload service written in Go"
              link="https://github.com/Logan-010/mini.nz"
            />
            <Project
              name="Glerp"
              image="/projects/glerp.jpg"
              description="Dead simple audio recorder"
              link="https://github.com/Logan-010/glerp"
            />
            <Project
              name="Shaman"
              image="/projects/shaman.jpg"
              description="P2P on/offline password manager"
              link="https://github.com/Logan-010/shaman"
            />
            <Project
              name="wallace"
              image={null}
              description="Your personal voice assistant."
              link="https://github.com/Logan-010/wallace"
            />
            <Project
              name="ihnet2"
              image={null}
              description="Simple & secure CLI port forwarding to any computer in the world."
              link="https://github.com/Logan-010/ihnet2"
            />
            <Project
              name="capsul"
              image={null}
              description="Reliable and securee P2P file storage network"
              link="https://github.com/Logan-010/capsul"
            />
            <Project
              name="oaks"
              image={null}
              description="Secure LAN file sharing in OCaml"
              link="https://github.com/Logan-010/oaks"
            />
            <Project
              name="ellf"
              image={null}
              description="Search through a smart index of your local files"
              link="https://github.com/Logan-010/ellf"
            />
            <Project
              name="diary"
              image={null}
              description="A private, encrypted diary for your thoughts in your command line"
              link="https://github.com/Logan-010/diary"
            />
            <Project
              name="gshare"
              image={null}
              description="P2P file share across the globe"
              link="https://github.com/Logan-010/gshare"
            />
            <Project
              name="htek"
              image={null}
              description="A speedy & purely functional file encryption program."
              link="https://github.com/Logan-010/htek"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
