import Image from "next/image"

export default async function Pics() {

    /**
        *[_type=='pics'] {
            "images": images[]{
                "placeholder": image.asset->metadata.lqip,
                "url": image.asset->url,
                'alt': image.alt
            }
        }
     */
    const res = await fetch('https://zo79hgwj.api.sanity.io/v2021-10-21/data/query/production?query=*%5B_type%3D%3D%27pics%27%5D+%7B%0A++++%22images%22%3A+images%5B%5D%7B%0A++++++%22placeholder%22%3A+image.asset-%3Emetadata.lqip%2C%0A++++++%22url%22%3A+image.asset-%3Eurl%2C%0A++++++%27alt%27%3A+image.alt%0A++++%7D%0A%7D', { next: { tags: ['pics'] }})
    const json = await res.json()
    const data = json.result[0]

    return (
        <>
            {data.images.map((image, idx) => {
                return <Image key={`image_${idx}`} width={400} height={400} src={image.url} alt={image.alt} placeholder="blur" blurDataURL={image.placeholder} />
            })}
        </>
    )
}