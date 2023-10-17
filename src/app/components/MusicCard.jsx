export default function MusicCard({link, title, image}) {
    return (
        <div>
            {link}
            {title}
            {image.url}
            {image.alt}
            {image.placeholder}
        </div>
    )
}