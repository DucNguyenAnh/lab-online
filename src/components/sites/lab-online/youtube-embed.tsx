import { Video } from "lucide-react";

export function YoutubeEmbed({
  videoId,
  title,
  caption,
}: {
  videoId: string;
  title: string;
  caption?: string;
}) {
  return (
    <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
      <div className="aspect-video w-full bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="size-full"
        />
      </div>
      <figcaption className="flex items-start gap-1.5 bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
        <Video className="mt-0.5 size-3.5 shrink-0 text-[#dc2626]" />
        <span>
          <strong>Video minh hoạ:</strong> {caption ?? title}
        </span>
      </figcaption>
    </figure>
  );
}
