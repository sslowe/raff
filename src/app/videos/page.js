

export default async function Videos() {
    /**
        *[_type=='videos'] {
            links
        }
     */
    const res = await fetch("https://zo79hgwj.api.sanity.io/v2021-10-21/data/query/production?query=*%5B_type%3D%3D%27videos%27%5D+%7B%0A++++links%0A%7D", { next: { tags: ['videos'] }})
    const json = await res.json()
    const data = json.result[0]

    return (
        <>
            {data.links.map((url, idx) => {
                return <video key={`video_${idx}`} src={url} />
            })}
        </>
    )
}
