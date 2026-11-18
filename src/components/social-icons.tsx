import {
  SiGithub,
  SiSoundcloud,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import { Mail } from "lucide-react";
import Link from "next/link";

type SocialLink = {
  link: string;
  title: string;
  username: string;
};

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
    >
      <path d="M8,72 L64,72 C68.418278,72 72,68.418278 72,64 L72,8 C72,3.581722 68.418278,0 64,0 L8,0 C3.581722,0 0,3.581722 0,8 L0,64 C0,68.418278 3.581722,72 8,72 Z M62,62 L51.315625,62 L51.315625,43.8021149 C51.315625,38.8127542 49.4197917,36.0245323 45.4707031,36.0245323 C41.1746094,36.0245323 38.9300781,38.9261103 38.9300781,43.8021149 L38.9300781,62 L28.6333333,62 L28.6333333,27.3333333 L38.9300781,27.3333333 L38.9300781,32.0029283 C38.9300781,32.0029283 42.0260417,26.2742151 49.3825521,26.2742151 C56.7356771,26.2742151 62,30.7644705 62,40.051212 L62,62 Z M16.349349,22.7940133 C12.8420573,22.7940133 10,19.9296567 10,16.3970067 C10,12.8643566 12.8420573,10 16.349349,10 C19.8566406,10 22.6970052,12.8643566 22.6970052,16.3970067 C22.6970052,19.9296567 19.8566406,22.7940133 16.349349,22.7940133 Z M11.0325521,62 L21.769401,62 L21.769401,27.3333333 L11.0325521,27.3333333 L11.0325521,62 Z" />
    </svg>
  );
}

const iconMap: Record<
  string,
  { Icon: React.ComponentType<{ className?: string }>; label: string }
> = {
  Github: { Icon: SiGithub, label: "GitHub" },
  Linkedin: { Icon: LinkedInIcon, label: "LinkedIn" },
  Youtube: { Icon: SiYoutube, label: "YouTube" },
  Email: { Icon: Mail, label: "Email" },
  Soundcloud: { Icon: SiSoundcloud, label: "SoundCloud" },
};

export default function SocialIcons({ links }: { links: SocialLink[] }) {
  return (
    <div className="-mx-2 flex items-center">
      {links.map(item => {
        const entry = iconMap[item.title];
        if (!entry) return null;
        const { Icon, label } = entry;
        const isMail = item.link.startsWith("mailto:");
        return (
          <Link
            key={item.title}
            href={item.link}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
            className="text-muted-foreground hover:text-foreground rounded-md p-2 transition-colors"
            aria-label={`${label} (${item.username})`}
            title={label}
          >
            <Icon className="size-6" />
          </Link>
        );
      })}
    </div>
  );
}
