import { MdArrowOutward } from "react-icons/md";

interface Props {
  image?: string;
  alt?: string;
  video?: string;
  link?: string;
}

const isEmbedUrl = (url: string) =>
  /instagram\.com|youtube\.com|youtu\.be/i.test(url);

const getEmbedUrl = (url: string): string => {
  if (/instagram\.com\/reel\//i.test(url)) {
    return url.includes("/embed") ? url : url.replace(/\?.*$/, "") + "embed/";
  }
  if (/youtube\.com\/watch/i.test(url)) {
    const match = url.match(/[?&]v=([^&]+)/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
  }
  if (/youtu\.be\//i.test(url)) {
    const id = url.split("/").pop()?.split("?")[0] || "";
    return `https://www.youtube.com/embed/${id}`;
  }
  return url;
};

const WorkImage = (props: Props) => {
  const hasVideo = props.video && props.video.trim() !== "";
  const isEmbed = hasVideo && isEmbedUrl(props.video!);
  const isDirectVideo =
    hasVideo &&
    !isEmbed &&
    /\.(mp4|webm|ogg)(\?|$)/i.test(props.video!);

  return (
    <div className="work-image">
      <div className="work-image-in">
        {/* Video-only (e.g. Onyx): show video/embed only, no image */}
        {hasVideo && (
          <>
            {isEmbed ? (
              <iframe
                title={props.alt || "Video"}
                src={getEmbedUrl(props.video!)}
                className="work-video-embed"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : isDirectVideo ? (
              <video
                src={props.video}
                controls
                playsInline
                className="work-video-player"
              />
            ) : null}
          </>
        )}

        {/* Image: only when no video or as fallback */}
        {!hasVideo && props.image && (
          <a
            href={props.link}
            target={props.link ? "_blank" : undefined}
            rel={props.link ? "noopener noreferrer" : undefined}
            data-cursor="disable"
          >
            {props.link && (
              <div className="work-link">
                <MdArrowOutward />
              </div>
            )}
            <img
              src={props.image}
              alt={props.alt}
              className="work-image-poster"
            />
          </a>
        )}
      </div>
    </div>
  );
};

export default WorkImage;
